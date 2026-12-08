// ============================================================
//  VP Finance Application — AIESEC in Bremen
//  3 stages (Position -> Application -> Meeting).
//  Stage 2 is a 3-sub-step form.
//  Payload keys/values mirror the polar.aiesec.de /add-su form.
// ============================================================

const WEBHOOK_URL = "https://automation.roundabout.click/webhook/vpfin-su";
const TURNSTILE_SITEKEY = "0x4AAAAAAGmSDXhT-x3kGHH9";
const TURNSTILE_ACTION = "signup";

const TOTAL_STAGES = 3;

// ---------- Translations (DE default, EN secondary) ----------
const translations = {
    de: {
        lang_btn: "EN",
        // Steps
        stage_1_title: "Die Position",
        stage_2_title: "Deine Bewerbung",
        stage_3_title: "Kennenlernen",
        substep_1: "Persönliche Infos",
        substep_2: "Sprache & Motivation",
        substep_3: "Abschluss",
        btn_next: "Weiter",
        btn_back: "Zurück",
        btn_continue: "Weiter zur Bewerbung",
        btn_submit: "Bewerbung abschicken",
        btn_success_next: "Weiter — Termin buchen",
        // Stage 1
        about_eyebrow: "Offene Position · AIESEC in Bremen",
        about_title: "Werde unser Vice President Finance",
        about_lead: "Bei AIESEC in Bremen bist du als VP Finance Teil des Executive Boards. Du hältst die Finanzen unseres Standorts zusammen, sorgst für Transparenz und gibst dem Vorstand die Zahlen, auf die er sich verlassen kann — in einem Team, das gemeinsam wächst.",
        about_role_title: "Was du machst",
        about_role_1: "Buchhaltung der lokalen Geschäftsvorfälle führen",
        about_role_2: "Budget planen, verfolgen und steuern",
        about_role_3: "Cashflow & Ausgaben kontrollieren",
        about_role_4: "Compliance & Dokumentation sicherstellen",
        about_role_5: "Interne Audits koordinieren",
        about_role_6: "Den Vorstand mit finanziellen Analysen beraten",
        about_what_title: "Was du mitbringst",
        about_what_1: "Zahlenaffinität & sorgfältige Arbeitsweise",
        about_what_2: "Verantwortungsbewusstsein und Eigeninitiative",
        about_what_3: "Bilingual: Deutsch & Englisch",
        about_what_4: "Lust, Teil eines jungen Teams zu sein",
        about_booklet: "Info-Booklet zur Rolle",
        fact_1_chip: "Ehrenamt · 1 Jahr",
        fact_2_chip: "Executive Board",
        fact_3_chip: "Deutsch & Englisch",
        fact_4_chip: "Bremen",
        // Stage 2
        form_title: "Deine Bewerbung",
        form_subtitle: "Fülle die Felder aus — das dauert nur wenige Minuten.",
        gate_label: "Ich bin bereits AIESEC-Mitglied",
        gate_hint: "Als Mitglied überspringen wir ein paar allgemeine Fragen für dich.",
        f_firstName: "Vorname",
        f_familyName: "Nachname",
        f_email: "E-Mail-Adresse",
        f_telephone: "Telefonnummer",
        f_telephone_help: "Bitte mit Ländervorwahl, z. B. +49.",
        f_lc: "Lokalkomitee",
        block_qualifications: "Qualifikationen & Zeit",
        f_german: "Deutschkenntnisse",
        f_english: "Englischkenntnisse",
        ger_native: "Muttersprache",
        opt_please_select: "Bitte auswählen",
        f_weeklyHours: "Wie viel Zeit kannst du wöchentlich für AIESEC aufbringen?",
        wh_1_4: "Etwa 1–4 Stunden",
        wh_5_8: "Etwa 5–8 Stunden",
        wh_9_12: "Etwa 9–12 Stunden",
        wh_12plus: "Mehr als 12 Stunden",
        block_motivation: "Motivation & Lebenslauf",
        f_motivation_text: "Warum interessierst du dich für diese Position?",
        f_motivation_text_ph: "z. B. Ich bringe Begeisterung für Zahlen mit und möchte Verantwortung übernehmen …",
        f_motivation_text_hint: "2–4 Sätze reichen.",
        f_cv: "Lebenslauf (optional)",
        f_cv_help: "PDF, DOC oder DOCX · max. 5 MB",
        upload_hint: "Datei auswählen oder hierher ziehen",
        upload_remove: "Entfernen",
        upload_drop: "Hier ablegen",
        block_context: "Rahmenbedingungen",
        f_occupation: "Was studierst du?",
        f_occupation_help: "Falls du nicht (mehr) studierst, wähle die am besten passende Option.",
        occ_business: "Wirtschaftswissenschaften (BWL/VWL)",
        occ_cs: "Informatik / IT",
        occ_eng: "Ingenieurwissenschaften",
        occ_natsci: "Naturwissenschaften",
        occ_socsci: "Sozialwissenschaften",
        occ_law: "Rechtswissenschaften (Jura)",
        occ_med: "Medizin / Gesundheitswissenschaften",
        occ_hum: "Geisteswissenschaften",
        occ_edu: "Lehramt",
        occ_arts: "Kunst, Design & Medien",
        occ_appr: "Ausbildung (Azubi)",
        occ_emp: "Berufstätig",
        occ_other: "Sonstiges",
        f_mktChannel: "Wie bist du auf AIESEC aufmerksam geworden?",
        mkt_friend: "Freund/-in",
        mkt_infobooth: "Infostand am Campus",
        mkt_lecture: "Präsentation in einer Vorlesung",
        mkt_facebook: "Facebook",
        mkt_twitter: "Twitter",
        mkt_instagram: "Instagram",
        mkt_studo: "Studo App",
        mkt_whatsapp: "Whatsapp",
        mkt_othersocial: "Ein anderer Social Media Kanal",
        mkt_search: "Suchmaschine (z.B. Google)",
        mkt_event: "Event",
        mkt_email: "Email",
        mkt_media: "Medien (Zeitung, Radio, Magazin, TV)",
        mkt_blog: "Blog",
        mkt_other: "Anderes",
        f_motivation: "Was ist deine Motivation, dich bei AIESEC zu engagieren?",
        f_motivation_help: "Mehrfachauswahl möglich.",
        reason_exp: "Persönliche & berufliche Entwicklung",
        reason_network: "Internationales Netzwerk",
        reason_social: "Interkulturelle Verständigung",
        f_age1830: "Bist du zwischen 18 und 30 Jahre alt?",
        age_block_message: "Leider können wir aktuell keine Mitglieder außerhalb dieser Altersgruppe aufnehmen.",
        yes: "Ja",
        no: "Nein",
        not_sure: "Bin mir nicht sicher",
        f_semesterAbroad: "Planst du in naher Zukunft ein Auslandssemester oder etwas Ähnliches?",
        consent_privacy: 'Ich stimme den <a href="https://www.aiesec.de/datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzbestimmungen</a> von AIESEC zu.',
        consent_contact: "AIESEC darf mich zum Zwecke meiner Bewerbung telefonisch, via Messenger oder per Email kontaktieren.",
        err_required: "Bitte fülle alle Pflichtfelder korrekt aus.",
        turnstile_error: "Bitte bestätige zuerst, dass du kein Roboter bist.",
        success_title: "Bewerbung erfolgreich!",
        success_desc: "Deine Bewerbung wurde sicher übermittelt. Der aktuelle VP Finance aus Bremen meldet sich in Kürze bei dir.",
        error_desc: "Es gab ein Problem bei der Übermittlung. Bitte versuche es später erneut.",
        // Stage 3
        meeting_title: "Noch Fragen? Buche ein Kennenlerngespräch",
        meeting_desc: "Du willst mehr über die Rolle erfahren? Melde dich bei unserem aktuellen VP Finance und buche direkt einen Termin — wir freuen uns auf dich.",
        meeting_btn: "Termin buchen",
        instagram_link: "Instagram @lc.bremen"
    },
    en: {
        lang_btn: "DE",
        stage_1_title: "The role",
        stage_2_title: "Your application",
        stage_3_title: "Get to know us",
        substep_1: "Personal info",
        substep_2: "Language & motivation",
        substep_3: "Finish",
        btn_next: "Next",
        btn_back: "Back",
        btn_continue: "Continue to application",
        btn_submit: "Submit application",
        btn_success_next: "Continue — book a meeting",
        about_eyebrow: "Open position · AIESEC in Bremen",
        about_title: "Become our Vice President Finance",
        about_lead: "At AIESEC in Bremen you're part of the Executive Board as VP Finance. You keep our local finances in order, make sure everything is transparent, and give the board the numbers it can rely on — in a team that grows together.",
        about_role_title: "What you'll do",
        about_role_1: "Keep the books for local business transactions",
        about_role_2: "Plan, track and steer the budget",
        about_role_3: "Monitor cash flow & expenses",
        about_role_4: "Ensure compliance & documentation",
        about_role_5: "Coordinate internal audits",
        about_role_6: "Advise the board with financial analysis",
        about_what_title: "What you bring",
        about_what_1: "Affinity for numbers & a careful working style",
        about_what_2: "A sense of responsibility and initiative",
        about_what_3: "Bilingual: German & English",
        about_what_4: "The drive to be part of a young team",
        about_booklet: "Role info booklet",
        fact_1_chip: "Volunteer · 1 year",
        fact_2_chip: "Executive Board",
        fact_3_chip: "German & English",
        fact_4_chip: "Bremen",
        form_title: "Your application",
        form_subtitle: "Fill in the fields — it only takes a few minutes.",
        gate_label: "I'm already an AIESEC member",
        gate_hint: "As a member, we skip a few general questions for you.",
        f_firstName: "First name",
        f_familyName: "Last name",
        f_email: "Email address",
        f_telephone: "Phone number",
        f_telephone_help: "Please include your country code, e.g. +49.",
        f_lc: "Local Committee",
        block_qualifications: "Qualifications & time",
        f_german: "German level",
        f_english: "English level",
        ger_native: "Native speaker",
        opt_please_select: "Please select",
        f_weeklyHours: "How much time can you commit to AIESEC weekly?",
        wh_1_4: "About 1–4 hours",
        wh_5_8: "About 5–8 hours",
        wh_9_12: "About 9–12 hours",
        wh_12plus: "More than 12 hours",
        block_motivation: "Motivation & CV",
        f_motivation_text: "Why are you interested in this role?",
        f_motivation_text_ph: "e.g. I'm passionate about numbers and want to take on responsibility …",
        f_motivation_text_hint: "2–4 sentences are enough.",
        f_cv: "CV (optional)",
        f_cv_help: "PDF, DOC or DOCX · max. 5 MB",
        upload_hint: "Choose a file or drag it here",
        upload_remove: "Remove",
        upload_drop: "Drop it here",
        block_context: "Context",
        f_occupation: "What are you studying?",
        f_occupation_help: "If you're not (currently) studying, pick whichever option fits best.",
        occ_business: "Business / Economics",
        occ_cs: "Computer Science / IT",
        occ_eng: "Engineering",
        occ_natsci: "Natural Sciences",
        occ_socsci: "Social Sciences",
        occ_law: "Law",
        occ_med: "Medicine / Health Sciences",
        occ_hum: "Humanities",
        occ_edu: "Education / Teaching",
        occ_arts: "Arts, Design & Media",
        occ_appr: "Apprenticeship",
        occ_emp: "Currently employed",
        occ_other: "Other",
        f_mktChannel: "How did you hear about AIESEC?",
        mkt_friend: "A friend",
        mkt_infobooth: "Campus info booth",
        mkt_lecture: "A presentation in class",
        mkt_facebook: "Facebook",
        mkt_twitter: "Twitter",
        mkt_instagram: "Instagram",
        mkt_studo: "Studo App",
        mkt_whatsapp: "Whatsapp",
        mkt_othersocial: "Another social media channel",
        mkt_search: "Search engine (e.g. Google)",
        mkt_event: "Event",
        mkt_email: "Email",
        mkt_media: "Media (newspaper, radio, magazine, TV)",
        mkt_blog: "Blog",
        mkt_other: "Other",
        f_motivation: "What motivates you to get involved with AIESEC?",
        f_motivation_help: "Multiple choices allowed.",
        reason_exp: "Personal & professional development",
        reason_network: "International network",
        reason_social: "Intercultural understanding",
        f_age1830: "Are you between 18 and 30 years old?",
        age_block_message: "We're sorry, but we currently can't accept members outside of this age range.",
        yes: "Yes",
        no: "No",
        not_sure: "Not sure",
        f_semesterAbroad: "Are you planning a semester abroad (or something similar) in the near future?",
        consent_privacy: 'I agree to the <a href="https://www.aiesec.de/datenschutz" target="_blank" rel="noopener noreferrer">privacy policy</a> of AIESEC.',
        consent_contact: "AIESEC may contact me by phone, messenger, or email regarding my application.",
        err_required: "Please fill in all required fields correctly.",
        turnstile_error: "Please confirm first that you're not a robot.",
        success_title: "Application submitted!",
        success_desc: "Your application was transmitted securely. The current VP Finance from Bremen will contact you shortly.",
        error_desc: "There was a problem submitting your application. Please try again later.",
        meeting_title: "Still have questions? Book a call",
        meeting_desc: "Want to learn more about the role? Reach out to our current VP Finance and book a slot directly — we look forward to meeting you.",
        meeting_btn: "Book a meeting",
        instagram_link: "Instagram @lc.bremen"
    }
};

