// ═══════════════════════════════════════════════════════════════
// REGULATIONS.JS — University Regulations, Compliance & Conflict Detection
// Anna University R2021 L-T-P-C Structure, Schedule Validation
// ═══════════════════════════════════════════════════════════════

const R2021_SEED_DATA = [
    { id:'R2021_CSE_Y1_S1', regulationCode:'R2021', dept:'CSE', year:'Y1', semester:'S1', subjects:[
        {code:'MA3151',name:'Matrices and Calculus',L:3,T:1,P:0,C:4},
        {code:'PH3151',name:'Engineering Physics',L:3,T:0,P:0,C:3},
        {code:'CY3151',name:'Engineering Chemistry',L:3,T:0,P:0,C:3},
        {code:'GE3151',name:'Problem Solving & Python Programming',L:3,T:0,P:0,C:3},
        {code:'GE3152',name:'Engineering Graphics',L:2,T:0,P:3,C:3},
        {code:'BS3171',name:'Physics & Chemistry Laboratory',L:0,T:0,P:4,C:2},
        {code:'GE3171',name:'Problem Solving & Python Lab',L:0,T:0,P:2,C:1}
    ]},
    { id:'R2021_CSE_Y1_S2', regulationCode:'R2021', dept:'CSE', year:'Y1', semester:'S2', subjects:[
        {code:'MA3251',name:'Statistics and Numerical Methods',L:3,T:1,P:0,C:4},
        {code:'PH3256',name:'Physics for Information Science',L:3,T:0,P:0,C:3},
        {code:'CS3251',name:'Programming in C',L:3,T:0,P:0,C:3},
        {code:'CS3271',name:'Programming in C Lab',L:0,T:0,P:3,C:1.5},
        {code:'GE3251',name:'Engineering Economics & Financial Accounting',L:3,T:0,P:0,C:3},
        {code:'GE3252',name:'Technical English',L:2,T:2,P:0,C:3}
    ]},
    { id:'R2021_CSE_Y2_S1', regulationCode:'R2021', dept:'CSE', year:'Y2', semester:'S1', subjects:[
        {code:'MA3354',name:'Discrete Mathematics',L:3,T:1,P:0,C:4},
        {code:'CS3301',name:'Data Structures',L:3,T:0,P:0,C:3},
        {code:'CS3351',name:'Digital Principles & Computer Organization',L:3,T:0,P:0,C:3},
        {code:'CS3391',name:'Object Oriented Programming',L:3,T:0,P:0,C:3},
        {code:'CS3371',name:'Data Structures Lab',L:0,T:0,P:3,C:1.5},
        {code:'CS3372',name:'OOP Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_CSE_Y2_S2', regulationCode:'R2021', dept:'CSE', year:'Y2', semester:'S2', subjects:[
        {code:'MA3452',name:'Linear Algebra & Calculus',L:3,T:1,P:0,C:4},
        {code:'CS3401',name:'Algorithms',L:3,T:0,P:0,C:3},
        {code:'CS3491',name:'Artificial Intelligence & Machine Learning',L:3,T:0,P:0,C:3},
        {code:'CS3492',name:'Database Management Systems',L:3,T:0,P:0,C:3},
        {code:'CS3471',name:'Algorithms Lab',L:0,T:0,P:3,C:1.5},
        {code:'CS3472',name:'Database Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_CSE_Y3_S1', regulationCode:'R2021', dept:'CSE', year:'Y3', semester:'S1', subjects:[
        {code:'CS3501',name:'Theory of Computation',L:3,T:0,P:0,C:3},
        {code:'CS3591',name:'Computer Networks',L:3,T:0,P:0,C:3},
        {code:'CS3592',name:'Operating Systems',L:3,T:0,P:0,C:3},
        {code:'CS3571',name:'Networks Lab',L:0,T:0,P:3,C:1.5},
        {code:'CS3572',name:'OS Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_CSE_Y3_S2', regulationCode:'R2021', dept:'CSE', year:'Y3', semester:'S2', subjects:[
        {code:'CS3601',name:'Compiler Design',L:3,T:0,P:0,C:3},
        {code:'CS3691',name:'Embedded Systems & IoT',L:3,T:0,P:0,C:3},
        {code:'CS3692',name:'Software Engineering',L:3,T:0,P:0,C:3},
        {code:'CS3671',name:'Compiler Design Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_ECE_Y1_S1', regulationCode:'R2021', dept:'ECE', year:'Y1', semester:'S1', subjects:[
        {code:'MA3151',name:'Matrices and Calculus',L:3,T:1,P:0,C:4},
        {code:'PH3151',name:'Engineering Physics',L:3,T:0,P:0,C:3},
        {code:'CY3151',name:'Engineering Chemistry',L:3,T:0,P:0,C:3},
        {code:'GE3151',name:'Problem Solving & Python Programming',L:3,T:0,P:0,C:3},
        {code:'GE3152',name:'Engineering Graphics',L:2,T:0,P:3,C:3},
        {code:'BS3171',name:'Physics & Chemistry Laboratory',L:0,T:0,P:4,C:2}
    ]},
    { id:'R2021_ECE_Y2_S1', regulationCode:'R2021', dept:'ECE', year:'Y2', semester:'S1', subjects:[
        {code:'MA3354',name:'Discrete Mathematics',L:3,T:1,P:0,C:4},
        {code:'EC3301',name:'Electron Devices and Circuits',L:3,T:0,P:0,C:3},
        {code:'EC3302',name:'Signals and Systems',L:3,T:0,P:0,C:3},
        {code:'EC3391',name:'Electronic Circuits Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_IT_Y2_S1', regulationCode:'R2021', dept:'IT', year:'Y2', semester:'S1', subjects:[
        {code:'CS3301',name:'Data Structures',L:3,T:0,P:0,C:3},
        {code:'IT3301',name:'Computer Architecture',L:3,T:0,P:0,C:3},
        {code:'IT3302',name:'Object Oriented Programming',L:3,T:0,P:0,C:3},
        {code:'IT3371',name:'Data Structures Lab',L:0,T:0,P:3,C:1.5},
        {code:'IT3372',name:'OOP Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_EEE_Y2_S1', regulationCode:'R2021', dept:'EEE', year:'Y2', semester:'S1', subjects:[
        {code:'MA3355',name:'Random Processes & Linear Algebra',L:3,T:1,P:0,C:4},
        {code:'EE3301',name:'Electrical Machines I',L:3,T:0,P:0,C:3},
        {code:'EE3302',name:'Circuit Analysis',L:3,T:0,P:0,C:3},
        {code:'EE3391',name:'Electrical Machines Lab',L:0,T:0,P:3,C:1.5}
    ]},
    { id:'R2021_MECH_Y1_S1', regulationCode:'R2021', dept:'MECH', year:'Y1', semester:'S1', subjects:[
        {code:'MA3151',name:'Matrices and Calculus',L:3,T:1,P:0,C:4},
        {code:'PH3151',name:'Engineering Physics',L:3,T:0,P:0,C:3},
        {code:'CY3151',name:'Engineering Chemistry',L:3,T:0,P:0,C:3},
        {code:'GE3151',name:'Problem Solving & Python Programming',L:3,T:0,P:0,C:3},
        {code:'GE3152',name:'Engineering Graphics',L:2,T:0,P:3,C:3},
        {code:'BS3171',name:'Physics & Chemistry Laboratory',L:0,T:0,P:4,C:2}
    ]},
    { id:'R2021_CIVIL_Y1_S1', regulationCode:'R2021', dept:'CIVIL', year:'Y1', semester:'S1', subjects:[
        {code:'MA3151',name:'Matrices and Calculus',L:3,T:1,P:0,C:4},
        {code:'PH3151',name:'Engineering Physics',L:3,T:0,P:0,C:3},
        {code:'CY3151',name:'Engineering Chemistry',L:3,T:0,P:0,C:3},
        {code:'GE3151',name:'Problem Solving & Python Programming',L:3,T:0,P:0,C:3},
        {code:'GE3152',name:'Engineering Graphics',L:2,T:0,P:3,C:3},
        {code:'BS3171',name:'Physics & Chemistry Laboratory',L:0,T:0,P:4,C:2}
    ]}
];

const RegulationManager = {
    currentTab:'catalog',
    _filters:{ regCode:'', dept:'', year:'', semester:'' },
    _currentSubjects:[],

    init() {
        const existing = DataStore.getRegulationCatalog();
        if (existing.length === 0) {
            DataStore.saveRegulationCatalog(R2021_SEED_DATA);
        }
        this.switchTab('catalog');
    },

    switchTab(tab) {
        this.currentTab = tab;
        ['catalog','compliance','rules','conflicts'].forEach(t => {
            const el = document.getElementById(`reg-tab-${t}`);
            if (el) el.style.display = t === tab ? 'block' : 'none';
            const btn = document.getElementById(`reg-tab-btn-${t}`);
            if (btn) {
                btn.style.borderBottom = t === tab ? '3px solid hsl(var(--primary))' : '3px solid transparent';
                btn.style.color = t === tab ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))';
            }
        });
        if (tab === 'catalog') this.renderCatalog();
        else if (tab === 'compliance') this.renderCompliance();
        else if (tab === 'rules') this.renderRules();
        else if (tab === 'conflicts') this.renderConflicts();
        lucide.createIcons();
    },

    // ── CATALOG TAB ─────────────────────────────────────────
    renderCatalog() {
        const container = document.getElementById('reg-catalog-container');
        if (!container) return;
        const catalog = DataStore.getRegulationCatalog();
        const depts = DataStore.getDepartments();
        const regCodes = [...new Set(catalog.map(e => e.regulationCode))];
        if (!regCodes.includes('R2019')) regCodes.push('R2019');
        if (!regCodes.includes('R2017')) regCodes.push('R2017');
        const f = this._filters;
        const filtered = catalog.filter(e =>
            (!f.regCode || e.regulationCode === f.regCode) &&
            (!f.dept || e.dept === f.dept) &&
            (!f.year || e.year === f.year) &&
            (!f.semester || e.semester === f.semester)
        );

        container.innerHTML = `
        <div class="card" style="margin-bottom:0;border-radius:0;border-bottom:none;">
            <div style="padding:14px 18px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    <select class="select-input" style="width:130px;font-size:0.82rem;" onchange="RegulationManager._filters.regCode=this.value;RegulationManager.renderCatalog()">
                        <option value="">All Regs</option>
                        ${regCodes.map(c=>`<option value="${c}" ${f.regCode===c?'selected':''}>${c}</option>`).join('')}
                    </select>
                    <select class="select-input" style="width:140px;font-size:0.82rem;" onchange="RegulationManager._filters.dept=this.value;RegulationManager.renderCatalog()">
                        <option value="">All Depts</option>
                        ${depts.map(d=>`<option value="${d}" ${f.dept===d?'selected':''}>${d}</option>`).join('')}
                    </select>
                    <select class="select-input" style="width:120px;font-size:0.82rem;" onchange="RegulationManager._filters.year=this.value;RegulationManager.renderCatalog()">
                        <option value="">All Years</option>
                        ${['Y1','Y2','Y3','Y4'].map(y=>`<option value="${y}" ${f.year===y?'selected':''}>${y}</option>`).join('')}
                    </select>
                    <select class="select-input" style="width:100px;font-size:0.82rem;" onchange="RegulationManager._filters.semester=this.value;RegulationManager.renderCatalog()">
                        <option value="">All Sems</option>
                        <option value="S1" ${f.semester==='S1'?'selected':''}>S1</option>
                        <option value="S2" ${f.semester==='S2'?'selected':''}>S2</option>
                    </select>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button class="btn btn-primary btn-sm" onclick="RegulationManager.openEntryModal()"><i data-lucide="plus" style="width:13px;height:13px;"></i> Add Entry</button>
                    <button class="btn btn-secondary btn-sm" onclick="RegulationManager.resetToR2021()"><i data-lucide="refresh-cw" style="width:13px;height:13px;"></i> Reload R2021</button>
                    <button class="btn btn-secondary btn-sm" onclick="RegulationManager.exportCatalog()"><i data-lucide="download" style="width:13px;height:13px;"></i> Export</button>
                </div>
            </div>
            <div style="padding:6px 18px 10px;font-size:0.78rem;color:hsl(var(--text-muted));border-top:1px solid hsl(var(--border-color));">
                Showing <strong>${filtered.length}</strong> of <strong>${catalog.length}</strong> entries &nbsp;|&nbsp; Total subjects shown: <strong>${filtered.reduce((s,e)=>s+(e.subjects||[]).length,0)}</strong>
            </div>
        </div>
        ${filtered.length === 0 ? `
            <div class="card" style="text-align:center;padding:40px;border-radius:0;"><p style="color:hsl(var(--text-muted));">No entries. Click "Add Entry" or "Reload R2021" to begin.</p></div>
        ` : filtered.map(entry => `
            <div class="card" style="margin:0;border-radius:0;border-top:none;">
                <div class="card-header" style="cursor:pointer;" onclick="RegulationManager._toggleEntry('entry-${entry.id}')">
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                        <span style="font-size:0.72rem;background:hsl(var(--primary)/0.12);color:hsl(var(--primary));padding:3px 10px;border-radius:20px;font-weight:700;">${entry.regulationCode}</span>
                        <strong>${entry.dept}</strong>
                        <span style="color:hsl(var(--text-muted));font-size:0.82rem;">${entry.year} / ${entry.semester}</span>
                        <span style="font-size:0.78rem;color:hsl(var(--text-secondary));">${(entry.subjects||[]).length} subjects</span>
                        <span style="font-size:0.78rem;font-weight:700;color:hsl(var(--success));">Credits: ${(entry.subjects||[]).reduce((s,sub)=>s+(Number(sub.C)||0),0)}</span>
                    </div>
                    <div style="display:flex;gap:6px;">
                        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();RegulationManager.openEntryModal('${entry.id}')" style="padding:3px 10px;"><i data-lucide="edit-2" style="width:12px;height:12px;"></i></button>
                        <button class="btn btn-sm btn-danger" onclick="event.stopPropagation();RegulationManager.deleteEntry('${entry.id}')" style="padding:3px 10px;"><i data-lucide="trash-2" style="width:12px;height:12px;"></i></button>
                    </div>
                </div>
                <div id="entry-${entry.id}" style="display:none;padding:0 18px 14px;">
                    <div style="overflow-x:auto;border:1px solid hsl(var(--border-color));border-radius:8px;margin-top:8px;">
                        <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
                            <thead><tr style="background:hsl(var(--primary)/0.06);">
                                <th style="padding:7px 10px;text-align:left;">Code</th>
                                <th style="padding:7px 10px;text-align:left;">Subject Name</th>
                                <th style="padding:7px 10px;text-align:center;">L</th>
                                <th style="padding:7px 10px;text-align:center;">T</th>
                                <th style="padding:7px 10px;text-align:center;">P</th>
                                <th style="padding:7px 10px;text-align:center;color:hsl(var(--success));">C</th>
                                <th style="padding:7px 10px;text-align:center;">Type</th>
                            </tr></thead>
                            <tbody>
                                ${(entry.subjects||[]).map((sub,idx)=>`
                                    <tr style="background:${idx%2?'hsl(var(--bg-surface-elevated))':'hsl(var(--bg-body))'};">
                                        <td style="padding:6px 10px;font-weight:600;">${sub.code}</td>
                                        <td style="padding:6px 10px;">${sub.name}</td>
                                        <td style="padding:6px 10px;text-align:center;">${sub.L||0}</td>
                                        <td style="padding:6px 10px;text-align:center;">${sub.T||0}</td>
                                        <td style="padding:6px 10px;text-align:center;">${sub.P||0}</td>
                                        <td style="padding:6px 10px;text-align:center;font-weight:700;color:hsl(var(--success));">${sub.C||0}</td>
                                        <td style="padding:6px 10px;text-align:center;">
                                            <span style="font-size:0.7rem;padding:2px 6px;border-radius:12px;font-weight:600;background:${(sub.P||0)>0?'hsl(200,60%,48%,0.1)':'hsl(var(--primary)/0.08)'};color:${(sub.P||0)>0?'hsl(200,60%,42%)':'hsl(var(--primary))'};">
                                                ${(sub.P||0)>0?'Lab':'Theory'}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                            <tfoot><tr style="background:hsl(var(--success)/0.05);font-weight:700;">
                                <td colspan="2" style="padding:7px 10px;">TOTALS</td>
                                <td style="padding:7px 10px;text-align:center;">${(entry.subjects||[]).reduce((s,sub)=>s+(sub.L||0),0)}</td>
                                <td style="padding:7px 10px;text-align:center;">${(entry.subjects||[]).reduce((s,sub)=>s+(sub.T||0),0)}</td>
                                <td style="padding:7px 10px;text-align:center;">${(entry.subjects||[]).reduce((s,sub)=>s+(sub.P||0),0)}</td>
                                <td style="padding:7px 10px;text-align:center;color:hsl(var(--success));">${(entry.subjects||[]).reduce((s,sub)=>s+(Number(sub.C)||0),0)}</td>
                                <td></td>
                            </tr></tfoot>
                        </table>
                    </div>
                </div>
            </div>
        `).join('')}`;
        lucide.createIcons();
    },

    _toggleEntry(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
    },

    // ── COMPLIANCE TAB ───────────────────────────────────────
    renderCompliance() {
        const container = document.getElementById('reg-compliance-container');
        if (!container) return;
        const schedule = DataStore.getSchedule();
        if (schedule.length === 0) {
            container.innerHTML = `<div class="card" style="text-align:center;padding:40px;border-radius:0;"><p style="color:hsl(var(--text-muted));">No timetable generated yet. Please generate a timetable first.</p><button class="btn btn-primary" onclick="app.switchView('generator')" style="margin-top:16px;"><i data-lucide="sparkles"></i> Go to Generator</button></div>`;
            lucide.createIcons(); return;
        }
        const results = this._runComplianceCheck();
        const pc = results.filter(r=>r.s==='pass').length;
        const wc = results.filter(r=>r.s==='warn').length;
        const fc = results.filter(r=>r.s==='fail').length;
        container.innerHTML = `
        <div class="card" style="margin:0;border-radius:0;border-bottom:none;">
            <div style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;">
                <h3 style="margin:0;">Compliance Validation Report</h3>
                <button class="btn btn-primary btn-sm" onclick="RegulationManager.renderCompliance()"><i data-lucide="refresh-cw" style="width:13px;height:13px;"></i> Re-run</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid hsl(var(--border-color));">
                <div style="padding:14px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.6rem;font-weight:700;color:hsl(var(--success));">${pc}</div><div style="font-size:0.72rem;color:hsl(var(--text-muted));">Passed</div></div>
                <div style="padding:14px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.6rem;font-weight:700;color:hsl(var(--warning));">${wc}</div><div style="font-size:0.72rem;color:hsl(var(--text-muted));">Warnings</div></div>
                <div style="padding:14px;text-align:center;"><div style="font-size:1.6rem;font-weight:700;color:hsl(var(--danger));">${fc}</div><div style="font-size:0.72rem;color:hsl(var(--text-muted));">Failed</div></div>
            </div>
        </div>
        <div>
        ${results.map(r=>{
            const cols={pass:'var(--success)',warn:'var(--warning)',fail:'var(--danger)'};
            const icons={pass:'check-circle-2',warn:'alert-triangle',fail:'x-circle'};
            const col=`hsl(${cols[r.s]})`;
            return `<div style="display:flex;align-items:flex-start;gap:12px;padding:11px 18px;border-bottom:1px solid hsl(var(--border-color));background:hsl(${cols[r.s]}/0.03);">
                <i data-lucide="${icons[r.s]}" style="width:16px;height:16px;color:${col};flex-shrink:0;margin-top:2px;"></i>
                <div style="flex:1;"><div style="font-weight:600;font-size:0.86rem;">${r.l}</div><div style="font-size:0.78rem;color:hsl(var(--text-secondary));margin-top:2px;">${r.d}</div></div>
                <span style="font-size:0.68rem;font-weight:700;padding:2px 8px;border-radius:20px;background:hsl(${cols[r.s]}/0.12);color:${col};white-space:nowrap;">${r.s.toUpperCase()}</span>
            </div>`;
        }).join('')}
        </div>`;
        lucide.createIcons();
    },

    _runComplianceCheck() {
        const results = [];
        const schedule = DataStore.getSchedule();
        const catalog = DataStore.getRegulationCatalog();
        const sections = DataStore.getSections();

        sections.forEach(sec => {
            const slots = schedule.filter(s => s.sectionId === sec.id && s.subjectCode !== 'FREE-LIB');
            const subHours = {};
            slots.forEach(s => { subHours[s.subjectCode] = (subHours[s.subjectCode]||0)+1; });
            const yearTag = sec.id.split('-')[1] || sec.id;
            const entries = catalog.filter(e => e.dept === sec.dept && e.year === yearTag);
            entries.forEach(entry => {
                (entry.subjects||[]).forEach(regSub => {
                    const scheduled = subHours[regSub.code] || 0;
                    const required = (regSub.L||0) + (regSub.T||0);
                    if (scheduled === 0)
                        results.push({s:'fail',l:`${sec.name}: ${regSub.code} MISSING`,d:`${entry.regulationCode} requires ${required} hrs/wk. 0 scheduled.`});
                    else if (scheduled < required)
                        results.push({s:'warn',l:`${sec.name}: ${regSub.code} under-scheduled`,d:`Required ${required}/wk · Scheduled ${scheduled}/wk · Deficit ${required-scheduled}hr.`});
                    else
                        results.push({s:'pass',l:`${sec.name}: ${regSub.code} OK`,d:`Required ${required}/wk · Scheduled ${scheduled}/wk ✓`});
                });
                const total = (entry.subjects||[]).reduce((s,sub)=>s+(Number(sub.C)||0),0);
                if (total > 26) results.push({s:'fail',l:`${entry.regulationCode} ${entry.dept} ${entry.year}/${entry.semester}: Credit overload`,d:`${total} credits > 26 limit.`});
                else if (total > 22) results.push({s:'warn',l:`${entry.regulationCode} ${entry.dept} ${entry.year}/${entry.semester}: High credit load`,d:`${total} credits (rec. max 22).`});
                else results.push({s:'pass',l:`${entry.regulationCode} ${entry.dept} ${entry.year}/${entry.semester}: Credits OK`,d:`Total ${total} credits.`});
            });
        });

        const daySubMap = {};
        schedule.filter(s=>s.subjectCode!=='FREE-LIB').forEach(slot=>{
            const k=`${slot.sectionId}_${slot.day}`;
            if(!daySubMap[k]) daySubMap[k]=new Set();
            daySubMap[k].add(slot.subjectCode);
        });
        let dailyOK = true;
        Object.entries(daySubMap).forEach(([key,subs])=>{
            if(subs.size>6){
                const [sec,day]=key.split('_');
                results.push({s:'warn',l:`${sec} ${day}: ${subs.size} subjects in one day`,d:'Recommended max is 6 unique subjects per day.'});
                dailyOK=false;
            }
        });
        if(dailyOK) results.push({s:'pass',l:'Daily subject count within limits',d:'No section has >6 unique subjects per day.'});
        if(results.length===0) results.push({s:'pass',l:'No regulation entries to validate',d:'Add catalog entries to enable detailed checks.'});
        return results;
    },

    // ── RULES TAB ───────────────────────────────────────────
    renderRules() {
        const container = document.getElementById('reg-rules-container');
        if (!container) return;
        const regs = DataStore.getRegulations();
        const rules = DataStore.getWorkloadRules();
        container.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0;">
            <div class="card" style="border-radius:0;border-right:none;">
                <div class="card-header"><h3><i data-lucide="scroll-text" style="width:16px;height:16px;vertical-align:-2px;margin-right:6px;"></i>Statutory Regulations</h3></div>
                <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Lecture Hours / Week</label><input type="number" id="reg-rules-maxlecture" class="select-input" value="${regs.maxLectureHoursPerWeek||24}" min="1" max="40" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Lab Hours / Week</label><input type="number" id="reg-rules-maxlab" class="select-input" value="${regs.maxLabHoursPerWeek||12}" min="1" max="20" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Min Backup Coverage (%)</label><input type="number" id="reg-rules-backup" class="select-input" value="${regs.minBackupCoverage||80}" min="0" max="100" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Min Attendance Required (%)</label><input type="number" id="reg-rules-attendance" class="select-input" value="${regs.minAttendancePct||75}" min="0" max="100" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:0.84rem;cursor:pointer;"><input type="checkbox" id="reg-rules-softviolations" ${regs.allowSoftViolations?'checked':''} style="width:15px;height:15px;"> Allow Soft Violations in Generator</label></div>
                    <div style="padding:10px 12px;border-radius:8px;background:hsl(var(--primary)/0.05);border-left:3px solid hsl(var(--primary));font-size:0.77rem;color:hsl(var(--text-secondary));">⚡ These values are enforced by the CSP generator. Changes apply on next generation.</div>
                    <button class="btn btn-primary" onclick="RegulationManager.saveRules()"><i data-lucide="save"></i> Save Regulations</button>
                </div>
            </div>
            <div class="card" style="border-radius:0;">
                <div class="card-header"><h3><i data-lucide="gauge" style="width:16px;height:16px;vertical-align:-2px;margin-right:6px;"></i>Workload Rules</h3></div>
                <div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Hours / Day (per staff)</label><input type="number" id="wr-maxday" class="select-input" value="${rules.maxHoursPerDay||5}" min="1" max="12" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Hours / Week (per staff)</label><input type="number" id="wr-maxweek" class="select-input" value="${rules.maxHoursPerWeek||24}" min="1" max="40" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Consecutive Classes</label><input type="number" id="wr-maxconsec" class="select-input" value="${rules.maxConsecutive||3}" min="1" max="8" style="width:100%;margin-top:4px;"></div>
                    <div class="form-group" style="margin:0;"><label style="font-weight:600;font-size:0.84rem;">Max Lab Hours / Week (per staff)</label><input type="number" id="wr-maxlab" class="select-input" value="${rules.maxLabHours||8}" min="1" max="20" style="width:100%;margin-top:4px;"></div>
                    <div style="padding:10px 12px;border-radius:8px;background:hsl(var(--success)/0.05);border-left:3px solid hsl(var(--success));font-size:0.77rem;color:hsl(var(--text-secondary));">These workload rules control per-staff limits. Statutory regulations (left panel) are also merged during generation.</div>
                    <button class="btn btn-secondary" onclick="RegulationManager.saveWorkloadRules()"><i data-lucide="save"></i> Save Workload Rules</button>
                </div>
            </div>
        </div>`;
        lucide.createIcons();
    },

    saveRules() {
        DataStore.saveRegulations({
            maxLectureHoursPerWeek: parseInt(document.getElementById('reg-rules-maxlecture').value)||24,
            maxLabHoursPerWeek: parseInt(document.getElementById('reg-rules-maxlab').value)||12,
            minBackupCoverage: parseInt(document.getElementById('reg-rules-backup').value)||80,
            minAttendancePct: parseInt(document.getElementById('reg-rules-attendance').value)||75,
            allowSoftViolations: document.getElementById('reg-rules-softviolations').checked,
            departmentOverrides:{}
        });
        app.showToast('Regulations saved. Enforced on next timetable generation.', 'success');
    },

    saveWorkloadRules() {
        DataStore.saveWorkloadRules({
            maxHoursPerDay: parseInt(document.getElementById('wr-maxday').value)||5,
            maxHoursPerWeek: parseInt(document.getElementById('wr-maxweek').value)||24,
            maxConsecutive: parseInt(document.getElementById('wr-maxconsec').value)||3,
            maxLabHours: parseInt(document.getElementById('wr-maxlab').value)||8,
            minBreakMinutes:20, preferredFree:'No Preference', allowSoftViolation:false
        });
        app.showToast('Workload rules saved.', 'success');
    },

    // ── CONFLICTS TAB ────────────────────────────────────────
    renderConflicts() {
        const container = document.getElementById('reg-conflicts-container');
        if (!container) return;
        const schedule = DataStore.getSchedule();
        const staff = DataStore.getStaff();
        const rules = DataStore.getWorkloadRules();
        if (schedule.length === 0) {
            container.innerHTML = `<div class="card" style="text-align:center;padding:40px;border-radius:0;"><p style="color:hsl(var(--text-muted));">Generate a timetable first to run conflict detection.</p></div>`;
            return;
        }
        const conflicts = this._detectConflicts(schedule, staff, rules);
        const errCount = conflicts.filter(c=>c.sev==='error').length;
        const warnCount = conflicts.filter(c=>c.sev==='warn').length;
        container.innerHTML = `
        <div class="card" style="margin:0;border-radius:0;border-bottom:none;">
            <div style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div style="display:flex;align-items:center;gap:10px;">
                    <h3 style="margin:0;">Conflict Detection Report</h3>
                    <span style="font-size:0.72rem;padding:3px 10px;border-radius:20px;font-weight:700;background:${errCount>0?'hsl(var(--danger)/0.1)':'hsl(var(--success)/0.1)'};color:${errCount>0?'hsl(var(--danger))':'hsl(var(--success))'};">${errCount===0?'✓ No Hard Conflicts':`${errCount} Hard Conflict(s)`}</span>
                </div>
                <button class="btn btn-primary btn-sm" onclick="RegulationManager.renderConflicts()"><i data-lucide="refresh-cw" style="width:13px;height:13px;"></i> Re-scan</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));border-top:1px solid hsl(var(--border-color));">
                <div style="padding:12px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.4rem;font-weight:700;color:hsl(var(--danger));">${conflicts.filter(c=>c.t==='teacher_double').length}</div><div style="font-size:0.7rem;color:hsl(var(--text-muted));">Teacher Double-booking</div></div>
                <div style="padding:12px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.4rem;font-weight:700;color:hsl(var(--danger));">${conflicts.filter(c=>c.t==='room_double').length}</div><div style="font-size:0.7rem;color:hsl(var(--text-muted));">Room Double-booking</div></div>
                <div style="padding:12px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.4rem;font-weight:700;color:hsl(var(--warning));">${conflicts.filter(c=>c.t==='overload').length}</div><div style="font-size:0.7rem;color:hsl(var(--text-muted));">Staff Overloads</div></div>
                <div style="padding:12px;text-align:center;border-right:1px solid hsl(var(--border-color));"><div style="font-size:1.4rem;font-weight:700;color:hsl(var(--warning));">${conflicts.filter(c=>c.t==='no_backup').length}</div><div style="font-size:0.7rem;color:hsl(var(--text-muted));">No Backup</div></div>
                <div style="padding:12px;text-align:center;"><div style="font-size:1.4rem;font-weight:700;color:hsl(var(--text-secondary));">${schedule.length}</div><div style="font-size:0.7rem;color:hsl(var(--text-muted));">Slots Checked</div></div>
            </div>
        </div>
        ${conflicts.length===0?`<div class="card" style="text-align:center;padding:32px;border-radius:0;border-top:none;"><i data-lucide="shield-check" style="width:32px;height:32px;color:hsl(var(--success));margin-bottom:10px;"></i><p style="color:hsl(var(--success));font-weight:600;">No conflicts detected. All ${schedule.length} slots are clean.</p></div>`
        : conflicts.map((c,i)=>{
            const col=c.sev==='error'?'var(--danger)':'var(--warning)';
            return `<div style="display:flex;align-items:flex-start;gap:12px;padding:11px 18px;border-bottom:1px solid hsl(var(--border-color));background:hsl(${col}/0.03);">
                <span style="font-size:0.68rem;font-weight:700;color:hsl(${col});min-width:30px;">#${i+1}</span>
                <i data-lucide="${c.sev==='error'?'x-circle':'alert-triangle'}" style="width:15px;height:15px;color:hsl(${col});flex-shrink:0;margin-top:2px;"></i>
                <div style="flex:1;"><div style="font-weight:600;font-size:0.86rem;">${c.m}</div><div style="font-size:0.77rem;color:hsl(var(--text-secondary));margin-top:2px;">${c.d}</div></div>
                <span style="font-size:0.68rem;font-weight:700;padding:2px 8px;border-radius:20px;background:hsl(${col}/0.12);color:hsl(${col});">${c.sev.toUpperCase()}</span>
            </div>`;
        }).join('')}`;
        lucide.createIcons();
    },

    _detectConflicts(schedule, staff, rules) {
        const conflicts = [];
        // Teacher double-bookings
        const tMap = {};
        schedule.filter(s=>s.subjectCode!=='FREE-LIB').forEach(slot=>{
            const k=`${slot.currentTeacherId}_${slot.day}_${slot.period}`;
            if(!tMap[k]) tMap[k]=[];
            tMap[k].push(slot);
        });
        Object.entries(tMap).forEach(([k,slots])=>{
            if(slots.length>1){
                const [tid,day,period]=k.split('_');
                const t=staff.find(s=>s.id===tid);
                conflicts.push({t:'teacher_double',sev:'error',m:`Double-booked: ${t?t.name:tid}`,d:`${day} Period ${parseInt(period)+1} — Sections: ${slots.map(s=>s.sectionId).join(' & ')}`});
            }
        });
        // Room double-bookings
        const rMap = {};
        schedule.filter(s=>s.subjectCode!=='FREE-LIB'&&s.roomName).forEach(slot=>{
            const k=`${slot.roomName}_${slot.day}_${slot.period}`;
            if(!rMap[k]) rMap[k]=[];
            rMap[k].push(slot);
        });
        Object.entries(rMap).forEach(([k,slots])=>{
            if(slots.length>1){
                const [room,day,period]=k.split('_');
                conflicts.push({t:'room_double',sev:'error',m:`Room double-booked: ${room}`,d:`${day} Period ${parseInt(period)+1} — ${slots.map(s=>`${s.sectionId}/${s.subjectCode}`).join(' & ')}`});
            }
        });
        // Staff overloads
        const hrs={};
        schedule.filter(s=>s.subjectCode!=='FREE-LIB').forEach(s=>{hrs[s.currentTeacherId]=(hrs[s.currentTeacherId]||0)+1;});
        Object.entries(hrs).forEach(([tid,h])=>{
            const t=staff.find(s=>s.id===tid);
            const lim=(t&&t.maxHoursPerWeek)||(rules&&rules.maxHoursPerWeek)||24;
            if(h>lim) conflicts.push({t:'overload',sev:'warn',m:`Overloaded: ${t?t.name:tid}`,d:`${h} hrs/wk assigned (max: ${lim}).`});
        });
        // No backup
        const noBackup=schedule.filter(s=>s.subjectCode!=='FREE-LIB'&&!s.backupTeacherId);
        noBackup.slice(0,8).forEach(slot=>{
            const t=staff.find(s=>s.id===slot.currentTeacherId);
            conflicts.push({t:'no_backup',sev:'warn',m:`No backup: ${slot.sectionId}/${slot.subjectCode}`,d:`${slot.day} Period ${slot.period+1} — Primary: ${t?t.name:slot.currentTeacherId}`});
        });
        if(noBackup.length>8) conflicts.push({t:'no_backup',sev:'warn',m:`+${noBackup.length-8} more slots without backup`,d:'Re-generate the timetable to auto-assign backup teachers.'});
        return conflicts;
    },

    // ── ENTRY MODAL ──────────────────────────────────────────
    openEntryModal(entryId=null) {
        const catalog = DataStore.getRegulationCatalog();
        const entry = entryId ? catalog.find(e=>e.id===entryId) : null;
        const depts = DataStore.getDepartments();
        document.getElementById('reg-entry-title').textContent = entry ? 'Edit Regulation Entry' : 'Add Regulation Entry';
        document.getElementById('reg-entry-id').value = entry ? entry.id : '';
        document.getElementById('reg-entry-code').value = entry ? entry.regulationCode : 'R2021';
        document.getElementById('reg-entry-year').value = entry ? entry.year : 'Y1';
        document.getElementById('reg-entry-semester').value = entry ? entry.semester : 'S1';
        const deptSel = document.getElementById('reg-entry-dept');
        deptSel.innerHTML = depts.map(d=>`<option value="${d}">${d}</option>`).join('');
        if (entry) deptSel.value = entry.dept;
        this._currentSubjects = entry ? JSON.parse(JSON.stringify(entry.subjects||[])) : [{code:'',name:'',L:3,T:0,P:0,C:3}];
        this._renderSubjectRows();
        document.getElementById('reg-entry-modal').classList.add('active');
        lucide.createIcons();
    },

    _renderSubjectRows() {
        const tbody = document.getElementById('reg-subject-rows');
        if (!tbody) return;
        tbody.innerHTML = this._currentSubjects.map((sub,i)=>`
            <tr>
                <td style="padding:4px 6px;"><input type="text" class="select-input" value="${sub.code}" style="width:80px;font-size:0.79rem;" onchange="RegulationManager._currentSubjects[${i}].code=this.value.toUpperCase()"></td>
                <td style="padding:4px 6px;"><input type="text" class="select-input" value="${sub.name}" style="width:180px;font-size:0.79rem;" onchange="RegulationManager._currentSubjects[${i}].name=this.value"></td>
                <td style="padding:4px 6px;"><input type="number" class="select-input" value="${sub.L||0}" style="width:44px;text-align:center;font-size:0.79rem;" onchange="RegulationManager._currentSubjects[${i}].L=+this.value"></td>
                <td style="padding:4px 6px;"><input type="number" class="select-input" value="${sub.T||0}" style="width:44px;text-align:center;font-size:0.79rem;" onchange="RegulationManager._currentSubjects[${i}].T=+this.value"></td>
                <td style="padding:4px 6px;"><input type="number" class="select-input" value="${sub.P||0}" style="width:44px;text-align:center;font-size:0.79rem;" onchange="RegulationManager._currentSubjects[${i}].P=+this.value"></td>
                <td style="padding:4px 6px;"><input type="number" class="select-input" value="${sub.C||0}" style="width:44px;text-align:center;font-size:0.79rem;font-weight:700;" onchange="RegulationManager._currentSubjects[${i}].C=+this.value"></td>
                <td style="padding:4px 6px;"><button onclick="RegulationManager._removeSubjectRow(${i})" style="background:hsl(var(--danger)/0.1);color:hsl(var(--danger));border:none;border-radius:4px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">✕</button></td>
            </tr>
        `).join('');
    },

    addSubjectRow() {
        this._currentSubjects.push({code:'',name:'',L:3,T:0,P:0,C:3});
        this._renderSubjectRows();
    },

    _removeSubjectRow(index) {
        this._currentSubjects.splice(index,1);
        this._renderSubjectRows();
    },

    saveEntry() {
        const code = document.getElementById('reg-entry-code').value.trim().toUpperCase();
        const dept = document.getElementById('reg-entry-dept').value;
        const year = document.getElementById('reg-entry-year').value;
        const semester = document.getElementById('reg-entry-semester').value;
        const id = document.getElementById('reg-entry-id').value || `REG_${Date.now()}`;
        if (!code) { app.showToast('Regulation code required.','danger'); return; }
        const subs = this._currentSubjects.filter(s=>s.code&&s.name);
        if (!subs.length) { app.showToast('Add at least one subject.','danger'); return; }
        DataStore.addRegulationEntry({id,regulationCode:code,dept,year,semester,subjects:subs});
        app.showToast(`Entry saved: ${code} ${dept} ${year}/${semester}`,'success');
        this.closeEntryModal();
        this.renderCatalog();
    },

    closeEntryModal() { document.getElementById('reg-entry-modal').classList.remove('active'); },

    deleteEntry(id) {
        if (!confirm('Delete this regulation entry?')) return;
        DataStore.deleteRegulationEntry(id);
        app.showToast('Entry deleted.','success');
        this.renderCatalog();
    },

    resetToR2021() {
        if (!confirm('Add all pre-loaded R2021 data? Existing entries are preserved.')) return;
        const existing = DataStore.getRegulationCatalog();
        const existingIds = new Set(existing.map(e=>e.id));
        const toAdd = R2021_SEED_DATA.filter(e=>!existingIds.has(e.id));
        DataStore.saveRegulationCatalog([...existing,...toAdd]);
        app.showToast(`Loaded ${toAdd.length} new R2021 entries.`,'success');
        this.renderCatalog();
    },

    exportCatalog() {
        const blob = new Blob([JSON.stringify(DataStore.getRegulationCatalog(),null,2)],{type:'application/json'});
        const a = Object.assign(document.createElement('a'),{href:URL.createObjectURL(blob),download:'regulation_catalog.json'});
        a.click(); URL.revokeObjectURL(a.href);
        app.showToast('Catalog exported.','success');
    }
};
