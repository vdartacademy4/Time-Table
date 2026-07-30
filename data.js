// College Timetable Management System - Core Data & Storage
const DEFAULT_DEPARTMENTS = ["CSE", "IT", "AIDS", "AIML", "Cyber Security", "IoT", "ECE", "EEE", "Mechanical", "Civil"];


const DEFAULT_ROOMS = [
    { name: "Room 101", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 102", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 103", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 201", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 202", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 203", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 301", type: "Classroom", capacity: 60, dept: "All" },
    { name: "Room 302", type: "Classroom", capacity: 60, dept: "All" },
    // Labs - Original 5 depts
    { name: "CS Lab Alpha",               type: "Lab", capacity: 40, dept: "CSE" },
    { name: "CS Lab Beta",                type: "Lab", capacity: 40, dept: "CSE" },
    { name: "Electronics Circuits Lab",   type: "Lab", capacity: 30, dept: "ECE" },
    { name: "Digital Signal Processing Lab", type: "Lab", capacity: 30, dept: "ECE" },
    { name: "Thermal Engineering Lab",    type: "Lab", capacity: 30, dept: "Mechanical" },
    { name: "Fluid Mechanics Lab",        type: "Lab", capacity: 30, dept: "Mechanical" },
    { name: "Concrete Technology Lab",    type: "Lab", capacity: 30, dept: "Civil" },
    { name: "Electrical Machines Lab",    type: "Lab", capacity: 35, dept: "EEE" },
    // Labs - New 8 depts
    { name: "IT Lab Alpha",               type: "Lab", capacity: 40, dept: "IT"   },
    { name: "IT Lab Beta",                type: "Lab", capacity: 40, dept: "IT"   },
    { name: "AI & Data Science Lab",      type: "Lab", capacity: 40, dept: "AIDS" },
    { name: "Deep Learning Lab",          type: "Lab", capacity: 40, dept: "AIDS" },
    { name: "AIML Research Lab",          type: "Lab", capacity: 40, dept: "AIML" },
    { name: "GenAI & LLM Lab",            type: "Lab", capacity: 40, dept: "AIML" },
    { name: "Cyber Security Lab",         type: "Lab", capacity: 40, dept: "Cyber Security"  },
    { name: "Digital Forensics Lab",      type: "Lab", capacity: 40, dept: "Cyber Security"  },
    { name: "IoT Development Lab",        type: "Lab", capacity: 40, dept: "IoT"  },
    { name: "Smart Systems Lab",          type: "Lab", capacity: 40, dept: "IoT"  }
];


const DEFAULT_SECTIONS = [
    // CSE
    { id: "CSE-Y1", name: "CSE 1st Year", dept: "CSE" }, { id: "CSE-Y2", name: "CSE 2nd Year", dept: "CSE" },
    { id: "CSE-Y3", name: "CSE 3rd Year", dept: "CSE" }, { id: "CSE-Y4", name: "CSE 4th Year", dept: "CSE" },
    // ECE
    { id: "ECE-Y1", name: "ECE 1st Year", dept: "ECE" }, { id: "ECE-Y2", name: "ECE 2nd Year", dept: "ECE" },
    { id: "ECE-Y3", name: "ECE 3rd Year", dept: "ECE" }, { id: "ECE-Y4", name: "ECE 4th Year", dept: "ECE" },
    // ME
    { id: "ME-Y1",  name: "Mechanical 1st Year",  dept: "Mechanical"  }, { id: "ME-Y2",  name: "Mechanical 2nd Year",  dept: "Mechanical"  },
    { id: "ME-Y3",  name: "Mechanical 3rd Year",  dept: "Mechanical"  }, { id: "ME-Y4",  name: "Mechanical 4th Year",  dept: "Mechanical"  },
    // CE
    { id: "CE-Y1",  name: "Civil 1st Year",  dept: "Civil"  }, { id: "CE-Y2",  name: "Civil 2nd Year",  dept: "Civil"  },
    { id: "CE-Y3",  name: "Civil 3rd Year",  dept: "Civil"  }, { id: "CE-Y4",  name: "Civil 4th Year",  dept: "Civil"  },
    // EEE
    { id: "EEE-Y1", name: "EEE 1st Year", dept: "EEE" }, { id: "EEE-Y2", name: "EEE 2nd Year", dept: "EEE" },
    { id: "EEE-Y3", name: "EEE 3rd Year", dept: "EEE" }, { id: "EEE-Y4", name: "EEE 4th Year", dept: "EEE" },
    // IT
    { id: "IT-Y1",  name: "IT 1st Year",  dept: "IT"  }, { id: "IT-Y2",  name: "IT 2nd Year",  dept: "IT"  },
    { id: "IT-Y3",  name: "IT 3rd Year",  dept: "IT"  }, { id: "IT-Y4",  name: "IT 4th Year",  dept: "IT"  },
    // AIDS
    { id: "AIDS-Y1", name: "AIDS 1st Year", dept: "AIDS" }, { id: "AIDS-Y2", name: "AIDS 2nd Year", dept: "AIDS" },
    { id: "AIDS-Y3", name: "AIDS 3rd Year", dept: "AIDS" }, { id: "AIDS-Y4", name: "AIDS 4th Year", dept: "AIDS" },
    // AIML
    { id: "AIML-Y1", name: "AIML 1st Year", dept: "AIML" }, { id: "AIML-Y2", name: "AIML 2nd Year", dept: "AIML" },
    { id: "AIML-Y3", name: "AIML 3rd Year", dept: "AIML" }, { id: "AIML-Y4", name: "AIML 4th Year", dept: "AIML" },
    // CYS
    { id: "CYS-Y1",  name: "Cyber Security 1st Year",  dept: "Cyber Security"  }, { id: "CYS-Y2",  name: "Cyber Security 2nd Year",  dept: "Cyber Security"  },
    { id: "CYS-Y3",  name: "Cyber Security 3rd Year",  dept: "Cyber Security"  }, { id: "CYS-Y4",  name: "Cyber Security 4th Year",  dept: "Cyber Security"  },
    // IOT
    { id: "IOT-Y1",  name: "IoT 1st Year",  dept: "IoT"  }, { id: "IOT-Y2",  name: "IoT 2nd Year",  dept: "IoT"  },
    { id: "IOT-Y3",  name: "IoT 3rd Year",  dept: "IoT"  }, { id: "IOT-Y4",  name: "IoT 4th Year",  dept: "IoT"  }
];


const DEFAULT_SUBJECTS = [];

const DEFAULT_STAFF = [];


