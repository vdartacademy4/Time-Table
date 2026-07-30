// ── Legacy fallback Curriculum — all 4 years × 5 departments (20 sections) ──
const LEGACY_CURRICULUM = {
    // ── CSE ──────────────────────────────────────────────────────────────────
    "CSE-Y1": [
        { code: "CS101", hours: 3 }, { code: "CS101L", hours: 4 },
        { code: "CS102", hours: 3 }, { code: "CS103", hours: 3 }, { code: "CS103L", hours: 2 }
    ],
    "CSE-Y2": [
        { code: "CS201", hours: 3 }, { code: "CS201L", hours: 4 },
        { code: "CS202", hours: 3 }, { code: "CS203", hours: 3 }, { code: "CS203L", hours: 2 },
        { code: "CS204", hours: 3 }
    ],
    "CSE-Y3": [
        { code: "CS301", hours: 3 }, { code: "CS301L", hours: 4 },
        { code: "CS302", hours: 3 }, { code: "CS302L", hours: 2 },
        { code: "CS303", hours: 3 }, { code: "CS304", hours: 3 }
    ],
    "CSE-Y4": [
        { code: "CS401", hours: 3 }, { code: "CS401L", hours: 4 },
        { code: "CS402", hours: 3 }, { code: "CS403", hours: 3 },
        { code: "CS404", hours: 3 }, { code: "CS404L", hours: 2 }
    ],
    // ── ECE ──────────────────────────────────────────────────────────────────
    "ECE-Y1": [
        { code: "EC101", hours: 3 }, { code: "EC101L", hours: 4 },
        { code: "EC102", hours: 3 }, { code: "EC103", hours: 3 }
    ],
    "ECE-Y2": [
        { code: "EC201", hours: 3 }, { code: "EC201L", hours: 4 },
        { code: "EC202", hours: 3 }, { code: "EC203", hours: 3 }, { code: "EC203L", hours: 2 }
    ],
    "ECE-Y3": [
        { code: "EC301", hours: 3 }, { code: "EC301L", hours: 4 },
        { code: "EC302", hours: 3 }, { code: "EC302L", hours: 2 },
        { code: "EC303", hours: 3 }, { code: "EC304", hours: 3 }
    ],
    "ECE-Y4": [
        { code: "EC401", hours: 3 }, { code: "EC401L", hours: 4 },
        { code: "EC402", hours: 3 }, { code: "EC403", hours: 3 }, { code: "EC404", hours: 3 }
    ],
    // ── ME ───────────────────────────────────────────────────────────────────
    "ME-Y1": [
        { code: "ME101", hours: 3 }, { code: "ME102", hours: 3 }, { code: "ME102L", hours: 2 }
    ],
    "ME-Y2": [
        { code: "ME201", hours: 3 }, { code: "ME201L", hours: 4 },
        { code: "ME202", hours: 3 }, { code: "ME202L", hours: 4 }, { code: "ME203", hours: 3 }
    ],
    "ME-Y3": [
        { code: "ME301", hours: 3 }, { code: "ME301L", hours: 4 },
        { code: "ME302", hours: 3 }, { code: "ME303", hours: 3 },
        { code: "ME304", hours: 3 }, { code: "ME304L", hours: 2 }
    ],
    "ME-Y4": [
        { code: "ME401", hours: 3 }, { code: "ME401L", hours: 4 },
        { code: "ME402", hours: 3 }, { code: "ME403", hours: 3 },
        { code: "ME404", hours: 3 }, { code: "ME404L", hours: 2 }
    ],
    // ── CE ───────────────────────────────────────────────────────────────────
    "CE-Y1": [
        { code: "CE101", hours: 3 }, { code: "CE102", hours: 3 }, { code: "CE102L", hours: 2 }
    ],
    "CE-Y2": [
        { code: "CE201", hours: 3 }, { code: "CE201L", hours: 4 },
        { code: "CE202", hours: 3 }, { code: "CE203", hours: 3 }, { code: "CE203L", hours: 2 }
    ],
    "CE-Y3": [
        { code: "CE301", hours: 3 }, { code: "CE301L", hours: 4 },
        { code: "CE302", hours: 3 }, { code: "CE302L", hours: 2 },
        { code: "CE303", hours: 3 }, { code: "CE304", hours: 3 }
    ],
    "CE-Y4": [
        { code: "CE401", hours: 3 }, { code: "CE401L", hours: 4 },
        { code: "CE402", hours: 3 }, { code: "CE403", hours: 3 }, { code: "CE404", hours: 3 }
    ],
    // ── EEE ──────────────────────────────────────────────────────────────────
    "EEE-Y1": [
        { code: "EE101", hours: 3 }, { code: "EE101L", hours: 4 }, { code: "EE102", hours: 3 }
    ],
    "EEE-Y2": [
        { code: "EE201", hours: 3 }, { code: "EE202", hours: 3 },
        { code: "EE202L", hours: 4 }, { code: "EE203", hours: 3 }
    ],
    "EEE-Y3": [
        { code: "EE301", hours: 3 }, { code: "EE301L", hours: 4 },
        { code: "EE302", hours: 3 }, { code: "EE302L", hours: 2 },
        { code: "EE303", hours: 3 }, { code: "EE304", hours: 3 }
    ],
    "EEE-Y4": [
        { code: "EE401", hours: 3 }, { code: "EE401L", hours: 4 },
        { code: "EE402", hours: 3 }, { code: "EE402L", hours: 2 },
        { code: "EE403", hours: 3 }, { code: "EE404", hours: 3 }
    ],
    // ── IT ───────────────────────────────────────────────────────────────────
    "IT-Y1": [
        { code: "IT101", hours: 3 }, { code: "IT101L", hours: 4 },
        { code: "IT102", hours: 3 }, { code: "IT103", hours: 3 }
    ],
    "IT-Y2": [
        { code: "IT201", hours: 3 }, { code: "IT201L", hours: 4 },
        { code: "IT202", hours: 3 }, { code: "IT202L", hours: 2 }, { code: "IT203", hours: 3 }
    ],
    "IT-Y3": [
        { code: "IT301", hours: 3 }, { code: "IT301L", hours: 4 },
        { code: "IT302", hours: 3 }, { code: "IT302L", hours: 2 }, { code: "IT303", hours: 3 }
    ],
    "IT-Y4": [
        { code: "IT401", hours: 3 }, { code: "IT401L", hours: 4 },
        { code: "IT402", hours: 3 }, { code: "IT402L", hours: 2 },
        { code: "IT403", hours: 3 }, { code: "IT404", hours: 3 }
    ],
    // ── AIDS ─────────────────────────────────────────────────────────────────
    "AIDS-Y1": [
        { code: "AD101", hours: 3 }, { code: "AD101L", hours: 4 },
        { code: "AD102", hours: 3 }, { code: "AD103", hours: 3 }
    ],
    "AIDS-Y2": [
        { code: "AD201", hours: 3 }, { code: "AD201L", hours: 4 },
        { code: "AD202", hours: 3 }, { code: "AD202L", hours: 2 }, { code: "AD203", hours: 3 }
    ],
    "AIDS-Y3": [
        { code: "AD301", hours: 3 }, { code: "AD301L", hours: 4 },
        { code: "AD302", hours: 3 }, { code: "AD302L", hours: 2 }, { code: "AD303", hours: 3 }
    ],
    "AIDS-Y4": [
        { code: "AD401", hours: 3 }, { code: "AD401L", hours: 4 },
        { code: "AD402", hours: 3 }, { code: "AD402L", hours: 2 },
        { code: "AD403", hours: 3 }, { code: "AD404", hours: 3 }
    ],
    // ── CHEM ─────────────────────────────────────────────────────────────────
    "AIML-Y1": [
        { code: "AM101", hours: 3 }, { code: "AM101L", hours: 4 },
        { code: "AM102", hours: 3 }, { code: "AM103", hours: 3 }
    ],
    "AIML-Y2": [
        { code: "AM201", hours: 3 }, { code: "AM201L", hours: 4 },
        { code: "AM202", hours: 3 }, { code: "AM202L", hours: 2 }, { code: "AM203", hours: 3 }
    ],
    "AIML-Y3": [
        { code: "AM301", hours: 3 }, { code: "AM301L", hours: 4 },
        { code: "AM302", hours: 3 }, { code: "AM302L", hours: 2 }, { code: "AM303", hours: 3 }
    ],
    "AIML-Y4": [
        { code: "AM401", hours: 3 }, { code: "AM401L", hours: 4 },
        { code: "AM402", hours: 3 }, { code: "AM402L", hours: 2 },
        { code: "AM403", hours: 3 }, { code: "AM404", hours: 3 }
    ],
    // ── CYS ──────────────────────────────────────────────────────────────────
    "CYS-Y1": [
        { code: "CY101", hours: 3 }, { code: "CY101L", hours: 4 },
        { code: "CY102", hours: 3 }, { code: "CY103", hours: 3 }
    ],
    "CYS-Y2": [
        { code: "CY201", hours: 3 }, { code: "CY201L", hours: 4 },
        { code: "CY202", hours: 3 }, { code: "CY202L", hours: 2 }, { code: "CY203", hours: 3 }
    ],
    "CYS-Y3": [
        { code: "CY301", hours: 3 }, { code: "CY301L", hours: 4 },
        { code: "CY302", hours: 3 }, { code: "CY302L", hours: 2 }, { code: "CY303", hours: 3 }
    ],
    "CYS-Y4": [
        { code: "CY401", hours: 3 }, { code: "CY401L", hours: 4 },
        { code: "CY402", hours: 3 }, { code: "CY402L", hours: 2 },
        { code: "CY403", hours: 3 }, { code: "CY404", hours: 3 }
    ],
    // ── IOT ──────────────────────────────────────────────────────────────────
    "IOT-Y1": [
        { code: "IO101", hours: 3 }, { code: "IO101L", hours: 4 },
        { code: "IO102", hours: 3 }, { code: "IO103", hours: 3 }
    ],
    "IOT-Y2": [
        { code: "IO201", hours: 3 }, { code: "IO201L", hours: 4 },
        { code: "IO202", hours: 3 }, { code: "IO202L", hours: 2 }, { code: "IO203", hours: 3 }
    ],
    "IOT-Y3": [
        { code: "IO301", hours: 3 }, { code: "IO301L", hours: 4 },
        { code: "IO302", hours: 3 }, { code: "IO302L", hours: 2 }, { code: "IO303", hours: 3 }
    ],
    "IOT-Y4": [
        { code: "IO401", hours: 3 }, { code: "IO401L", hours: 4 },
        { code: "IO402", hours: 3 }, { code: "IO402L", hours: 2 },
        { code: "IO403", hours: 3 }, { code: "IO404", hours: 3 }
    ]
};



