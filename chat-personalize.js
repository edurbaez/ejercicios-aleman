// "Personalizar" modal shared by chat-voz.html and chatvoz2/index.html: persistent student
// profile, scenario catalog (+ user-created scenarios) and the AI persona. Prompt building
// stays in each app and reads from ChatPersonalize.getConfig().
(function () {
    const DEFAULT_ROL = 'Eres un profesor joven y deportista, muy sociable, que quiere conocer más a sus alumnos.';

    const SCENARIOS = [
        { key: 'libre',       icon: '💬', name: 'Libre',       rol: DEFAULT_ROL, contexto: '',
          mision: 'Preséntate y cuéntale a tu interlocutor al menos 3 cosas sobre tu vida diaria.' },
        { key: 'supermercado',icon: '🛒', name: 'Supermercado',
          rol: 'Eres un cajero amable en un supermercado REWE. Ayudas al cliente en la caja, escaneas sus productos y conversas brevemente.',
          contexto: 'Estoy comprando en el supermercado REWE.',
          mision: 'Pide ayuda para encontrar un producto, pregunta el precio y completa el pago en caja.' },
        { key: 'medico',      icon: '🏥', name: 'Médico',
          rol: 'Eres un médico en una consulta alemana. El paciente viene con un problema de salud y tú le haces preguntas y le das recomendaciones.',
          contexto: 'Estoy en la consulta del médico con un problema de salud.',
          mision: 'Describe tus síntomas, entiende el diagnóstico y averigua qué medicamento debes tomar.' },
        { key: 'tren',        icon: '🚉', name: 'Estación',
          rol: 'Eres un empleado de información en una estación de tren alemana (Bahnhof). Ayudas a los viajeros con conexiones, precios y horarios.',
          contexto: 'Quiero viajar en tren y necesito información sobre billetes y horarios.',
          mision: 'Pide un billete de tren, confirma el horario de salida y averigua el número de andén.' },
        { key: 'cafe',        icon: '☕', name: 'Cafetería',
          rol: 'Eres un mesero en una cafetería alemana. Tomas pedidos, recomiendas especialidades y charlas amablemente con el cliente.',
          contexto: 'Estoy en una cafetería alemana queriendo pedir algo.',
          mision: 'Pide un café con leche y un pastel, pregunta el precio y solicita la cuenta.' },
        { key: 'trabajo',     icon: '💼', name: 'Entrevista',
          rol: 'Eres un jefe de recursos humanos en una empresa alemana. Estás entrevistando a un candidato para un puesto de trabajo.',
          contexto: 'Estoy en una entrevista de trabajo en una empresa alemana.',
          mision: 'Preséntate, habla de tu experiencia laboral y haz al menos una pregunta sobre el puesto.' },
        { key: 'piso',        icon: '🏠', name: 'Piso',
          rol: 'Eres un arrendador alemán que muestra un apartamento en Múnich. Describes las características del piso y respondes preguntas del interesado.',
          contexto: 'Estoy buscando un apartamento para alquilar en Múnich.',
          mision: 'Pregunta por el alquiler mensual, las habitaciones disponibles y si se admiten mascotas.' },
    ];

    const MODAL_HTML = `
        <div class="cv-modal-overlay" id="contextModal">
            <div class="cv-modal">
                <h3>Personalizar conversación</h3>
                <p class="cv-modal-label">Tu perfil <span style="font-size:11px;color:#999;font-weight:400;">(se usa en todos los escenarios)</span>:</p>
                <p class="cv-modal-desc" id="contextDesc"></p>
                <textarea id="contextText" class="cv-modal-textarea" rows="4"
                    placeholder="Ejemplos:&#10;• Tengo 28 años, soy ingeniero y aprendo alemán para trabajar en Berlín&#10;• Soy estudiante de medicina, me interesan los viajes y la cultura alemana&#10;• Tengo 35 años, trabajo en marketing y quiero vivir en Múnich"></textarea>
                <p class="cv-modal-label" style="margin-top:14px">Escenario:</p>
                <div class="cv-scenarios-grid" id="scenariosGrid"></div>
                <div id="customScenarioForm" class="cv-custom-scenario-form" style="display:none">
                    <input type="text" id="customScenarioName" class="cv-modal-textarea" maxlength="30"
                        placeholder="Nombre del escenario (ej. Oficina de extranjería)">
                    <textarea id="customScenarioContexto" class="cv-modal-textarea" rows="2"
                        placeholder="Situación (ej. Estoy en el Bürgeramt renovando mi permiso de residencia)"></textarea>
                    <textarea id="customScenarioRol" class="cv-modal-textarea" rows="2"
                        placeholder="Perfil de la IA (ej. Eres un funcionario alemán en una oficina pública, formal pero amable)"></textarea>
                    <textarea id="customScenarioMision" class="cv-modal-textarea" rows="2"
                        placeholder="Objetivo del estudiante (opcional)"></textarea>
                    <p id="customScenarioError" class="cv-custom-scenario-error" style="display:none"></p>
                    <div class="cv-modal-actions">
                        <button type="button" class="cv-modal-cancel" id="customScenarioCancel">Cancelar</button>
                        <button type="button" class="cv-modal-save" id="customScenarioSave">Crear escenario</button>
                    </div>
                </div>
                <p class="cv-modal-label cv-rol-label-row" style="margin-top:12px">
                    Perfil de la IA:
                    <span id="rolLoadingSpinner" style="display:none;font-size:11px;color:#1976D2;font-weight:400;">✨ generando...</span>
                    <button type="button" id="regenRolBtn" class="cv-regen-btn" title="Generar otro perfil" aria-label="Generar otro perfil" disabled>⟳</button>
                </p>
                <textarea id="rolText" class="cv-modal-textarea" rows="4"
                    placeholder="Selecciona un escenario para generar el perfil automáticamente, o escríbelo tú mismo."></textarea>
                <div class="cv-modal-actions">
                    <button class="cv-modal-cancel" id="contextCancel">Cancelar</button>
                    <button class="cv-modal-save" id="contextSave">Guardar</button>
                </div>
            </div>
        </div>`;

    let opts = null;
    let prefix = '';
    const S = { userProfile: '', selected: 'libre', persona: DEFAULT_ROL, custom: [], deleted: [], rolReq: 0 };

    const $ = id => document.getElementById(id);
    const k = name => prefix + name;

    function escapeHtml(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function loadArray(key) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key));
            return Array.isArray(parsed) ? parsed : [];
        } catch { return []; }
    }

    function allScenarios() { return [...SCENARIOS, ...S.custom]; }
    function findScenario(key) { return allScenarios().find(s => s.key === key); }
    function langName() { return (opts.getLangName ? opts.getLangName() : 'alemán') || 'alemán'; }

    function persistCustom() {
        localStorage.setItem(k('custom_scenarios'), JSON.stringify(S.custom));
        localStorage.setItem(k('deleted_scenarios'), JSON.stringify(S.deleted));
    }

    function persist() {
        localStorage.setItem(k('user_profile'), S.userProfile);
        opts.onPersist?.(exportState());
    }

    function updateButton() {
        opts.buttonEl?.classList.toggle('cv-context-active', S.userProfile.length > 0);
    }

    // Rehydrates the last used scenario without calling generateRol(), so reopening
    // the app costs no API request: the persona comes from its localStorage cache.
    function restoreSelected() {
        const saved = localStorage.getItem(k('selected_scenario'));
        const scenario = (saved && findScenario(saved)) || SCENARIOS[0];
        S.selected = scenario.key;
        S.persona = localStorage.getItem(k('rol_cache_' + scenario.key)) || scenario.rol;
    }

    function migrateLegacy(legacy) {
        if (!legacy) return;
        const profile = legacy.profile && localStorage.getItem(legacy.profile);
        if (profile && !localStorage.getItem(k('user_profile'))) localStorage.setItem(k('user_profile'), profile);
        const rol = legacy.rol && localStorage.getItem(legacy.rol);
        if (rol && !localStorage.getItem(k('rol_cache_libre'))) localStorage.setItem(k('rol_cache_libre'), rol);
        if (legacy.profile) localStorage.removeItem(legacy.profile);
        if (legacy.rol) localStorage.removeItem(legacy.rol);
    }

    function setActiveCard() {
        document.querySelectorAll('#scenariosGrid .cv-scenario-card').forEach(c => {
            c.classList.toggle('active', c.dataset.key === S.selected);
        });
        const regenBtn = $('regenRolBtn');
        if (regenBtn) regenBtn.disabled = (S.selected === 'libre');
    }

    function buildCards() {
        const grid = $('scenariosGrid');
        grid.innerHTML = '';
        allScenarios().forEach(s => {
            const btn = document.createElement('button');
            btn.className = 'cv-scenario-card' + (s.key === S.selected ? ' active' : '');
            btn.dataset.key = s.key;
            btn.innerHTML = `<span class="cv-scenario-icon">${escapeHtml(s.icon)}</span><span class="cv-scenario-name">${escapeHtml(s.name)}</span>`;
            if (s.isCustom) {
                const del = document.createElement('span');
                del.className = 'cv-scenario-delete';
                del.textContent = '×';
                del.title = 'Eliminar escenario';
                del.addEventListener('click', (e) => { e.stopPropagation(); deleteCustom(s.key); });
                btn.appendChild(del);
            }
            btn.addEventListener('click', () => selectScenario(s.key));
            grid.appendChild(btn);
        });

        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'cv-scenario-card cv-scenario-add';
        addBtn.innerHTML = `<span class="cv-scenario-icon">➕</span><span class="cv-scenario-name">Nuevo</span>`;
        addBtn.addEventListener('click', showCustomForm);
        grid.appendChild(addBtn);
    }

    function showCustomForm() {
        $('customScenarioForm').style.display = '';
        $('customScenarioError').style.display = 'none';
        $('customScenarioName').focus();
    }

    function cancelCustomForm() {
        $('customScenarioForm').style.display = 'none';
        ['customScenarioName', 'customScenarioContexto', 'customScenarioRol', 'customScenarioMision']
            .forEach(id => { $(id).value = ''; });
    }

    function saveCustom() {
        const name = $('customScenarioName').value.trim();
        const rol = $('customScenarioRol').value.trim();
        const contexto = $('customScenarioContexto').value.trim();
        const mision = $('customScenarioMision').value.trim();
        const errEl = $('customScenarioError');

        if (!name || !rol) {
            errEl.textContent = 'Completa al menos el nombre y el perfil de la IA.';
            errEl.style.display = '';
            return;
        }

        const key = `custom_${Date.now()}`;
        S.custom.push({ key, icon: '⭐', name, rol, contexto, mision, isCustom: true });
        persistCustom();
        localStorage.setItem(k('rol_cache_' + key), rol);

        cancelCustomForm();
        buildCards();
        selectScenario(key);
    }

    function deleteCustom(key) {
        S.custom = S.custom.filter(s => s.key !== key);
        if (!S.deleted.includes(key)) S.deleted.push(key);
        persistCustom();
        localStorage.removeItem(k('rol_cache_' + key));
        if (S.selected === key) {
            selectScenario('libre');
        } else {
            persist();
        }
        buildCards();
    }

    async function selectScenario(key) {
        opts.onBeforeChange?.();
        const scenario = findScenario(key);
        if (!scenario) return;
        cancelCustomForm();
        S.selected = key;
        localStorage.setItem(k('selected_scenario'), key);
        persist();
        setActiveCard();

        if (key === 'libre') {
            S.persona = localStorage.getItem(k('rol_cache_libre')) || DEFAULT_ROL;
            const rolEl = $('rolText');
            if (rolEl) rolEl.value = S.persona;
            return;
        }

        await generateRol(scenario, false);
    }

    async function regenerateRol() {
        const scenario = findScenario(S.selected);
        if (!scenario || scenario.key === 'libre') return;
        await generateRol(scenario, true);
    }

    // Generate a rich AI persona anchored on scenario.rol (cached in localStorage unless forceNew)
    async function generateRol(scenario, forceNew) {
        const rolEl = $('rolText');
        const spinner = $('rolLoadingSpinner');
        const cacheKey = k('rol_cache_' + scenario.key);
        const sid = opts.getSessionId?.();
        const reqId = ++S.rolReq;
        const staleResult = () => sid !== opts.getSessionId?.() || reqId !== S.rolReq || S.selected !== scenario.key;
        const lang = langName();

        if (!forceNew) {
            const cachedRol = localStorage.getItem(cacheKey);
            if (cachedRol) {
                S.persona = cachedRol;
                if (rolEl) { rolEl.value = S.persona; rolEl.disabled = false; }
                if (spinner) spinner.style.display = 'none';
                return;
            }
        }

        if (rolEl) { rolEl.value = ''; rolEl.disabled = true; }
        if (spinner) spinner.style.display = 'inline';

        try {
            const token = await (opts.getAuthToken || window.getAuthToken)?.();
            const resp = await fetch(opts.chatApi, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({
                    system: `Eres un asistente que crea perfiles de personajes para conversaciones de práctica de ${lang}. Responde solo en español. Sé creativo y detallado pero conciso.`,
                    messages: [{
                        role: 'user',
                        content: `Crea un perfil detallado y realista en primera persona para este personaje: "${scenario.rol}" (contexto: "${scenario.contexto}"). Mantén exactamente el mismo rol descrito, sin invertirlo${forceNew ? '. Genera una variante distinta a perfiles anteriores: otro nombre y otros rasgos de personalidad' : ''}. Incluye: nombre ${lang} típico, edad, 2-3 rasgos de personalidad concretos y cómo habla o se comporta con la otra persona. Máximo 90 palabras. Empieza directamente con "Eres [nombre],..."`
                    }],
                }),
            });
            const raw = await resp.text();
            let data;
            try { data = JSON.parse(raw); } catch { throw new Error('invalid response'); }
            if (resp.ok && data.reply) {
                const rol = data.reply.trim();
                localStorage.setItem(cacheKey, rol);
                if (!staleResult()) S.persona = rol;
            } else {
                throw new Error(data.error || 'no reply');
            }
        } catch {
            if (!staleResult()) S.persona = scenario.rol;
        } finally {
            if (reqId === S.rolReq) {
                if (rolEl) { rolEl.value = S.persona; rolEl.disabled = false; }
                if (spinner) spinner.style.display = 'none';
            }
        }
    }

    function open() {
        $('contextText').value = S.userProfile;
        $('rolText').value = S.persona;
        $('contextDesc').textContent = `Cuéntale a la IA sobre ti: edad, trabajo, intereses, por qué aprendes ${langName()}...`;
        setActiveCard();
        $('contextModal').classList.add('cv-modal-open');
        $('contextText').focus();
    }

    function close() {
        $('contextModal').classList.remove('cv-modal-open');
    }

    function save() {
        S.userProfile = $('contextText').value.trim();
        S.persona = $('rolText').value.trim() || DEFAULT_ROL;
        localStorage.setItem(k('rol_cache_' + S.selected), S.persona);
        updateButton();
        close();
        persist();
    }

    function getConfig() {
        const scenario = findScenario(S.selected) || SCENARIOS[0];
        return {
            scenarioKey: scenario.key,
            scenario,
            persona: S.persona,
            userProfile: S.userProfile,
            mision: scenario.mision || '',
        };
    }

    function exportState() {
        return {
            userProfile: S.userProfile,
            scenarios: { selected: S.selected, custom: [...S.custom], deleted: [...S.deleted] },
        };
    }

    // Custom scenarios are content the student wrote, so remote does NOT simply win here:
    // a plain overwrite would delete one created on another device. Both sides are merged
    // by key, and the `deleted` tombstones are what let a delete propagate instead of the
    // merge resurrecting it. `selected` is last-write-wins — one latest value is correct there.
    function mergeRemote(remote) {
        if (!remote || typeof remote !== 'object') return;

        if (typeof remote.userProfile === 'string') {
            S.userProfile = remote.userProfile;
            localStorage.setItem(k('user_profile'), S.userProfile);
            updateButton();
        }

        const sc = remote.scenarios;
        if (sc && typeof sc === 'object') {
            const remoteCustom = Array.isArray(sc.custom) ? sc.custom : [];
            const remoteDeleted = Array.isArray(sc.deleted) ? sc.deleted : [];
            const deleted = new Set([...S.deleted, ...remoteDeleted]);

            const byKey = new Map();
            [...S.custom, ...remoteCustom].forEach(s => {
                if (s && s.key && !deleted.has(s.key)) byKey.set(s.key, s);
            });
            S.custom = [...byKey.values()];
            S.deleted = [...deleted];
            persistCustom();

            if (sc.selected && findScenario(sc.selected)) {
                localStorage.setItem(k('selected_scenario'), sc.selected);
                restoreSelected();
            } else if (!findScenario(S.selected)) {
                // the selected scenario was deleted on another device
                localStorage.setItem(k('selected_scenario'), 'libre');
                restoreSelected();
            }
        }
        buildCards();
    }

    function init(options) {
        opts = options;
        prefix = opts.storagePrefix;
        migrateLegacy(opts.legacyKeys);
        S.userProfile = localStorage.getItem(k('user_profile')) || '';
        S.custom = loadArray(k('custom_scenarios'));
        S.deleted = loadArray(k('deleted_scenarios'));
        restoreSelected();

        document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
        const overlay = $('contextModal');
        overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
        $('customScenarioCancel').addEventListener('click', cancelCustomForm);
        $('customScenarioSave').addEventListener('click', saveCustom);
        $('regenRolBtn').addEventListener('click', regenerateRol);
        $('contextCancel').addEventListener('click', close);
        $('contextSave').addEventListener('click', save);
        opts.buttonEl?.addEventListener('click', open);

        buildCards();
        updateButton();
    }

    window.ChatPersonalize = { init, open, close, getConfig, getScenario: findScenario, exportState, mergeRemote };
})();