const WORKING_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const FIRST_YEAR_SLOTS = [
    { period: 0, label: "Period 1", time: "08:40 AM - 09:30 AM" },
    { period: 1, label: "Period 2", time: "09:30 AM - 10:20 AM" },
    { period: 2, label: "Period 3", time: "10:20 AM - 11:10 AM" },
    { period: 3, label: "Period 4", time: "11:25 AM - 12:15 PM" },
    { period: 4, label: "Period 5", time: "12:15 PM - 01:05 PM" },
    { period: 5, label: "Period 6", time: "01:40 PM - 02:30 PM" },
    { period: 6, label: "Period 7", time: "02:30 PM - 03:20 PM" },
    { period: 7, label: "Period 8", time: "03:40 PM - 04:25 PM" }
];

const OTHER_YEAR_SLOTS = [
    { period: 0, label: "Period 1", time: "08:40 AM - 09:30 AM" },
    { period: 1, label: "Period 2", time: "09:30 AM - 10:20 AM" },
    { period: 2, label: "Period 3", time: "10:35 AM - 11:25 AM" },
    { period: 3, label: "Period 4", time: "11:25 AM - 12:15 PM" },
    { period: 4, label: "Period 5", time: "12:50 PM - 01:40 PM" },
    { period: 5, label: "Period 6", time: "01:40 PM - 02:30 PM" },
    { period: 6, label: "Period 7", time: "02:30 PM - 03:20 PM" },
    { period: 7, label: "Period 8", time: "03:40 PM - 04:25 PM" }
];

const getSlotsForSection = (sectionId) => {
    const isFirstYear = sectionId && (sectionId.endsWith("-Y1") || sectionId.includes("Y1") || sectionId.includes("1st"));
    return isFirstYear ? FIRST_YEAR_SLOTS : OTHER_YEAR_SLOTS;
};

// Fallback for single definition
const TIME_SLOTS = OTHER_YEAR_SLOTS;

// Seed state schema inside localStorage
const STORAGE_KEYS = {
    STAFF: "tt_staff",
    SUBJECTS: "tt_subjects",
    ROOMS: "tt_rooms",
    SECTIONS: "tt_sections",
    SCHEDULE: "tt_schedule",
    SUB_LOGS: "tt_substitution_logs",
    // ── New Feature Storage Keys ──
    TT_TEMPLATES: "tt_timetable_templates",
    WORKLOAD_RULES: "tt_workload_rules",
    FACULTY_PREFS: "tt_faculty_preferences",
    RULE_PROFILES: "tt_rule_profiles",
    ACTIVE_PROFILE: "tt_active_profile",
    SUBSTITUTIONS: "tt_substitution_records",
    TT_VERSIONS: "tt_timetable_versions",
    AUDIT_LOGS: "tt_audit_logs",
    FACULTY_AVAIL: "tt_faculty_availability",
    REGULATIONS: "tt_regulations",
    REGULATION_CATALOG: "tt_regulation_catalog",
    TIMETABLE_TEMPLATES: 'tt_templates',
    WORK_HOUR_LIMITS: 'work_hour_limits',
    HOLIDAYS: 'tt_holidays',
    COMPENSATORY_DAYS: 'tt_compensatory_days',
    SEMESTER_CONFIG: 'tt_semester_config',
    DEPARTMENTS: 'tt_departments'
};