let currentLang = "de";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signup-form");
    const submitBtn = document.getElementById("submit-btn");
    const btnText = submitBtn.querySelector(".btn-text");
    const loader = submitBtn.querySelector(".loader");
    const successMessage = document.getElementById("success-message");
    const errorMessage = document.getElementById("error-message");
    const formError = document.getElementById("form-error");
    const formNav = document.getElementById("form-nav");
    const langToggle = document.getElementById("lang-toggle");
    const externalFields = document.getElementById("external-fields");
    const ageBlock = document.getElementById("age-block");
    const cvInput = document.getElementById("cv");
    const turnstileContainer = document.getElementById("turnstile-widget");
    const turnstileError = document.getElementById("turnstile-error");

    const stages = Array.from(document.querySelectorAll(".stage"));
    const substeps = Array.from(document.querySelectorAll(".substep"));
    const stepBtns = Array.from(document.querySelectorAll(".step"));
    const substepItems = Array.from(document.querySelectorAll(".substep-item"));

    const MAX_CV_BYTES = 5 * 1024 * 1024;
    const ALLOWED_CV_TYPES = [".pdf", ".doc", ".docx"];

    let currentStage = 0;
    let currentSubstep = 0;

    // ---------- Turnstile ----------
    let turnstileWidgetId = null;
    let turnstileToken = "";

    function renderTurnstile() {
        if (turnstileWidgetId !== null) return; // already rendered
        if (!window.turnstile || !turnstileContainer) return;
        turnstileWidgetId = window.turnstile.render(turnstileContainer, {
            sitekey: TURNSTILE_SITEKEY,
            action: TURNSTILE_ACTION,
            callback: (token) => { turnstileToken = token; turnstileError.classList.add("hidden"); },
            "expired-callback": () => { turnstileToken = ""; },
            "error-callback": () => { turnstileToken = ""; }
        });
    }

    function resetTurnstile() {
        turnstileToken = "";
        if (window.turnstile && turnstileWidgetId !== null) {
            window.turnstile.reset(turnstileWidgetId);
        }
    }

    // The Turnstile api.js loads async — render as soon as it's ready.
    window.addEventListener("load", renderTurnstile);

    // ---------- Language ----------
    langToggle.addEventListener("click", () => {
        currentLang = currentLang === "de" ? "en" : "de";
        updateLanguage(currentLang);
    });

    function updateLanguage(lang) {
        document.getElementById("vpfHtml").setAttribute("lang", lang);
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang][key] !== undefined) el.innerHTML = translations[lang][key];
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (translations[lang][key] !== undefined) el.setAttribute("placeholder", translations[lang][key]);
        });
        langToggle.innerText = translations[lang].lang_btn;
    }

    updateLanguage(currentLang);

    // ---------- Stage navigation ----------
    function showStage(index) {
        if (index < 0 || index >= TOTAL_STAGES) return;
        currentStage = index;
        stages.forEach((s, i) => s.classList.toggle("active", i === index));
        stepBtns.forEach((b, i) => {
            b.classList.toggle("active", i === index);
            b.classList.toggle("done", i < index);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function showSubstep(index) {
        if (index < 0 || index >= substeps.length) return;
        currentSubstep = index;
        substeps.forEach((s, i) => s.classList.toggle("active", i === index));
        substepItems.forEach((it, i) => {
            it.classList.toggle("active", i === index);
            it.classList.toggle("done", i < index);
        });
        const isLast = index === substeps.length - 1;
        document.querySelector("[data-substep-next]").classList.toggle("hidden", isLast);
        document.querySelector("[data-substep-back]").classList.toggle("hidden", index === 0);
        submitBtn.classList.toggle("hidden", !isLast);
        if (isLast) {
            // render the Turnstile widget once the container is actually visible
            requestAnimationFrame(renderTurnstile);
        }
    }

    // step buttons = jump to that stage
    stepBtns.forEach((b, i) => b.addEventListener("click", () => showStage(i)));

    // stage next/back
    document.querySelectorAll("[data-stage-next]").forEach(btn =>
        btn.addEventListener("click", () => showStage(currentStage + 1)));
    document.querySelectorAll("[data-stage-back]").forEach(btn =>
        btn.addEventListener("click", () => showStage(currentStage - 1)));

    // substep items = jump (only allowed backwards / to visited steps)
    substepItems.forEach((it, i) => it.addEventListener("click", () => {
        if (i <= currentSubstep) showSubstep(i);
    }));

    // form substep nav
    document.querySelector("[data-substep-next]").addEventListener("click", () => {
        if (!validateSubstep(currentSubstep)) { formError.classList.remove("hidden"); return; }
        showSubstep(currentSubstep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.querySelector("[data-substep-back]").addEventListener("click", () => {
        formError.classList.add("hidden");
        showSubstep(currentSubstep - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    submitBtn.addEventListener("click", submitForm);

    // ---------- Gating (internal vs external) ----------
    function isExternalApplicant() {
        const cb = document.getElementById("is-member");
        return !(cb && cb.checked);
    }

    function applyGating() {
        const isExternal = isExternalApplicant();
        externalFields.classList.toggle("hidden", !isExternal);
        externalFields.querySelectorAll("input, select, textarea").forEach(el => {
            el.disabled = !isExternal;
        });
        ["occupation", "mktChannel", "ageBetween1830", "semesterAbroadPlans"].forEach(name => {
            externalFields.querySelectorAll(`[name="${name}"]`).forEach(el => {
                if (el.type !== "radio" && el.type !== "checkbox") el.required = isExternal;
            });
        });
        if (!isExternal) ageBlock.classList.add("hidden");
    }

    form.addEventListener("change", (e) => {
        if (e.target.id === "is-member") {
            applyGating();
            externalFields.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(i => { i.checked = false; });
            externalFields.querySelectorAll(".pill.selected").forEach(p => p.classList.remove("selected"));
        }
        if (e.target.name === "ageBetween1830") {
            ageBlock.classList.toggle("hidden", e.target.value !== "false");
        }
        const pill = e.target.closest(".pill");
        if (pill) {
            if (e.target.type === "radio") {
                pill.closest(".pill-grid").querySelectorAll(".pill").forEach(p => {
                    p.classList.toggle("selected", p.querySelector("input").checked);
                });
            } else {
                pill.classList.toggle("selected", e.target.checked);
            }
        }
        e.target.classList.remove("invalid");
        e.target.closest(".form-group")?.classList.remove("invalid");
        e.target.closest(".checkbox-group")?.classList.remove("invalid");
        formError.classList.add("hidden");
    });

    applyGating();

    // ---------- Uploader ----------
    const uploadZone = document.getElementById("upload-zone");
    const uploadInner = document.getElementById("upload-inner");
    const uploadFile = document.getElementById("upload-file");
    const uploadFileName = document.getElementById("upload-file-name");
    const uploadClear = document.getElementById("upload-clear");

    function cvValid(file) {
        const ext = "." + file.name.split(".").pop().toLowerCase();
        return ALLOWED_CV_TYPES.includes(ext) && file.size <= MAX_CV_BYTES;
    }

    function setUploadedFile(file) {
        if (!file) return;
        if (!cvValid(file)) { alert(translations[currentLang].f_cv_help); cvInput.value = ""; return; }
        uploadFileName.textContent = file.name;
        uploadInner.classList.add("hidden");
        uploadFile.classList.remove("hidden");
    }

    cvInput.addEventListener("change", () => setUploadedFile(cvInput.files[0]));

    uploadClear.addEventListener("click", (e) => {
        e.preventDefault();
        cvInput.value = "";
        uploadFileName.textContent = "";
        uploadFile.classList.add("hidden");
        uploadInner.classList.remove("hidden");
    });

    ["dragenter", "dragover"].forEach(ev =>
        uploadZone.addEventListener(ev, (e) => { e.preventDefault(); uploadZone.classList.add("dragover"); }));
    ["dragleave", "drop"].forEach(ev =>
        uploadZone.addEventListener(ev, (e) => { e.preventDefault(); uploadZone.classList.remove("dragover"); }));
    uploadZone.addEventListener("drop", (e) => {
        const file = e.dataTransfer?.files?.[0];
        if (file) { cvInput.files = e.dataTransfer.files; setUploadedFile(file); }
    });
    ["click", "keydown"].forEach(ev => uploadInner.addEventListener(ev, (e) => {
        if (ev === "keydown" && e.key !== "Enter" && e.key !== " ") return;
        if (e.target === uploadInner || e.target.closest(".upload-inner")) cvInput.click();
    }));

    // ---------- Per-substep validation ----------
    function validateSubstep(index) {
        const step = substeps[index];
        let valid = true;
        const isExternal = isExternalApplicant();

        step.querySelectorAll("input[required], select[required], textarea[required]").forEach(el => {
            if (el.closest("#external-fields") && !isExternal) return;
            el.classList.remove("invalid");
            const val = (el.value || "").trim();
            if (!val) { el.classList.add("invalid"); valid = false; return; }
            if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { el.classList.add("invalid"); valid = false; }
            if (el.type === "tel" && val.replace(/\D/g, "").length < 6) { el.classList.add("invalid"); valid = false; }
        });

        let requiredRadios = [];
        if (index === 1) {
            requiredRadios = ["weeklyHours"];
            if (isExternal) requiredRadios.push("ageBetween1830", "semesterAbroadPlans");
        }
        requiredRadios.forEach(name => {
            if (!step.querySelector(`input[name="${name}"]:checked`)) { markGroupInvalid(name); valid = false; }
        });

        if (index === 1 && isExternal) {
            ["occupation", "mktChannel"].forEach(name => {
                const el = step.querySelector(`[name="${name}"]`);
                if (el && !el.value) { el.classList.add("invalid"); valid = false; }
            });
        }

        const age = step.querySelector('input[name="ageBetween1830"]:checked');
        if (index === 1 && isExternal && age && age.value === "false") return false;

        return valid;
    }

    function markGroupInvalid(name) {
        const first = form.querySelector(`input[name="${name}"]`);
        if (first) first.closest(".form-group")?.classList.add("invalid");
    }

    function validateConsents() {
        let ok = true;
        ["dataSecurity", "contactAllowed"].forEach(id => {
            const cb = document.getElementById(id);
            if (cb && !cb.checked) { cb.closest(".checkbox-group").classList.add("invalid"); ok = false; }
            else if (cb) cb.closest(".checkbox-group").classList.remove("invalid");
        });
        return ok;
    }

    // ---------- Submit ----------
    async function submitForm() {
        if (document.getElementById("bot_website").value) {
            console.warn("Bot detected by honeypot.");
            return;
        }
        if (!validateSubstep(1) || !validateConsents()) {
            formError.classList.remove("hidden");
            return;
        }
        // Turnstile must have produced a token
        if (!turnstileToken) {
            turnstileError.classList.remove("hidden");
            formError.classList.remove("hidden");
            renderTurnstile();
            return;
        }

        submitBtn.disabled = true;
        btnText.style.display = "none";
        loader.style.display = "block";
        errorMessage.classList.add("hidden");
        formError.classList.add("hidden");
        turnstileError.classList.add("hidden");

        const fd = new FormData(form);
        const isExternal = isExternalApplicant();

        const payload = {
            firstName: fd.get("firstName") || "",
            familyName: fd.get("familyName") || "",
            email: fd.get("email") || "",
            telephone: (fd.get("telephone") || "").replace(/\D/g, ""),
            lc: "bremen",
            applicationType: isExternal ? "external" : "internal",
            german: fd.get("german") || "",
            english: fd.get("english") || "",
            weeklyHours: fd.get("weeklyHours") || "",
            motivation_text: fd.get("motivation_text") || "",
            dataSecurity: fd.get("dataSecurity") === "on" || fd.get("dataSecurity") === "true",
            contactAllowed: fd.get("contactAllowed") === "on" || fd.get("contactAllowed") === "true",
            language: currentLang
        };

        if (isExternal) {
            const reasons = ["reason-exp", "reason-network", "reason-social"];
            payload.motivation = reasons.map(k => fd.get(k) === "true" || fd.get(k) === "on");
            payload.occupation = fd.get("occupation") || "";
            payload.mktChannel = fd.get("mktChannel") || "";
            payload.ageBetween1830 = fd.get("ageBetween1830") === "true";
            payload.semesterAbroadPlans = fd.get("semesterAbroadPlans") || "";
        }

        const utm = new URLSearchParams(window.location.search);
        payload.utmSource = utm.get("utm_source") || "";
        payload.utmMedium = utm.get("utm_medium") || "";
        payload.utmCampaign = utm.get("utm_campaign") || "";
        payload.utmTerm = utm.get("utm_term") || "";
        payload.utmContent = utm.get("utm_content") || "";
        payload.landingUrl = window.location.href;
        payload.referrerUrl = document.referrer || "";
        payload.turnstileToken = turnstileToken;

        const send = new FormData();
        send.append("data", JSON.stringify(payload));
        Object.entries(payload).forEach(([key, val]) => {
            if (typeof val !== "object") send.append(key, val);
        });
        if (isExternal && Array.isArray(payload.motivation)) {
            send.append("motivation", JSON.stringify(payload.motivation));
        }
        if (cvInput.files[0]) send.append("cv", cvInput.files[0]);
        // canonical Turnstile field name, so n8n can read it directly
        send.append("cf-turnstile-response", turnstileToken);

        try {
            const response = await fetch(WEBHOOK_URL, { method: "POST", body: send });
            if (!response.ok) throw new Error("Webhook returned non-200 status");
            form.style.display = "none";
            formNav.style.display = "none";
            document.getElementById("substeps").style.display = "none";
            successMessage.classList.remove("hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (error) {
            console.error("Submission Error:", error);
            errorMessage.classList.remove("hidden");
            submitBtn.disabled = false;
            btnText.style.display = "inline";
            loader.style.display = "none";
            // token is single-use — get a fresh one for the retry
            resetTurnstile();
        }
    }

    // ---------- init ----------
    showStage(0);
    showSubstep(0);
});