const TimetableGenerator = {

    // ── AI Curriculum Builder ─────────────────────────────────────────────────
    // Builds a curriculum map dynamically from imported subjects & sections.
    // Logic:
    //   1. For each section, find subjects belonging to that section's department.
    //   2. Also include a few common/shared subjects from other depts (like CS101 for all depts).
    //   3. Cap at ~5-6 subjects per section so the timetable stays schedulable.
    buildDynamicCurriculum(sections, subjects) {
        const curriculum = {};

        sections.forEach(section => {
            // Subjects that belong to this section's department
            let deptSubjects = subjects.filter(s => s.dept === section.dept);

            // Filter by year if possible (e.g., section ID "CSE-Y2" -> year "Y2")
            const secYearMatch = section.id.match(/-?(Y\d)/i);
            const secYear = secYearMatch ? secYearMatch[1].toUpperCase() : null;

            if (secYear) {
                // If section has a year, only include subjects for that year (or subjects with no year)
                deptSubjects = deptSubjects.filter(s => !s.year || s.year.toUpperCase() === secYear);
            }

            // Combine: dept subjects first; de-duplicate by code
            const seen = new Set();
            const unique = deptSubjects.filter(s => {
                if (seen.has(s.code)) return false;
                seen.add(s.code);
                return true;
            });

            // Do not artificially limit/slice subjects. If the user imported them, schedule them.
            curriculum[section.id] = unique.map(s => ({
                code: s.code,
                hours: s.hoursPerWeek || (s.type === 'Practical/Lab' ? 4 : 3)
            }));
        });

        return curriculum;
    },

    // ── Get Curriculum: dynamic if custom data, legacy if default sections ────
    getCurriculum(sections, subjects) {
        // If there are custom subjects imported, ALWAYS build dynamically from them
        if (subjects && subjects.length > 0) {
            return this.buildDynamicCurriculum(sections, subjects);
        }

        const legacyIds = new Set(Object.keys(LEGACY_CURRICULUM));
        // If all sections match the legacy 40-section set and no custom subjects, use proven curriculum
        const allLegacy = sections.every(s => legacyIds.has(s.id));

        if (allLegacy) {
            return LEGACY_CURRICULUM;
        }

        // Fallback
        return this.buildDynamicCurriculum(sections, subjects);
    },

    getPeriodChoices(template, duration) {
        const choices = [];
        const periods = template.periods;
        if (duration === 1) {
            for (let i = 0; i < periods.length; i++) {
                if (!periods[i].isBreak) {
                    choices.push([i]);
                }
            }
        } else if (duration === 2) {
            for (let i = 0; i < periods.length - 1; i++) {
                if (!periods[i].isBreak && !periods[i+1].isBreak) {
                    choices.push([i, i+1]);
                }
            }
        }
        return choices;
    },

    checkConsecutiveLimit(teacherSchedule, teacherId, day, newPeriods, template, maxConsecutive, allowSoft) {
        if (allowSoft) return true;
        
        let consecutiveCount = 0;
        for (let i = 0; i < template.periods.length; i++) {
            if (template.periods[i].isBreak) {
                consecutiveCount = 0;
            } else if (newPeriods.includes(i) || (teacherSchedule[teacherId] && teacherSchedule[teacherId].has(`${day}-${i}`))) {
                consecutiveCount++;
                if (consecutiveCount > maxConsecutive) {
                    return false;
                }
            } else {
                consecutiveCount = 0;
            }
        }
        return true;
    },

    // ── Main Generate Function ────────────────────────────────────────────────
    generate(options = {}) {
        const scope = options.scope || 'semester';
        const targetDay = options.targetDay || 'Monday';
        const templateId = options.templateId || null;
        const baseOnExisting = options.baseOnExisting !== undefined ? options.baseOnExisting : false;
        const targetYear = options.targetYear || 'ALL';
        const targetDept = options.targetDept || 'ALL';
        const generationBasis = options.generationBasis || 'scratch';

        const staff = DataStore.getStaff();
        const subjects = DataStore.getSubjects();
        const rooms = DataStore.getRooms();
        const allSections = DataStore.getSections();

        // Filter sections by Year and Department
        const sections = allSections.filter(sec => {
            if (targetDept && targetDept !== 'ALL' && sec.dept !== targetDept) return false;
            if (targetYear && targetYear !== 'ALL') {
                const yearNum = sec.id.split('-')[1]?.replace('Y', '') || sec.name.charAt(0);
                if (yearNum !== targetYear && !sec.name.includes(`${targetYear}st`) && !sec.name.includes(`${targetYear}nd`) && !sec.name.includes(`${targetYear}rd`) && !sec.name.includes(`${targetYear}th`)) {
                    return false;
                }
            }
            return true;
        });

        // Get active profile workload rules
        const activeProfile = DataStore.getActiveProfile();
        const rules = activeProfile.workloadRules || DataStore.getWorkloadRules();

        // ── Merge saved Regulations into workload rules (was previously ignored) ──
        const regs = DataStore.getRegulations();
        if (regs) {
            if (regs.maxLectureHoursPerWeek && regs.maxLectureHoursPerWeek > 0)
                rules.maxHoursPerWeek = regs.maxLectureHoursPerWeek;
            if (regs.maxLabHoursPerWeek && regs.maxLabHoursPerWeek > 0)
                rules.maxLabHours = regs.maxLabHoursPerWeek;
            if (typeof regs.allowSoftViolations === 'boolean')
                rules.allowSoftViolation = regs.allowSoftViolations;
        }

        // Auto-create rooms if none exist for custom data
        const effectiveRooms = this._ensureRoomsExist(rooms, allSections, subjects);

        // Get curriculum (dynamic or legacy)
        const curriculum = this.getCurriculum(allSections, subjects);

        const selectedTemplate = templateId 
            ? DataStore.getTimetableTemplates().find(t => t.id === templateId)
            : null;

        const existingSchedule = DataStore.getSchedule() || [];
        const activeSectionIds = new Set(sections.map(s => s.id));

        let preservedSlots = [];
        if (scope === 'day' && baseOnExisting) {
            preservedSlots = existingSchedule.filter(slot => slot.day !== targetDay || !activeSectionIds.has(slot.sectionId));
        } else if (targetYear !== 'ALL' || targetDept !== 'ALL' || generationBasis === 'preserve_basis') {
            if (generationBasis === 'preserve_basis') {
                // Keep all existing slots as the fixed starting constraint basis
                preservedSlots = [...existingSchedule];
            } else {
                // Keep existing schedule for sections NOT being regenerated right now
                preservedSlots = existingSchedule.filter(slot => !activeSectionIds.has(slot.sectionId));
            }
        }

        // 1. Build sessions list from curriculum
        let sessionsToSchedule = [];

        sections.forEach(section => {
            const reqs = curriculum[section.id] || [];
            reqs.forEach(req => {
                let sub = subjects.find(s => s.code === req.code);
                if (!sub) {
                    sub = {
                        code: req.code,
                        name: `${req.code} Subject`,
                        dept: section.dept,
                        type: req.hours === 4 || req.code.endsWith('L') ? "Practical/Lab" : "Theory",
                        hoursPerWeek: req.hours
                    };
                    subjects.push(sub);
                }

                // If basing on existing schedule, calculate remaining hours to schedule
                let hoursToSchedule = req.hours;
                if ((scope === 'day' && baseOnExisting) || generationBasis === 'preserve_basis') {
                    const alreadyScheduled = preservedSlots.filter(s => s.sectionId === section.id && s.subjectCode === req.code).length;
                    hoursToSchedule = Math.max(0, req.hours - alreadyScheduled);
                }

                if (hoursToSchedule <= 0) return;

                if (sub.type === "Practical/Lab") {
                    const numSessions = Math.max(1, Math.floor(hoursToSchedule / 2));
                    for (let i = 0; i < numSessions; i++) {
                        sessionsToSchedule.push({
                            sectionId: section.id,
                            subjectCode: sub.code,
                            duration: 2,
                            dept: sub.dept,
                            type: sub.type
                        });
                    }
                } else {
                    for (let i = 0; i < hoursToSchedule; i++) {
                        sessionsToSchedule.push({
                            sectionId: section.id,
                            subjectCode: sub.code,
                            duration: 1,
                            dept: sub.dept,
                            type: sub.type
                        });
                    }
                }
            });
        });

        // Sort: 2-hour lab sessions first (hardest to place)
        sessionsToSchedule.sort((a, b) => b.duration - a.duration);

        // 2. Initialize tracking structures
        const teacherSchedule = {};
        const roomSchedule = {};
        const sectionSchedule = {};
        const sectionDailySubjects = {};
        const teacherWeeklyHours = {};
        const teacherDailyHours = {};

        const ALL_WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

        staff.forEach(s => {
            teacherSchedule[s.id] = new Set();
            teacherWeeklyHours[s.id] = 0;
            teacherDailyHours[s.id] = {};
            ALL_WEEK_DAYS.forEach(day => {
                teacherDailyHours[s.id][day] = 0;
            });
        });
        effectiveRooms.forEach(r => { roomSchedule[r.name] = new Set(); });
        sections.forEach(sec => {
            sectionSchedule[sec.id] = new Set();
            sectionDailySubjects[sec.id] = {};
            ALL_WEEK_DAYS.forEach(day => {
                sectionDailySubjects[sec.id][day] = new Set();
            });
        });

        // Seed with preserved slots
        preservedSlots.forEach(slot => {
            const slotKey = `${slot.day}-${slot.period}`;
            
            if (teacherSchedule[slot.currentTeacherId]) {
                teacherSchedule[slot.currentTeacherId].add(slotKey);
                teacherWeeklyHours[slot.currentTeacherId] = (teacherWeeklyHours[slot.currentTeacherId] || 0) + 1;
                if (teacherDailyHours[slot.currentTeacherId][slot.day] !== undefined) {
                    teacherDailyHours[slot.currentTeacherId][slot.day] += 1;
                }
            }
            
            if (roomSchedule[slot.roomName]) {
                roomSchedule[slot.roomName].add(slotKey);
            }
            
            if (sectionSchedule[slot.sectionId]) {
                sectionSchedule[slot.sectionId].add(slotKey);
                if (sectionDailySubjects[slot.sectionId][slot.day]) {
                    sectionDailySubjects[slot.sectionId][slot.day].add(slot.subjectCode);
                }
            }
        });

        const scheduledSlots = [...preservedSlots];

        let iterations = 0;
        const MAX_ITERATIONS = 50000;

        const self = this;

        // 3. Greedy + Backtracking CSP Solver
        function solve(index) {
            iterations++;
            if (iterations > MAX_ITERATIONS) return false;

            if (index >= sessionsToSchedule.length) return true;

            const session = sessionsToSchedule[index];
            const subCode = session.subjectCode;
            const sub = subjects.find(s => s.code === subCode);

            const template = selectedTemplate || DataStore.getActiveTemplate(session.sectionId);
            const workingDays = scope === 'day' ? [targetDay] : (typeof DataStore.getEffectiveWorkingDaysList === 'function' ? DataStore.getEffectiveWorkingDaysList(template) : template.workingDays);

            let qualifiedTeachers = staff.filter(t =>
                t.attendanceStatus !== 'Absent' &&
                (t.subjects.includes(subCode) ||
                    t.dept === session.dept ||  // dept match fallback
                    t.subjects.length === 0)    // teacher with no restrictions = can teach any
            );
            
            if (qualifiedTeachers.length === 0) {
                qualifiedTeachers = staff.filter(t => t.attendanceStatus !== 'Absent');
            }

            // Find matching rooms
            const matchingRooms = effectiveRooms.filter(r => {
                if (session.type === "Practical/Lab") {
                    return r.type === "Lab" && (r.dept === "All" || r.dept === session.dept);
                }
                return r.type === "Classroom";
            });

            // Fallback: if no labs found for this dept, use any lab
            const finalRooms = matchingRooms.length > 0
                ? matchingRooms
                : effectiveRooms.filter(r => session.type === "Practical/Lab" ? r.type === "Lab" : r.type === "Classroom");

            // Period choices based on template and duration
            const periodChoices = self.getPeriodChoices(template, session.duration);

            // Pre-score candidates to try the best ones first
            const candidates = [];
            const prefs = DataStore.getFacultyPreferences();

            // Find all (day, periods) where the section is free
            const freeSlots = [];
            periodChoices.forEach(periods => {
                workingDays.forEach(day => {
                    // Avoid same theory subject twice in a day for same section
                    if (session.duration === 1 && sectionDailySubjects[session.sectionId][day].has(subCode)) {
                        return;
                    }
                    let sectionFree = true;
                    for (let p of periods) {
                        if (sectionSchedule[session.sectionId].has(`${day}-${p}`)) {
                            sectionFree = false;
                            break;
                        }
                    }
                    if (sectionFree) {
                        freeSlots.push({ day, periods });
                    }
                });
            });

            for (const { day, periods } of freeSlots) {
                // Filter teachers who are free and within limits at this slot
                const freeTeachers = [];
                for (let i = 0; i < qualifiedTeachers.length; i++) {
                    const teacher = qualifiedTeachers[i];
                    
                    // Check weekly load limit (hard check)
                    const teacherLimit = teacher.maxHoursPerWeek || rules.maxHoursPerWeek;
                    const currentWeekly = teacherWeeklyHours[teacher.id] || 0;
                    if (currentWeekly + session.duration > teacherLimit && !rules.allowSoftViolation) {
                        continue;
                    }

                    // Check daily load limit (hard check)
                    const currentDaily = teacherDailyHours[teacher.id][day] || 0;
                    if (currentDaily + session.duration > rules.maxHoursPerDay && !rules.allowSoftViolation) {
                        continue;
                    }

                    // Check if teacher is free in all periods
                    let teacherFree = true;
                    for (let p of periods) {
                        if (teacherSchedule[teacher.id].has(`${day}-${p}`)) {
                            teacherFree = false;
                            break;
                        }
                    }
                    if (!teacherFree) continue;

                    // Check consecutive classes (hard check)
                    if (!self.checkConsecutiveLimit(teacherSchedule, teacher.id, day, periods, template, rules.maxConsecutive, rules.allowSoftViolation)) {
                        continue;
                    }

                    // Check preference constraints
                    let hasUnavailable = false;
                    let prefScoreModifier = 0;
                    const pref = prefs[teacher.id];
                    for (let p of periods) {
                        const key = `${day}_P${p + 1}`;
                        const state = pref?.unavailableSlots?.[key] || 'Available';
                        if (state === 'Unavailable') {
                            hasUnavailable = true;
                            break;
                        } else if (state === 'Preferred') {
                            prefScoreModifier += 150;
                        } else if (state === 'Avoid') {
                            prefScoreModifier -= 100;
                        }
                    }

                    if (hasUnavailable) continue;

                    freeTeachers.push({ teacher, currentWeekly, currentDaily, prefScoreModifier });
                }

                if (freeTeachers.length === 0) continue;

                // Filter rooms that are free at this slot
                const freeRooms = [];
                for (let i = 0; i < finalRooms.length; i++) {
                    const room = finalRooms[i];
                    let roomFree = true;
                    for (let p of periods) {
                        if (roomSchedule[room.name].has(`${day}-${p}`)) {
                            roomFree = false;
                            break;
                        }
                    }
                    if (roomFree) {
                        freeRooms.push(room);
                    }
                }

                if (freeRooms.length === 0) continue;

                // Combine free teachers and rooms
                for (let i = 0; i < freeTeachers.length; i++) {
                    const { teacher, currentWeekly, currentDaily, prefScoreModifier } = freeTeachers[i];
                    let score = 1000 - currentWeekly * 20 - currentDaily * 5 + prefScoreModifier;
                    if (teacher.subjects.includes(subCode)) {
                        score += 200;
                    }
                    for (let j = 0; j < freeRooms.length; j++) {
                        candidates.push({
                            teacher,
                            room: freeRooms[j],
                            day,
                            periods,
                            score
                        });
                    }
                }
            }

            // Sort candidates by score descending
            candidates.sort((a, b) => b.score - a.score);

            for (let cIndex = 0; cIndex < candidates.length; cIndex++) {
                const { teacher, room, day, periods } = candidates[cIndex];

                // Apply assignment
                periods.forEach(p => {
                    const slotKey = `${day}-${p}`;
                    teacherSchedule[teacher.id].add(slotKey);
                    roomSchedule[room.name].add(slotKey);
                    sectionSchedule[session.sectionId].add(slotKey);
                    if (session.duration === 1) {
                        sectionDailySubjects[session.sectionId][day].add(subCode);
                    }
                });
                teacherWeeklyHours[teacher.id] = (teacherWeeklyHours[teacher.id] || 0) + session.duration;
                teacherDailyHours[teacher.id][day] = (teacherDailyHours[teacher.id][day] || 0) + session.duration;

                const sessionSlots = periods.map(p => ({
                    id: `${session.sectionId}-${day}-${p}`,
                    day,
                    period: p,
                    sectionId: session.sectionId,
                    subjectCode: subCode,
                    teacherId: teacher.id,
                    backupTeacherId: null,
                    roomName: room.name,
                    isSubstituted: false,
                    originalTeacherId: teacher.id,
                    currentTeacherId: teacher.id
                }));
                scheduledSlots.push(...sessionSlots);

                if (solve(index + 1)) return true;
                if (iterations > MAX_ITERATIONS) return false;

                // Backtrack
                periods.forEach(p => {
                    const slotKey = `${day}-${p}`;
                    teacherSchedule[teacher.id].delete(slotKey);
                    roomSchedule[room.name].delete(slotKey);
                    sectionSchedule[session.sectionId].delete(slotKey);
                    if (session.duration === 1) {
                        sectionDailySubjects[session.sectionId][day].delete(subCode);
                    }
                });
                teacherWeeklyHours[teacher.id] -= session.duration;
                teacherDailyHours[teacher.id][day] -= session.duration;
                for (let i = 0; i < session.duration; i++) scheduledSlots.pop();
            }
            return false;
        }

        const success = solve(0);

        if (!success) {
            console.warn("CSP Solver: unable to satisfy all constraints — attempting greedy fallback...");
            // Greedy fallback: schedule as many sessions as possible without backtracking
            this._greedyFallback(sessionsToSchedule, staff, effectiveRooms, sections, subjects,
                teacherSchedule, roomSchedule, sectionSchedule, sectionDailySubjects, teacherWeeklyHours, teacherDailyHours, scheduledSlots, rules, options);
        }

        // --- NEW LOGIC: FILL BLANK HOURS ---
        // Ensure no blank slots exist for any section
        if (!subjects.find(s => s.code === 'FREE-LIB')) {
            subjects.push({
                code: 'FREE-LIB',
                name: 'Library / Self Study',
                dept: 'All',
                type: 'Theory',
                hoursPerWeek: 40
            });
        }

        sections.forEach(sec => {
            const template = selectedTemplate || DataStore.getActiveTemplate(sec.id);
            const daysToFill = scope === 'day' ? [targetDay] : (typeof DataStore.getEffectiveWorkingDaysList === 'function' ? DataStore.getEffectiveWorkingDaysList(template) : template.workingDays);
            daysToFill.forEach(day => {
                template.periods.forEach((pObj, p) => {
                    if (pObj.isBreak) return; // Don't schedule library on break!

                    const exists = scheduledSlots.find(s => s.sectionId === sec.id && s.day === day && s.period === p);
                    if (!exists) {
                        const slotKey = `${day}-${p}`;
                        let freeTeacher = staff.find(t => t.attendanceStatus !== 'Absent' && !teacherSchedule[t.id].has(slotKey));
                        let teacherId = freeTeacher ? freeTeacher.id : (staff.length > 0 ? staff[0].id : 'TBD');
                        
                        let freeRoom = effectiveRooms.find(r => r.type === "Classroom" && !roomSchedule[r.name].has(slotKey));
                        let roomName = freeRoom ? freeRoom.name : 'Library/Open Space';

                        if(freeTeacher) {
                            teacherSchedule[freeTeacher.id].add(slotKey);
                            teacherWeeklyHours[freeTeacher.id] = (teacherWeeklyHours[freeTeacher.id] || 0) + 1;
                            teacherDailyHours[freeTeacher.id][day] = (teacherDailyHours[freeTeacher.id][day] || 0) + 1;
                        }
                        if(freeRoom) {
                            roomSchedule[freeRoom.name].add(slotKey);
                        }
                        sectionSchedule[sec.id].add(slotKey);

                        scheduledSlots.push({
                            id: `${sec.id}-${day}-${p}-fill`,
                            day: day,
                            period: p,
                            sectionId: sec.id,
                            subjectCode: 'FREE-LIB',
                            teacherId: teacherId,
                            backupTeacherId: null,
                            roomName: roomName,
                            isSubstituted: false,
                            originalTeacherId: teacherId,
                            currentTeacherId: teacherId
                        });
                    }
                });
            });
        });

        // 4. Assign backup teachers
        scheduledSlots.forEach(slot => {
            const slotKey = `${slot.day}-${slot.period}`;
            const subObj = subjects.find(s => s.code === slot.subjectCode);
            const preferredBackupId = subObj?.backupFacultyId;

            if (preferredBackupId) {
                const t = staff.find(x => x.id === preferredBackupId);
                if (t && t.attendanceStatus !== 'Absent' && !teacherSchedule[t.id].has(slotKey) && t.id !== slot.teacherId) {
                    slot.backupTeacherId = t.id;
                    return;
                }
            }

            let backups = staff.filter(t =>
                t.id !== slot.teacherId &&
                t.attendanceStatus !== 'Absent' &&
                !teacherSchedule[t.id].has(slotKey) &&
                (t.subjects.includes(slot.subjectCode) || t.dept === slot.sectionId.split('-')[0])
            );

            if (!backups.length) {
                // Fallback: any free teacher from same dept
                const deptCode = slot.sectionId.split('-')[0];
                backups = staff.filter(t =>
                    t.id !== slot.teacherId &&
                    t.attendanceStatus !== 'Absent' &&
                    !teacherSchedule[t.id].has(slotKey) &&
                    t.dept === deptCode
                );
            }

            if (backups.length > 0) {
                backups.sort((a, b) => (teacherWeeklyHours[a.id] || 0) - (teacherWeeklyHours[b.id] || 0));
                slot.backupTeacherId = backups[0].id;
            } else {
                slot.backupTeacherId = null;
            }
        });

        DataStore.saveSchedule(scheduledSlots);
        return { success: scheduledSlots.length > 0, schedule: scheduledSlots };
    },

    // ── Greedy Fallback: schedule as many as possible without full backtracking ─
    _greedyFallback(sessions, staff, rooms, sections, subjects,
        teacherSchedule, roomSchedule, sectionSchedule, sectionDailySubjects, teacherWeeklyHours, teacherDailyHours, scheduledSlots, rules, options = {}) {

        const prefs = DataStore.getFacultyPreferences();

        sessions.forEach(session => {
            const subCode = session.subjectCode;
            const selectedTemplate = options.templateId 
                ? DataStore.getTimetableTemplates().find(t => t.id === options.templateId)
                : null;
            const template = selectedTemplate || DataStore.getActiveTemplate(session.sectionId);
            const workingDays = options.scope === 'day' ? [options.targetDay] : (typeof DataStore.getEffectiveWorkingDaysList === 'function' ? DataStore.getEffectiveWorkingDaysList(template) : template.workingDays);
            const periodChoices = this.getPeriodChoices(template, session.duration);

            let qualifiedTeachers = staff.filter(t =>
                t.attendanceStatus !== 'Absent' &&
                (t.subjects.includes(subCode) || t.dept === session.dept || t.subjects.length === 0)
            );
            
            if (qualifiedTeachers.length === 0) {
                qualifiedTeachers = staff.filter(t => t.attendanceStatus !== 'Absent');
            }
            qualifiedTeachers.sort((a, b) => (teacherWeeklyHours[a.id] || 0) - (teacherWeeklyHours[b.id] || 0));

            let labRooms = rooms.filter(r => session.type === "Practical/Lab" ? r.type === "Lab" : r.type === "Classroom");
            if (!labRooms.length) labRooms = rooms;

            // Find all (day, periods) where the section is free
            const freeSlots = [];
            periodChoices.forEach(periods => {
                workingDays.forEach(day => {
                    // Avoid same theory subject twice in a day for same section
                    if (session.duration === 1 && sectionDailySubjects[session.sectionId][day].has(subCode)) {
                        return;
                    }
                    let sectionFree = true;
                    for (let p of periods) {
                        if (sectionSchedule[session.sectionId].has(`${day}-${p}`)) {
                            sectionFree = false;
                            break;
                        }
                    }
                    if (sectionFree) {
                        freeSlots.push({ day, periods });
                    }
                });
            });

            let placed = false;
            for (const { day, periods } of freeSlots) {
                if (placed) break;

                // Find a free teacher and room
                for (const teacher of qualifiedTeachers) {
                    if (placed) break;

                    // Check weekly load limit (hard check)
                    const teacherLimit = teacher.maxHoursPerWeek || rules.maxHoursPerWeek;
                    if ((teacherWeeklyHours[teacher.id] || 0) + session.duration > teacherLimit) continue;

                    // Check daily load limit (hard check)
                    const currentDaily = teacherDailyHours[teacher.id][day] || 0;
                    if (currentDaily + session.duration > rules.maxHoursPerDay) continue;

                    // Check if teacher is free in all periods
                    let teacherFree = true;
                    for (let p of periods) {
                        if (teacherSchedule[teacher.id].has(`${day}-${p}`)) {
                            teacherFree = false;
                            break;
                        }
                    }
                    if (!teacherFree) continue;

                    // Check consecutive classes
                    if (!this.checkConsecutiveLimit(teacherSchedule, teacher.id, day, periods, template, rules.maxConsecutive, rules.allowSoftViolation)) {
                        continue;
                    }

                    // Check preference constraints (Unavailable)
                    let hasUnavailable = false;
                    const pref = prefs[teacher.id];
                    for (let p of periods) {
                        const key = `${day}_P${p + 1}`;
                        if (pref?.unavailableSlots?.[key] === 'Unavailable') {
                            hasUnavailable = true;
                            break;
                        }
                    }
                    if (hasUnavailable) continue;

                    // Find a free room
                    for (const room of labRooms) {
                        let roomFree = true;
                        for (let p of periods) {
                            if (roomSchedule[room.name].has(`${day}-${p}`)) {
                                roomFree = false;
                                break;
                            }
                        }
                        if (!roomFree) continue;

                        // Found teacher and room! Apply assignment
                        periods.forEach(p => {
                            const slotKey = `${day}-${p}`;
                            teacherSchedule[teacher.id].add(slotKey);
                            roomSchedule[room.name].add(slotKey);
                            sectionSchedule[session.sectionId].add(slotKey);
                            if (session.duration === 1) {
                                sectionDailySubjects[session.sectionId][day].add(subCode);
                            }
                        });
                        teacherWeeklyHours[teacher.id] = (teacherWeeklyHours[teacher.id] || 0) + session.duration;
                        teacherDailyHours[teacher.id][day] = (teacherDailyHours[teacher.id][day] || 0) + session.duration;

                        periods.forEach(p => scheduledSlots.push({
                            id: `${session.sectionId}-${day}-${p}`,
                            day,
                            period: p,
                            sectionId: session.sectionId,
                            subjectCode: subCode,
                            teacherId: teacher.id,
                            backupTeacherId: null,
                            roomName: room.name,
                            isSubstituted: false,
                            originalTeacherId: teacher.id,
                            currentTeacherId: teacher.id
                        }));

                        placed = true;
                        break;
                    }
                }
            }
        });
    },

    // ── Auto-create rooms if uploaded data has none ───────────────────────────
    _ensureRoomsExist(rooms, sections, subjects) {
        if (rooms && rooms.length > 0) return rooms;

        // Generate a basic set of classrooms and labs from section departments
        const depts = [...new Set(sections.map(s => s.dept))];
        const autoRooms = [];
        let roomNum = 101;

        // Classrooms (shared)
        for (let i = 0; i < Math.max(3, sections.length); i++) {
            autoRooms.push({ name: `Room ${roomNum++}`, type: 'Classroom', capacity: 60, dept: 'All' });
        }

        // One lab per department that has Practical/Lab subjects
        depts.forEach(dept => {
            const hasLab = subjects.some(s => s.dept === dept && s.type === 'Practical/Lab');
            if (hasLab) {
                autoRooms.push({ name: `${dept} Lab`, type: 'Lab', capacity: 40, dept });
            }
        });

        DataStore.saveRooms(autoRooms);
        return autoRooms;
    },

    // ── Validate manual slot adjustments ─────────────────────────────────────
    validateSchedule(schedule) {
        const errors = [];
        const teacherSlots = {};
        const roomSlots = {};
        const sectionSlots = {};

        schedule.forEach(slot => {
            const slotKey = `${slot.day}-${slot.period}`;

            if (slot.currentTeacherId) {
                if (!teacherSlots[slot.currentTeacherId]) teacherSlots[slot.currentTeacherId] = [];
                if (teacherSlots[slot.currentTeacherId].includes(slotKey)) {
                    const t = DataStore.getStaff().find(s => s.id === slot.currentTeacherId);
                    errors.push(`Staff Conflict: ${t ? t.name : slot.currentTeacherId} is double-booked on ${slot.day} Period ${slot.period + 1}.`);
                }
                teacherSlots[slot.currentTeacherId].push(slotKey);
            }

            if (slot.roomName) {
                if (!roomSlots[slot.roomName]) roomSlots[slot.roomName] = [];
                if (roomSlots[slot.roomName].includes(slotKey)) {
                    errors.push(`Room Conflict: ${slot.roomName} is double-booked on ${slot.day} Period ${slot.period + 1}.`);
                }
                roomSlots[slot.roomName].push(slotKey);
            }

            if (slot.sectionId) {
                if (!sectionSlots[slot.sectionId]) sectionSlots[slot.sectionId] = [];
                if (sectionSlots[slot.sectionId].includes(slotKey)) {
                    errors.push(`Section Conflict: Section ${slot.sectionId} has multiple classes on ${slot.day} Period ${slot.period + 1}.`);
                }
                sectionSlots[slot.sectionId].push(slotKey);
            }
        });

        return { hasConflict: errors.length > 0, errors };
    }
};