const DataStore = {
    getStaff() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.STAFF)) || DEFAULT_STAFF;
    },
    saveStaff(staff) {
        localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(staff));
    },
    getSubjects() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBJECTS)) || DEFAULT_SUBJECTS;
    },
    saveSubjects(subjects) {
        localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(subjects));
    },
    getRooms() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ROOMS)) || DEFAULT_ROOMS;
    },
    saveRooms(rooms) {
        localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
    },
    getSections() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SECTIONS)) || DEFAULT_SECTIONS;
    },
    saveSections(sections) {
        localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(sections));
    },
    getDepartments() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.DEPARTMENTS)) || DEFAULT_DEPARTMENTS;
    },
    saveDepartments(departments) {
        localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(departments));
    },
    getSchedule() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SCHEDULE)) || [];
    },
    saveSchedule(schedule) {
        localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(schedule));
    },
    getSubLogs() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SUB_LOGS)) || [];
    },
    saveSubLogs(logs) {
        localStorage.setItem(STORAGE_KEYS.SUB_LOGS, JSON.stringify(logs));
    },

    // ── Timetable Templates (Feature 1) ──
    getTimetableTemplates() {
        const stored = localStorage.getItem(STORAGE_KEYS.TT_TEMPLATES);
        if (stored) return JSON.parse(stored);
        return this._defaultTemplates();
    },
    saveTimetableTemplates(templates) {
        localStorage.setItem(STORAGE_KEYS.TT_TEMPLATES, JSON.stringify(templates));
    },
    _defaultTemplates() {
        return [{
            id: "TPL_DEFAULT",
            name: "Standard Schedule",
            workingDays: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
            periods: [
                { id: "P1", label: "Period 1", startTime: "08:40", endTime: "09:30", isBreak: false },
                { id: "P2", label: "Period 2", startTime: "09:30", endTime: "10:20", isBreak: false },
                { id: "P3", label: "Period 3", startTime: "10:20", endTime: "11:10", isBreak: false },
                { id: "BRK1", label: "Break", startTime: "11:10", endTime: "11:25", isBreak: true },
                { id: "P4", label: "Period 4", startTime: "11:25", endTime: "12:15", isBreak: false },
                { id: "P5", label: "Period 5", startTime: "12:15", endTime: "13:05", isBreak: false },
                { id: "LUN", label: "Lunch Break", startTime: "13:05", endTime: "13:40", isBreak: true },
                { id: "P6", label: "Period 6", startTime: "13:40", endTime: "14:30", isBreak: false },
                { id: "P7", label: "Period 7", startTime: "14:30", endTime: "15:20", isBreak: false },
                { id: "BRK2", label: "Tea Break", startTime: "15:20", endTime: "15:40", isBreak: true },
                { id: "P8", label: "Period 8", startTime: "15:40", endTime: "16:25", isBreak: false }
            ],
            semesterMappings: [],
            effectiveDate: new Date().toISOString().split('T')[0],
            isDefault: true
        }];
    },
    getActiveTemplate(sectionId) {
        const templates = this.getTimetableTemplates();
        if (!sectionId) return templates.find(t => t.isDefault) || templates[0];
        // Check if any template has a mapping for this section
        for (const tpl of templates) {
            if (tpl.semesterMappings && tpl.semesterMappings.some(m => m.sectionId === sectionId)) {
                return tpl;
            }
        }
        return templates.find(t => t.isDefault) || templates[0];
    },

    // ── Workload Rules (Feature 2) ──
    getWorkloadRules() {
        const stored = localStorage.getItem(STORAGE_KEYS.WORKLOAD_RULES);
        if (stored) return JSON.parse(stored);
        return {
            maxHoursPerDay: 5,
            maxHoursPerWeek: 24,
            maxConsecutive: 3,
            minBreakMinutes: 20,
            maxLabHours: 8,
            preferredFree: "No Preference",
            maxFirstHourPerWeek: 3,
            maxLastHourPerWeek: 3,
            allowSoftViolation: false
        };
    },
    saveWorkloadRules(rules) {
        localStorage.setItem(STORAGE_KEYS.WORKLOAD_RULES, JSON.stringify(rules));
    },

    // ── Faculty Preferences (Feature 3) ──
    getFacultyPreferences() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.FACULTY_PREFS)) || {};
    },
    // ── Regulations (New Feature) ──
    getRegulations() {
        const stored = localStorage.getItem(STORAGE_KEYS.REGULATIONS);
        if (stored) return JSON.parse(stored);
        // Default regulations
        return {
            maxLectureHoursPerWeek: 24,
            maxLabHoursPerWeek: 12,
            minBackupCoverage: 80,
            allowSoftViolations: false,
            departmentOverrides: {}
        };
    },
    saveRegulations(rules) {
        localStorage.setItem(STORAGE_KEYS.REGULATIONS, JSON.stringify(rules));
    },

    // ── University Regulation Catalog (L-T-P-C per subject per semester) ──
    getRegulationCatalog() {
        const stored = localStorage.getItem(STORAGE_KEYS.REGULATION_CATALOG);
        if (stored) return JSON.parse(stored);
        return [];
    },
    saveRegulationCatalog(catalog) {
        localStorage.setItem(STORAGE_KEYS.REGULATION_CATALOG, JSON.stringify(catalog));
        this.addAuditLog('Regulation Catalog Updated', { count: catalog.length });
    },
    addRegulationEntry(entry) {
        const catalog = this.getRegulationCatalog();
        entry.id = entry.id || `REG_${Date.now()}`;
        const idx = catalog.findIndex(e => e.id === entry.id);
        if (idx >= 0) catalog[idx] = entry;
        else catalog.push(entry);
        this.saveRegulationCatalog(catalog);
        return entry;
    },
    deleteRegulationEntry(id) {
        let catalog = this.getRegulationCatalog();
        catalog = catalog.filter(e => e.id !== id);
        this.saveRegulationCatalog(catalog);
    },
    saveFacultyPreferences(prefs) {
        localStorage.setItem(STORAGE_KEYS.FACULTY_PREFS, JSON.stringify(prefs));
    },
    getFacultyPref(staffId) {
        const prefs = this.getFacultyPreferences();
        return prefs[staffId] || {
            staffId,
            preferredHours: "Any",
            unavailableSlots: {},
            preferredSubjects: []
        };
    },
    saveFacultyPref(staffId, pref) {
        const prefs = this.getFacultyPreferences();
        prefs[staffId] = pref;
        this.saveFacultyPreferences(prefs);
    },

    // ── Rule Profiles (Feature 6) ──
    getRuleProfiles() {
        const stored = localStorage.getItem(STORAGE_KEYS.RULE_PROFILES);
        if (stored) return JSON.parse(stored);
        return [
            { id: "PROF_NORMAL", name: "Normal Semester", isActive: true, workloadRules: null },
            { id: "PROF_EXAM", name: "Exam Mode", isActive: false, workloadRules: { maxHoursPerDay: 3, maxHoursPerWeek: 15 } },
            { id: "PROF_WORKSHOP", name: "Workshop Week", isActive: false, workloadRules: { maxHoursPerDay: 6, maxHoursPerWeek: 30 } },
            { id: "PROF_REDUCED", name: "Reduced Hours", isActive: false, workloadRules: { maxHoursPerDay: 4, maxHoursPerWeek: 20 } },
            { id: "PROF_SUMMER", name: "Summer Semester", isActive: false, workloadRules: { maxHoursPerDay: 6, maxHoursPerWeek: 30 } }
        ];
    },
    saveRuleProfiles(profiles) {
        localStorage.setItem(STORAGE_KEYS.RULE_PROFILES, JSON.stringify(profiles));
    },
    getActiveProfile() {
        const profiles = this.getRuleProfiles();
        return profiles.find(p => p.isActive) || profiles[0];
    },
    setActiveProfile(profileId) {
        const profiles = this.getRuleProfiles();
        profiles.forEach(p => p.isActive = p.id === profileId);
        this.saveRuleProfiles(profiles);
        this.addAuditLog('Profile Changed', { profileId });
    },

    // ── Substitution Records (Feature 4) ──
    getSubstitutionRecords() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBSTITUTIONS)) || [];
    },
    saveSubstitutionRecords(records) {
        localStorage.setItem(STORAGE_KEYS.SUBSTITUTIONS, JSON.stringify(records));
    },
    addSubstitutionRecord(record) {
        const records = this.getSubstitutionRecords();
        record.id = `SUB_${Date.now()}`;
        record.createdAt = new Date().toISOString();
        records.unshift(record);
        this.saveSubstitutionRecords(records);
        this.addAuditLog('Faculty Substituted', record);
        return record;
    },

    // ── Timetable Versions (Feature 7) ──
    getTimetableVersions() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.TT_VERSIONS)) || [];
    },
    saveTimetableVersions(versions) {
        localStorage.setItem(STORAGE_KEYS.TT_VERSIONS, JSON.stringify(versions));
    },
    createTimetableVersion(schedule, label) {
        const versions = this.getTimetableVersions();
        const vNum = versions.length + 1;
        const version = {
            id: `VER_${Date.now()}`,
            versionNumber: vNum,
            label: label || `Version ${vNum}`,
            timestamp: new Date().toISOString(),
            scheduleData: JSON.stringify(schedule),
            slotCount: schedule.length,
            activeProfile: this.getActiveProfile().name
        };
        versions.unshift(version);
        // Keep max 20 versions
        if (versions.length > 20) versions.pop();
        this.saveTimetableVersions(versions);
        this.addAuditLog('Timetable Generated', { versionId: version.id, label: version.label });
        return version;
    },
    restoreVersion(versionId) {
        const versions = this.getTimetableVersions();
        const ver = versions.find(v => v.id === versionId);
        if (!ver) return false;
        const schedule = JSON.parse(ver.scheduleData);
        this.saveSchedule(schedule);
        this.addAuditLog('Version Restored', { versionId, label: ver.label });
        return true;
    },

    // ── Audit Logs (Feature 11) ──
    getAuditLogs() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) || [];
    },
    saveAuditLogs(logs) {
        localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(logs));
    },
    addAuditLog(action, details, oldValue, newValue) {
        const logs = this.getAuditLogs();
        logs.unshift({
            id: `AUD_${Date.now()}_${Math.random().toString(36).substr(2,4)}`,
            timestamp: new Date().toISOString(),
            user: "System Administrator",
            action: action,
            details: details || {},
            oldValue: oldValue || null,
            newValue: newValue || null
        });
        // Keep max 500 logs
        if (logs.length > 500) logs.splice(500);
        this.saveAuditLogs(logs);
    },

    // ── Faculty Availability (Feature 9 / Feature 3 extended) ──
    getFacultyAvailability() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.FACULTY_AVAIL)) || {};
    },
    saveFacultyAvailability(availability) {
        localStorage.setItem(STORAGE_KEYS.FACULTY_AVAIL, JSON.stringify(availability));
    },


    // ── Holidays (Academic Calendar) ──
    getHolidays() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.HOLIDAYS)) || [];
    },
    saveHolidays(holidays) {
        localStorage.setItem(STORAGE_KEYS.HOLIDAYS, JSON.stringify(holidays));
    },
    addHoliday(holiday) {
        const holidays = this.getHolidays();
        holiday.id = `HOL_${Date.now()}`;
        holidays.push(holiday);
        holidays.sort((a, b) => new Date(a.date) - new Date(b.date));
        this.saveHolidays(holidays);
        this.addAuditLog('Holiday Added', { name: holiday.name, date: holiday.date });
        return holiday;
    },
    removeHoliday(id) {
        let holidays = this.getHolidays();
        holidays = holidays.filter(h => h.id !== id);
        this.saveHolidays(holidays);
        this.addAuditLog('Holiday Removed', { id });
    },

    // ── Compensatory Days ──
    getCompensatoryDays() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPENSATORY_DAYS)) || [];
    },
    saveCompensatoryDays(days) {
        localStorage.setItem(STORAGE_KEYS.COMPENSATORY_DAYS, JSON.stringify(days));
    },
    addCompensatoryDay(compDay) {
        const days = this.getCompensatoryDays();
        compDay.id = `COMP_${Date.now()}`;
        days.push(compDay);
        days.sort((a, b) => new Date(a.date) - new Date(b.date));
        this.saveCompensatoryDays(days);
        this.addAuditLog('Compensatory Day Added', { date: compDay.date, actAsDay: compDay.actAsDay });
        return compDay;
    },
    removeCompensatoryDay(id) {
        let days = this.getCompensatoryDays();
        days = days.filter(d => d.id !== id);
        this.saveCompensatoryDays(days);
        this.addAuditLog('Compensatory Day Removed', { id });
    },

    // ── Semester Configuration ──
    getSemesterConfig() {
        const stored = localStorage.getItem(STORAGE_KEYS.SEMESTER_CONFIG);
        if (stored) return JSON.parse(stored);
        // Default: current academic year
        const now = new Date();
        const startMonth = now.getMonth() >= 6 ? 6 : 0; // Jul or Jan
        const startYear = startMonth === 6 ? now.getFullYear() : now.getFullYear();
        const start = new Date(startYear, startMonth, 1);
        const end = new Date(startYear, startMonth + 5, 30);
        return {
            startDate: start.toISOString().split('T')[0],
            endDate: end.toISOString().split('T')[0],
            totalWorkingDaysOverride: null // null means auto-calculate
        };
    },
    saveSemesterConfig(config) {
        localStorage.setItem(STORAGE_KEYS.SEMESTER_CONFIG, JSON.stringify(config));
        this.addAuditLog('Semester Config Updated', config);
    },

    getEffectiveWorkingDaysList(template) {
        const tpl = template || this.getActiveTemplate();
        const daysSet = new Set(tpl.workingDays || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
        
        const compDays = this.getCompensatoryDays();
        const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        compDays.forEach(c => {
            if (c.date) {
                const dow = dayNames[new Date(c.date + 'T00:00:00').getDay()];
                if (dow) daysSet.add(dow);
            }
        });
        
        const order = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
        return order.filter(d => daysSet.has(d));
    },

    clearSchedule() {
        localStorage.removeItem(STORAGE_KEYS.SCHEDULE);
    },
    initialize() {
        if (!localStorage.getItem("tt_staff_cleared_v4")) {
            this.saveStaff([]);
            this.saveSubjects([]);
            this.saveSections([]);
            this.saveSchedule([]);
            this.saveSubLogs([]);
            localStorage.setItem("tt_staff_cleared_v4", "true");
        }
        // Force reset if sections are outdated (old data had only 20, new has 40)
        const existingSections = JSON.parse(localStorage.getItem(STORAGE_KEYS.SECTIONS));
        if (!existingSections || existingSections.length < 40) {
            this.resetAll();
            return;
        }
        // Force reset if old department names are found
        if (existingSections.some(s => ["ME", "CE", "CYS", "IOT"].includes(s.dept))) {
            this.resetAll();
            return;
        }
        if (!localStorage.getItem(STORAGE_KEYS.STAFF))    this.saveStaff(DEFAULT_STAFF);
        if (!localStorage.getItem(STORAGE_KEYS.SUBJECTS)) this.saveSubjects(DEFAULT_SUBJECTS);
        if (!localStorage.getItem(STORAGE_KEYS.ROOMS))    this.saveRooms(DEFAULT_ROOMS);
        if (!localStorage.getItem(STORAGE_KEYS.SUB_LOGS)) this.saveSubLogs([]);
    },
    resetAll() {
        localStorage.setItem(STORAGE_KEYS.STAFF,    JSON.stringify(DEFAULT_STAFF));
        localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(DEFAULT_SUBJECTS));
        localStorage.setItem(STORAGE_KEYS.ROOMS,    JSON.stringify(DEFAULT_ROOMS));
        localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(DEFAULT_SECTIONS));
        localStorage.removeItem(STORAGE_KEYS.SCHEDULE);
        localStorage.setItem(STORAGE_KEYS.SUB_LOGS, JSON.stringify([]));
    }
};

