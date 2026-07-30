// ═══════════════════════════════════════════════════════════════
// EXTENSIONS.JS — Advanced Timetable & Faculty Management System
// Features 1-11: Templates, Workload Rules, Preferences,
// Substitution, Backup Faculty, Profiles, Versioning,
// Dynamic CSP, Imports, Preview, Audit Logs
// ═══════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────
// FEATURE 1 & 2 & 6: Timetable Settings Controller
// ─────────────────────────────────────────────────────────────
const TimetableSettings = {
    currentTab: 'templates',
    editingTemplateId: null,
    dragSrcIndex: null,

    init() {
        this.renderTabNav();
        this.switchTab('templates');
    },

    renderTabNav() {
        const nav = document.getElementById('tt-settings-tabnav');
        if (!nav) return;
        const tabs = [
            { id: 'templates', icon: 'layout-template', label: 'Timetable Templates' },
            { id: 'workload', icon: 'gauge', label: 'Faculty Workload Rules' },
            { id: 'profiles', icon: 'layers', label: 'Rule Profiles' },
            { id: 'depts', icon: 'briefcase', label: 'Departments & Sections' }
        ];
        nav.innerHTML = tabs.map(t => `
            <button class="ext-tab-btn ${this.currentTab === t.id ? 'active' : ''}" 
                    onclick="TimetableSettings.switchTab('${t.id}')" id="ts-tab-${t.id}">
                <i data-lucide="${t.icon}"></i> ${t.label}
            </button>
        `).join('');
        lucide.createIcons();
    },

    switchTab(tab) {
        this.currentTab = tab;
        document.querySelectorAll('.ext-tab-btn').forEach(b => b.classList.remove('active'));
        const btn = document.getElementById(`ts-tab-${tab}`);
        if (btn) btn.classList.add('active');

        const contentEl = document.getElementById('tt-settings-content');
        if (!contentEl) return;

        if (tab === 'templates') this.renderTemplatesList(contentEl);
        else if (tab === 'workload') this.renderWorkloadRules(contentEl);
        else if (tab === 'profiles') this.renderRuleProfiles(contentEl);
        else if (tab === 'depts') this.renderDeptSections(contentEl);
        lucide.createIcons();
    },

    // ── Templates List ──
    renderTemplatesList(container) {
        const templates = DataStore.getTimetableTemplates();
        container.innerHTML = `
            <div class="ext-toolbar">
                <h4>Timetable Templates</h4>
                <button class="btn btn-primary btn-sm" onclick="TimetableSettings.openTemplateEditor()">
                    <i data-lucide="plus"></i> New Template
                </button>
            </div>
            <div class="ext-cards-grid">
                ${templates.map(tpl => `
                    <div class="ext-card ${tpl.isDefault ? 'ext-card-active' : ''}">
                        <div class="ext-card-header">
                            <span class="ext-card-title">${tpl.name}</span>
                            ${tpl.isDefault ? '<span class="badge-success-sm">Default</span>' : ''}
                        </div>
                        <div class="ext-card-meta">
                            <span><i data-lucide="calendar-days"></i> ${tpl.workingDays.length} days/week</span>
                            <span><i data-lucide="clock"></i> ${tpl.periods.filter(p => !p.isBreak).length} periods</span>
                            <span><i data-lucide="coffee"></i> ${tpl.periods.filter(p => p.isBreak).length} breaks</span>
                        </div>
                        <div class="ext-card-meta" style="margin-top:6px;">
                            <span><i data-lucide="calendar"></i> From: ${tpl.effectiveDate}</span>
                            <span><i data-lucide="git-branch"></i> ${tpl.semesterMappings ? tpl.semesterMappings.length : 0} mappings</span>
                        </div>
                        <div class="ext-card-actions">
                            <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.openTemplateEditor('${tpl.id}')">
                                <i data-lucide="edit-2"></i> Edit
                            </button>
                            ${!tpl.isDefault ? `
                            <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.setDefault('${tpl.id}')">
                                <i data-lucide="check-circle"></i> Set Default
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="TimetableSettings.deleteTemplate('${tpl.id}')">
                                <i data-lucide="trash-2"></i>
                            </button>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        lucide.createIcons();
    },

    setDefault(templateId) {
        const templates = DataStore.getTimetableTemplates();
        templates.forEach(t => t.isDefault = t.id === templateId);
        DataStore.saveTimetableTemplates(templates);
        DataStore.addAuditLog('Template Set Default', { templateId });
        app.showToast('Default template updated.', 'success');
        this.switchTab('templates');
    },

    deleteTemplate(templateId) {
        if (!confirm('Delete this template?')) return;
        let templates = DataStore.getTimetableTemplates();
        templates = templates.filter(t => t.id !== templateId);
        DataStore.saveTimetableTemplates(templates);
        DataStore.addAuditLog('Template Deleted', { templateId });
        app.showToast('Template deleted.', 'success');
        this.switchTab('templates');
    },

    openTemplateEditor(templateId = null) {
        this.editingTemplateId = templateId;
        const templates = DataStore.getTimetableTemplates();
        const tpl = templateId ? templates.find(t => t.id === templateId) : {
            id: `TPL_${Date.now()}`,
            name: '',
            workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday'],
            periods: [
                { id: `P_${Date.now()}`, label: 'Period 1', startTime: '08:40', endTime: '09:30', isBreak: false }
            ],
            semesterMappings: [],
            effectiveDate: new Date().toISOString().split('T')[0],
            isDefault: false
        };

        const container = document.getElementById('tt-settings-content');
        const allDays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
        const sections = DataStore.getSections();

        container.innerHTML = `
            <div class="ext-toolbar">
                <h4>${templateId ? 'Edit Template' : 'New Template'}</h4>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.switchTab('templates')">
                        <i data-lucide="arrow-left"></i> Back
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="TimetableSettings.saveTemplate()">
                        <i data-lucide="save"></i> Save Template
                    </button>
                </div>
            </div>

            <div class="ext-form-section">
                <div class="form-group">
                    <label>Template Name</label>
                    <input type="text" class="select-input" id="tpl-name" value="${tpl.name}" placeholder="e.g. First Year Schedule">
                </div>
                <div class="form-group">
                    <label>Effective From Date</label>
                    <input type="date" class="select-input" id="tpl-date" value="${tpl.effectiveDate}">
                </div>
                <div class="form-group">
                    <label>Total Number of Working Days (Target for Schedule)</label>
                    <input type="number" class="select-input" id="tpl-target-days" value="${tpl.targetWorkingDays || 90}" placeholder="e.g. 90">
                </div>

                <div class="form-group">
                    <label>Working Days</label>
                    <div class="ext-days-grid">
                        ${allDays.map(day => `
                            <label class="ext-day-check ${tpl.workingDays.includes(day) ? 'active' : ''}">
                                <input type="checkbox" name="tpl-days" value="${day}" ${tpl.workingDays.includes(day) ? 'checked' : ''}
                                    onchange="this.closest('.ext-day-check').classList.toggle('active', this.checked)">
                                ${day.slice(0,3)}
                            </label>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="ext-form-section">
                <div class="ext-toolbar" style="margin-bottom:12px;">
                    <h5>Period Configuration</h5>
                    <div style="display:flex;gap:8px;">
                        <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.addPeriod(false)">
                            <i data-lucide="plus"></i> Add Period
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.addPeriod(true)">
                            <i data-lucide="coffee"></i> Add Break
                        </button>
                    </div>
                </div>
                <div id="tpl-periods-list" class="ext-periods-list">
                    ${tpl.periods.map((p, i) => this._periodRow(p, i)).join('')}
                </div>
            </div>

            <div class="ext-form-section">
                <h5>Semester Mapping</h5>
                <p style="font-size:0.8rem;color:hsl(var(--text-muted));margin-bottom:12px;">Assign this template to specific sections. Sections not mapped will use the Default template.</p>
                <div id="tpl-mappings">
                    ${this._renderMappings(tpl, sections)}
                </div>
                <button class="btn btn-sm btn-secondary" onclick="TimetableSettings.addMapping()" style="margin-top:8px;">
                    <i data-lucide="plus"></i> Add Mapping
                </button>
            </div>
        `;
        // Store current editing template in window for period ops
        window._editingTemplate = JSON.parse(JSON.stringify(tpl));
        this._initDragDrop();
        lucide.createIcons();
    },

    _periodRow(period, index) {
        const dur = this._calcDuration(period.startTime, period.endTime);
        return `
            <div class="ext-period-row ${period.isBreak ? 'ext-period-break' : ''}" 
                 data-index="${index}" draggable="true"
                 ondragstart="TimetableSettings._onDragStart(event, ${index})"
                 ondragover="TimetableSettings._onDragOver(event)"
                 ondrop="TimetableSettings._onDrop(event, ${index})">
                <div class="ext-period-drag"><i data-lucide="grip-vertical"></i></div>
                <div class="ext-period-fields">
                    <input type="text" class="select-input ext-period-label" 
                           value="${period.label}" placeholder="Period Name"
                           onchange="TimetableSettings._updatePeriod(${index}, 'label', this.value)">
                    <input type="time" class="select-input ext-period-time" 
                           value="${period.startTime}"
                           onchange="TimetableSettings._updatePeriod(${index}, 'startTime', this.value)">
                    <span style="color:hsl(var(--text-muted));font-size:0.8rem;">to</span>
                    <input type="time" class="select-input ext-period-time" 
                           value="${period.endTime}"
                           onchange="TimetableSettings._updatePeriod(${index}, 'endTime', this.value)">
                    <span class="ext-period-dur">${dur}</span>
                    ${period.isBreak ? '<span class="badge-warning-sm">Break</span>' : ''}
                </div>
                <button class="btn btn-sm btn-danger" onclick="TimetableSettings.removePeriod(${index})" style="padding:4px 8px;">
                    <i data-lucide="x"></i>
                </button>
            </div>
        `;
    },

    _calcDuration(start, end) {
        try {
            const [sh, sm] = start.split(':').map(Number);
            const [eh, em] = end.split(':').map(Number);
            const diff = (eh * 60 + em) - (sh * 60 + sm);
            if (diff <= 0) return '';
            return `${diff}min`;
        } catch { return ''; }
    },

    _updatePeriod(index, field, value) {
        if (!window._editingTemplate) return;
        window._editingTemplate.periods[index][field] = value;
        // Recalculate duration display
        const row = document.querySelectorAll('.ext-period-row')[index];
        if (row) {
            const p = window._editingTemplate.periods[index];
            const durEl = row.querySelector('.ext-period-dur');
            if (durEl) durEl.textContent = this._calcDuration(p.startTime, p.endTime);
        }
    },

    addPeriod(isBreak) {
        if (!window._editingTemplate) return;
        const periods = window._editingTemplate.periods;
        const lastPeriod = periods[periods.length - 1];
        const newStart = lastPeriod ? lastPeriod.endTime : '08:00';
        const [h, m] = newStart.split(':').map(Number);
        const endMin = h * 60 + m + (isBreak ? 15 : 50);
        const newEnd = `${String(Math.floor(endMin/60)).padStart(2,'0')}:${String(endMin%60).padStart(2,'0')}`;
        periods.push({
            id: `P_${Date.now()}`,
            label: isBreak ? 'Break' : `Period ${periods.filter(p => !p.isBreak).length + 1}`,
            startTime: newStart,
            endTime: newEnd,
            isBreak
        });
        const list = document.getElementById('tpl-periods-list');
        if (list) {
            list.innerHTML = window._editingTemplate.periods.map((p, i) => this._periodRow(p, i)).join('');
            lucide.createIcons();
        }
    },

    removePeriod(index) {
        if (!window._editingTemplate) return;
        window._editingTemplate.periods.splice(index, 1);
        const list = document.getElementById('tpl-periods-list');
        if (list) {
            list.innerHTML = window._editingTemplate.periods.map((p, i) => this._periodRow(p, i)).join('');
            lucide.createIcons();
        }
    },

    _initDragDrop() {
        // Drag events are attached inline via ondragstart/ondragover/ondrop
    },

    _onDragStart(e, index) {
        this.dragSrcIndex = index;
        e.dataTransfer.effectAllowed = 'move';
    },

    _onDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    },

    _onDrop(e, targetIndex) {
        e.preventDefault();
        if (this.dragSrcIndex === null || this.dragSrcIndex === targetIndex) return;
        const periods = window._editingTemplate.periods;
        const [moved] = periods.splice(this.dragSrcIndex, 1);
        periods.splice(targetIndex, 0, moved);
        this.dragSrcIndex = null;
        const list = document.getElementById('tpl-periods-list');
        if (list) {
            list.innerHTML = periods.map((p, i) => this._periodRow(p, i)).join('');
            lucide.createIcons();
        }
    },

    _renderMappings(tpl, sections) {
        const mappings = tpl.semesterMappings || [];
        if (mappings.length === 0) {
            return '<p id="no-mappings-msg" style="color:hsl(var(--text-muted));font-size:0.8rem;">No semester mappings yet.</p>';
        }
        return mappings.map((m, i) => `
            <div class="ext-mapping-row">
                <select class="select-input" onchange="TimetableSettings._updateMapping(${i}, 'sectionId', this.value)">
                    <option value="">-- Select Section --</option>
                    ${sections.map(s => `<option value="${s.id}" ${m.sectionId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
                </select>
                <button class="btn btn-sm btn-danger" onclick="TimetableSettings.removeMapping(${i})" style="padding:4px 8px;"><i data-lucide="x"></i></button>
            </div>
        `).join('');
    },

    addMapping() {
        if (!window._editingTemplate) return;
        window._editingTemplate.semesterMappings.push({ sectionId: '' });
        const container = document.getElementById('tpl-mappings');
        if (container) {
            const noMsg = document.getElementById('no-mappings-msg');
            if (noMsg) noMsg.remove();
            const sections = DataStore.getSections();
            const i = window._editingTemplate.semesterMappings.length - 1;
            const m = window._editingTemplate.semesterMappings[i];
            const row = document.createElement('div');
            row.className = 'ext-mapping-row';
            row.innerHTML = `
                <select class="select-input" onchange="TimetableSettings._updateMapping(${i}, 'sectionId', this.value)">
                    <option value="">-- Select Section --</option>
                    ${sections.map(s => `<option value="${s.id}" ${m.sectionId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
                </select>
                <button class="btn btn-sm btn-danger" onclick="TimetableSettings.removeMapping(${i})" style="padding:4px 8px;"><i data-lucide="x"></i></button>
            `;
            container.appendChild(row);
            lucide.createIcons();
        }
    },

    _updateMapping(index, field, value) {
        if (!window._editingTemplate) return;
        window._editingTemplate.semesterMappings[index][field] = value;
    },

    removeMapping(index) {
        if (!window._editingTemplate) return;
        window._editingTemplate.semesterMappings.splice(index, 1);
        const container = document.getElementById('tpl-mappings');
        if (container) {
            container.innerHTML = this._renderMappings(window._editingTemplate, DataStore.getSections());
            lucide.createIcons();
        }
    },

    saveTemplate() {
        if (!window._editingTemplate) return;
        const name = document.getElementById('tpl-name').value.trim();
        if (!name) { app.showToast('Template name is required.', 'error'); return; }

        window._editingTemplate.name = name;
        window._editingTemplate.effectiveDate = document.getElementById('tpl-date').value;
        window._editingTemplate.targetWorkingDays = parseInt(document.getElementById('tpl-target-days')?.value) || 90;
        window._editingTemplate.workingDays = Array.from(
            document.querySelectorAll('input[name="tpl-days"]:checked')
        ).map(cb => cb.value);

        if (window._editingTemplate.id === DataStore.getActiveTemplate()?.id) {
            const cfg = DataStore.getSemesterConfig();
            cfg.totalWorkingDaysOverride = window._editingTemplate.targetWorkingDays;
            DataStore.saveSemesterConfig(cfg);
        }

        const templates = DataStore.getTimetableTemplates();
        const idx = templates.findIndex(t => t.id === window._editingTemplate.id);
        if (idx !== -1) {
            const oldVal = JSON.stringify(templates[idx]);
            templates[idx] = window._editingTemplate;
            DataStore.addAuditLog('Template Edited', { templateId: window._editingTemplate.id, name }, oldVal, JSON.stringify(window._editingTemplate));
        } else {
            templates.push(window._editingTemplate);
            DataStore.addAuditLog('Template Created', { templateId: window._editingTemplate.id, name });
        }
        DataStore.saveTimetableTemplates(templates);
        app.showToast(`Template "${name}" saved successfully.`, 'success');
        window._editingTemplate = null;
        this.switchTab('templates');
    },

    // ── Workload Rules ──
    renderWorkloadRules(container) {
        const rules = DataStore.getWorkloadRules();
        container.innerHTML = `
            <div class="ext-toolbar"><h4>Faculty Workload Rules</h4></div>
            <div class="ext-form-section">
                <p style="font-size:0.85rem;color:hsl(var(--text-muted));margin-bottom:20px;">
                    These rules automatically become CSP constraints. The generator will never violate them unless "Allow Soft Violations" is enabled.
                </p>
                <div class="ext-rules-grid">
                    <div class="form-group">
                        <label>Max Teaching Hours / Day</label>
                        <select class="select-input" id="wr-maxDay">
                            ${[3,4,5,6,7].map(v=>`<option value="${v}" ${rules.maxHoursPerDay==v?'selected':''}>Maximum ${v} hours</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Max Teaching Hours / Week</label>
                        <select class="select-input" id="wr-maxWeek">
                            ${[16,20,24,28,30,32].map(v=>`<option value="${v}" ${rules.maxHoursPerWeek==v?'selected':''}>Maximum ${v} hours</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Max Consecutive Classes</label>
                        <select class="select-input" id="wr-maxCons">
                            ${[1,2,3,4,5].map(v=>`<option value="${v}" ${rules.maxConsecutive==v?'selected':''}>Max ${v} consecutive</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Minimum Break Between Classes (minutes)</label>
                        <select class="select-input" id="wr-minBreak">
                            ${[0,10,20,30,45].map(v=>`<option value="${v}" ${rules.minBreakMinutes==v?'selected':''}>Min ${v} minutes</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Max Lab Hours / Week</label>
                        <select class="select-input" id="wr-maxLab">
                            ${[4,6,8,10,12].map(v=>`<option value="${v}" ${rules.maxLabHours==v?'selected':''}>Max ${v} lab hours</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Preferred Free Period</label>
                        <select class="select-input" id="wr-preferFree">
                            ${['Morning','Afternoon','No Preference'].map(v=>`<option value="${v}" ${rules.preferredFree==v?'selected':''}>${v}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Max First-Hour Classes / Week</label>
                        <select class="select-input" id="wr-maxFirst">
                            ${[1,2,3,4,5].map(v=>`<option value="${v}" ${rules.maxFirstHourPerWeek==v?'selected':''}>Max ${v} per week</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Max Last-Hour Classes / Week</label>
                        <select class="select-input" id="wr-maxLast">
                            ${[1,2,3,4,5].map(v=>`<option value="${v}" ${rules.maxLastHourPerWeek==v?'selected':''}>Max ${v} per week</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div class="form-group" style="margin-top:8px;">
                    <label class="ext-toggle-label">
                        <input type="checkbox" id="wr-softViolation" ${rules.allowSoftViolation?'checked':''}>
                        <span>Allow Soft Constraint Violation (generator can exceed rules if needed)</span>
                    </label>
                </div>
                <div style="display:flex;justify-content:flex-end;margin-top:20px;">
                    <button class="btn btn-primary" onclick="TimetableSettings.saveWorkloadRules()">
                        <i data-lucide="save"></i> Save Workload Rules
                    </button>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    saveWorkloadRules() {
        const rules = {
            maxHoursPerDay: parseInt(document.getElementById('wr-maxDay').value),
            maxHoursPerWeek: parseInt(document.getElementById('wr-maxWeek').value),
            maxConsecutive: parseInt(document.getElementById('wr-maxCons').value),
            minBreakMinutes: parseInt(document.getElementById('wr-minBreak').value),
            maxLabHours: parseInt(document.getElementById('wr-maxLab').value),
            preferredFree: document.getElementById('wr-preferFree').value,
            maxFirstHourPerWeek: parseInt(document.getElementById('wr-maxFirst').value),
            maxLastHourPerWeek: parseInt(document.getElementById('wr-maxLast').value),
            allowSoftViolation: document.getElementById('wr-softViolation').checked
        };
        const old = DataStore.getWorkloadRules();
        DataStore.saveWorkloadRules(rules);
        DataStore.addAuditLog('Workload Rules Modified', {}, JSON.stringify(old), JSON.stringify(rules));
        app.showToast('Workload rules saved. Will apply at next generation.', 'success');
    },

    // ── Rule Profiles ──
    renderRuleProfiles(container) {
        const profiles = DataStore.getRuleProfiles();
        const active = DataStore.getActiveProfile();
        container.innerHTML = `
            <div class="ext-toolbar">
                <h4>Rule Profiles</h4>
                <button class="btn btn-primary btn-sm" onclick="TimetableSettings.addProfile()">
                    <i data-lucide="plus"></i> New Profile
                </button>
            </div>
            <p style="font-size:0.85rem;color:hsl(var(--text-muted));margin-bottom:16px;">
                Switch between different rule sets. The active profile's rules are used during generation.
            </p>
            <div class="ext-cards-grid">
                ${profiles.map(p => `
                    <div class="ext-card ${p.isActive ? 'ext-card-active' : ''}">
                        <div class="ext-card-header">
                            <span class="ext-card-title">${p.name}</span>
                            ${p.isActive ? '<span class="badge-success-sm">Active</span>' : ''}
                        </div>
                        <div class="ext-card-meta">
                            ${p.workloadRules ? `
                                <span><i data-lucide="clock"></i> ${p.workloadRules.maxHoursPerDay || '—'} hrs/day</span>
                                <span><i data-lucide="calendar"></i> ${p.workloadRules.maxHoursPerWeek || '—'} hrs/week</span>
                            ` : '<span style="color:hsl(var(--text-muted));">Uses global workload rules</span>'}
                        </div>
                        <div class="ext-card-actions">
                            ${!p.isActive ? `
                            <button class="btn btn-sm btn-primary" onclick="TimetableSettings.activateProfile('${p.id}')">
                                <i data-lucide="check-circle"></i> Activate
                            </button>` : ''}
                            ${!['PROF_NORMAL','PROF_EXAM','PROF_WORKSHOP','PROF_REDUCED','PROF_SUMMER'].includes(p.id) ? `
                            <button class="btn btn-sm btn-danger" onclick="TimetableSettings.deleteProfile('${p.id}')">
                                <i data-lucide="trash-2"></i>
                            </button>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        lucide.createIcons();
    },

    activateProfile(profileId) {
        DataStore.setActiveProfile(profileId);
        app.showToast('Profile activated. Will apply at next generation.', 'success');
        this.switchTab('profiles');
    },

    addProfile() {
        const name = prompt('Enter profile name:');
        if (!name) return;
        const profiles = DataStore.getRuleProfiles();
        profiles.push({
            id: `PROF_${Date.now()}`,
            name: name,
            isActive: false,
            workloadRules: null
        });
        DataStore.saveRuleProfiles(profiles);
        app.showToast(`Profile "${name}" created.`, 'success');
        this.switchTab('profiles');
    },

    deleteProfile(profileId) {
        if (!confirm('Delete this profile?')) return;
        let profiles = DataStore.getRuleProfiles();
        profiles = profiles.filter(p => p.id !== profileId);
        DataStore.saveRuleProfiles(profiles);
        app.showToast('Profile deleted.', 'success');
        this.switchTab('profiles');
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 3: Faculty Preferences
// ─────────────────────────────────────────────────────────────
const FacultyPreferences = {
    currentStaffId: null,
    DAYS: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
    SLOTS: ['P1','P2','P3','P4','P5','P6','P7','P8'],
    SLOT_LABELS: ['Period 1','Period 2','Period 3','Period 4','Period 5','Period 6','Period 7','Period 8'],
    SLOT_STATES: ['Available','Preferred','Unavailable','Avoid'],
    SLOT_COLORS: { Available: '', Preferred: 'pref-preferred', Unavailable: 'pref-unavailable', Avoid: 'pref-avoid' },

    init() {
        this.renderStaffList();
    },

    renderStaffList() {
        const container = document.getElementById('fp-staff-list');
        if (!container) return;
        const staff = DataStore.getStaff();
        if (staff.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));text-align:center;padding:20px;">No staff imported yet.</p>';
            return;
        }
        container.innerHTML = staff.map(s => `
            <div class="fp-staff-item ${this.currentStaffId === s.id ? 'active' : ''}" 
                 onclick="FacultyPreferences.selectStaff('${s.id}')">
                <div class="fp-staff-avatar">${s.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                <div>
                    <div style="font-weight:600;font-size:0.85rem;">${s.name}</div>
                    <div style="font-size:0.75rem;color:hsl(var(--text-muted));">${s.dept}</div>
                </div>
            </div>
        `).join('');
    },

    selectStaff(staffId) {
        this.currentStaffId = staffId;
        this.renderStaffList();
        this.renderPreferenceEditor();
    },

    renderPreferenceEditor() {
        const container = document.getElementById('fp-editor');
        if (!container || !this.currentStaffId) return;
        const staff = DataStore.getStaff().find(s => s.id === this.currentStaffId);
        if (!staff) return;
        const pref = DataStore.getFacultyPref(this.currentStaffId);
        const subjects = DataStore.getSubjects();

        container.innerHTML = `
            <div class="ext-toolbar" style="margin-bottom:16px;">
                <h4>${staff.name} — Preferences</h4>
                <button class="btn btn-primary btn-sm" onclick="FacultyPreferences.savePref()">
                    <i data-lucide="save"></i> Save Preferences
                </button>
            </div>

            <div class="ext-form-section">
                <div class="ext-rules-grid">
                    <div class="form-group">
                        <label>Preferred Working Hours</label>
                        <select class="select-input" id="fp-hours">
                            ${['Morning','Afternoon','Any'].map(v => `<option value="${v}" ${pref.preferredHours===v?'selected':''}>${v}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Preferred Subjects</label>
                        <div style="display:flex;flex-wrap:wrap;gap:8px;padding:8px;background:hsl(var(--bg-surface-elevated));border-radius:8px;max-height:120px;overflow-y:auto;">
                            ${staff.subjects.map(code => {
                                const sub = subjects.find(s => s.code === code);
                                const isPref = pref.preferredSubjects.includes(code);
                                return `<label style="display:flex;align-items:center;gap:4px;font-size:0.8rem;">
                                    <input type="checkbox" name="fp-subj" value="${code}" ${isPref?'checked':''}>
                                    ${code}${sub ? ' - ' + sub.name : ''}
                                </label>`;
                            }).join('') || '<span style="color:hsl(var(--text-muted));font-size:0.8rem;">No subjects assigned</span>'}
                        </div>
                    </div>
                </div>
            </div>

            <div class="ext-form-section">
                <h5 style="margin-bottom:12px;">Weekly Availability Grid</h5>
                <p style="font-size:0.8rem;color:hsl(var(--text-muted));margin-bottom:12px;">
                    Click a cell to cycle: <span class="pref-legend pref-preferred">Preferred</span> → 
                    <span class="pref-legend pref-unavailable">Unavailable</span> → 
                    <span class="pref-legend pref-avoid">Avoid</span> → 
                    <span class="pref-legend">Available</span>
                </p>
                <div class="pref-grid-wrapper">
                    <table class="pref-grid">
                        <thead>
                            <tr>
                                <th></th>
                                ${this.SLOTS.map((s,i) => `<th>${this.SLOT_LABELS[i]}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${this.DAYS.map(day => `
                                <tr>
                                    <td class="pref-day-label">${day}</td>
                                    ${this.SLOTS.map(slot => {
                                        const key = `${day}_${slot}`;
                                        const state = (pref.unavailableSlots || {})[key] || 'Available';
                                        return `<td class="pref-cell ${this.SLOT_COLORS[state]}" 
                                                    data-key="${key}" 
                                                    onclick="FacultyPreferences.toggleCell(this)"
                                                    title="${day} ${slot}: ${state}">${state === 'Available' ? '' : state[0]}</td>`;
                                    }).join('')}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    toggleCell(cell) {
        const states = this.SLOT_STATES;
        const colors = this.SLOT_COLORS;
        // Find current state
        let currentIdx = 0;
        for (let i = 0; i < states.length; i++) {
            if (cell.classList.contains(colors[states[i]])) {
                currentIdx = i;
                break;
            }
        }
        const nextIdx = (currentIdx + 1) % states.length;
        const nextState = states[nextIdx];

        // Remove all state classes
        Object.values(colors).forEach(cls => { if (cls) cell.classList.remove(cls); });
        if (colors[nextState]) cell.classList.add(colors[nextState]);
        cell.textContent = nextState === 'Available' ? '' : nextState[0];
        cell.title = `${cell.dataset.key}: ${nextState}`;
    },

    savePref() {
        if (!this.currentStaffId) return;
        const unavailableSlots = {};
        document.querySelectorAll('.pref-cell').forEach(cell => {
            const key = cell.dataset.key;
            let state = 'Available';
            this.SLOT_STATES.forEach(s => {
                if (this.SLOT_COLORS[s] && cell.classList.contains(this.SLOT_COLORS[s])) state = s;
            });
            if (state !== 'Available') unavailableSlots[key] = state;
        });

        const preferredSubjects = Array.from(document.querySelectorAll('input[name="fp-subj"]:checked')).map(cb => cb.value);
        const preferredHours = document.getElementById('fp-hours').value;

        const pref = {
            staffId: this.currentStaffId,
            preferredHours,
            unavailableSlots,
            preferredSubjects
        };
        DataStore.saveFacultyPref(this.currentStaffId, pref);
        DataStore.addAuditLog('Faculty Preferences Updated', { staffId: this.currentStaffId });
        app.showToast('Preferences saved successfully.', 'success');
    },

    // ── Departments & Sections Tab ──
    renderDeptSections(container) {
        const depts = DataStore.getDepartments();
        const sections = DataStore.getSections();

        container.innerHTML = `
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
                <!-- Departments List -->
                <div class="card" style="box-shadow:none; border:1px solid hsl(var(--border-color));">
                    <div class="card-header" style="background:hsl(var(--bg-surface-elevated));">
                        <h4>Departments</h4>
                    </div>
                    <div style="padding:16px;">
                        <div style="display:flex; gap:8px; margin-bottom:16px;">
                            <input type="text" id="new-dept-name" class="select-input" placeholder="New Department Name" style="flex:1;">
                            <button class="btn btn-sm btn-primary" onclick="TimetableSettings.addDepartment()">Add</button>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px; max-height:400px; overflow-y:auto;">
                            ${depts.map(d => `
                                <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:hsl(var(--bg-base)); border:1px solid hsl(var(--border-color)); border-radius:var(--radius-sm);">
                                    <strong>${d}</strong>
                                    <button class="btn btn-sm btn-danger" onclick="TimetableSettings.removeDepartment('${d}')" style="padding:4px 8px;">
                                        <i data-lucide="trash-2"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- Sections List -->
                <div class="card" style="box-shadow:none; border:1px solid hsl(var(--border-color));">
                    <div class="card-header" style="background:hsl(var(--bg-surface-elevated));">
                        <h4>Sections / Years</h4>
                    </div>
                    <div style="padding:16px;">
                        <div style="display:flex; gap:8px; margin-bottom:8px;">
                            <input type="text" id="new-sec-id" class="select-input" placeholder="ID (e.g. CSE-Y1)" style="flex:1;">
                            <input type="text" id="new-sec-name" class="select-input" placeholder="Name" style="flex:1;">
                        </div>
                        <div style="display:flex; gap:8px; margin-bottom:16px;">
                            <select id="new-sec-dept" class="select-input" style="flex:1;">
                                <option value="">Select Department</option>
                                ${depts.map(d => `<option value="${d}">${d}</option>`).join('')}
                            </select>
                            <button class="btn btn-sm btn-primary" onclick="TimetableSettings.addSection()">Add</button>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px; max-height:360px; overflow-y:auto;">
                            ${sections.map(s => `
                                <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:hsl(var(--bg-base)); border:1px solid hsl(var(--border-color)); border-radius:var(--radius-sm);">
                                    <div>
                                        <strong>${s.id}</strong> - ${s.name}
                                        <div style="font-size:0.75rem; color:hsl(var(--text-muted));">${s.dept}</div>
                                    </div>
                                    <button class="btn btn-sm btn-danger" onclick="TimetableSettings.removeSection('${s.id}')" style="padding:4px 8px;">
                                        <i data-lucide="trash-2"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    addDepartment() {
        const input = document.getElementById('new-dept-name');
        const name = input.value.trim();
        if (!name) return app.showToast('Department name is required', 'error');
        
        let depts = DataStore.getDepartments();
        if (depts.includes(name)) return app.showToast('Department already exists', 'error');
        
        depts.push(name);
        depts.sort();
        DataStore.saveDepartments(depts);
        
        input.value = '';
        if (app.currentPanel === 'departments') {
            this.renderDeptSections(document.getElementById('departments-main-container'));
        } else {
            this.switchTab('depts');
        }
        app.showToast('Department added.', 'success');
    },

    removeDepartment(name) {
        if (!confirm(`Delete department "${name}"? This won't remove associated staff/sections, but it won't appear in lists.`)) return;
        let depts = DataStore.getDepartments();
        depts = depts.filter(d => d !== name);
        DataStore.saveDepartments(depts);
        
        if (app.currentPanel === 'departments') {
            this.renderDeptSections(document.getElementById('departments-main-container'));
        } else {
            this.switchTab('depts');
        }
        app.showToast('Department removed.', 'success');
    },

    addSection() {
        const id = document.getElementById('new-sec-id').value.trim();
        const name = document.getElementById('new-sec-name').value.trim();
        const dept = document.getElementById('new-sec-dept').value;
        
        if (!id || !name || !dept) return app.showToast('ID, Name, and Department are required', 'error');
        
        let sections = DataStore.getSections();
        if (sections.some(s => s.id === id)) return app.showToast('Section ID already exists', 'error');
        
        sections.push({ id, name, dept });
        DataStore.saveSections(sections);
        
        if (app.currentPanel === 'departments') {
            this.renderDeptSections(document.getElementById('departments-main-container'));
        } else {
            this.switchTab('depts');
        }
        app.showToast('Section added.', 'success');
    },

    removeSection(id) {
        if (!confirm(`Delete section "${id}"? It might break timetables referencing it.`)) return;
        let sections = DataStore.getSections();
        sections = sections.filter(s => s.id !== id);
        DataStore.saveSections(sections);
        
        if (app.currentPanel === 'departments') {
            this.renderDeptSections(document.getElementById('departments-main-container'));
        } else {
            this.switchTab('depts');
        }
        app.showToast('Section removed.', 'success');
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 4 & 5: Faculty Substitution Management
// ─────────────────────────────────────────────────────────────
const SubstitutionManager = {
    selectedDate: null,
    selectedFaculty: null,
    leaveType: 'Sick Leave',
    isFullDay: true,
    customStart: null,
    customEnd: null,

    init() {
        const dateEl = document.getElementById('sub-date');
        if (dateEl) {
            dateEl.value = new Date().toISOString().split('T')[0];
            this.selectedDate = dateEl.value;
        }
        this.renderFacultyList();
        this.bindEvents();
    },

    bindEvents() {
        const dateEl = document.getElementById('sub-date');
        if (dateEl) dateEl.addEventListener('change', () => {
            this.selectedDate = dateEl.value;
            this.renderAffectedClasses();
        });

        const searchEl = document.getElementById('sub-search');
        if (searchEl) searchEl.addEventListener('input', () => this.renderFacultyList(searchEl.value));

        document.getElementById('sub-dept-filter')?.addEventListener('change', () => {
            this.renderFacultyList(document.getElementById('sub-search')?.value || '');
        });
    },

    renderFacultyList(search = '') {
        const container = document.getElementById('sub-faculty-list');
        if (!container) return;
        let staff = DataStore.getStaff();
        const deptFilter = document.getElementById('sub-dept-filter')?.value || '';
        if (deptFilter) staff = staff.filter(s => s.dept === deptFilter);
        if (search) staff = staff.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

        container.innerHTML = staff.map(s => `
            <label class="sub-faculty-item ${this.selectedFaculty === s.id ? 'selected' : ''}">
                <input type="checkbox" name="sub-faculty" value="${s.id}" 
                       ${this.selectedFaculty === s.id ? 'checked' : ''}
                       onchange="SubstitutionManager.selectFaculty('${s.id}', this.checked)">
                <div class="sub-faculty-info">
                    <span class="sub-faculty-name">${s.name}</span>
                    <span class="sub-faculty-dept">${s.dept}</span>
                </div>
                ${s.attendanceStatus === 'Absent' ? '<span class="badge-danger-sm">Absent</span>' : ''}
            </label>
        `).join('') || '<p style="color:hsl(var(--text-muted));text-align:center;padding:20px;">No staff found.</p>';
    },

    selectFaculty(staffId, checked) {
        if (checked) {
            // Uncheck others
            document.querySelectorAll('input[name="sub-faculty"]').forEach(cb => {
                if (cb.value !== staffId) cb.checked = false;
            });
            this.selectedFaculty = staffId;
        } else {
            this.selectedFaculty = null;
        }
        // Re-render to update selection state
        document.querySelectorAll('.sub-faculty-item').forEach(item => {
            const cb = item.querySelector('input[name="sub-faculty"]');
            item.classList.toggle('selected', cb && cb.checked);
        });
        this.renderAffectedClasses();
    },

    _getDayOfWeek(dateStr) {
        if (!dateStr) return null;
        const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        const normalDay = days[new Date(dateStr + 'T00:00:00').getDay()];
        
        const holidays = typeof DataStore.getHolidays === 'function' ? DataStore.getHolidays() : [];
        const hol = holidays.find(h => h.date === dateStr);
        if (hol) {
            return { type: 'holiday', name: hol.name, day: normalDay };
        }
        
        const compDays = typeof DataStore.getCompensatoryDays === 'function' ? DataStore.getCompensatoryDays() : [];
        const comp = compDays.find(c => c.date === dateStr);
        if (comp && comp.actAsDay) {
            return { type: 'compensatory', actAs: comp.actAsDay, originalDay: normalDay, reason: comp.reason };
        }
        
        return normalDay;
    },

    renderAffectedClasses() {
        const container = document.getElementById('sub-affected-container');
        if (!container) return;
        if (!this.selectedFaculty || !this.selectedDate) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));text-align:center;padding:30px;">Select a faculty member and date to view affected classes.</p>';
            return;
        }

        const staff = DataStore.getStaff().find(s => s.id === this.selectedFaculty);
        const schedule = DataStore.getSchedule();
        const dayInfo = this._getDayOfWeek(this.selectedDate);
        const subjects = DataStore.getSubjects();

        if (typeof dayInfo === 'object' && dayInfo.type === 'holiday') {
            container.innerHTML = `<div class="ext-card" style="text-align:center;padding:30px; border:1px solid hsl(var(--danger)); background:hsl(var(--danger-glow));">
                <i data-lucide="calendar-off" style="width:36px;height:36px;color:hsl(var(--danger));margin-bottom:8px;"></i>
                <h4 style="color:hsl(var(--danger)); margin-bottom:4px;">Special Holiday: ${dayInfo.name}</h4>
                <p style="color:hsl(var(--text-secondary)); font-size:0.85rem;">The college is closed on this date. No classes or substitutions can be scheduled.</p>
            </div>`;
            lucide.createIcons();
            return;
        }

        const dayOfWeek = (typeof dayInfo === 'object' && dayInfo.type === 'compensatory') ? dayInfo.actAs : dayInfo;
        const compNote = (typeof dayInfo === 'object' && dayInfo.type === 'compensatory') ? ` <span class="badge" style="background:hsl(var(--success));color:white;font-size:0.7rem;margin-left:8px;">Compensatory (Acting as ${dayInfo.actAs})</span>` : '';

        const affected = schedule.filter(s =>
            s.teacherId === this.selectedFaculty && s.day === dayOfWeek
        );

        if (affected.length === 0) {
            container.innerHTML = `<div class="ext-card" style="text-align:center;padding:30px;">
                <i data-lucide="check-circle-2" style="width:32px;height:32px;color:hsl(var(--success));margin-bottom:8px;"></i>
                <p><strong>${staff?.name}</strong> has no classes on ${dayOfWeek}${compNote}.</p>
            </div>`;
            lucide.createIcons();
            return;
        }

        container.innerHTML = `
            <div class="ext-toolbar" style="margin-bottom:12px;">
                <h5>Affected Classes — ${staff?.name} on ${dayOfWeek}${compNote}</h5>
                <select class="select-input" id="sub-leave-type" onchange="SubstitutionManager.leaveType = this.value" style="width:auto;">
                    ${['Sick Leave','Casual Leave','On Duty','Workshop','Emergency','Half Day'].map(lt => 
                        `<option value="${lt}" ${this.leaveType===lt?'selected':''}>${lt}</option>`
                    ).join('')}
                </select>
            </div>
            ${affected.map(slot => this._renderAffectedSlot(slot, subjects)).join('')}
        `;
        lucide.createIcons();
    },    _renderAffectedSlot(slot, subjects) {
        const sub = subjects.find(s => s.code === slot.subjectCode);
        const isLocked = slot.currentTeacherId !== slot.teacherId;
        let bodyHtml = '';

        if (isLocked) {
            const currentT = DataStore.getStaff().find(s => s.id === slot.currentTeacherId);
            const currentTName = currentT ? currentT.name : slot.currentTeacherId;
            bodyHtml = `
                <div style="padding:16px; background:hsl(var(--success-glow)); border:1px solid hsl(var(--success)); border-radius:var(--radius-sm); display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <div style="color:hsl(var(--success)); font-weight:600; display:flex; align-items:center; gap:6px;">
                            <i data-lucide="lock" style="width:16px; height:16px;"></i> Assigned to ${currentTName}
                        </div>
                        <div style="font-size:0.8rem; color:hsl(var(--text-secondary)); margin-top:4px;">
                            This substitution is locked. It will reflect in their timetable.
                        </div>
                    </div>
                    <button class="btn btn-sm btn-secondary" onclick="SubstitutionManager.unlockSubstitution('${slot.id}')" style="display:flex;align-items:center;gap:4px;">
                        <i data-lucide="unlock" style="width:14px; height:14px;"></i> Change
                    </button>
                </div>
            `;
        } else {
            const replacements = this._findReplacements(slot);
            bodyHtml = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid hsl(var(--border-color)); padding-bottom:8px; flex-wrap:wrap; gap:8px;">
                    <div class="ext-sub-tabs" style="display:flex; gap:4px;">
                        <button class="ext-sub-tab-btn active" onclick="SubstitutionManager.switchCardTab(this, 'auto')">
                            Recommended
                        </button>
                        <button class="ext-sub-tab-btn" onclick="SubstitutionManager.switchCardTab(this, 'manual')">
                            Manual Option
                        </button>
                    </div>
                    ${replacements.length > 0 ? `
                    <button class="btn btn-sm btn-primary" style="padding:4px 10px; font-size:0.75rem; display:flex; align-items:center; gap:4px;"
                            onclick="SubstitutionManager.acceptReplacement('${slot.id}', '${replacements[0].id}', '${slot.teacherId}')">
                        <i data-lucide="zap" style="width:12px; height:12px;"></i> Auto-Replace Best (${replacements[0].score}%)
                    </button>
                    ` : ''}
                </div>

                <!-- Auto Content -->
                <div class="ext-sub-tab-content auto-tab active">
                    ${replacements.length > 0 ? replacements.slice(0,4).map((r, ri) => {
                        const fStaff = DataStore.getStaff().find(s => s.id === r.id);
                        const fSubjects = fStaff ? fStaff.subjects.join(', ') : '';
                        const isFree = !DataStore.getSchedule().some(sc => sc.currentTeacherId === r.id && sc.day === slot.day && sc.period === slot.period && sc.id !== slot.id);
                        return `
                        <div class="sub-rec-card" id="rec-${slot.id}-${ri}">
                            <div class="sub-rec-match ${this._matchClass(r.score)}">${r.score}%</div>
                            <div class="sub-rec-info">
                                <span class="sub-rec-name">${r.name}</span>
                                <span class="sub-rec-reason">${r.reason}</span>
                                <span class="sub-rec-dept">${r.dept} | Workload: ${r.weeklyLoad}/${r.maxLoad}hrs</span>
                                <span style="font-size:0.7rem;color:hsl(var(--text-muted));">Subjects: ${fSubjects || 'None'}</span>
                            </div>
                            <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end;">
                                ${isFree ? '<span class="badge-success-sm">Free</span>' : '<span class="badge-danger-sm">Busy</span>'}
                                <button class="btn btn-sm btn-primary" ${!isFree ? 'disabled' : ''}
                                        onclick="SubstitutionManager.acceptReplacement('${slot.id}', '${r.id}', '${slot.teacherId}')">
                                    Accept
                                </button>
                            </div>
                        </div>
                    `}).join('') : '<p style="color:hsl(var(--text-muted));font-size:0.8rem;text-align:center;padding:12px;">No eligible recommendation found.</p>'}
                </div>

                <!-- Manual Content -->
                <div class="ext-sub-tab-content manual-tab" style="display:none; max-height:220px; overflow-y:auto; padding-right:4px;">
                    ${this._renderManualListInline(slot)}
                </div>
            `;
        }

        return `
            <div class="sub-affected-card" id="aff-${slot.id}">
                <div class="sub-affected-header">
                    <div>
                        <span class="sub-affected-period">${slot.day} — Period ${slot.period + 1}</span>
                        <span class="sub-affected-subject">${slot.subjectCode} ${sub ? '— ' + sub.name : ''}</span>
                        <span class="sub-affected-room" style="color:hsl(var(--text-muted));font-size:0.8rem;">
                            Section: ${slot.sectionId} | Room: ${slot.roomName}
                        </span>
                    </div>
                </div>
                <div class="sub-recommendations">
                    ${bodyHtml}
                </div>
            </div>
        `;
    },

    unlockSubstitution(slotId) {
        const schedule = DataStore.getSchedule();
        const slot = schedule.find(s => s.id === slotId);
        if (!slot) return;
        slot.currentTeacherId = slot.teacherId;
        slot.isSubstituted = false;
        DataStore.saveSchedule(schedule);
        DataStore.addAuditLog('Substitution Unlocked', { slot: slot.subjectCode, teacher: slot.teacherId });
        this.renderAffectedClasses();
        app.renderAll();
        app.showToast('Substitution unlocked.', 'success');
    },

    switchCardTab(btn, tabType) {
        const container = btn.closest('.sub-recommendations');
        if (!container) return;

        container.querySelectorAll('.ext-sub-tab-btn').forEach(b => {
            b.classList.toggle('active', b === btn);
        });

        const autoTab = container.querySelector('.auto-tab');
        const manualTab = container.querySelector('.manual-tab');
        if (autoTab && manualTab) {
            if (tabType === 'auto') {
                autoTab.style.display = 'block';
                manualTab.style.display = 'none';
            } else {
                autoTab.style.display = 'none';
                manualTab.style.display = 'block';
            }
        }
    },

    _renderManualListInline(slot) {
        const staff = DataStore.getStaff();
        const slotId = slot.id;
        const dayOfWeek = slot.day;
        const list = staff.filter(s => s.id !== slot.teacherId && s.attendanceStatus !== 'Absent');
        if (list.length === 0) {
            return '<p style="color:hsl(var(--text-muted));font-size:0.8rem;text-align:center;padding:12px;">No alternative faculty available.</p>';
        }

        return list.map(s => {
            const isFree = !DataStore.getSchedule().some(sc => sc.currentTeacherId === s.id && sc.day === dayOfWeek && sc.period === slot.period && sc.id !== slotId);
            const facultySubjects = s.subjects ? s.subjects.join(', ') : 'None';
            return `
                <div class="sub-manual-row ${!isFree ? 'sub-manual-busy' : ''}" style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:hsl(var(--bg-body)); border:1px solid hsl(var(--border-color)); border-radius:var(--radius-sm); margin-bottom:4px; font-size:0.82rem;">
                    <div>
                        <strong>${s.name}</strong>
                        <span style="font-size:0.75rem;color:hsl(var(--text-muted));"> — ${s.dept}</span>
                        <div style="font-size:0.7rem;color:hsl(var(--text-muted));margin-top:2px;">Subjects: ${facultySubjects}</div>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        ${!isFree ? '<span class="badge-danger-sm" style="font-size:0.65rem; padding:2px 4px;">Busy</span>' : '<span class="badge-success-sm" style="font-size:0.65rem; padding:2px 4px;">Free</span>'}
                        <button class="btn btn-sm btn-primary" ${!isFree ? 'disabled' : ''} style="padding:4px 8px; font-size:0.75rem;"
                                onclick="SubstitutionManager.acceptReplacement('${slotId}', '${s.id}', '${slot.teacherId}')">
                            Assign
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    _matchClass(score) {
        if (score >= 90) return 'match-excellent';
        if (score >= 75) return 'match-good';
        if (score >= 50) return 'match-fair';
        return 'match-low';
    },
    _findReplacements(slot) {
        const staff = DataStore.getStaff();
        const schedule = DataStore.getSchedule();
        const subjects = DataStore.getSubjects();
        const rules = DataStore.getWorkloadRules();
        const prefs = DataStore.getFacultyPreferences();
        const sub = subjects.find(s => s.code === slot.subjectCode);

        const weeklyLoad = (staffId) => schedule.filter(s => s.currentTeacherId === staffId).length;
        const isFreeAtSlot = (staffId) => !schedule.some(s => s.currentTeacherId === staffId && s.day === slot.day && s.period === slot.period && s.id !== slot.id);
        const isUnavailable = (staffId) => {
            const pref = prefs[staffId];
            if (!pref) return false;
            const key = `${slot.day}_P${slot.period + 1}`;
            return pref.unavailableSlots && pref.unavailableSlots[key] === 'Unavailable';
        };

        const candidates = [];
        staff.forEach(s => {
            if (s.id === slot.teacherId) return;
            if (s.attendanceStatus === 'Absent') return;
            if (!isFreeAtSlot(s.id)) return;
            if (isUnavailable(s.id)) return;
            const load = weeklyLoad(s.id);
            if (load >= rules.maxHoursPerWeek && !rules.allowSoftViolation) return;

            let score = 10;
            let reason = 'Cross Department';

            // Priority 1: Same subject
            if (s.subjects.includes(slot.subjectCode)) { score = 98; reason = 'Same Subject'; }
            // Priority 2: Same expertise (same type of subject)
            else if (sub && s.subjects.some(code => {
                const cSub = subjects.find(sb => sb.code === code);
                return cSub && cSub.type === sub.type && cSub.dept === sub.dept;
            })) { score = 85; reason = 'Same Expertise'; }
            // Priority 3: Backup faculty
            else if (slot.backupTeacherId === s.id) { score = 80; reason = 'Backup Faculty'; }
            // Priority 4: Same department
            else if (s.dept === staff.find(st => st.id === slot.teacherId)?.dept) { score = 60; reason = 'Same Department'; }

            // Bonus for preferred slot
            const pref = prefs[s.id];
            if (pref) {
                const key = `${slot.day}_P${slot.period + 1}`;
                if (pref.unavailableSlots?.[key] === 'Preferred') score = Math.min(100, score + 5);
                if (pref.unavailableSlots?.[key] === 'Avoid') score = Math.max(0, score - 15);
            }

            candidates.push({
                id: s.id,
                name: s.name,
                dept: s.dept,
                score,
                reason,
                weeklyLoad: load,
                maxLoad: s.maxHoursPerWeek || rules.maxHoursPerWeek
            });
        });

        return candidates.sort((a, b) => b.score - a.score);
    },

    acceptReplacement(slotId, replacementId, originalTeacherId) {
        const schedule = DataStore.getSchedule();
        const slot = schedule.find(s => s.id === slotId);
        if (!slot) return;

        const replacementStaff = DataStore.getStaff().find(s => s.id === replacementId);
        const originalStaff = DataStore.getStaff().find(s => s.id === originalTeacherId);

        slot.currentTeacherId = replacementId;
        slot.isSubstituted = true;
        DataStore.saveSchedule(schedule);

        // Record substitution
        DataStore.addSubstitutionRecord({
            date: this.selectedDate,
            originalStaffId: originalTeacherId,
            originalStaffName: originalStaff?.name || originalTeacherId,
            replacementStaffId: replacementId,
            replacementStaffName: replacementStaff?.name || replacementId,
            leaveType: this.leaveType,
            slotId,
            period: slot.period,
            day: slot.day,
            subjectCode: slot.subjectCode,
            sectionId: slot.sectionId,
            roomName: slot.roomName
        });

        app.showToast(`Substitution assigned: ${replacementStaff?.name} will cover this class.`, 'success');
        this.renderAffectedClasses();
        app.renderAll();
    },

    showManualSelect(slotId) {
        const staff = DataStore.getStaff();
        const slot = DataStore.getSchedule().find(s => s.id === slotId);
        if (!slot) return;
        const dayOfWeek = slot.day;

        const modal = document.getElementById('manual-sub-modal');
        const list = document.getElementById('manual-sub-list');
        if (!modal || !list) return;

        list.innerHTML = staff.filter(s => s.id !== slot.teacherId && s.attendanceStatus !== 'Absent').map(s => {
            const isFree = !DataStore.getSchedule().some(sc => sc.currentTeacherId === s.id && sc.day === dayOfWeek && sc.period === slot.period && sc.id !== slotId);
            const facultySubjects = s.subjects ? s.subjects.join(', ') : 'None';
            return `
                <div class="sub-manual-row ${!isFree ? 'sub-manual-busy' : ''}">
                    <div>
                        <strong>${s.name}</strong>
                        <span style="font-size:0.8rem;color:hsl(var(--text-muted));"> — ${s.dept}</span>
                        <div style="font-size:0.7rem;color:hsl(var(--text-muted));margin-top:2px;">Subjects: ${facultySubjects}</div>
                    </div>
                    <div>
                        ${!isFree ? '<span class="badge-danger-sm">Busy This Period</span>' : '<span class="badge-success-sm">Free</span>'}
                    </div>
                    <button class="btn btn-sm btn-primary" ${!isFree ? 'disabled' : ''}
                            onclick="SubstitutionManager.acceptReplacement('${slotId}', '${s.id}', '${slot.teacherId}'); document.getElementById('manual-sub-modal').classList.remove('active');">
                        Assign
                    </button>
                </div>
            `;
        }).join('');

        modal.classList.add('active');
    },

    renderHistory() {
        const container = document.getElementById('sub-history-list');
        if (!container) return;
        const records = DataStore.getSubstitutionRecords();
        if (records.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));text-align:center;padding:30px;">No substitution history yet.</p>';
            return;
        }
        container.innerHTML = records.map(r => `
            <div class="ext-card" style="margin-bottom:8px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
                    <div>
                        <strong>${r.originalStaffName}</strong>
                        <span style="color:hsl(var(--text-muted));font-size:0.8rem;"> → Replaced by </span>
                        <strong>${r.replacementStaffName}</strong>
                    </div>
                    <span class="badge-warning-sm">${r.leaveType}</span>
                </div>
                <div style="font-size:0.8rem;color:hsl(var(--text-muted));margin-top:6px;">
                    ${r.day} Period ${r.period+1} | ${r.subjectCode} | ${r.sectionId} | ${r.roomName}
                </div>
                <div style="font-size:0.75rem;color:hsl(var(--text-muted));margin-top:4px;">${new Date(r.createdAt).toLocaleString()}</div>
            </div>
        `).join('');
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 7: Timetable Versioning
// ─────────────────────────────────────────────────────────────
const VersionManager = {
    render() {
        const container = document.getElementById('version-history-container');
        if (!container) return;
        const versions = DataStore.getTimetableVersions();
        if (versions.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));text-align:center;padding:20px;">No versions saved yet. Generate a timetable to create Version 1.</p>';
            return;
        }
        container.innerHTML = `
            <div class="data-table-container" style="max-height:400px;overflow-y:auto;">
                <table class="data-table">
                    <thead>
                        <tr><th>#</th><th>Label</th><th>Profile</th><th>Slots</th><th>Generated</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        ${versions.map(v => `
                            <tr>
                                <td><strong>v${v.versionNumber}</strong></td>
                                <td>${v.label}</td>
                                <td><span class="badge" style="background:hsl(var(--primary)/0.1);color:hsl(var(--primary));">${v.activeProfile}</span></td>
                                <td>${v.slotCount}</td>
                                <td style="font-size:0.8rem;">${new Date(v.timestamp).toLocaleString()}</td>
                                <td style="display:flex;gap:6px;">
                                    <button class="btn btn-sm btn-secondary" onclick="VersionManager.restore('${v.id}')">
                                        <i data-lucide="rotate-ccw"></i> Restore
                                    </button>
                                    <button class="btn btn-sm btn-secondary" onclick="VersionManager.exportVersion('${v.id}')">
                                        <i data-lucide="download"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        lucide.createIcons();
    },

    restore(versionId) {
        if (!confirm('Restore this version? Current schedule will be replaced.')) return;
        const success = DataStore.restoreVersion(versionId);
        if (success) {
            app.showToast('Timetable version restored successfully.', 'success');
            app.renderAll();
            this.render();
        } else {
            app.showToast('Failed to restore version.', 'error');
        }
    },

    exportVersion(versionId) {
        const versions = DataStore.getTimetableVersions();
        const ver = versions.find(v => v.id === versionId);
        if (!ver) return;
        const blob = new Blob([ver.scheduleData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `timetable_${ver.label.replace(/\s+/g,'_')}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 10: Timetable Preview (Dry Run)
// ─────────────────────────────────────────────────────────────
const TimetablePreview = {
    show() {
        const modal = document.getElementById('preview-modal-overlay');
        if (!modal) return;

        const staff = DataStore.getStaff();
        const subjects = DataStore.getSubjects();
        const sections = DataStore.getSections();
        const rooms = DataStore.getRooms();
        const rules = DataStore.getWorkloadRules();
        const template = DataStore.getActiveTemplate();
        const profile = DataStore.getActiveProfile();
        const schedule = DataStore.getSchedule();

        const warnings = [];
        const summary = [];

        // Check staff without subjects
        const noSubjectStaff = staff.filter(s => s.subjects.length === 0);
        if (noSubjectStaff.length > 0) warnings.push({ type: 'warning', msg: `${noSubjectStaff.length} staff member(s) have no subjects assigned and won't be scheduled.` });

        // Check subjects without assigned staff
        const unassignedSubjects = subjects.filter(sub => !staff.some(s => s.subjects.includes(sub.code)));
        if (unassignedSubjects.length > 0) warnings.push({ type: 'error', msg: `${unassignedSubjects.length} subject(s) have no qualified faculty: ${unassignedSubjects.slice(0,3).map(s=>s.code).join(', ')}${unassignedSubjects.length > 3 ? '...' : ''}` });

        // Check overloaded staff
        const overloaded = staff.filter(s => schedule.filter(sc => sc.teacherId === s.id).length > s.maxHoursPerWeek);
        if (overloaded.length > 0) warnings.push({ type: 'warning', msg: `${overloaded.length} faculty member(s) may exceed their max weekly hours.` });

        summary.push({ label: 'Active Profile', value: profile.name });
        summary.push({ label: 'Template', value: template.name });
        summary.push({ label: 'Working Days', value: template.workingDays.join(', ') });
        summary.push({ label: 'Teaching Periods', value: `${template.periods.filter(p => !p.isBreak).length} per day` });
        summary.push({ label: 'Breaks', value: `${template.periods.filter(p => p.isBreak).length} breaks configured` });
        summary.push({ label: 'Faculty', value: `${staff.length} staff members` });
        summary.push({ label: 'Subjects', value: `${subjects.length} subjects` });
        summary.push({ label: 'Sections', value: `${sections.length} sections` });
        summary.push({ label: 'Rooms', value: `${rooms.filter(r=>r.type==='Classroom').length} classrooms, ${rooms.filter(r=>r.type==='Lab').length} labs` });
        summary.push({ label: 'Max Hours/Day', value: `${rules.maxHoursPerDay} hours` });
        summary.push({ label: 'Max Hours/Week', value: `${rules.maxHoursPerWeek} hours` });
        summary.push({ label: 'Max Consecutive', value: `${rules.maxConsecutive} classes` });

        const body = document.getElementById('preview-modal-body');
        body.innerHTML = `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
                <div>
                    <h5 style="margin-bottom:10px;color:hsl(var(--primary));">Constraint Summary</h5>
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        ${summary.map(s => `
                            <div style="display:flex;justify-content:space-between;font-size:0.85rem;padding:6px 0;border-bottom:1px solid hsl(var(--border-color));">
                                <span style="color:hsl(var(--text-muted));">${s.label}</span>
                                <span style="font-weight:600;">${s.value}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <h5 style="margin-bottom:10px;color:hsl(var(--warning));">Potential Warnings</h5>
                    ${warnings.length === 0 ? `
                        <div style="display:flex;align-items:center;gap:8px;color:hsl(var(--success));padding:12px;background:hsl(var(--success)/0.08);border-radius:8px;">
                            <i data-lucide="check-circle-2"></i> No potential conflicts detected!
                        </div>
                    ` : warnings.map(w => `
                        <div style="display:flex;align-items:flex-start;gap:8px;padding:8px 12px;border-radius:8px;margin-bottom:6px;
                            background:hsl(var(--${w.type==='error'?'danger':'warning'})/0.08);
                            border-left:3px solid hsl(var(--${w.type==='error'?'danger':'warning'}));
                            font-size:0.82rem;">
                            <i data-lucide="${w.type==='error'?'alert-octagon':'alert-triangle'}" style="width:14px;height:14px;flex-shrink:0;margin-top:2px;"></i>
                            <span>${w.msg}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        modal.classList.add('active');
        lucide.createIcons();
    },

    close() {
        const modal = document.getElementById('preview-modal-overlay');
        if (modal) modal.classList.remove('active');
    },

    generate() {
        this.close();
        app.simulateCSPGeneration();
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 11: Audit Logs Viewer
// ─────────────────────────────────────────────────────────────
const AuditLogViewer = {
    filter: '',
    render() {
        const container = document.getElementById('audit-log-list');
        if (!container) return;
        let logs = DataStore.getAuditLogs();
        if (this.filter) logs = logs.filter(l => l.action.toLowerCase().includes(this.filter.toLowerCase()) || JSON.stringify(l.details).toLowerCase().includes(this.filter.toLowerCase()));

        if (logs.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));text-align:center;padding:30px;">No audit logs recorded yet.</p>';
            return;
        }
        container.innerHTML = `
            <div class="data-table-container" style="max-height:600px;overflow-y:auto;">
                <table class="data-table">
                    <thead>
                        <tr><th>Timestamp</th><th>User</th><th>Action</th><th>Details</th></tr>
                    </thead>
                    <tbody>
                        ${logs.map(l => `
                            <tr>
                                <td style="font-size:0.78rem;white-space:nowrap;">${new Date(l.timestamp).toLocaleString()}</td>
                                <td><span class="badge" style="background:hsl(var(--primary)/0.1);color:hsl(var(--primary));font-size:0.75rem;">${l.user}</span></td>
                                <td><strong>${l.action}</strong></td>
                                <td style="font-size:0.78rem;color:hsl(var(--text-muted));max-width:300px;overflow:hidden;text-overflow:ellipsis;">
                                    ${typeof l.details === 'object' ? Object.entries(l.details).map(([k,v])=>`${k}: ${typeof v === 'string' ? v.slice(0,50) : v}`).join(', ') : l.details}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE 9: Extended Import Support
// ─────────────────────────────────────────────────────────────
const ExtendedImport = {
    openModal(type) {
        const modal = document.getElementById('ext-import-modal');
        const title = document.getElementById('ext-import-title');
        const desc = document.getElementById('ext-import-desc');

        const configs = {
            availability: {
                title: 'Import Faculty Availability',
                desc: 'Upload a CSV/JSON file. Format: staffId, day, slot, status (Available/Preferred/Unavailable/Avoid)',
                handler: (data) => this._importAvailability(data)
            },
            template: {
                title: 'Import Timetable Template',
                desc: 'Upload a JSON file with template structure (name, workingDays, periods).',
                handler: (data) => this._importTemplate(data)
            },
            rules: {
                title: 'Import Workload Rules',
                desc: 'Upload a JSON file with rule fields (maxHoursPerDay, maxHoursPerWeek, etc).',
                handler: (data) => this._importRules(data)
            },
            backup: {
                title: 'Import Backup Faculty Mapping',
                desc: 'Upload CSV/JSON: subjectCode, primaryFacultyId, backupFacultyId',
                handler: (data) => this._importBackupMapping(data)
            }
        };

        const config = configs[type];
        if (!config || !modal) return;

        title.textContent = config.title;
        desc.textContent = config.desc;
        window._extImportHandler = config.handler;
        modal.classList.add('active');

        document.getElementById('ext-import-file').value = '';
        document.getElementById('ext-import-result').textContent = '';
    },

    handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;
        const ext = file.name.split('.').pop().toLowerCase();
        const reader = new FileReader();

        reader.onload = (evt) => {
            try {
                let data;
                if (ext === 'json') {
                    data = JSON.parse(evt.target.result);
                } else if (ext === 'csv') {
                    data = this._parseCSV(evt.target.result);
                } else if (ext === 'xlsx' || ext === 'xls') {
                    const wb = XLSX.read(evt.target.result, { type: 'binary' });
                    data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                } else {
                    throw new Error('Unsupported file type');
                }
                if (window._extImportHandler) {
                    const result = window._extImportHandler(data);
                    document.getElementById('ext-import-result').innerHTML = `<span style="color:hsl(var(--success));">✓ ${result}</span>`;
                    DataStore.addAuditLog('Extended Import', { file: file.name });
                }
            } catch (err) {
                document.getElementById('ext-import-result').innerHTML = `<span style="color:hsl(var(--danger));">✗ Error: ${err.message}</span>`;
            }
        };
        if (ext === 'xlsx' || ext === 'xls') reader.readAsBinaryString(file);
        else reader.readAsText(file);
    },

    _parseCSV(text) {
        const lines = text.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        return lines.slice(1).map(line => {
            const vals = line.split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((h, i) => obj[h] = vals[i] || '');
            return obj;
        });
    },

    _importAvailability(data) {
        const avail = DataStore.getFacultyAvailability();
        const prefs = DataStore.getFacultyPreferences();
        let count = 0;
        data.forEach(row => {
            const { staffId, day, slot, status } = row;
            if (staffId && day && slot && status) {
                if (!prefs[staffId]) prefs[staffId] = { staffId, preferredHours: 'Any', unavailableSlots: {}, preferredSubjects: [] };
                if (!prefs[staffId].unavailableSlots) prefs[staffId].unavailableSlots = {};
                prefs[staffId].unavailableSlots[`${day}_${slot}`] = status;
                count++;
            }
        });
        DataStore.saveFacultyPreferences(prefs);
        return `Imported ${count} availability records.`;
    },

    _importTemplate(data) {
        const templates = DataStore.getTimetableTemplates();
        const tpl = Array.isArray(data) ? data[0] : data;
        if (!tpl.name || !tpl.periods) throw new Error('Template must have name and periods fields.');
        tpl.id = `TPL_${Date.now()}`;
        tpl.isDefault = false;
        templates.push(tpl);
        DataStore.saveTimetableTemplates(templates);
        return `Template "${tpl.name}" imported successfully.`;
    },

    _importRules(data) {
        const rules = Array.isArray(data) ? data[0] : data;
        DataStore.saveWorkloadRules(rules);
        return 'Workload rules imported and applied.';
    },

    _importBackupMapping(data) {
        const subjects = DataStore.getSubjects();
        let count = 0;
        data.forEach(row => {
            const { subjectCode, backupFacultyId } = row;
            const sub = subjects.find(s => s.code === subjectCode);
            if (sub && backupFacultyId) {
                sub.backupFacultyId = backupFacultyId;
                count++;
            }
        });
        DataStore.saveSubjects(subjects);
        return `Updated backup faculty for ${count} subjects.`;
    },

    close() {
        const modal = document.getElementById('ext-import-modal');
        if (modal) modal.classList.remove('active');
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE: Academic Calendar — Holidays & Compensatory Days
// ─────────────────────────────────────────────────────────────
const AcademicCalendar = {
    init() {
        this.renderHolidays();
        this.renderCompensatoryDays();
        SemesterManager.init();
    },

    addHoliday() {
        const dateEl = document.getElementById('acal-hol-date');
        const nameEl = document.getElementById('acal-hol-name');
        if (!dateEl.value || !nameEl.value.trim()) {
            app.showToast('Please enter both date and holiday name.', 'error');
            return;
        }
        const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        const dayOfWeek = days[new Date(dateEl.value + 'T00:00:00').getDay()];
        DataStore.addHoliday({ date: dateEl.value, name: nameEl.value.trim(), dayOfWeek });
        dateEl.value = '';
        nameEl.value = '';
        this.renderHolidays();
        SemesterManager.renderStats();
        app.showToast('Holiday added successfully.', 'success');
    },

    removeHoliday(id) {
        if (!confirm('Remove this holiday?')) return;
        DataStore.removeHoliday(id);
        this.renderHolidays();
        SemesterManager.renderStats();
        app.showToast('Holiday removed.', 'success');
    },

    renderHolidays() {
        const container = document.getElementById('acal-holidays-list');
        if (!container) return;
        const holidays = DataStore.getHolidays();
        if (holidays.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));font-size:0.85rem;text-align:center;padding:16px;">No holidays added yet.</p>';
            return;
        }
        container.innerHTML = holidays.map(h => `
            <div class="acal-holiday-row">
                <span class="acal-holiday-date">${h.date}</span>
                <span class="acal-holiday-name">${h.name}</span>
                <span class="acal-holiday-day">${h.dayOfWeek}</span>
                <button class="btn btn-sm btn-danger" onclick="AcademicCalendar.removeHoliday('${h.id}')" style="padding:4px 8px;font-size:0.7rem;">
                    <i data-lucide="trash-2" style="width:12px;height:12px;"></i>
                </button>
            </div>
        `).join('');
        lucide.createIcons();
    },

    addCompensatoryDay() {
        const dateEl = document.getElementById('acal-comp-date');
        const actAsEl = document.getElementById('acal-comp-actas');
        const reasonEl = document.getElementById('acal-comp-reason');
        if (!dateEl.value) {
            app.showToast('Please select a compensatory date.', 'error');
            return;
        }
        DataStore.addCompensatoryDay({
            date: dateEl.value,
            actAsDay: actAsEl.value,
            reason: reasonEl.value.trim() || 'Compensatory day'
        });
        dateEl.value = '';
        reasonEl.value = '';
        this.renderCompensatoryDays();
        SemesterManager.renderStats();
        app.showToast('Compensatory day added.', 'success');
    },

    removeCompensatoryDay(id) {
        if (!confirm('Remove this compensatory day?')) return;
        DataStore.removeCompensatoryDay(id);
        this.renderCompensatoryDays();
        SemesterManager.renderStats();
        app.showToast('Compensatory day removed.', 'success');
    },

    renderCompensatoryDays() {
        const container = document.getElementById('acal-comp-list');
        if (!container) return;
        const days = DataStore.getCompensatoryDays();
        if (days.length === 0) {
            container.innerHTML = '<p style="color:hsl(var(--text-muted));font-size:0.85rem;text-align:center;padding:16px;">No compensatory days assigned.</p>';
            return;
        }
        container.innerHTML = days.map(d => `
            <div class="acal-comp-row">
                <div>
                    <strong>${d.date}</strong>
                    <span style="font-size:0.8rem;color:hsl(var(--text-muted));margin:0 6px;">→ follows</span>
                    <strong style="color:hsl(var(--success));">${d.actAsDay}</strong>'s timetable
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:0.75rem;color:hsl(var(--text-muted));">${d.reason}</span>
                    <button class="btn btn-sm btn-danger" onclick="AcademicCalendar.removeCompensatoryDay('${d.id}')" style="padding:4px 8px;font-size:0.7rem;">
                        <i data-lucide="trash-2" style="width:12px;height:12px;"></i>
                    </button>
                </div>
            </div>
        `).join('');
        lucide.createIcons();
    }
};

// ─────────────────────────────────────────────────────────────
// FEATURE: Semester Manager — Working Days Calculator
// ─────────────────────────────────────────────────────────────
const SemesterManager = {
    init() {
        const config = DataStore.getSemesterConfig();
        const startEl = document.getElementById('acal-sem-start');
        const endEl = document.getElementById('acal-sem-end');
        const overrideEl = document.getElementById('acal-sem-override');
        if (startEl) startEl.value = config.startDate;
        if (endEl) endEl.value = config.endDate;
        if (overrideEl && config.totalWorkingDaysOverride != null) {
            overrideEl.value = config.totalWorkingDaysOverride;
        }
        this.renderStats();
    },

    saveConfig() {
        const startDate = document.getElementById('acal-sem-start')?.value;
        const endDate = document.getElementById('acal-sem-end')?.value;
        if (!startDate || !endDate) {
            app.showToast('Please select both start and end dates.', 'error');
            return;
        }
        if (new Date(endDate) <= new Date(startDate)) {
            app.showToast('End date must be after start date.', 'error');
            return;
        }
        const config = DataStore.getSemesterConfig();
        config.startDate = startDate;
        config.endDate = endDate;
        DataStore.saveSemesterConfig(config);
        this.renderStats();
        app.showToast('Semester configuration saved.', 'success');
    },

    applyOverride() {
        const val = document.getElementById('acal-sem-override')?.value;
        if (!val || isNaN(parseInt(val))) {
            app.showToast('Please enter a valid number.', 'error');
            return;
        }
        const config = DataStore.getSemesterConfig();
        config.totalWorkingDaysOverride = parseInt(val);
        DataStore.saveSemesterConfig(config);
        this.renderStats();
        app.showToast('Working days override applied.', 'success');
    },

    clearOverride() {
        const config = DataStore.getSemesterConfig();
        config.totalWorkingDaysOverride = null;
        DataStore.saveSemesterConfig(config);
        document.getElementById('acal-sem-override').value = '';
        this.renderStats();
        app.showToast('Override cleared. Using auto-calculation.', 'success');
    },

    calculateWorkingDays() {
        const config = DataStore.getSemesterConfig();
        const holidays = DataStore.getHolidays();
        const compDays = DataStore.getCompensatoryDays();
        const template = DataStore.getActiveTemplate();
        const workingDayNames = template.workingDays;

        const start = new Date(config.startDate + 'T00:00:00');
        const end = new Date(config.endDate + 'T00:00:00');
        const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

        // Holidays set for fast lookup
        const holidayDates = new Set(holidays.map(h => h.date));
        // Compensatory dates set
        const compDates = new Set(compDays.map(c => c.date));

        let totalDays = 0;
        const perDay = {};
        workingDayNames.forEach(d => perDay[d] = 0);

        const current = new Date(start);
        while (current <= end) {
            const dateStr = current.toISOString().split('T')[0];
            const dayName = dayNames[current.getDay()];

            if (holidayDates.has(dateStr)) {
                // Holiday — not a working day
            } else if (compDates.has(dateStr)) {
                // Compensatory day — counts as a working day
                const comp = compDays.find(c => c.date === dateStr);
                const actAs = comp ? comp.actAsDay : dayName;
                totalDays++;
                if (perDay[actAs] !== undefined) perDay[actAs]++;
                else if (perDay[dayName] !== undefined) perDay[dayName]++;
            } else if (workingDayNames.includes(dayName)) {
                totalDays++;
                perDay[dayName]++;
            }

            current.setDate(current.getDate() + 1);
        }

        return { totalDays, perDay, holidayCount: holidays.length, compCount: compDays.length };
    },

    getEffectiveWorkingDays() {
        const config = DataStore.getSemesterConfig();
        if (config.totalWorkingDaysOverride != null) return config.totalWorkingDaysOverride;
        return this.calculateWorkingDays().totalDays;
    },

    renderStats() {
        const statsEl = document.getElementById('acal-sem-stats');
        const breakdownEl = document.getElementById('acal-day-breakdown');
        const dashEl = document.getElementById('stat-working-days');
        
        const calc = this.calculateWorkingDays();
        const config = DataStore.getSemesterConfig();
        const effective = config.totalWorkingDaysOverride != null ? config.totalWorkingDaysOverride : calc.totalDays;

        // Dashboard stat
        if (dashEl) dashEl.innerText = effective;

        if (statsEl) {
            statsEl.innerHTML = `
                <div class="sem-stats-row">
                    <div class="sem-stat-card">
                        <div class="sem-stat-value">${effective}</div>
                        <div class="sem-stat-label">Working Days${config.totalWorkingDaysOverride != null ? ' (Override)' : ''}</div>
                    </div>
                    <div class="sem-stat-card">
                        <div class="sem-stat-value">${calc.holidayCount}</div>
                        <div class="sem-stat-label">Holidays</div>
                    </div>
                    <div class="sem-stat-card">
                        <div class="sem-stat-value">${calc.compCount}</div>
                        <div class="sem-stat-label">Compensatory</div>
                    </div>
                    <div class="sem-stat-card">
                        <div class="sem-stat-value">${calc.totalDays}</div>
                        <div class="sem-stat-label">Auto-Calculated</div>
                    </div>
                </div>
            `;
        }

        if (breakdownEl) {
            const template = DataStore.getActiveTemplate();
            breakdownEl.innerHTML = `
                <div class="day-breakdown-grid">
                    ${template.workingDays.map(day => `
                        <div class="day-breakdown-item">
                            <strong>${calc.perDay[day] || 0}</strong>
                            ${day.slice(0, 3)}
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }
};

// ─────────────────────────────────────────────────────────────
// Initialization — wire up new modules when DOM is ready
// ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // Patch app.switchView to handle new panels
    const origSwitchView = app.switchView.bind(app);
    app.switchView = function(panelId) {
        origSwitchView(panelId);
        const titles = {
            'timetable-settings': 'Timetable Settings',
            'faculty-substitution': 'Faculty Substitution Management',
            'audit-logs': 'System Audit Logs',
            'academic-calendar': 'Academic Calendar'
        };
        if (titles[panelId]) {
            document.getElementById('current-panel-title').innerText = titles[panelId];
        }
        // Initialize panels on first visit
        if (panelId === 'timetable-settings') {
            TimetableSettings.init();
        } else if (panelId === 'faculty-substitution') {
            SubstitutionManager.init();
            SubstitutionManager.renderHistory();
        } else if (panelId === 'audit-logs') {
            AuditLogViewer.render();
        } else if (panelId === 'academic-calendar') {
            AcademicCalendar.init();
        }
    };

    // Patch simulateCSPGeneration to save versions
    const origSimulate = app.simulateCSPGeneration.bind(app);
    app.simulateCSPGeneration = function() {
        // Call original
        origSimulate();
        // Hook version saving after generation completes (via event)
        setTimeout(() => {
            const schedule = DataStore.getSchedule();
            if (schedule.length > 0) {
                DataStore.createTimetableVersion(schedule);
                if (document.getElementById('version-history-container')) {
                    VersionManager.render();
                }
            }
        }, 3500); // after animation completes
    };

    // Populate sub-dept-filter
    const depts = typeof DataStore.getDepartments === 'function' ? DataStore.getDepartments() : [];
    const deptFilter = document.getElementById('sub-dept-filter');
    if (deptFilter) {
        deptFilter.innerHTML = '<option value="">All Departments</option>' + depts.map(d => `<option value="${d}">${d}</option>`).join('');
    }

    // Initialize semester stats on dashboard
    if (typeof SemesterManager !== 'undefined') {
        SemesterManager.renderStats();
    }
});


// ─────────────────────────────────────────────────────────────
// DEPARTMENTS PANEL — Full Department Management Controller
// ─────────────────────────────────────────────────────────────
const DepartmentsPanel = {
    currentTab: 'overview',
    expandedDepts: {},

    switchTab(tab) {
        this.currentTab = tab;
        document.querySelectorAll('.dept-tab-btn').forEach(btn => {
            if (btn.getAttribute('data-dept-tab') === tab) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        document.querySelectorAll('.dept-tab-content').forEach(el => {
            el.style.display = 'none';
        });
        const target = document.getElementById(`dept-tab-${tab}`);
        if (target) target.style.display = 'block';

        if (tab === 'overview') this.renderOverview();
        else if (tab === 'subject-timetable') this.renderSubjectTimetable();
        else if (tab === 'bulk-timetable') this.renderBulkTimetable();
        else if (tab === 'customizations') this.renderCustomizations();
        lucide.createIcons();
    },

    render() {
        this.switchTab(this.currentTab);
    },

    // ── Color palette for department icons ──
    _deptColors: [
        '215 65% 48%', '152 55% 38%', '38 75% 48%', '280 60% 55%',
        '340 65% 50%', '180 55% 40%', '15 70% 50%', '260 55% 52%',
        '95 50% 40%', '200 60% 48%'
    ],
    _getDeptColor(index) {
        return this._deptColors[index % this._deptColors.length];
    },

    // ══════════════════════════════════════════════════
    // TAB 1: OVERVIEW — Departments with subjects inside
    // ══════════════════════════════════════════════════
    renderOverview() {
        const container = document.getElementById('departments-main-container');
        if (!container) return;

        const depts = DataStore.getDepartments();
        const subjects = DataStore.getSubjects();
        const sections = DataStore.getSections();
        const staff = DataStore.getStaff();
        const schedule = DataStore.getSchedule();

        // Add department input bar
        let html = `
            <div class="card" style="margin-bottom: 20px; border-top-left-radius: 0; border-top-right-radius: 0;">
                <div style="padding: 16px 20px; display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                    <input type="text" id="dept-panel-new-name" class="select-input" placeholder="New Department Name" style="flex: 1; min-width: 200px;">
                    <button class="btn btn-primary" onclick="DepartmentsPanel.addDepartment()">
                        <i data-lucide="plus" style="width:16px;height:16px;"></i> Add Department
                    </button>
                    <div style="margin-left: auto; font-size: 0.8rem; color: hsl(var(--text-muted));">
                        <strong>${depts.length}</strong> Departments · <strong>${subjects.length}</strong> Subjects · <strong>${sections.length}</strong> Sections
                    </div>
                </div>
            </div>
        `;

        if (depts.length === 0) {
            html += `
                <div class="card" style="text-align:center; padding: 60px 20px; color: hsl(var(--text-muted));">
                    <i data-lucide="briefcase" style="width:48px;height:48px;margin:0 auto 16px;opacity:0.3;display:block;"></i>
                    <p style="font-size:1rem;font-weight:600;margin-bottom:8px;">No Departments Yet</p>
                    <p style="font-size:0.85rem;">Add departments above to get started.</p>
                </div>
            `;
        } else {
            depts.forEach((dept, idx) => {
                const deptSubjects = subjects.filter(s => s.dept === dept);
                const deptSections = sections.filter(s => s.dept === dept);
                const deptStaff = staff.filter(s => s.dept === dept);
                const deptScheduleCount = schedule.filter(s => {
                    const sec = sections.find(sec => sec.id === s.sectionId);
                    return sec && sec.dept === dept;
                }).length;
                const isOpen = this.expandedDepts[dept] || false;
                const color = this._getDeptColor(idx);
                const abbr = dept.substring(0, 3).toUpperCase();

                html += `
                    <div class="dept-accordion-card">
                        <div class="dept-accordion-header ${isOpen ? 'open' : ''}" onclick="DepartmentsPanel.toggleDept('${dept.replace(/'/g, "\\'")}')">
                            <div class="dept-title">
                                <div class="dept-icon" style="background: hsl(${color});">${abbr}</div>
                                <div>
                                    <div>${dept}</div>
                                    <div style="font-size:0.75rem;font-weight:400;color:hsl(var(--text-muted));margin-top:2px;">
                                        ${deptSections.map(s => s.name).join(', ') || 'No sections'}
                                    </div>
                                </div>
                            </div>
                            <div class="dept-stats">
                                <span class="stat-pill">${deptSubjects.length} Subjects</span>
                                <span class="stat-pill">${deptStaff.length} Staff</span>
                                <span class="stat-pill">${deptSections.length} Sections</span>
                                <span class="stat-pill">${deptScheduleCount} Scheduled</span>
                                <button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); DepartmentsPanel.removeDepartment('${dept.replace(/'/g, "\\'")}')" style="padding: 4px 10px;" title="Delete Department">
                                    <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                                </button>
                                <i data-lucide="chevron-down" class="chevron-icon" style="width:18px;height:18px;"></i>
                            </div>
                        </div>
                        <div class="dept-accordion-body ${isOpen ? 'open' : ''}">
                            <!-- Subjects Section -->
                            <div style="margin-bottom: 20px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                                    <h4 style="font-size:0.9rem;font-weight:700;color:hsl(var(--text-primary));display:flex;align-items:center;gap:8px;">
                                        <i data-lucide="book-open" style="width:16px;height:16px;color:hsl(var(--primary));"></i> Subjects (${deptSubjects.length})
                                    </h4>
                                </div>
                                ${deptSubjects.length === 0
                                    ? `<p style="color:hsl(var(--text-muted));font-size:0.85rem;font-style:italic;">No subjects assigned to this department. Import data or add subjects in the Subjects tab.</p>`
                                    : `<div class="dept-subjects-grid">
                                        ${deptSubjects.map(sub => {
                                            const typeClass = (sub.type || '').toLowerCase().includes('lab') || (sub.type || '').toLowerCase().includes('practical') ? 'lab' : 'theory';
                                            return `
                                                <div class="dept-subject-chip">
                                                    <div class="chip-info">
                                                        <span class="chip-code">${sub.code}</span>
                                                        <span class="chip-name" title="${sub.name}">${sub.name}</span>
                                                    </div>
                                                    <div class="chip-meta">
                                                        <span class="chip-type ${typeClass}">${sub.type || 'Theory'}</span>
                                                        <span class="chip-hours">${sub.hoursPerWeek || '-'} hrs/wk</span>
                                                        ${sub.year ? `<span style="font-size:0.68rem;color:hsl(var(--text-muted));">Year ${sub.year} · Sem ${sub.semester || '-'}</span>` : ''}
                                                    </div>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>`
                                }
                            </div>

                            <!-- Staff Section -->
                            <div style="margin-bottom: 20px;">
                                <h4 style="font-size:0.9rem;font-weight:700;color:hsl(var(--text-primary));display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                                    <i data-lucide="users" style="width:16px;height:16px;color:hsl(152 55% 38%);"></i> Staff (${deptStaff.length})
                                </h4>
                                ${deptStaff.length === 0
                                    ? `<p style="color:hsl(var(--text-muted));font-size:0.85rem;font-style:italic;">No staff assigned to this department.</p>`
                                    : `<div style="display:flex;flex-wrap:wrap;gap:8px;">
                                        ${deptStaff.map(st => `
                                            <div style="padding:8px 14px;background:hsl(var(--bg-base));border:1px solid hsl(var(--border-color));border-radius:20px;font-size:0.8rem;display:flex;align-items:center;gap:6px;">
                                                <span style="width:24px;height:24px;border-radius:50%;background:hsl(${color}/0.15);color:hsl(${color});display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.65rem;">${(st.name || st.id).charAt(0)}</span>
                                                <span style="font-weight:600;">${st.name || st.id}</span>
                                                <span style="color:hsl(var(--text-muted));font-size:0.72rem;">(${st.subjects ? st.subjects.length : 0} subj)</span>
                                            </div>
                                        `).join('')}
                                    </div>`
                                }
                            </div>

                            <!-- Sections Section -->
                            <div>
                                <h4 style="font-size:0.9rem;font-weight:700;color:hsl(var(--text-primary));display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                                    <i data-lucide="layers" style="width:16px;height:16px;color:hsl(38 75% 48%);"></i> Sections (${deptSections.length})
                                </h4>
                                ${deptSections.length === 0
                                    ? `<p style="color:hsl(var(--text-muted));font-size:0.85rem;font-style:italic;">No sections defined.</p>`
                                    : `<div style="display:flex;flex-wrap:wrap;gap:8px;">
                                        ${deptSections.map(sec => `
                                            <div style="padding:8px 16px;background:hsl(var(--bg-base));border:1px solid hsl(var(--border-color));border-radius:var(--radius-sm);font-size:0.82rem;">
                                                <strong style="color:hsl(var(--primary));">${sec.id}</strong>
                                                <span style="color:hsl(var(--text-secondary));margin-left:4px;">${sec.name}</span>
                                            </div>
                                        `).join('')}
                                    </div>`
                                }
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        container.innerHTML = html;
        lucide.createIcons();
    },

    toggleDept(dept) {
        this.expandedDepts[dept] = !this.expandedDepts[dept];
        this.renderOverview();
    },

    addDepartment() {
        const input = document.getElementById('dept-panel-new-name');
        const name = input.value.trim();
        if (!name) return app.showToast('Department name is required', 'error');

        let depts = DataStore.getDepartments();
        if (depts.includes(name)) return app.showToast('Department already exists', 'error');

        depts.push(name);
        depts.sort();
        DataStore.saveDepartments(depts);

        input.value = '';
        this.expandedDepts[name] = true;
        this.renderOverview();
        app.showToast('Department added successfully.', 'success');
    },

    removeDepartment(name) {
        if (!confirm(`Delete department "${name}"? This won't remove associated staff/subjects/sections, but it won't appear in lists.`)) return;
        let depts = DataStore.getDepartments();
        depts = depts.filter(d => d !== name);
        DataStore.saveDepartments(depts);
        delete this.expandedDepts[name];
        this.renderOverview();
        app.showToast('Department removed.', 'success');
    },

    // ══════════════════════════════════════════════════
    // TAB 2: SUBJECT-WISE TIMETABLE VIEW
    // ══════════════════════════════════════════════════
    renderSubjectTimetable() {
        const container = document.getElementById('dept-subject-timetable-container');
        if (!container) return;

        const depts = DataStore.getDepartments();
        const subjects = DataStore.getSubjects();
        const schedule = DataStore.getSchedule();
        const staff = DataStore.getStaff();
        const sections = DataStore.getSections();
        const template = DataStore.getActiveTemplate();
        const periods = template.periods;

        // Build filter bar
        let html = `
            <div class="card" style="border-top-left-radius:0;border-top-right-radius:0;margin-bottom:20px;">
                <div class="subj-tt-filter-bar">
                    <label for="subj-tt-dept-filter">Department:</label>
                    <select class="select-input" id="subj-tt-dept-filter" onchange="DepartmentsPanel.renderSubjectTimetable()" style="min-width:160px;">
                        <option value="">All Departments</option>
                        ${depts.map(d => `<option value="${d}">${d}</option>`).join('')}
                    </select>
                    <label for="subj-tt-type-filter" style="margin-left:8px;">Type:</label>
                    <select class="select-input" id="subj-tt-type-filter" onchange="DepartmentsPanel.renderSubjectTimetable()" style="min-width:120px;">
                        <option value="">All Types</option>
                        <option value="Theory">Theory</option>
                        <option value="Lab">Lab / Practical</option>
                    </select>
                    <label for="subj-tt-search" style="margin-left:8px;">Search:</label>
                    <input type="text" id="subj-tt-search" class="select-input" placeholder="Subject code or name..." onkeyup="DepartmentsPanel.renderSubjectTimetable()" style="min-width:180px;">
                </div>
            </div>
        `;

        // Preserve filter values
        const currentDeptFilter = document.getElementById('subj-tt-dept-filter')?.value || '';
        const currentTypeFilter = document.getElementById('subj-tt-type-filter')?.value || '';
        const currentSearch = document.getElementById('subj-tt-search')?.value || '';

        // Filter subjects
        let filteredSubjects = [...subjects];
        if (currentDeptFilter) {
            filteredSubjects = filteredSubjects.filter(s => s.dept === currentDeptFilter);
        }
        if (currentTypeFilter) {
            if (currentTypeFilter === 'Lab') {
                filteredSubjects = filteredSubjects.filter(s => (s.type || '').toLowerCase().includes('lab') || (s.type || '').toLowerCase().includes('practical'));
            } else {
                filteredSubjects = filteredSubjects.filter(s => !(s.type || '').toLowerCase().includes('lab') && !(s.type || '').toLowerCase().includes('practical'));
            }
        }
        if (currentSearch) {
            const q = currentSearch.toLowerCase();
            filteredSubjects = filteredSubjects.filter(s => (s.code || '').toLowerCase().includes(q) || (s.name || '').toLowerCase().includes(q));
        }

        if (schedule.length === 0) {
            html += `
                <div class="card" style="text-align:center; padding: 60px 20px; color: hsl(var(--text-muted));">
                    <i data-lucide="calendar-x" style="width:48px;height:48px;margin:0 auto 16px;opacity:0.3;display:block;"></i>
                    <p style="font-size:1rem;font-weight:600;margin-bottom:8px;">No Timetable Generated Yet</p>
                    <p style="font-size:0.85rem;">Run the CSP Generator from the Timetable Gen Dashboard to see subject-wise schedules.</p>
                </div>
            `;
        } else if (filteredSubjects.length === 0) {
            html += `
                <div class="card" style="text-align:center; padding: 40px 20px; color: hsl(var(--text-muted));">
                    <p style="font-size:0.9rem;">No subjects match the current filters.</p>
                </div>
            `;
        } else {
            filteredSubjects.forEach(sub => {
                const subjectSlots = schedule.filter(s => s.subjectCode === sub.code);
                const typeClass = (sub.type || '').toLowerCase().includes('lab') || (sub.type || '').toLowerCase().includes('practical') ? 'lab' : 'theory';

                html += `
                    <div class="subj-tt-schedule-card">
                        <div class="subj-tt-schedule-header">
                            <div style="display:flex;align-items:center;gap:12px;">
                                <span style="font-weight:700;font-size:0.95rem;color:hsl(var(--primary));">${sub.code}</span>
                                <span style="font-weight:600;font-size:0.9rem;color:hsl(var(--text-primary));">${sub.name}</span>
                                <span class="chip-type ${typeClass}" style="font-size:0.7rem;padding:2px 8px;border-radius:12px;font-weight:600;">${sub.type || 'Theory'}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:12px;font-size:0.8rem;color:hsl(var(--text-muted));">
                                <span class="badge" style="background:hsl(var(--primary)/0.08);color:hsl(var(--primary));">${sub.dept}</span>
                                <span><strong>${subjectSlots.length}</strong> slots/week</span>
                                <span>${sub.hoursPerWeek || '-'} hrs/wk target</span>
                            </div>
                        </div>
                        ${subjectSlots.length === 0
                            ? `<div style="padding:20px;text-align:center;color:hsl(var(--text-muted));font-size:0.85rem;font-style:italic;">Not scheduled in current timetable</div>`
                            : `<div class="subj-tt-slots-grid">
                                ${subjectSlots.map(slot => {
                                    const teacher = staff.find(t => t.id === slot.currentTeacherId) || staff.find(t => t.id === slot.teacherId);
                                    const section = sections.find(sec => sec.id === slot.sectionId);
                                    const period = periods[slot.period];
                                    const timeStr = period ? `${period.startTime} - ${period.endTime}` : `Period ${slot.period + 1}`;
                                    return `
                                        <div class="subj-tt-slot-item">
                                            <div style="display:flex;justify-content:space-between;align-items:center;">
                                                <span class="slot-day">${slot.day}</span>
                                                <span class="slot-section">${slot.sectionId}</span>
                                            </div>
                                            <div class="slot-time">${timeStr} · ${slot.roomName || 'TBD'}</div>
                                            <div class="slot-teacher">
                                                <i data-lucide="user" style="width:12px;height:12px;display:inline;vertical-align:middle;margin-right:4px;"></i>
                                                ${teacher ? teacher.name : slot.teacherId}
                                                ${slot.isSubstituted ? '<span style="color:hsl(var(--warning));font-size:0.7rem;font-weight:700;margin-left:6px;">⟳ Substituted</span>' : ''}
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>`
                        }
                    </div>
                `;
            });
        }

        container.innerHTML = html;

        // Restore filter values
        const deptEl = document.getElementById('subj-tt-dept-filter');
        const typeEl = document.getElementById('subj-tt-type-filter');
        const searchEl = document.getElementById('subj-tt-search');
        if (deptEl) deptEl.value = currentDeptFilter;
        if (typeEl) typeEl.value = currentTypeFilter;
        if (searchEl) searchEl.value = currentSearch;

        lucide.createIcons();
    },

    // ══════════════════════════════════════════════════
    // TAB 3: CUSTOMIZATIONS — Per-Department Settings
    // ══════════════════════════════════════════════════
    renderCustomizations() {
        const container = document.getElementById('dept-customizations-container');
        if (!container) return;

        const depts = DataStore.getDepartments();
        const deptConfigs = this._getDeptConfigs();

        let html = `
            <div class="card" style="border-top-left-radius:0;border-top-right-radius:0;margin-bottom:20px;">
                <div style="padding:16px 20px;">
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                        <i data-lucide="settings" style="width:20px;height:20px;color:hsl(var(--primary));"></i>
                        <h3 style="font-size:1rem;font-weight:700;">Department Customization Settings</h3>
                    </div>
                    <p style="font-size:0.83rem;color:hsl(var(--text-secondary));line-height:1.5;">
                        Configure department-level settings including HOD, abbreviation, color theme, and operational notes. Changes are saved automatically per department.
                    </p>
                </div>
            </div>
        `;

        if (depts.length === 0) {
            html += `
                <div class="card" style="text-align:center; padding: 60px 20px; color: hsl(var(--text-muted));">
                    <p style="font-size:0.9rem;">No departments to customize. Add departments first.</p>
                </div>
            `;
        } else {
            depts.forEach((dept, idx) => {
                const config = deptConfigs[dept] || {};
                const color = this._getDeptColor(idx);
                html += `
                    <div class="dept-custom-section">
                        <h4>
                            <span style="width:28px;height:28px;border-radius:var(--radius-sm);background:hsl(${color});color:white;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:800;">${dept.substring(0,3).toUpperCase()}</span>
                            ${dept}
                        </h4>
                        <div class="dept-custom-grid">
                            <div class="dept-custom-field">
                                <label>Department Abbreviation</label>
                                <input type="text" value="${config.abbreviation || dept.substring(0,4).toUpperCase()}" onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'abbreviation', this.value)" placeholder="e.g. CSE">
                            </div>
                            <div class="dept-custom-field">
                                <label>Head of Department (HOD)</label>
                                <input type="text" value="${config.hod || ''}" onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'hod', this.value)" placeholder="e.g. Dr. Smith">
                            </div>
                            <div class="dept-custom-field">
                                <label>Max Hours/Day per Staff</label>
                                <input type="number" value="${config.maxHoursPerDay || 5}" min="1" max="10" onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'maxHoursPerDay', parseInt(this.value))">
                            </div>
                            <div class="dept-custom-field">
                                <label>Max Hours/Week per Staff</label>
                                <input type="number" value="${config.maxHoursPerWeek || 24}" min="1" max="40" onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'maxHoursPerWeek', parseInt(this.value))">
                            </div>
                            <div class="dept-custom-field">
                                <label>Preferred Lab Days</label>
                                <select onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'preferredLabDays', this.value)">
                                    <option value="Any" ${(config.preferredLabDays || 'Any') === 'Any' ? 'selected' : ''}>Any Day</option>
                                    <option value="Mon-Wed" ${config.preferredLabDays === 'Mon-Wed' ? 'selected' : ''}>Monday - Wednesday</option>
                                    <option value="Thu-Fri" ${config.preferredLabDays === 'Thu-Fri' ? 'selected' : ''}>Thursday - Friday</option>
                                    <option value="Alternate" ${config.preferredLabDays === 'Alternate' ? 'selected' : ''}>Alternate Days</option>
                                </select>
                            </div>
                            <div class="dept-custom-field">
                                <label>Priority Level</label>
                                <select onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'priority', this.value)">
                                    <option value="Normal" ${(config.priority || 'Normal') === 'Normal' ? 'selected' : ''}>Normal</option>
                                    <option value="High" ${config.priority === 'High' ? 'selected' : ''}>High</option>
                                    <option value="Critical" ${config.priority === 'Critical' ? 'selected' : ''}>Critical</option>
                                </select>
                            </div>
                        </div>
                        <div style="margin-top:16px;">
                            <div class="dept-custom-field">
                                <label>Department Notes / Remarks</label>
                                <input type="text" value="${config.notes || ''}" onchange="DepartmentsPanel.saveDeptConfig('${dept.replace(/'/g, "\\'")}', 'notes', this.value)" placeholder="Any special remarks or scheduling instructions..." style="width:100%;">
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        container.innerHTML = html;
        lucide.createIcons();
    },

    // ── Dept Configs Persistence ──
    _getDeptConfigs() {
        try {
            return JSON.parse(localStorage.getItem('tt_dept_configs')) || {};
        } catch(e) { return {}; }
    },
    _saveDeptConfigs(configs) {
        localStorage.setItem('tt_dept_configs', JSON.stringify(configs));
    },
    saveDeptConfig(dept, key, value) {
        const configs = this._getDeptConfigs();
        if (!configs[dept]) configs[dept] = {};
        configs[dept][key] = value;
        this._saveDeptConfigs(configs);
        app.showToast(`${dept} — ${key} updated.`, 'success');
    },

    // ── Bulk Timetable View (All Sections) ──
    renderBulkTimetable() {
        const container = document.getElementById('dept-bulk-timetable-container');
        if (!container) return;

        const depts = DataStore.getDepartments();

        const currentDeptFilter = this.bulkDeptFilter || 'ALL';
        const currentYearFilter = this.bulkYearFilter || 'ALL';
        const currentSearch = this.bulkSearchQuery || '';

        let html = `
            <div class="card" style="border-top-left-radius:0;border-top-right-radius:0;margin-bottom:20px;">
                <div style="padding: 16px 20px; display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <label for="bulk-dept-filter" style="font-weight:600; font-size:0.85rem;">Department:</label>
                        <select class="select-input" id="bulk-dept-filter" onchange="DepartmentsPanel.handleBulkFilterChange()" style="min-width:140px;">
                            <option value="ALL" ${currentDeptFilter === 'ALL' ? 'selected' : ''}>All Departments</option>
                            ${depts.map(d => `<option value="${d}" ${currentDeptFilter === d ? 'selected' : ''}>${d}</option>`).join('')}
                        </select>
                    </div>

                    <div style="display:flex; align-items:center; gap:8px;">
                        <label for="bulk-year-filter" style="font-weight:600; font-size:0.85rem;">Year:</label>
                        <select class="select-input" id="bulk-year-filter" onchange="DepartmentsPanel.handleBulkFilterChange()" style="min-width:120px;">
                            <option value="ALL" ${currentYearFilter === 'ALL' ? 'selected' : ''}>All Years</option>
                            <option value="1" ${currentYearFilter === '1' ? 'selected' : ''}>1st Year</option>
                            <option value="2" ${currentYearFilter === '2' ? 'selected' : ''}>2nd Year</option>
                            <option value="3" ${currentYearFilter === '3' ? 'selected' : ''}>3rd Year</option>
                            <option value="4" ${currentYearFilter === '4' ? 'selected' : ''}>4th Year</option>
                        </select>
                    </div>

                    <div style="display:flex; align-items:center; gap:8px; flex: 1; min-width: 200px;">
                        <label for="bulk-search-filter" style="font-weight:600; font-size:0.85rem;">Search:</label>
                        <input type="text" id="bulk-search-filter" class="select-input" placeholder="Search subject, teacher, room..." value="${currentSearch}" onkeyup="DepartmentsPanel.handleBulkSearch(event)" style="width:100%;">
                    </div>

                    <div style="display:flex; gap:8px; margin-left: auto;">
                        <button class="btn btn-secondary" onclick="DepartmentsPanel.publishSchedule()" style="background:hsl(var(--success)/0.1); color:hsl(var(--success)); border:none;">
                            <i data-lucide="upload-cloud"></i> Bulk Publish
                        </button>
                        <button class="btn btn-secondary" onclick="DepartmentsPanel.exportBulkExcel()">
                            <i data-lucide="file-spreadsheet"></i> Export Excel
                        </button>
                        <button class="btn btn-primary" onclick="DepartmentsPanel.printBulkTimetables()">
                            <i data-lucide="printer"></i> Print / PDF
                        </button>
                    </div>
                </div>
            </div>
            <div id="bulk-timetables-list-container" style="display: flex; flex-direction: column; gap: 24px;">
                <!-- Section timetables populated here -->
            </div>
        `;

        container.innerHTML = html;
        this.renderBulkTimetablesList();
        lucide.createIcons();
    },

    handleBulkFilterChange() {
        this.bulkDeptFilter = document.getElementById('bulk-dept-filter').value;
        this.bulkYearFilter = document.getElementById('bulk-year-filter').value;
        this.renderBulkTimetablesList();
    },

    handleBulkSearch(event) {
        this.bulkSearchQuery = event.target.value;
        this.renderBulkTimetablesList();
    },

    renderBulkTimetablesList() {
        const listContainer = document.getElementById('bulk-timetables-list-container');
        if (!listContainer) return;

        const schedule = DataStore.getSchedule();
        const staff = DataStore.getStaff();
        const subjects = DataStore.getSubjects();
        const sections = DataStore.getSections();

        const filteredDepts = this.bulkDeptFilter || 'ALL';
        const filteredYear = this.bulkYearFilter || 'ALL';
        const searchQuery = (this.bulkSearchQuery || '').toLowerCase();

        let visibleSections = sections.filter(sect => {
            if (filteredDepts !== 'ALL' && sect.dept !== filteredDepts) return false;
            if (filteredYear !== 'ALL') {
                const yearSuffix = 'Y' + filteredYear;
                if (!sect.id.endsWith(yearSuffix) && !sect.name.includes(filteredYear + 'st') && !sect.name.includes(filteredYear + 'nd') && !sect.name.includes(filteredYear + 'rd') && !sect.name.includes(filteredYear + 'th')) {
                    return false;
                }
            }
            return true;
        });

        let html = '';
        let sectionsRendered = 0;

        visibleSections.forEach(sect => {
            const template = DataStore.getActiveTemplate(sect.id);
            const workingDays = template.workingDays;
            const periods = template.periods;

            // Find schedule for this section
            const sectSchedule = schedule.filter(s => s.sectionId === sect.id);

            // Apply search inside the schedule if query exists
            if (searchQuery) {
                let matchesSearch = false;
                sectSchedule.forEach(s => {
                    const sub = subjects.find(sub => sub.code === s.subjectCode);
                    const teacher = staff.find(t => t.id === s.teacherId);
                    const subName = sub ? sub.name : '';
                    const teacherName = teacher ? teacher.name : '';
                    if (s.subjectCode.toLowerCase().includes(searchQuery) ||
                        subName.toLowerCase().includes(searchQuery) ||
                        s.roomName.toLowerCase().includes(searchQuery) ||
                        teacherName.toLowerCase().includes(searchQuery) ||
                        s.teacherId.toLowerCase().includes(searchQuery)) {
                        matchesSearch = true;
                    }
                });
                // Check if section name itself matches
                if (sect.name.toLowerCase().includes(searchQuery) || sect.id.toLowerCase().includes(searchQuery)) {
                    matchesSearch = true;
                }

                if (!matchesSearch) return; // Skip this section
            }

            sectionsRendered++;

            // Calculate total working/scheduled hours
            const totalHours = sectSchedule.length;

            // Build Matrix table of subjects/faculty/rooms
            const subMap = {};
            sectSchedule.forEach(s => {
                const key = `${s.subjectCode}::${s.teacherId}::${s.roomName}`;
                subMap[key] = (subMap[key] || 0) + 1;
            });

            let matrixRows = Object.entries(subMap).map(([key, count]) => {
                const [subCode, teacherId, roomName] = key.split('::');
                const sub = subjects.find(s => s.code === subCode);
                const teacher = staff.find(t => t.id === teacherId);
                return `
                    <tr>
                        <td style="font-weight:600;">${subCode}</td>
                        <td>${sub ? sub.name : 'Unknown'}</td>
                        <td><span style="font-weight:600; color:hsl(var(--primary));">${teacher ? teacher.name : teacherId}</span></td>
                        <td><span class="badge" style="background:hsl(var(--primary)/0.08); color:hsl(var(--primary));">${roomName}</span></td>
                        <td style="text-align:center; font-weight:700;">${count} hrs/week</td>
                    </tr>
                `;
            }).join('');

            if (matrixRows === '') {
                matrixRows = `<tr><td colspan="5" style="text-align:center; color:hsl(var(--text-muted)); padding:12px;">No hours scheduled yet. Run the CSP Generator first.</td></tr>`;
            }

            html += `
                <div class="card" style="padding: 20px; overflow: hidden; border-left: 5px solid hsl(var(--primary));">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid hsl(var(--border-color)); padding-bottom:12px; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
                        <div>
                            <h3 style="font-size:1.15rem; font-weight:700; margin:0; display:flex; align-items:center; gap:8px;">
                                <i data-lucide="layers" style="color:hsl(var(--primary));"></i>
                                ${sect.name} <span style="font-size: 0.8rem; font-weight:600; color:hsl(var(--text-muted));">(${sect.id})</span>
                            </h3>
                            <p style="font-size:0.75rem; color:hsl(var(--text-secondary)); margin-top:2px;">Department: ${sect.dept}</p>
                        </div>
                        <div style="display:flex; gap:8px; align-items:center;">
                            <span class="badge" style="background:hsl(var(--primary)/0.1); color:hsl(var(--primary)); font-weight:700; font-size:0.8rem; padding: 6px 12px; border-radius: 20px;">
                                ${totalHours} Contact Hours / Week
                            </span>
                        </div>
                    </div>

                    <!-- Timetable Grid -->
                    <div class="timetable-container" style="box-shadow:none; border:1px solid hsl(var(--border-color)); border-radius:var(--radius-md); overflow-x:auto;">
                        <div class="timetable-grid" style="grid-template-columns: 100px repeat(${workingDays.length}, minmax(150px, 1fr));">
                            <div class="grid-header">Slots</div>
                            ${workingDays.map(day => `<div class="grid-header day-header"><div>${day}</div></div>`).join('')}
                            
                            ${periods.map((slot, periodIdx) => {
                                if (slot.isBreak) {
                                    return `
                                        <div class="time-col" style="height: 44px; justify-content:center;">
                                            <span>${slot.label}</span>
                                            <span style="font-size:0.6rem; color:hsl(var(--text-muted));">${slot.startTime} - ${slot.endTime}</span>
                                        </div>
                                        <div class="schedule-cell break-row" style="grid-column: span ${workingDays.length}; display: flex; align-items: center; justify-content: center; background: hsl(var(--warning)/0.08); border-left: 4px solid hsl(var(--warning)); color: hsl(var(--warning)); font-weight: 600; font-size: 0.8rem; height: 44px;">
                                            <i data-lucide="coffee" style="width:14px; height:14px; margin-right:6px;"></i> ${slot.label} (${slot.startTime} - ${slot.endTime})
                                        </div>
                                    `;
                                }

                                let slotHtml = `
                                    <div class="time-col" style="height: 64px; justify-content:center;">
                                        <span style="font-weight:600;">${slot.label}</span>
                                        <span style="font-size:0.6rem; color:hsl(var(--text-muted)); margin-top:2px;">${slot.startTime} - ${slot.endTime}</span>
                                    </div>
                                `;

                                workingDays.forEach(day => {
                                    const match = sectSchedule.find(s => s.day === day && s.period === periodIdx);
                                    if (match) {
                                        const sub = subjects.find(s => s.code === match.subjectCode);
                                        const teacher = staff.find(t => t.id === match.teacherId);
                                        const indicatorColor = match.backupTeacherId ? 'green' : 'red';
                                        
                                        slotHtml += `
                                            <div class="schedule-cell" onclick="app.openSlotModal('${match.id}')" style="height: 64px; padding: 6px; display:flex; flex-direction:column; justify-content:space-between; cursor:pointer;">
                                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                                    <span style="font-weight:700; font-size:0.8rem; color:hsl(var(--text-main));">${match.subjectCode}</span>
                                                    <span class="cell-status-badge ${indicatorColor}" style="width:6px; height:6px;"></span>
                                                </div>
                                                <div style="font-size:0.65rem; color:hsl(var(--text-muted)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${sub ? sub.name : ''}">
                                                    ${sub ? sub.name : 'Unknown'}
                                                </div>
                                                <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.65rem; font-weight:600;">
                                                    <span style="color:hsl(var(--text-muted)); background:hsl(var(--bg-surface-elevated)); padding:1px 4px; border-radius:3px; border:1px solid hsl(var(--border-color));">${match.roomName}</span>
                                                    <span style="color:hsl(var(--primary));">${teacher ? teacher.name.split(' ')[0] : teacherId}</span>
                                                </div>
                                            </div>
                                        `;
                                    } else {
                                        slotHtml += `<div class="schedule-cell empty" style="height: 64px;"></div>`;
                                    }
                                });

                                return slotHtml;
                            }).join('')}
                        </div>
                    </div>

                    <!-- Subjects, Faculty, Room Matrix -->
                    <div style="margin-top: 16px;">
                        <details style="border: 1px solid hsl(var(--border-color)); border-radius: var(--radius-sm); background: hsl(var(--bg-surface-elevated));">
                            <summary style="padding: 10px 14px; font-size: 0.8rem; font-weight: 600; cursor: pointer; color: hsl(var(--text-main)); display: flex; align-items: center; gap: 6px; user-select: none;">
                                <i data-lucide="list-collapse" style="width:14px; height:14px;"></i>
                                Subject-Faculty-Room Matrix &amp; Hours Allocation Detail
                            </summary>
                            <div style="padding: 0 14px 14px 14px; overflow-x: auto;">
                                <table class="data-table" style="margin-top: 8px; width: 100%; border:1px solid hsl(var(--border-color));">
                                    <thead>
                                        <tr>
                                            <th>Subject Code</th>
                                            <th>Subject Name</th>
                                            <th>Faculty Member</th>
                                            <th>Classroom/Lab</th>
                                            <th style="text-align:center;">Working Hours</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${matrixRows}
                                    </tbody>
                                </table>
                            </div>
                        </details>
                    </div>
                </div>
            `;
        });

        if (sectionsRendered === 0) {
            listContainer.innerHTML = `
                <div class="card" style="text-align:center; padding: 40px; color: hsl(var(--text-muted));">
                    <i data-lucide="alert-circle" style="width:32px; height:32px; margin: 0 auto 12px; stroke-width: 1.5;"></i>
                    <p style="font-size:0.9rem;">No class sections match the search criteria.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        listContainer.innerHTML = html;
        lucide.createIcons();
    },

    publishSchedule() {
        const schedule = DataStore.getSchedule();
        if (schedule.length === 0) {
            app.showToast('No schedule generated to publish.', 'error');
            return;
        }

        const label = prompt('Enter a name or label for this published timetable version:', `Published Version ${DataStore.getTimetableVersions().length + 1}`);
        if (label === null) return; // Canceled

        try {
            const version = DataStore.createTimetableVersion(schedule, label);
            app.showToast(`Bulk schedule successfully published as version v${version.versionNumber}!`, 'success');
            if (typeof VersionManager !== 'undefined') {
                VersionManager.render();
            }
        } catch(e) {
            app.showToast('Failed to publish schedule version.', 'error');
            console.error(e);
        }
    },

    exportBulkExcel() {
        if (typeof XLSX === 'undefined') {
            app.showToast('Excel library not loaded yet.', 'error');
            return;
        }
        const wb = XLSX.utils.book_new();
        const schedule = DataStore.getSchedule();
        const sections = DataStore.getSections();
        const staff = DataStore.getStaff();
        const subjects = DataStore.getSubjects();
        
        const filteredDepts = this.bulkDeptFilter || 'ALL';
        const filteredYear = this.bulkYearFilter || 'ALL';
        
        let exportedCount = 0;
        
        sections.forEach(sect => {
            if (filteredDepts !== 'ALL' && sect.dept !== filteredDepts) return;
            if (filteredYear !== 'ALL') {
                const yearSuffix = 'Y' + filteredYear;
                if (!sect.id.endsWith(yearSuffix) && !sect.name.includes(filteredYear + 'st') && !sect.name.includes(filteredYear + 'nd') && !sect.name.includes(filteredYear + 'rd') && !sect.name.includes(filteredYear + 'th')) {
                    return;
                }
            }
            
            exportedCount++;
            const template = DataStore.getActiveTemplate(sect.id);
            const workingDays = template.workingDays;
            const periods = template.periods;
            
            const rows = [];
            rows.push([`${sect.name} (${sect.id}) Timetable`]);
            rows.push([]);
            
            const headerRow = ['Slots', ...workingDays];
            rows.push(headerRow);
            
            periods.forEach((slot, periodIdx) => {
                if (slot.isBreak) {
                    rows.push([`${slot.label} (${slot.startTime} - ${slot.endTime})`, ...Array(workingDays.length).fill('-')]);
                    return;
                }
                
                const rowData = [`${slot.label} (${slot.startTime} - ${slot.endTime})`];
                workingDays.forEach(day => {
                    const match = schedule.find(s => s.sectionId === sect.id && s.day === day && s.period === periodIdx);
                    if (match) {
                        const sub = subjects.find(s => s.code === match.subjectCode);
                        const teacher = staff.find(t => t.id === match.teacherId);
                        const room = match.roomName;
                        const subName = sub ? sub.name : match.subjectCode;
                        const teacherName = teacher ? teacher.name : match.teacherId;
                        rowData.push(`${match.subjectCode} - ${subName}\nFac: ${teacherName}\nRoom: ${room}`);
                    } else {
                        rowData.push('');
                    }
                });
                rows.push(rowData);
            });
            
            rows.push([]);
            rows.push(['Subject Code', 'Subject Name', 'Faculty', 'Room', 'Scheduled Hours / Week']);
            
            const sectSchedule = schedule.filter(s => s.sectionId === sect.id);
            const subMap = {};
            sectSchedule.forEach(s => {
                const key = `${s.subjectCode}::${s.teacherId}::${s.roomName}`;
                subMap[key] = (subMap[key] || 0) + 1;
            });
            
            Object.entries(subMap).forEach(([key, count]) => {
                const [subCode, teacherId, roomName] = key.split('::');
                const sub = subjects.find(s => s.code === subCode);
                const teacher = staff.find(t => t.id === teacherId);
                rows.push([
                    subCode,
                    sub ? sub.name : 'Unknown',
                    teacher ? teacher.name : teacherId,
                    roomName,
                    count
                ]);
            });
            
            const ws = XLSX.utils.aoa_to_sheet(rows);
            const sheetName = sect.id.substring(0, 30);
            XLSX.utils.book_append_sheet(wb, ws, sheetName);
        });
        
        if (exportedCount === 0) {
            app.showToast('No timetables to export with current filters.', 'warning');
            return;
        }
        
        const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([wbout], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bulk_timetable_export_${Date.now()}.xlsx`;
        a.click();
        URL.revokeObjectURL(url);
        app.showToast(`Successfully exported ${exportedCount} timetables to Excel!`, 'success');
    },

    printBulkTimetables() {
        const printWindow = window.open('', '_blank');
        const schedule = DataStore.getSchedule();
        const sections = DataStore.getSections();
        const staff = DataStore.getStaff();
        const subjects = DataStore.getSubjects();
        
        const filteredDepts = this.bulkDeptFilter || 'ALL';
        const filteredYear = this.bulkYearFilter || 'ALL';
        const searchQuery = (this.bulkSearchQuery || '').toLowerCase();
        
        let stylesHtml = '';
        document.querySelectorAll('style, link[rel="stylesheet"]').forEach(el => {
            stylesHtml += el.outerHTML;
        });
        
        let contentHtml = '';
        let count = 0;
        
        sections.forEach(sect => {
            if (filteredDepts !== 'ALL' && sect.dept !== filteredDepts) return;
            if (filteredYear !== 'ALL') {
                const yearSuffix = 'Y' + filteredYear;
                if (!sect.id.endsWith(yearSuffix) && !sect.name.includes(filteredYear + 'st') && !sect.name.includes(filteredYear + 'nd') && !sect.name.includes(filteredYear + 'rd') && !sect.name.includes(filteredYear + 'th')) {
                    return;
                }
            }
            
            const template = DataStore.getActiveTemplate(sect.id);
            const workingDays = template.workingDays;
            const periods = template.periods;
            
            const sectSchedule = schedule.filter(s => s.sectionId === sect.id);
            
            if (searchQuery) {
                let matched = false;
                sectSchedule.forEach(s => {
                    const sub = subjects.find(sub => sub.code === s.subjectCode);
                    const teacher = staff.find(t => t.id === s.teacherId);
                    const subName = sub ? sub.name : '';
                    const teacherName = teacher ? teacher.name : '';
                    if (s.subjectCode.toLowerCase().includes(searchQuery) ||
                        subName.toLowerCase().includes(searchQuery) ||
                        s.roomName.toLowerCase().includes(searchQuery) ||
                        teacherName.toLowerCase().includes(searchQuery) ||
                        s.teacherId.toLowerCase().includes(searchQuery)) {
                        matched = true;
                    }
                });
                if (sect.name.toLowerCase().includes(searchQuery) || sect.id.toLowerCase().includes(searchQuery)) {
                    matched = true;
                }
                if (!matched) return;
            }
            
            count++;
            
            let gridHtml = `
                <div class="timetable-container" style="box-shadow:none; border: 1px solid #ccc; margin-bottom: 20px; width:100%; overflow:hidden;">
                    <div class="timetable-grid" style="grid-template-columns: 100px repeat(${workingDays.length}, minmax(120px, 1fr));">
                        <div class="grid-header">Slots</div>
                        ${workingDays.map(day => `<div class="grid-header day-header"><div>${day}</div></div>`).join('')}
                        
                        ${periods.map((slot, periodIdx) => {
                            if (slot.isBreak) {
                                return `
                                    <div class="time-col" style="height: 40px; font-size: 0.75rem;">
                                        <span>${slot.label}</span>
                                        <span style="font-size:0.6rem;">${slot.startTime} - ${slot.endTime}</span>
                                    </div>
                                    <div class="schedule-cell break-row" style="grid-column: span ${workingDays.length}; height: 40px; font-size: 0.75rem; background: #fcf8e3; border-left: 4px solid #f0ad4e; color: #c09853; display:flex; align-items:center; justify-content:center; font-weight:600;">
                                        ${slot.label} (${slot.startTime} - ${slot.endTime})
                                    </div>
                                `;
                            }
                            
                            let slotHtml = `<div class="time-col" style="font-size: 0.75rem;"><span>${slot.label}</span><span style="font-size:0.6rem;">${slot.startTime} - ${slot.endTime}</span></div>`;
                            
                            workingDays.forEach(day => {
                                const match = sectSchedule.find(s => s.day === day && s.period === periodIdx);
                                if (match) {
                                    const sub = subjects.find(s => s.code === match.subjectCode);
                                    const teacher = staff.find(t => t.id === match.teacherId);
                                    const subName = sub ? sub.name : 'Unknown';
                                    const teacherName = teacher ? teacher.name : match.teacherId;
                                    slotHtml += `
                                        <div class="schedule-cell" style="padding: 6px; font-size: 0.75rem; border: 1px solid #eee;">
                                            <div style="font-weight:700; color:#333;">${match.subjectCode}</div>
                                            <div style="font-size:0.65rem; color:#666; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${subName}</div>
                                            <div style="display:flex; justify-content:space-between; margin-top:2px; font-size:0.65rem;">
                                                <span style="background:#eee; padding:1px 4px; border-radius:3px;">${match.roomName}</span>
                                                <span style="color:#007bff; font-weight:600;">${teacherName}</span>
                                            </div>
                                        </div>
                                    `;
                                } else {
                                    slotHtml += `<div class="schedule-cell empty" style="border: 1px solid #eee;"></div>`;
                                }
                            });
                            return slotHtml;
                        }).join('')}
                    </div>
                </div>
            `;
            
            const subMap = {};
            sectSchedule.forEach(s => {
                const key = `${s.subjectCode}::${s.teacherId}::${s.roomName}`;
                subMap[key] = (subMap[key] || 0) + 1;
            });
            
            let matrixHtml = `
                <table style="width:100%; border-collapse:collapse; font-size:0.75rem; margin-top:10px;">
                    <thead>
                        <tr style="background:#f5f5f5;">
                            <th style="border:1px solid #ddd; padding:6px; text-align:left;">Subject Code</th>
                            <th style="border:1px solid #ddd; padding:6px; text-align:left;">Subject Name</th>
                            <th style="border:1px solid #ddd; padding:6px; text-align:left;">Faculty Member</th>
                            <th style="border:1px solid #ddd; padding:6px; text-align:left;">Room/Lab</th>
                            <th style="border:1px solid #ddd; padding:6px; text-align:center;">Working Hours/Week</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.entries(subMap).map(([key, count]) => {
                            const [subCode, teacherId, roomName] = key.split('::');
                            const sub = subjects.find(s => s.code === subCode);
                            const teacher = staff.find(t => t.id === teacherId);
                            return `
                                <tr>
                                    <td style="border:1px solid #ddd; padding:6px; font-weight:600;">${subCode}</td>
                                    <td style="border:1px solid #ddd; padding:6px;">${sub ? sub.name : 'Unknown'}</td>
                                    <td style="border:1px solid #ddd; padding:6px;">${teacher ? teacher.name : teacherId}</td>
                                    <td style="border:1px solid #ddd; padding:6px;">${roomName}</td>
                                    <td style="border:1px solid #ddd; padding:6px; text-align:center; font-weight:700;">${count} hrs</td>
                                </tr>
                            `;
                        }).join('')}
                        ${Object.keys(subMap).length === 0 ? '<tr><td colspan="5" style="border:1px solid #ddd; padding:10px; text-align:center; color:#999;">No classes scheduled.</td></tr>' : ''}
                    </tbody>
                </table>
            `;
            
            contentHtml += `
                <div class="print-page" style="page-break-after: always; padding: 20px; font-family: sans-serif;">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:10px; margin-bottom:20px;">
                        <div>
                            <h2 style="margin:0; font-size:1.4rem; color:#111;">College Timetable Management</h2>
                            <div style="font-size:0.8rem; color:#666; margin-top:2px;">Bulk Export View · Section Wise Timetable</div>
                        </div>
                        <div style="text-align:right;">
                            <h3 style="margin:0; font-size:1.2rem; color:#0056b3;">${sect.name}</h3>
                            <span style="font-size:0.75rem; background:#e1ecf4; color:#0056b3; padding:2px 8px; border-radius:10px; font-weight:600; display:inline-block; margin-top:4px;">Section ID: ${sect.id}</span>
                        </div>
                    </div>
                    ${gridHtml}
                    <div style="margin-top:15px;">
                        <h4 style="margin:0 0 5px 0; font-size:0.85rem; color:#333; text-transform:uppercase; letter-spacing:0.5px;">Schedule & Resource Utilization Summary</h4>
                        ${matrixHtml}
                    </div>
                </div>
            `;
        });
        
        if (count === 0) {
            printWindow.close();
            app.showToast('No timetables to print matching current filter.', 'warning');
            return;
        }
        
        printWindow.document.write(`
            <html>
                <head>
                    <title>Bulk Timetable Print</title>
                    ${stylesHtml}
                    <style>
                        body { background: white !important; color: black !important; padding: 20px; }
                        .timetable-grid { display: grid !important; }
                        .schedule-cell { border: 1px solid #ddd !important; }
                        @media print {
                            .print-page { page-break-after: always; }
                            body { padding: 0; }
                        }
                    </style>
                </head>
                <body>
                    ${contentHtml}
                    <script>
                        window.onload = function() {
                            window.print();
                        }
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    }
};

// ═══════════════════════════════════════════════════════════════
// STAFF CRUD MANAGER
// ═══════════════════════════════════════════════════════════════
const StaffCRUD = {
    _populateDeptDropdown(selectId) {
        const sel = document.getElementById(selectId);
        if (!sel) return;
        const depts = DataStore.getDepartments();
        sel.innerHTML = depts.map(d => `<option value="${d}">${d}</option>`).join('');
    },

    openAdd() {
        document.getElementById('staff-crud-title').textContent = 'Add New Staff Member';
        document.getElementById('staff-crud-id').value = '';
        document.getElementById('staff-crud-name').value = '';
        document.getElementById('staff-crud-subjects').value = '';
        document.getElementById('staff-crud-maxhours').value = '18';
        document.getElementById('staff-crud-designation').value = 'Assistant Professor';
        this._populateDeptDropdown('staff-crud-dept');
        document.getElementById('staff-crud-modal').classList.add('active');
        lucide.createIcons();
    },

    openEdit(staffId) {
        const staff = DataStore.getStaff();
        const s = staff.find(x => x.id === staffId);
        if (!s) return;
        document.getElementById('staff-crud-title').textContent = 'Edit Staff Member';
        document.getElementById('staff-crud-id').value = s.id;
        document.getElementById('staff-crud-name').value = s.name || '';
        document.getElementById('staff-crud-subjects').value = (s.subjects || []).join(', ');
        document.getElementById('staff-crud-maxhours').value = s.maxHoursPerWeek || 18;
        this._populateDeptDropdown('staff-crud-dept');
        document.getElementById('staff-crud-dept').value = s.dept || '';
        document.getElementById('staff-crud-designation').value = s.designation || 'Assistant Professor';
        document.getElementById('staff-crud-modal').classList.add('active');
        lucide.createIcons();
    },

    save() {
        const name = document.getElementById('staff-crud-name').value.trim();
        if (!name) { app.showToast('Name is required.', 'danger'); return; }
        const dept = document.getElementById('staff-crud-dept').value;
        const designation = document.getElementById('staff-crud-designation').value;
        const maxHours = parseInt(document.getElementById('staff-crud-maxhours').value) || 18;
        const subjectsRaw = document.getElementById('staff-crud-subjects').value;
        const subjects = subjectsRaw.split(',').map(s => s.trim()).filter(Boolean);
        const existingId = document.getElementById('staff-crud-id').value;

        const staff = DataStore.getStaff();
        if (existingId) {
            const idx = staff.findIndex(s => s.id === existingId);
            if (idx >= 0) {
                staff[idx] = { ...staff[idx], name, dept, designation, maxHoursPerWeek: maxHours, subjects };
                DataStore.saveStaff(staff);
                DataStore.addAuditLog('Staff Edited', { id: existingId, name });
                app.showToast(`Staff "${name}" updated successfully.`, 'success');
            }
        } else {
            const newId = 'ST' + String(staff.length + 1).padStart(2, '0');
            staff.push({ id: newId, name, dept, designation, maxHoursPerWeek: maxHours, subjects, attendanceStatus: 'Present' });
            DataStore.saveStaff(staff);
            DataStore.addAuditLog('Staff Added', { id: newId, name });
            app.showToast(`Staff "${name}" added successfully.`, 'success');
        }

        this.close();
        app.renderStaffTable();
        app.renderStats();
    },

    delete(staffId) {
        const staff = DataStore.getStaff();
        const s = staff.find(x => x.id === staffId);
        if (!s) return;
        if (!confirm(`Delete staff member "${s.name}"? This cannot be undone.`)) return;
        const updated = staff.filter(x => x.id !== staffId);
        DataStore.saveStaff(updated);
        DataStore.addAuditLog('Staff Deleted', { id: staffId, name: s.name });
        app.showToast(`"${s.name}" deleted.`, 'success');
        app.renderStaffTable();
        app.renderStats();
    },

    close() {
        document.getElementById('staff-crud-modal').classList.remove('active');
    }
};

// ═══════════════════════════════════════════════════════════════
// SUBJECT CRUD MANAGER
// ═══════════════════════════════════════════════════════════════
const SubjectCRUD = {
    _populateDeptDropdown(selectId) {
        const sel = document.getElementById(selectId);
        if (!sel) return;
        const depts = DataStore.getDepartments();
        sel.innerHTML = depts.map(d => `<option value="${d}">${d}</option>`).join('');
    },

    openAdd() {
        document.getElementById('subject-crud-title').textContent = 'Add New Subject';
        document.getElementById('subject-crud-orig-code').value = '';
        document.getElementById('subject-crud-code').value = '';
        document.getElementById('subject-crud-name').value = '';
        document.getElementById('subject-crud-hours').value = '3';
        document.getElementById('subject-crud-L').value = '3';
        document.getElementById('subject-crud-T').value = '0';
        document.getElementById('subject-crud-P').value = '0';
        document.getElementById('subject-crud-C').value = '3';
        document.getElementById('subject-crud-year').value = '';
        document.getElementById('subject-crud-semester').value = '';
        document.getElementById('subject-crud-type').value = 'Theory';
        this._populateDeptDropdown('subject-crud-dept');
        document.getElementById('subject-crud-modal').classList.add('active');
        lucide.createIcons();
    },

    openEdit(subjectCode) {
        const subjects = DataStore.getSubjects();
        const s = subjects.find(x => x.code === subjectCode);
        if (!s) return;
        document.getElementById('subject-crud-title').textContent = 'Edit Subject';
        document.getElementById('subject-crud-orig-code').value = s.code;
        document.getElementById('subject-crud-code').value = s.code;
        document.getElementById('subject-crud-name').value = s.name || '';
        document.getElementById('subject-crud-hours').value = s.hoursPerWeek || 3;
        document.getElementById('subject-crud-L').value = s.L !== undefined ? s.L : 3;
        document.getElementById('subject-crud-T').value = s.T !== undefined ? s.T : 0;
        document.getElementById('subject-crud-P').value = s.P !== undefined ? s.P : 0;
        document.getElementById('subject-crud-C').value = s.C !== undefined ? s.C : 3;
        document.getElementById('subject-crud-year').value = s.year || '';
        document.getElementById('subject-crud-semester').value = s.semester || '';
        document.getElementById('subject-crud-type').value = s.type || 'Theory';
        this._populateDeptDropdown('subject-crud-dept');
        document.getElementById('subject-crud-dept').value = s.dept || '';
        document.getElementById('subject-crud-modal').classList.add('active');
        lucide.createIcons();
    },

    save() {
        const code = document.getElementById('subject-crud-code').value.trim().toUpperCase();
        const name = document.getElementById('subject-crud-name').value.trim();
        if (!code || !name) { app.showToast('Code and Name are required.', 'danger'); return; }
        const dept = document.getElementById('subject-crud-dept').value;
        const type = document.getElementById('subject-crud-type').value;
        const year = document.getElementById('subject-crud-year').value;
        const semester = document.getElementById('subject-crud-semester').value;
        const hoursPerWeek = parseInt(document.getElementById('subject-crud-hours').value) || 3;
        const L = parseInt(document.getElementById('subject-crud-L').value) || 0;
        const T = parseInt(document.getElementById('subject-crud-T').value) || 0;
        const P = parseInt(document.getElementById('subject-crud-P').value) || 0;
        const C = parseInt(document.getElementById('subject-crud-C').value) || 0;
        const origCode = document.getElementById('subject-crud-orig-code').value;

        let subjects = DataStore.getSubjects();
        if (origCode) {
            const idx = subjects.findIndex(s => s.code === origCode);
            if (idx >= 0) {
                subjects[idx] = { ...subjects[idx], code, name, dept, type, year, semester, hoursPerWeek, L, T, P, C };
                DataStore.saveSubjects(subjects);
                DataStore.addAuditLog('Subject Edited', { code, name });
                app.showToast(`Subject "${name}" updated.`, 'success');
            }
        } else {
            if (subjects.find(s => s.code === code)) { app.showToast(`Code "${code}" already exists.`, 'danger'); return; }
            subjects.push({ code, name, dept, type, year, semester, hoursPerWeek, L, T, P, C });
            DataStore.saveSubjects(subjects);
            DataStore.addAuditLog('Subject Added', { code, name });
            app.showToast(`Subject "${name}" added.`, 'success');
        }

        this.close();
        app.renderSubjectTable();
    },

    delete(subjectCode) {
        const subjects = DataStore.getSubjects();
        const s = subjects.find(x => x.code === subjectCode);
        if (!s) return;
        if (!confirm(`Delete subject "${s.name}" (${s.code})? This cannot be undone.`)) return;
        const updated = subjects.filter(x => x.code !== subjectCode);
        DataStore.saveSubjects(updated);
        DataStore.addAuditLog('Subject Deleted', { code: subjectCode, name: s.name });
        app.showToast(`"${s.name}" deleted.`, 'success');
        app.renderSubjectTable();
    },

    close() {
        document.getElementById('subject-crud-modal').classList.remove('active');
    }
};