// Auto initialize store
DataStore.initialize();


const SAMPLE_SUBJECTS = [
// ── CSE Year 1 ──
    { code: "CS101",  name: "Introduction to Programming",      dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS101L", name: "Programming Lab (Python)",          dept: "CSE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CS102",  name: "Engineering Mathematics I",         dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS103",  name: "Digital Logic Design",              dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS103L", name: "Digital Logic Lab",                 dept: "CSE", type: "Practical/Lab", hoursPerWeek: 2 },
    // ── CSE Year 2 ──
    { code: "CS201",  name: "Data Structures & Algorithms",      dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS201L", name: "Data Structures Lab",               dept: "CSE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CS202",  name: "Operating Systems",                 dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS203",  name: "Database Management Systems",       dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS203L", name: "DBMS Lab",                          dept: "CSE", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "CS204",  name: "Computer Organization & Architecture", dept: "CSE", type: "Theory",    hoursPerWeek: 3 },
    // ── CSE Year 3 ──
    { code: "CS301",  name: "Computer Networks",                 dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS301L", name: "Networking Lab",                    dept: "CSE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CS302",  name: "Software Engineering",              dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS302L", name: "Software Engineering Lab",          dept: "CSE", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "CS303",  name: "Theory of Computation",             dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS304",  name: "Compiler Design",                   dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    // ── CSE Year 4 ──
    { code: "CS401",  name: "Machine Learning",                  dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS401L", name: "Machine Learning Lab",              dept: "CSE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CS402",  name: "Distributed Systems",               dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS403",  name: "Information Security & Cryptography", dept: "CSE", type: "Theory",     hoursPerWeek: 3 },
    { code: "CS404",  name: "Cloud Computing",                   dept: "CSE", type: "Theory",       hoursPerWeek: 3 },
    { code: "CS404L", name: "Cloud & DevOps Lab",                dept: "CSE", type: "Practical/Lab", hoursPerWeek: 2 },

    // ── ECE Year 1 ──
    { code: "EC101",  name: "Basic Electronics",                 dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC101L", name: "Electronics Devices Lab",           dept: "ECE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EC102",  name: "Engineering Physics",               dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC103",  name: "Circuit Theory",                    dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    // ── ECE Year 2 ──
    { code: "EC201",  name: "Digital Electronics",               dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC201L", name: "Digital Logic Design Lab",          dept: "ECE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EC202",  name: "Signals and Systems",               dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC203",  name: "Microprocessors & Microcontrollers", dept: "ECE", type: "Theory",      hoursPerWeek: 3 },
    { code: "EC203L", name: "Microprocessor Lab",                dept: "ECE", type: "Practical/Lab", hoursPerWeek: 2 },
    // ── ECE Year 3 ──
    { code: "EC301",  name: "VLSI Design",                       dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC301L", name: "VLSI Design Lab",                   dept: "ECE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EC302",  name: "Embedded Systems",                  dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC302L", name: "Embedded Systems Lab",              dept: "ECE", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "EC303",  name: "Communication Systems",             dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC304",  name: "Digital Signal Processing",         dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    // ── ECE Year 4 ──
    { code: "EC401",  name: "Wireless Communication",            dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC401L", name: "DSP Lab",                           dept: "ECE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EC402",  name: "Digital Image Processing",          dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC403",  name: "Antenna & Wave Propagation",        dept: "ECE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EC404",  name: "IoT & Sensor Networks",             dept: "ECE", type: "Theory",       hoursPerWeek: 3 },

    // ── ME Year 1 ──
    { code: "ME101",  name: "Engineering Mechanics",             dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME102",  name: "Engineering Drawing",               dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME102L", name: "Engineering Drawing Lab",           dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 2 },
    // ── ME Year 2 ──
    { code: "ME201",  name: "Thermodynamics",                    dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME201L", name: "Thermal Engineering Lab",           dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "ME202",  name: "Fluid Mechanics",                   dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME202L", name: "Fluid Machinery Lab",               dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "ME203",  name: "Strength of Materials",             dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    // ── ME Year 3 ──
    { code: "ME301",  name: "Manufacturing Technology",          dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME301L", name: "Manufacturing Lab",                 dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "ME302",  name: "Heat Transfer",                     dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME303",  name: "Machine Design",                    dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME304",  name: "Theory of Machines",                dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME304L", name: "Dynamics Lab",                      dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 2 },
    // ── ME Year 4 ──
    { code: "ME401",  name: "Robotics & Automation",             dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME401L", name: "Robotics Lab",                      dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "ME402",  name: "Industrial Engineering",            dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME403",  name: "Finite Element Analysis",           dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME404",  name: "CAD/CAM",                           dept: "Mechanical",  type: "Theory",       hoursPerWeek: 3 },
    { code: "ME404L", name: "CAD/CAM Lab",                       dept: "Mechanical",  type: "Practical/Lab", hoursPerWeek: 2 },

    // ── CE Year 1 ──
    { code: "CE101",  name: "Introduction to Civil Engineering", dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE102",  name: "Engineering Drawing",               dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE102L", name: "Surveying Field Lab",               dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 2 },
    // ── CE Year 2 ──
    { code: "CE201",  name: "Strength of Materials",             dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE201L", name: "Material Testing Lab",              dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CE202",  name: "Surveying",                         dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE203",  name: "Fluid Mechanics for Civil",         dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE203L", name: "Hydraulics Lab",                    dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 2 },
    // ── CE Year 3 ──
    { code: "CE301",  name: "Structural Analysis",               dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE301L", name: "Structural Lab",                    dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CE302",  name: "Geotechnical Engineering",          dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE302L", name: "Soil Mechanics Lab",                dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "CE303",  name: "Transportation Engineering",        dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE304",  name: "Concrete Technology",               dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    // ── CE Year 4 ──
    { code: "CE401",  name: "Environmental Engineering",         dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE401L", name: "Environmental Lab",                 dept: "Civil",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CE402",  name: "Construction Management",           dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE403",  name: "Design of Steel Structures",        dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },
    { code: "CE404",  name: "Remote Sensing & GIS",              dept: "Civil",  type: "Theory",       hoursPerWeek: 3 },

    // ── EEE Year 1 ──
    { code: "EE101",  name: "Basic Electrical Engineering",      dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE101L", name: "Electrical Engineering Lab",        dept: "EEE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EE102",  name: "Engineering Mathematics",           dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    // ── EEE Year 2 ──
    { code: "EE201",  name: "Network Analysis & Synthesis",      dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE202",  name: "Electrical Machines",               dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE202L", name: "Electrical Machines Lab",           dept: "EEE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EE203",  name: "Electromagnetic Theory",            dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    // ── EEE Year 3 ──
    { code: "EE301",  name: "Power Systems",                     dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE301L", name: "Power Systems Lab",                 dept: "EEE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EE302",  name: "Control Systems",                   dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE302L", name: "Control Systems Lab",               dept: "EEE", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "EE303",  name: "Power Electronics",                 dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE304",  name: "Microcontrollers & PLCs",           dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    // ── EEE Year 4 ──
    { code: "EE401",  name: "High Voltage Engineering",          dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE401L", name: "High Voltage Lab",                  dept: "EEE", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "EE402",  name: "Electric Drives",                   dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE402L", name: "Electric Drives Lab",               dept: "EEE", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "EE403",  name: "Smart Grid Technology",             dept: "EEE", type: "Theory",       hoursPerWeek: 3 },
    { code: "EE404",  name: "Renewable Energy Systems",          dept: "EEE", type: "Theory",       hoursPerWeek: 3 },

    // ── IT Year 1 ──
    { code: "IT101",  name: "Problem Solving & Programming",     dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT101L", name: "Programming Lab",                   dept: "IT",   type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "IT102",  name: "Mathematics for Computing",         dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT103",  name: "Digital Fundamentals",              dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    // ── IT Year 2 ──
    { code: "IT201",  name: "Data Structures",                   dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT201L", name: "Data Structures Lab",               dept: "IT",   type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "IT202",  name: "Object Oriented Programming",       dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT202L", name: "OOP Lab",                           dept: "IT",   type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "IT203",  name: "Web Technologies",                  dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    // ── IT Year 3 ──
    { code: "IT301",  name: "Computer Networks",                 dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT301L", name: "Networking Lab",                    dept: "IT",   type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "IT302",  name: "Database Systems",                  dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT302L", name: "Database Lab",                      dept: "IT",   type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "IT303",  name: "Software Engineering",              dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    // ── IT Year 4 ──
    { code: "IT401",  name: "Cloud Computing",                   dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT401L", name: "Cloud Lab",                         dept: "IT",   type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "IT402",  name: "Cyber Security",                    dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT402L", name: "Security Lab",                      dept: "IT",   type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "IT403",  name: "Mobile Application Development",    dept: "IT",   type: "Theory",       hoursPerWeek: 3 },
    { code: "IT404",  name: "DevOps & Agile",                    dept: "IT",   type: "Theory",       hoursPerWeek: 3 },

    // ── AIDS Year 1 ──
    { code: "AD101",  name: "Introduction to AI & Data Science", dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD101L", name: "Python for AI Lab",                 dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AD102",  name: "Statistics & Probability",          dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD103",  name: "Linear Algebra for ML",             dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    // ── AIDS Year 2 ──
    { code: "AD201",  name: "Machine Learning",                  dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD201L", name: "ML Lab",                            dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AD202",  name: "Data Structures & Algorithms",      dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD202L", name: "DSA Lab",                           dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "AD203",  name: "Database Management",               dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    // ── AIDS Year 3 ──
    { code: "AD301",  name: "Deep Learning",                     dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD301L", name: "Deep Learning Lab",                 dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AD302",  name: "Big Data Analytics",                dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD302L", name: "Big Data Lab",                      dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "AD303",  name: "Natural Language Processing",       dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    // ── AIDS Year 4 ──
    { code: "AD401",  name: "Computer Vision",                   dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD401L", name: "Computer Vision Lab",               dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AD402",  name: "Reinforcement Learning",            dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD402L", name: "RL Lab",                            dept: "AIDS", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "AD403",  name: "AI Ethics & Governance",            dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },
    { code: "AD404",  name: "Data Science Capstone",             dept: "AIDS", type: "Theory",       hoursPerWeek: 3 },

    // ── CHEM Year 1 ──
    { code: "CH101",  name: "Engineering Chemistry",             dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH101L", name: "Chemistry Lab",                     dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CH102",  name: "Mathematics for Chemical Engg",     dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH103",  name: "Introduction to Chemical Processes",dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    // ── CHEM Year 2 ──
    { code: "CH201",  name: "Chemical Reaction Engineering",     dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH201L", name: "Reaction Engineering Lab",          dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CH202",  name: "Fluid Mechanics for ChE",           dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH202L", name: "Fluid Lab",                         dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "CH203",  name: "Thermodynamics for ChE",            dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    // ── CHEM Year 3 ──
    { code: "CH301",  name: "Mass Transfer Operations",          dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH301L", name: "Mass Transfer Lab",                 dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CH302",  name: "Heat Transfer",                     dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH302L", name: "Heat Transfer Lab",                 dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "CH303",  name: "Process Dynamics & Control",        dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    // ── CHEM Year 4 ──
    { code: "CH401",  name: "Chemical Plant Design",             dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH401L", name: "Plant Design Lab",                  dept: "CHEM", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "CH402",  name: "Polymer Technology",                dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH403",  name: "Petrochemical Engineering",         dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },
    { code: "CH404",  name: "Environmental Chemical Engineering",dept: "CHEM", type: "Theory",       hoursPerWeek: 3 },

    // ── BME Year 1 ──
    { code: "BM101",  name: "Introduction to Biomedical Engg",  dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM101L", name: "Biomedical Lab I",                  dept: "BME",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "BM102",  name: "Anatomy & Physiology",              dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM103",  name: "Bio-signals & Systems",             dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    // ── BME Year 2 ──
    { code: "BM201",  name: "Medical Instrumentation",           dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM201L", name: "Instrumentation Lab",               dept: "BME",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "BM202",  name: "Biomaterials",                      dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM202L", name: "Biomaterials Lab",                  dept: "BME",  type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "BM203",  name: "Biomedical Signal Processing",      dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    // ── BME Year 3 ──
    { code: "BM301",  name: "Medical Imaging Systems",           dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM301L", name: "Imaging Lab",                       dept: "BME",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "BM302",  name: "Rehabilitation Engineering",        dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM302L", name: "Rehabilitation Lab",                dept: "BME",  type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "BM303",  name: "Clinical Engineering",              dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    // ── BME Year 4 ──
    { code: "BM401",  name: "Artificial Organs & Prosthetics",   dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM401L", name: "Prosthetics Lab",                   dept: "BME",  type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "BM402",  name: "Telemedicine & eHealth",            dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM403",  name: "Biomedical Ethics & Regulations",   dept: "BME",  type: "Theory",       hoursPerWeek: 3 },
    { code: "BM404",  name: "Research Methodology in BME",       dept: "BME",  type: "Theory",       hoursPerWeek: 3 },

    // ── AERO Year 1 ──
    { code: "AE101",  name: "Introduction to Aerospace Engg",   dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE101L", name: "Aerospace Lab I",                   dept: "AERO", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AE102",  name: "Engineering Mechanics for AERO",    dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE103",  name: "Fluid Mechanics for AERO",          dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    // ── AERO Year 2 ──
    { code: "AE201",  name: "Aerodynamics I",                    dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE201L", name: "Aerodynamics Lab",                  dept: "AERO", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AE202",  name: "Aircraft Structures",               dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE202L", name: "Structures Lab",                    dept: "AERO", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "AE203",  name: "Thermodynamics for AERO",           dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    // ── AERO Year 3 ──
    { code: "AE301",  name: "Propulsion Systems",                dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE301L", name: "Propulsion Lab",                    dept: "AERO", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AE302",  name: "Aerodynamics II",                   dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE302L", name: "Wind Tunnel Lab",                   dept: "AERO", type: "Practical/Lab", hoursPerWeek: 2 },
    { code: "AE303",  name: "Flight Mechanics",                  dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    // ── AERO Year 4 ──
    { code: "AE401",  name: "Aircraft Design",                   dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE401L", name: "Design Lab",                        dept: "AERO", type: "Practical/Lab", hoursPerWeek: 4 },
    { code: "AE402",  name: "Avionics",                          dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE403",  name: "Spacecraft Technology",             dept: "AERO", type: "Theory",       hoursPerWeek: 3 },
    { code: "AE404",  name: "UAV & Drone Systems",               dept: "AERO", type: "Theory",       hoursPerWeek: 3 }
];

const SAMPLE_STAFF = [
// CSE Staff (7)
    { id: "ST001", name: "Dr. Rajesh Kumar", dept: "CSE", email: "rajesh.kumar@college.edu", subjects: ["CS101", "CS201", "CS202"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST002", name: "Prof. Anjali Sharma", dept: "CSE", email: "anjali.sharma@college.edu", subjects: ["CS101L", "CS201L", "CS203L"], maxHoursPerWeek: 18, isAbsent: false },
    { id: "ST003", name: "Dr. Vikram Singh", dept: "CSE", email: "vikram.singh@college.edu", subjects: ["CS201", "CS203", "CS101"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST004", name: "Mrs. Priya Patel", dept: "CSE", email: "priya.patel@college.edu", subjects: ["CS101", "CS101L", "CS203"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST005", name: "Mr. Amit Verma", dept: "CSE", email: "amit.verma@college.edu", subjects: ["CS202", "CS201L", "CS203L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST006", name: "Dr. Neha Gupta", dept: "CSE", email: "neha.gupta@college.edu", subjects: ["CS203", "CS201", "CS202"], maxHoursPerWeek: 12, isAbsent: false },
    { id: "ST007", name: "Mr. Sandeep Reddy", dept: "CSE", email: "sandeep.reddy@college.edu", subjects: ["CS101L", "CS201L", "CS101"], maxHoursPerWeek: 15, isAbsent: false },

    // ECE Staff (6)
    { id: "ST011", name: "Dr. Sanjay Deshmukh", dept: "ECE", email: "sanjay.deshmukh@college.edu", subjects: ["EC101", "EC201", "EC202"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST012", name: "Prof. Meera Sen", dept: "ECE", email: "meera.sen@college.edu", subjects: ["EC101L", "EC201L", "EC203"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST013", name: "Mr. Gaurav Joshi", dept: "ECE", email: "gaurav.joshi@college.edu", subjects: ["EC101", "EC201L", "EC203"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST014", name: "Dr. Swati Mishra", dept: "ECE", email: "swati.mishra@college.edu", subjects: ["EC202", "EC203", "EC101"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST015", name: "Mrs. Kavitha Nair", dept: "ECE", email: "kavitha.nair@college.edu", subjects: ["EC101L", "EC201", "EC201L"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST016", name: "Mr. Rahul Roy", dept: "ECE", email: "rahul.roy@college.edu", subjects: ["EC101", "EC101L", "EC202"], maxHoursPerWeek: 12, isAbsent: false },

    // ME Staff (6)
    { id: "ST021", name: "Dr. Anil Mehta", dept: "Mechanical", email: "anil.mehta@college.edu", subjects: ["ME101", "ME201", "ME202"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST022", name: "Prof. Harish Rao", dept: "Mechanical", email: "harish.rao@college.edu", subjects: ["ME201L", "ME202L", "ME101"], maxHoursPerWeek: 18, isAbsent: false },
    { id: "ST023", name: "Mr. Manoj Saxena", dept: "Mechanical", email: "manoj.saxena@college.edu", subjects: ["ME101", "ME202", "ME202L"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST024", name: "Dr. Ritu Choudhary", dept: "Mechanical", email: "ritu.choudhary@college.edu", subjects: ["ME201", "ME201L", "ME202"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST025", name: "Mr. Nitin Pandey", dept: "Mechanical", email: "nitin.pandey@college.edu", subjects: ["ME201L", "ME202L", "ME202"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST026", name: "Mrs. Shalini Singh", dept: "Mechanical", email: "shalini.singh@college.edu", subjects: ["ME101", "ME201", "ME201L"], maxHoursPerWeek: 12, isAbsent: false },

    // CE Staff (6)
    { id: "ST031", name: "Dr. Vinod Prasad", dept: "Civil", email: "vinod.prasad@college.edu", subjects: ["CE101", "CE201", "CE202"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST032", name: "Prof. Sunita Iyer", dept: "Civil", email: "sunita.iyer@college.edu", subjects: ["CE201L", "CE202", "CE101"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST033", name: "Mr. Vivek Dubey", dept: "Civil", email: "vivek.dubey@college.edu", subjects: ["CE101", "CE201L", "CE201"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST034", name: "Dr. Pooja Hegde", dept: "Civil", email: "pooja.hegde@college.edu", subjects: ["CE201", "CE202", "CE201L"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST035", name: "Mrs. Deepa Pillai", dept: "Civil", email: "deepa.pillai@college.edu", subjects: ["CE101", "CE201L", "CE202"], maxHoursPerWeek: 14, isAbsent: false },
    { id: "ST036", name: "Mr. Arun Bose", dept: "Civil", email: "arun.bose@college.edu", subjects: ["CE201", "CE202", "CE101"], maxHoursPerWeek: 12, isAbsent: false },

    // EEE Staff (6)
    { id: "ST041", name: "Dr. K. Srinivasan",  dept: "EEE", email: "k.srinivasan@college.edu",  subjects: ["EE101","EE201","EE202","EE301","EE302"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST042", name: "Prof. Laxmi Prasad", dept: "EEE", email: "laxmi.prasad@college.edu",  subjects: ["EE101L","EE202","EE202L","EE301L","EE401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST043", name: "Mr. Dennis Mathew",  dept: "EEE", email: "dennis.mathew@college.edu", subjects: ["EE101","EE201","EE101L","EE303","EE304"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST044", name: "Dr. Archana Sen",    dept: "EEE", email: "archana.sen@college.edu",   subjects: ["EE201","EE202","EE203","EE302","EE401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST045", name: "Mrs. Preeti Vyas",   dept: "EEE", email: "preeti.vyas@college.edu",   subjects: ["EE101L","EE202L","EE302L","EE402","EE402L"], maxHoursPerWeek: 14, isAbsent: false },
    { id: "ST046", name: "Mr. Jose Kurian",    dept: "EEE", email: "jose.kurian@college.edu",   subjects: ["EE101","EE101L","EE303","EE403","EE404"], maxHoursPerWeek: 12, isAbsent: false },

    // IT Staff (6)
    { id: "ST051", name: "Dr. Karthik Rajan",     dept: "IT", email: "karthik.rajan@college.edu",    subjects: ["IT101","IT201","IT301","IT401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST052", name: "Prof. Divya Mohan",     dept: "IT", email: "divya.mohan@college.edu",     subjects: ["IT101L","IT201L","IT301L","IT401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST053", name: "Mr. Suresh Babu",       dept: "IT", email: "suresh.babu@college.edu",     subjects: ["IT102","IT202","IT302","IT402"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST054", name: "Dr. Meena Krishnan",    dept: "IT", email: "meena.krishnan@college.edu",  subjects: ["IT103","IT203","IT303","IT403"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST055", name: "Mrs. Anitha Selvam",    dept: "IT", email: "anitha.selvam@college.edu",   subjects: ["IT101","IT201","IT302L","IT404"], maxHoursPerWeek: 14, isAbsent: false },
    { id: "ST056", name: "Mr. Praveen Kumar",     dept: "IT", email: "praveen.kumar@college.edu",   subjects: ["IT101L","IT202L","IT301","IT402L"], maxHoursPerWeek: 12, isAbsent: false },

    // AIDS Staff (6)
    { id: "ST061", name: "Dr. Prabhakaran S.",    dept: "AIDS", email: "prabhakaran@college.edu",  subjects: ["AD101","AD201","AD301","AD401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST062", name: "Prof. Kavya Nair",      dept: "AIDS", email: "kavya.nair@college.edu",   subjects: ["AD101L","AD201L","AD301L","AD401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST063", name: "Mr. Rajan Pillai",      dept: "AIDS", email: "rajan.pillai@college.edu", subjects: ["AD102","AD202","AD302","AD402"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST064", name: "Dr. Sneha Varghese",    dept: "AIDS", email: "sneha.varghese@college.edu", subjects: ["AD103","AD203","AD303","AD403"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST065", name: "Mrs. Lakshmi Devi",     dept: "AIDS", email: "lakshmi.devi@college.edu", subjects: ["AD101","AD202L","AD302L","AD404"], maxHoursPerWeek: 14, isAbsent: false },
    { id: "ST066", name: "Mr. Ajith Menon",       dept: "AIDS", email: "ajith.menon@college.edu",  subjects: ["AD101L","AD201","AD301","AD402L"], maxHoursPerWeek: 12, isAbsent: false },

    // CHEM Staff (5)
    { id: "ST071", name: "Dr. Ramesh Iyer",       dept: "CHEM", email: "ramesh.iyer@college.edu",   subjects: ["CH101","CH201","CH301","CH401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST072", name: "Prof. Saranya Raj",     dept: "CHEM", email: "saranya.raj@college.edu",   subjects: ["CH101L","CH201L","CH301L","CH401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST073", name: "Mr. Dinesh Varma",      dept: "CHEM", email: "dinesh.varma@college.edu",  subjects: ["CH102","CH202","CH302","CH402"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST074", name: "Dr. Usha Krishnan",     dept: "CHEM", email: "usha.krishnan@college.edu", subjects: ["CH103","CH203","CH303","CH403"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST075", name: "Mrs. Geetha Narayanan", dept: "CHEM", email: "geetha.n@college.edu",      subjects: ["CH101","CH202L","CH302L","CH404"], maxHoursPerWeek: 14, isAbsent: false },

    // BME Staff (5)
    { id: "ST081", name: "Dr. Vasanth Kumar",     dept: "BME", email: "vasanth.kumar@college.edu",  subjects: ["BM101","BM201","BM301","BM401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST082", name: "Prof. Nithya Srinivas", dept: "BME", email: "nithya.srinivas@college.edu", subjects: ["BM101L","BM201L","BM301L","BM401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST083", name: "Mr. Venkatesh Raj",     dept: "BME", email: "venkatesh.raj@college.edu",  subjects: ["BM102","BM202","BM302","BM402"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST084", name: "Dr. Sujatha Balaji",    dept: "BME", email: "sujatha.balaji@college.edu", subjects: ["BM103","BM203","BM303","BM403"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST085", name: "Mrs. Rekha Chandran",   dept: "BME", email: "rekha.chandran@college.edu", subjects: ["BM101","BM202L","BM302L","BM404"], maxHoursPerWeek: 14, isAbsent: false },

    // AERO Staff (5)
    { id: "ST091", name: "Dr. Arjun Nair",        dept: "AERO", email: "arjun.nair@college.edu",    subjects: ["AE101","AE201","AE301","AE401"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST092", name: "Prof. Sindhu Mohan",    dept: "AERO", email: "sindhu.mohan@college.edu",  subjects: ["AE101L","AE201L","AE301L","AE401L"], maxHoursPerWeek: 16, isAbsent: false },
    { id: "ST093", name: "Mr. Balaji Raman",      dept: "AERO", email: "balaji.raman@college.edu",  subjects: ["AE102","AE202","AE302","AE402"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST094", name: "Dr. Prema Suresh",      dept: "AERO", email: "prema.suresh@college.edu",  subjects: ["AE103","AE203","AE303","AE403"], maxHoursPerWeek: 15, isAbsent: false },
    { id: "ST095", name: "Mrs. Hema Prakash",     dept: "AERO", email: "hema.prakash@college.edu",  subjects: ["AE101","AE202L","AE302L","AE404"], maxHoursPerWeek: 14, isAbsent: false }
];
