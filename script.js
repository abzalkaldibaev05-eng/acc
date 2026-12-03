const form = document.getElementById("resumeForm");
const fullName = document.getElementById("fullName");
const position = document.getElementById("position");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const address = document.getElementById("address");
const experience = document.getElementById("experience");
const skills = document.getElementById("skills");
const profilePhotoInput = document.getElementById("profilePhotoInput");
let profilePhoto = localStorage.getItem("resumeProfilePhoto") || "";
let currentLang = "uz";

const translations = {
  uz: {
    pageTitle: "Rezyume yaratish",
    navLabel: "Rezyume bo'limlari",
    eyebrow: "YANGI REZYUME",
    pageHeading: "Rezyume yaratish",
    subtitle: "Professional CV’ingizni bir necha daqiqada tayyorlang",
    plans: "Tariflar",
    login: "Kirish",
    backHome: "← Bosh sahifa",
    account: "Hisob",
    saved: "Avto-saqlandi",
    saving: "Saqlanmoqda...",
    language: "Tilni tanlash",
    lightMode: "Kun rejimi",
    darkMode: "Tun rejimi",
    enableLight: "Kun rejimini yoqish",
    enableDark: "Tun rejimini yoqish",
    reset: "Tozalash",
    savePdf: "PDF yuklab olish",
    savePdfTitle: "Rezyumeni PDF sifatida saqlash",
    resumePreview: "Rezyume ko‘rinishi",
    progressTitle: "Yaratish jarayoni",
    personal: ["Shaxsiy ma'lumotlar", "Asosiy ma'lumotlar"],
    experience: ["Tajriba", "Ish tajribasi"],
    skills: ["Ko'nikmalar", "Kasbiy ko'nikmalar"],
    education: ["Ta'lim", "O'quv ma'lumotlari"],
    job: ["Lavozim", "Topshirish yo'nalishi"],
    cover: ["Motivatsion xat", "Cover Letter"],
    interview: ["Suhbat savollari", "Tayyorlanish uchun"],
    fields: {
      fullName: ["Ism va familiya", "Ism familiya"],
      position: ["Lavozim", "Masalan: Frontend dasturchi"],
      phone: ["Telefon raqam", "+998 90 000 00 00"],
      email: ["Email", "name@example.com"],
      address: ["Manzil", "Shahar, davlat"],
      experiencePosition: ["Lavozim", ""],
      company: ["Kompaniya", ""],
      jobPeriod: ["Ish davri", ""],
      experience: ["Tajriba tavsifi", "Ish tajribangiz haqida qisqacha yozing"],
      skills: ["Ko'nikmalar", "JavaScript, React, Git"],
      extraSkills: ["Qo‘shimcha ko‘nikmalar", "Qiziqishlar, sertifikatlar yoki boshqa ko‘nikmalar"],
      degree: ["Mutaxassislik", ""],
      school: ["O‘quv yurti", ""],
      educationStart: ["Boshlangan", ""],
      educationEnd: ["Tugatgan", ""],
      jobPosition: ["Qaysi lavozimga topshiryapsiz?", ""],
      targetCompany: ["Kompaniya nomi", "Kompaniya nomi"],
      jobNote: ["Topshirish uchun izoh", "Lavozim haqida qisqa ma'lumot"],
      coverTopic: ["Motivatsion xat mavzusi", "Ariza mavzusi"],
      coverLetter: ["Yaratilgan matn", "Matn shu yerda paydo bo‘ladi"],
      loginEmail: ["Email", "name@example.com"],
      loginPassword: ["Parol", ""]
    },
    skillNote: "Vergul bilan ajrating",
    sectionDescriptions: {
      personal: "Rezyumeingiz uchun asosiy ma'lumotlarni kiriting",
      experience: "Oxirgi ish joyingiz va vazifalaringiz",
      skills: "Kasbiy ko'nikma va texnologiyalarni kiriting",
      education: "O'quv ma'lumotlaringizni kiriting",
      job: "Qaysi lavozimga topshiryapsiz",
      cover: "Ariza uchun professional xat yarating",
      interview: "Intervyuga tayyorlanish uchun savollar"
    },
    jobOptions: ["Frontend dasturchi", "Backend dasturchi", "Full-stack dasturchi", "UI/UX dizayner", "Product manager", "Data analyst", "Boshqa"],
    motivation: "Motivatsion xat yaratish",
    copy: "Matndan nusxa olish",
    copied: "Nusxa olindi ✓",
    interviewDescription: "Lavozim bo‘yicha eng ko‘p beriladigan suhbat savollari.",
    newQuestions: "Yangi savollar yaratish",
    generateResume: "AI bilan rezyume yaratish",
    generatingResume: "AI tayyorlamoqda...",
    pdfTitle: "PDF yuklab olish",
    resumeHeadings: ["Aloqa", "Ko‘nikmalar", "Kasbiy maqsad", "Tajriba", "Ta’lim"],
    resumeBullets: ["Foydalanuvchi uchun qulay veb-interfeyslar yaratish", "Komanda bilan birgalikda loyihalarni ishlab chiqish"],
    close: "Yopish",
    planTitle: "Tarifni tanlang",
    plansNotice: "Quyidagi narxlar namuna. Hozircha to‘lov va tarif cheklovlari ulanmagan.",
    free: "Bepul",
    monthly: "/ oy",
    normalDescription: "Rezyume tuzish va PDF formatida saqlash.",
    standardDescription: "Motivatsion xat va suhbat savollari bilan kengaytirilgan reja.",
    premiumDescription: "Barcha imkoniyatlar va qo‘shimcha shablonlar uchun namuna reja.",
    choose: "Tanlash",
    selected: "Tanlangan",
    planChosen: "Demo rejimida tarif tanlandi; to‘lov ulanmagan.",
    purchasePrompt: "Pro versiya uchun Premium tarifni tanlang. Demo rejimida haqiqiy to‘lov yo‘q.",
    loginTitle: "Hisobga kirish",
    demoNotice: "Demo rejim: bu haqiqiy autentifikatsiya emas. Parol saqlanmaydi.",
    demoLogin: "Demo hisobga kirish",
    logout: "Chiqish",
    loginSuccess: "Hisobga muvaffaqiyatli kirdingiz.",
    loginPasswordError: "Parol kamida 4 belgidan iborat bo‘lishi kerak."
  },
  en: {
    pageTitle: "Create a Resume",
    navLabel: "Resume sections",
    eyebrow: "NEW RESUME",
    pageHeading: "Create a Resume",
    subtitle: "Build a polished CV in just a few minutes",
    plans: "Plans",
    login: "Sign in",
    backHome: "← Home",
    account: "Account",
    saved: "Saved automatically",
    saving: "Saving...",
    language: "Select language",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    enableLight: "Switch to light mode",
    enableDark: "Switch to dark mode",
    reset: "Reset",
    savePdf: "Download PDF",
    savePdfTitle: "Save resume as PDF",
    resumePreview: "Resume preview",
    progressTitle: "Creation progress",
    personal: ["Personal information", "Basic details"],
    experience: ["Experience", "Work experience"],
    skills: ["Skills", "Professional skills"],
    education: ["Education", "Education details"],
    job: ["Target role", "Application details"],
    cover: ["Cover letter", "Cover Letter"],
    interview: ["Interview questions", "Prepare for interviews"],
    fields: {
      fullName: ["Full name", "First and last name"],
      position: ["Job title", "e.g. Frontend Developer"],
      phone: ["Phone number", "+1 555 000 0000"],
      email: ["Email", "name@example.com"],
      address: ["Location", "City, country"],
      experiencePosition: ["Job title", ""],
      company: ["Company", ""],
      jobPeriod: ["Employment period", ""],
      experience: ["Experience summary", "Briefly describe your work experience"],
      skills: ["Skills", "JavaScript, React, Git"],
      extraSkills: ["Additional skills", "Interests, certificates, or other skills"],
      degree: ["Degree or field of study", ""],
      school: ["School or university", ""],
      educationStart: ["Start year", ""],
      educationEnd: ["End year", ""],
      jobPosition: ["Which role are you applying for?", ""],
      targetCompany: ["Company name", "Company name"],
      jobNote: ["Application note", "A short note about the role"],
      coverTopic: ["Cover letter subject", "Application subject"],
      coverLetter: ["Generated letter", "Your letter will appear here"],
      loginEmail: ["Email", "name@example.com"],
      loginPassword: ["Password", ""]
    },
    skillNote: "Separate with commas",
    sectionDescriptions: {
      personal: "Enter the basic details for your resume",
      experience: "Your recent role and responsibilities",
      skills: "Add your professional skills and technologies",
      education: "Enter your education details",
      job: "Choose the role you are applying for",
      cover: "Create a professional application letter",
      interview: "Questions to help you prepare for an interview"
    },
    jobOptions: ["Frontend Developer", "Backend Developer", "Full-stack Developer", "UI/UX Designer", "Product Manager", "Data Analyst", "Other"],
    motivation: "Generate cover letter",
    copy: "Copy text",
    copied: "Copied ✓",
    interviewDescription: "Common interview questions for this role.",
    newQuestions: "Generate new questions",
    generateResume: "Create resume with AI",
    generatingResume: "Preparing with AI...",
    pdfTitle: "Download PDF",
    resumeHeadings: ["Contact", "Skills", "Professional Summary", "Experience", "Education"],
    resumeBullets: ["Build user-friendly web interfaces", "Develop projects collaboratively with the team"],
    close: "Close",
    planTitle: "Choose a plan",
    plansNotice: "Prices are examples. Payments and plan restrictions are not enabled yet.",
    free: "Free",
    monthly: "/ month",
    normalDescription: "Create a resume and save it as a PDF.",
    standardDescription: "An extended plan with cover letters and interview questions.",
    premiumDescription: "A sample plan for all features and additional templates.",
    choose: "Choose",
    selected: "Selected",
    planChosen: "Plan selected in demo mode; payments are not enabled.",
    purchasePrompt: "Choose Premium to get Pro. Demo mode does not process real payments.",
    loginTitle: "Sign in",
    demoNotice: "Demo mode: this is not real authentication. Your password is not saved.",
    demoLogin: "Sign in to demo account",
    logout: "Sign out",
    loginSuccess: "You signed in successfully.",
    loginPasswordError: "Your password must be at least 4 characters."
  }
};

const resumeLoader = document.getElementById("resumeLoader");
if (sessionStorage.getItem("resumeLoaderShown")) {
  resumeLoader.classList.add("hidden");
} else {
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      resumeLoader.classList.add("hidden");
      sessionStorage.setItem("resumeLoaderShown", "true");
    }, 700);
  });
}

function setDirectText(element, value) {
  if (!element) return;
  const textNode = Array.from(element.childNodes).find(node =>
    node.nodeType === Node.TEXT_NODE && node.textContent.trim()
  );
  if (!textNode) {
    element.textContent = value;
    return;
  }
  const leading = textNode.textContent.match(/^\s*/)[0];
  const trailing = textNode.textContent.match(/\s*$/)[0];
  textNode.textContent = `${leading}${value}${trailing}`;
}

function setFieldLabel(fieldId, value) {
  const field = document.getElementById(fieldId);
  const label = field && field.closest("label");
  if (label) setDirectText(label, value);
}

function updateSectionHeading(sectionName) {
  const t = translations[currentLang];
  const title = t[sectionName];
  document.querySelector(".form-heading h2").textContent = title[0];
  document.querySelector(".form-heading p").textContent = t.sectionDescriptions[sectionName];
  const sectionIndex = Array.from(document.querySelectorAll(".step")).findIndex(step => step.dataset.section === sectionName);
  const totalSections = document.querySelectorAll(".step").length;
  document.querySelector(".progress-copy > span").textContent = t.progressTitle;
  document.getElementById("progressLabel").textContent = currentLang === "uz"
    ? `${sectionIndex + 1} / ${totalSections} bo‘lim`
    : `Step ${sectionIndex + 1} of ${totalSections}`;
  document.getElementById("progressFill").style.width = `${((sectionIndex + 1) / totalSections) * 100}%`;
}

function updateExperiencePreview() {
  const preview = document.getElementById("previewExperience");
  const entries = [...document.querySelectorAll("[data-experience-entry]")];
  const fallbackPosition = position ? position.value.trim() : "";

  preview.innerHTML = entries.map((entry, index) => {
    const job = entry.querySelector("[data-position]").value.trim() || fallbackPosition;
    const companyName = entry.querySelector("[data-company]").value.trim();
    const period = entry.querySelector("[data-period]").value.trim();
    const description = entry.querySelector("[data-description]").value.trim();
    const descriptionLines = description
      ? description.split(/\n|[.;]/).map(line => line.trim()).filter(Boolean).slice(0, 4)
      : [];

    return `<div class="timeline-entry">
      <div class="timeline-content">
        <div class="job-title"><b>${escapeHtml(job || "")}</b><span>${escapeHtml(period)}</span></div>
        <p class="company">${escapeHtml(companyName)}</p>
        ${descriptionLines.length ? `<ul>${descriptionLines.map(line => `<li>${escapeHtml(line)}</li>`).join("")}</ul>` : ""}
      </div>
    </div>`;
  }).join("");

  document.querySelector(".education b").textContent = document.getElementById("degree").value.trim();
  document.querySelector(".education span").textContent = document.getElementById("school").value.trim();
  const educationStart = document.getElementById("educationStart");
  const educationEnd = document.getElementById("educationEnd");
  document.querySelector(".education small").textContent =
    `${educationStart.value.trim()} — ${educationEnd.value.trim()}`.replace(/^ — $/, "");
}

function translateTemplateFields() {
  const examples = {
    position: ["Frontend dasturchi", "Frontend Developer"],
    experiencePosition: ["Frontend dasturchi", "Frontend Developer"],
    experience: [
      "3 yillik tajribaga ega frontend dasturchi. Zamonaviy, tez va qulay veb-interfeyslar yaratish va jamoa bilan ishlash tajribasiga ega.",
      "Frontend developer with 3 years of experience building modern, fast, and user-friendly web interfaces and collaborating with teams."
    ],
    company: ["Texnologiya kompaniyasi", "Technology Company"],
    targetCompany: ["Texnologiya kompaniyasi", "Technology Company"],
    jobPeriod: ["2023 — Hozir", "2023 — Present"],
    extraSkills: ["Figma, API integratsiyasi, responsive dizayn", "Figma, API integration, responsive design"],
    degree: ["Kompyuter injeneriyasi", "Computer Engineering"],
    school: ["Toshkent axborot texnologiyalari universiteti", "Tashkent University of Information Technologies"],
    jobNote: [
      "Jamoaga qo‘shilib, zamonaviy va foydalanuvchilar uchun qulay mahsulotlar yaratish.",
      "Join the team to build modern, user-friendly products."
    ],
    coverTopic: ["Frontend dasturchi lavozimiga ariza", "Application for Frontend Developer"]
  };
  Object.entries(examples).forEach(([fieldId, values]) => {
    const field = document.getElementById(fieldId);
    if (field.value === values[0] || field.value === values[1]) {
      field.value = values[currentLang === "uz" ? 0 : 1];
    }
  });
}

function applyLanguage() {
  const t = translations[currentLang];
  document.documentElement.lang = currentLang;
  document.title = `ResumeAI - ${t.pageTitle}`;
  document.querySelector(".ai-launcher-text b").textContent = "AI yordamchi";
  document.querySelector(".ai-launcher-text small").textContent = "Rezyumeni yaxshilang";
  document.getElementById("aiChatTitle").textContent = "ResumeAI yordamchi";
  document.getElementById("aiStatus").textContent = "Onlayn";
  document.getElementById("aiInput").placeholder = "Savolingizni yozing...";
  document.getElementById("aiLauncher").setAttribute("aria-label", "AI yordamchini ochish");
  document.querySelector(".steps").setAttribute("aria-label", t.navLabel);
  document.getElementById("resumeLoader").setAttribute("aria-label", currentLang === "uz" ? "Rezyume tayyorlanmoqda" : "Preparing your resume");
  document.querySelector(".eyebrow").textContent = t.eyebrow;
  document.querySelector(".topbar h1").textContent = t.pageHeading;
  document.querySelector(".topbar-subtitle").textContent = t.subtitle;
  document.getElementById("backHomeBtn").textContent = t.backHome;
  setDirectText(document.querySelector(".pro-card b"), t.plans);
  setDirectText(document.querySelector(".pro-card span"), currentLang === "uz" ? "Rejani tanlash" : "Choose a plan");
  document.getElementById("plansBtn").textContent = t.plans;
  document.getElementById("avatar").title = currentLang === "uz" ? "Profil rasmini qo‘shish" : "Add a profile photo";
  document.getElementById("avatar").setAttribute("aria-label", document.getElementById("avatar").title);
  document.querySelector(".save-status").setAttribute("aria-label", t.saved);
  setDirectText(saveStatus, saveStatus.classList.contains("saving") ? t.saving : t.saved);
  document.querySelector(".language-toggle").setAttribute("aria-label", t.language);
  document.getElementById("resetBtn").title = t.reset;
  document.getElementById("themeBtn").title = document.body.classList.contains("dark-theme") ? t.lightMode : t.darkMode;
  document.getElementById("themeBtn").setAttribute("aria-label", document.body.classList.contains("dark-theme") ? t.enableLight : t.enableDark);
  document.querySelector(".preview-toolbar b").textContent = t.resumePreview;
  document.getElementById("printBtn").title = t.savePdfTitle;
  setDirectText(document.getElementById("printBtn"), t.savePdf);

  document.querySelectorAll(".step").forEach(step => {
    const section = step.dataset.section;
    step.querySelector("b").textContent = t[section][0];
    step.querySelector("small").textContent = t[section][1];
  });
  const activeSection = document.querySelector(".step.active").dataset.section;
  updateSectionHeading(activeSection);

  Object.entries(t.fields).forEach(([fieldId, values]) => {
    setFieldLabel(fieldId, values[0]);
    const field = document.getElementById(fieldId);
    if (field && values[1]) field.placeholder = values[1];
  });
  setDirectText(document.querySelector(".label-note"), t.skillNote);
  Array.from(jobPosition.options).forEach((option, index) => {
    if (!option.dataset.uzValue) option.dataset.uzValue = option.value;
    option.value = option.dataset.uzValue;
    option.textContent = t.jobOptions[index];
  });
  const selectedJobIndex = jobPosition.selectedIndex;
  const selectedJobLabels = [translations.uz.jobOptions[selectedJobIndex], translations.en.jobOptions[selectedJobIndex]];
  if (selectedJobLabels.includes(position.value.trim())) {
    position.value = t.jobOptions[selectedJobIndex];
  }

  document.getElementById("generateCoverBtn").textContent = t.motivation;
  document.getElementById("copyCoverBtn").textContent = t.copy;
  document.querySelector(".section-description").textContent = t.interviewDescription;
  document.getElementById("generateQuestionsBtn").textContent = t.newQuestions;
  setDirectText(document.getElementById("generateBtn"), t.generateResume);

  const resumeHeadings = document.querySelectorAll(".resume-aside h3, .resume-main h3");
  t.resumeHeadings.forEach((heading, index) => {
    resumeHeadings[index].textContent = heading;
  });
  document.querySelectorAll(".timeline-content ul li").forEach((item, index) => {
    item.textContent = t.resumeBullets[index];
  });
  translateTemplateFields();
  updateExperiencePreview();

  document.getElementById("modalClose").setAttribute("aria-label", t.close);
  document.getElementById("proTitle").textContent = t.planTitle;
  document.querySelector("#proModal .pro-modal-card > p").textContent = t.plansNotice;
  document.querySelector(".plan-price").textContent = t.free;
  document.querySelectorAll(".plan-price")[1].firstChild.textContent = currentLang === "en" ? "19,000 UZS " : "19 000 so‘m ";
  document.querySelectorAll(".plan-price")[2].firstChild.textContent = currentLang === "en" ? "39,000 UZS " : "39 000 so‘m ";
  document.querySelectorAll(".plan-price small").forEach(item => { item.textContent = t.monthly; });
  document.querySelectorAll(".plan-card > p:not(.plan-price)").forEach((item, index) => {
    item.textContent = [t.normalDescription, t.standardDescription, t.premiumDescription][index];
  });
  const planStatus = document.getElementById("planStatus");
  planStatus.textContent = planStatus.dataset.visible === "true"
    ? (planStatus.dataset.intent === "purchase" ? t.purchasePrompt : t.planChosen)
    : "";
  updatePlanButtons();

  document.getElementById("loginModalClose").setAttribute("aria-label", t.close);
  document.getElementById("loginTitle").textContent = t.loginTitle;
  document.querySelector("#loginModal .pro-modal-card > p").textContent = t.demoNotice;
  document.querySelector("#loginForm button").textContent = t.demoLogin;
  document.getElementById("logoutBtn").textContent = t.logout;
  updateAccount();
  document.getElementById("addExperienceBtn").textContent = currentLang === "uz"
    ? "+ Ish joyi qo‘shish"
    : "+ Add work experience";
  document.querySelectorAll(".experience-remove").forEach(button => {
    button.textContent = currentLang === "uz" ? "Olib tashlash" : "Remove";
  });

  if (coverLetter.value) generateCoverLetter();
  updatePreview();
  renderQuestions();
}

function updatePreview() {
  const t = translations[currentLang];
  const name = fullName.value.trim() || (currentLang === "uz" ? "Ismingiz Familiyangiz" : "First and Last Name");
  document.getElementById("previewName").textContent = name;
  document.getElementById("previewPosition").textContent = position.value.trim() || t.fields.position[0];
  document.getElementById("previewPhone").textContent = phone.value.trim() || "-";
  document.getElementById("previewEmail").textContent = email.value.trim() || "-";
  document.getElementById("previewAddress").textContent = address.value.trim() || "-";
  document.getElementById("previewSummary").textContent = experience.value.trim() || (currentLang === "uz" ? "Kasbiy tajriba haqida ma’lumot kiriting." : "Enter your professional experience.");

  const words = name.trim().split(/\s+/).filter(Boolean);
  document.getElementById("avatarInitials").textContent = words.length ? words.map(word => word[0]).slice(0, 2).join("").toUpperCase() : "IF";
  const avatarImage = document.getElementById("avatarImage");
  avatarImage.hidden = !profilePhoto;
  if (profilePhoto) avatarImage.src = profilePhoto;
  else avatarImage.removeAttribute("src");
  document.getElementById("avatarInitials").hidden = Boolean(profilePhoto);

  const skillList = skills.value.split(",").map(item => item.trim()).filter(Boolean);
  document.getElementById("previewSkills").innerHTML = skillList.length
    ? skillList.map(skill => `<li>${escapeHtml(skill)}</li>`).join("")
    : `<li>${t.fields.skills[0]}</li>`;
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

const saveStatus = document.getElementById("saveStatus");

function restoreForm() {
  try {
    const saved = JSON.parse(localStorage.getItem("resumeDraft"));
    if (!saved) return;
    Object.entries(saved).forEach(([id, value]) => {
      if (id === "resumeExperiences") return;
      const field = document.getElementById(id);
      if (field) field.value = value;
    });
    if (Array.isArray(saved.resumeExperiences)) restoreExperienceEntries(saved.resumeExperiences);
  } catch (_) {}
  updatePreview();
}

let saveTimer;
function saveForm() {
  const t = translations[currentLang];
  saveStatus.classList.add("saving");
  saveStatus.lastChild.textContent = ` ${t.saving}`;
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    const draft = {};
    form.querySelectorAll("input[id], textarea[id]").forEach(field => {
      draft[field.id] = field.value;
    });
    draft.resumeExperiences = getExperienceEntries();
    localStorage.setItem("resumeDraft", JSON.stringify(draft));
    saveStatus.classList.remove("saving");
    saveStatus.lastChild.textContent = ` ${translations[currentLang].saved}`;
  }, 500);
}

restoreForm();
form.addEventListener("input", saveForm);

document.getElementById("avatar").addEventListener("click", () => profilePhotoInput.click());
profilePhotoInput.addEventListener("change", () => {
  const file = profilePhotoInput.files[0];
  profilePhotoInput.value = "";
  if (!file) return;

  const errorMessage = currentLang === "uz"
    ? "Rasmni yuklab bo‘lmadi. Boshqa rasm tanlab ko‘ring."
    : "The image could not be uploaded. Please try another image.";
  if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) {
    window.alert(currentLang === "uz"
      ? "8 MB gacha bo‘lgan rasm faylini tanlang."
      : "Choose an image file smaller than 8 MB.");
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => window.alert(errorMessage);
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => window.alert(errorMessage);
    image.onload = () => {
      if (!image.naturalWidth || !image.naturalHeight) {
        window.alert(errorMessage);
        return;
      }
      const size = 320;
      const cropSize = Math.min(image.naturalWidth, image.naturalHeight);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext("2d");
      if (!context) {
        window.alert(errorMessage);
        return;
      }

      context.drawImage(
        image,
        (image.naturalWidth - cropSize) / 2,
        (image.naturalHeight - cropSize) / 2,
        cropSize,
        cropSize,
        0,
        0,
        size,
        size
      );
      try {
        const nextPhoto = canvas.toDataURL("image/jpeg", 0.84);
        localStorage.setItem("resumeProfilePhoto", nextPhoto);
        profilePhoto = nextPhoto;
        updatePreview();
      } catch (_) {
        window.alert(errorMessage);
      }
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
});

[fullName, position, phone, email, address, experience, skills].forEach(input => {
  input.addEventListener("input", updatePreview);
});

document.querySelectorAll(".step").forEach(step => {
  step.addEventListener("click", () => {
    const sectionName = step.dataset.section;
    document.querySelectorAll(".step").forEach(item => item.classList.remove("active"));
    step.classList.add("active");
    document.querySelectorAll(".form-section").forEach(section => {
      section.classList.toggle("active", section.dataset.section === sectionName);
    });

    updateSectionHeading(sectionName);
  });
});

const experiencePosition = document.getElementById("experiencePosition");
const company = document.getElementById("company");
const jobPeriod = document.getElementById("jobPeriod");
const degree = document.getElementById("degree");
const school = document.getElementById("school");
const educationStart = document.getElementById("educationStart");
const educationEnd = document.getElementById("educationEnd");

[experiencePosition, company, jobPeriod, degree, school, educationStart, educationEnd].forEach(input => {
  input.addEventListener("input", updateExperiencePreview);
});

const experienceEntries = document.getElementById("experienceEntries");

function getExperienceEntries() {
  return [...document.querySelectorAll("[data-experience-entry]")].map(entry => ({
    position: entry.querySelector("[data-position]").value,
    company: entry.querySelector("[data-company]").value,
    period: entry.querySelector("[data-period]").value,
    description: entry.querySelector("[data-description]").value
  }));
}

function bindExperienceEntry(entry) {
  entry.querySelectorAll("input, textarea").forEach(input => {
    input.addEventListener("input", () => {
      updateExperiencePreview();
      saveForm();
    });
  });
  const removeButton = entry.querySelector(".experience-remove");
  removeButton.addEventListener("click", () => {
    entry.remove();
    updateExperienceRemoveButtons();
    updateExperiencePreview();
    saveForm();
  });
}

function updateExperienceRemoveButtons() {
  document.querySelectorAll("[data-experience-entry]").forEach((entry, index) => {
    entry.querySelector(".experience-remove").hidden = index === 0;
  });
}

function createExperienceEntry(data = {}) {
  const template = document.querySelector("[data-experience-entry]");
  const entry = template.cloneNode(true);
  entry.querySelectorAll("[id]").forEach(field => field.removeAttribute("id"));
  entry.querySelector("[data-position]").value = data.position || "";
  entry.querySelector("[data-company]").value = data.company || "";
  entry.querySelector("[data-period]").value = data.period || "";
  entry.querySelector("[data-description]").value = data.description || "";
  entry.querySelector("[data-description]").placeholder = currentLang === "uz"
    ? "Ish tajribangiz haqida qisqacha yozing"
    : "Briefly describe your work experience";
  entry.querySelector(".experience-remove").hidden = false;
  bindExperienceEntry(entry);
  return entry;
}

function restoreExperienceEntries(entries) {
  if (!entries.length) return;
  const experienceContainer = document.getElementById("experienceEntries");
  [...experienceContainer.querySelectorAll("[data-experience-entry]")].forEach((entry, index) => {
    if (index > 0) entry.remove();
  });
  const first = document.querySelector("[data-experience-entry]");
  entries.forEach((data, index) => {
    const entry = index === 0 ? first : createExperienceEntry(data);
    if (index > 0) experienceContainer.appendChild(entry);
    if (index === 0) {
      entry.querySelector("[data-position]").value = data.position || "";
      entry.querySelector("[data-company]").value = data.company || "";
      entry.querySelector("[data-period]").value = data.period || "";
      entry.querySelector("[data-description]").value = data.description || "";
    }
  });
  updateExperienceRemoveButtons();
  updateExperiencePreview();
}

document.querySelectorAll("[data-experience-entry]").forEach(bindExperienceEntry);
updateExperienceRemoveButtons();

document.getElementById("addExperienceBtn").addEventListener("click", () => {
  experienceEntries.appendChild(createExperienceEntry());
  updateExperienceRemoveButtons();
  const entry = experienceEntries.lastElementChild;
  entry.querySelector("[data-position]").focus();
  updateExperiencePreview();
  saveForm();
});

const jobPosition = document.getElementById("jobPosition");
const targetCompany = document.getElementById("targetCompany");

jobPosition.addEventListener("change", () => {
  position.value = jobPosition.options[jobPosition.selectedIndex].textContent;
  updatePreview();
  saveForm();
});
targetCompany.addEventListener("input", () => saveForm());

const coverLetter = document.getElementById("coverLetter");
function generateCoverLetter() {
  const selectedPosition = jobPosition.options[jobPosition.selectedIndex].textContent;
  const companyName = targetCompany.value.trim() || (currentLang === "en" ? "your company" : "sizning kompaniyangiz");
  const applicant = fullName.value.trim() || (currentLang === "en" ? "I" : "Men");
  if (currentLang === "en") {
    coverLetter.value = `Dear Hiring Manager,\n\nI am writing to apply for the ${selectedPosition} position at ${companyName}. With professional experience in ${skills.value.trim()}, I am confident that I can contribute effectively to your team.\n\nI would welcome the opportunity to discuss how my experience and motivation can support your company's goals.\n\nSincerely,\n${applicant}`;
  } else {
    coverLetter.value = `Hurmatli ish beruvchi,\n\nMen ${companyName} kompaniyasining ${selectedPosition} lavozimiga ariza topshirayotgan ${applicant}man. ${skills.value.trim()} yo'nalishlarida kasbiy tajribaga egaman va jamoangizga samarali hissa qo‘sha olishga ishonaman.\n\nTajribam va motivatsiyam kompaniyangiz maqsadlariga xizmat qilishi mumkinligi haqida suhbatlashishga tayyorman.\n\nHurmat bilan,\n${applicant}`;
  }
  saveForm();
}
document.getElementById("generateCoverBtn").addEventListener("click", generateCoverLetter);

document.getElementById("copyCoverBtn").addEventListener("click", async event => {
  if (!coverLetter.value) return;
  await navigator.clipboard.writeText(coverLetter.value);
  event.currentTarget.textContent = translations[currentLang].copied;
  window.setTimeout(() => event.currentTarget.textContent = translations[currentLang].copy, 1500);
});

const uzQuestions = [
  "O‘zingiz haqingizda va kasbiy tajribangiz haqida qisqacha ayting.",
  "Nega aynan ushbu lavozimni tanladingiz?",
  "Eng murakkab loyiha yoki muammo haqida gapirib bering.",
  "Jamoa ichida mojaro yuzaga kelganda qanday harakat qilasiz?",
  "Qaysi texnologiyalar yoki ko‘nikmalaringiz kuchli tomoningiz?"
];
const enQuestions = [
  "Tell us about yourself and your professional experience.",
  "Why are you interested in this position?",
  "Describe your most challenging project.",
  "How do you handle disagreements within a team?",
  "What are your strongest technical skills?"
];

function renderQuestions() {
  const questions = currentLang === "en" ? enQuestions : uzQuestions;
  const positionName = jobPosition.options[jobPosition.selectedIndex].textContent;
  document.getElementById("questionList").innerHTML = questions
    .map((question, index) => `<div class="question-item"><b>${index + 1}.</b> ${escapeHtml(question)}<br><small>${escapeHtml(positionName)}</small></div>`)
    .join("");
}

document.getElementById("generateQuestionsBtn").addEventListener("click", () => {
  renderQuestions();
  const list = document.getElementById("questionList");
  list.animate([{ opacity: 0.2, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 250 });
});
renderQuestions();

function generateResume() {
  const generateButton = document.getElementById("generateBtn");
  const generateStatus = document.getElementById("generateStatus");
  if (generateButton.disabled) return;
  const selectedRole = jobPosition.options[jobPosition.selectedIndex]?.textContent
    || (currentLang === "uz" ? "Frontend dasturchi" : "Frontend Developer");
  generateButton.disabled = true;
  generateButton.classList.add("loading");
  setDirectText(generateButton, currentLang === "uz" ? "AI tayyorlamoqda..." : "Preparing with AI...");
  generateStatus.textContent = "";

  const roleTemplatesUz = {
    "Frontend dasturchi": {
      skills: "JavaScript, React, HTML, CSS, Git",
      extra: "Figma, REST API, Responsive design",
      summary: "Zamonaviy va qulay veb-interfeyslar yaratishda tajribali frontend mutaxassisi.",
      experience: "Komponentli arxitektura asosida tez va moslashuvchan interfeyslar yaratish. REST API bilan integratsiya va jamoa bilan loyihalarni ishlab chiqish.",
      degree: "Kompyuter injeneriyasi",
      school: "Axborot texnologiyalari universiteti"
    },
    "Backend dasturchi": {
      skills: "Node.js, REST API, SQL, Git, Docker",
      extra: "Ma’lumotlar bazasi, autentifikatsiya, mikroxizmatlar",
      summary: "Ishonchli API, ma’lumotlar bazasi va server tomonli yechimlar ishlab chiqishda tajribali mutaxassis.",
      experience: "REST API yaratish, ma’lumotlar bazasi strukturasini loyihalash va xavfsiz autentifikatsiya tizimlarini joriy qilish.",
      degree: "Dasturiy injeneriya",
      school: "Axborot texnologiyalari universiteti"
    },
    "Full-stack dasturchi": {
      skills: "JavaScript, React, Node.js, SQL, Git",
      extra: "REST API, Docker, Responsive design",
      summary: "Frontend va backend texnologiyalari bo‘yicha to‘liq amaliy yechimlar ishlab chiqishga tajribali dasturchi.",
      experience: "To‘liq loyihani frontenddan backendgacha ishlab chiqish, API integratsiyasi va deploy jarayonlarini amalga oshirish.",
      degree: "Kompyuter injeneriyasi",
      school: "Axborot texnologiyalari universiteti"
    },
    "UI/UX dizayner": {
      skills: "Figma, UX tadqiqot, Prototip, Dizayn tizimi",
      extra: "Foydalanuvchi testi, Wireframe, Adobe XD",
      summary: "Foydalanuvchi ehtiyojini tadqiq qilish va intuitiv, zamonaviy mahsulot interfeyslarini yaratish bo‘yicha mutaxassis.",
      experience: "Wireframe va interaktiv prototiplar tayyorlash, foydalanuvchi testi o‘tkazish va dizayn tizimini qo‘llash.",
      degree: "Grafik dizayn",
      school: "Dizayn va badiiy texnologiyalar universiteti"
    },
    "Product manager": {
      skills: "Product Strategy, Agile, Roadmap, Analytics",
      extra: "Jira, Foydalanuvchi tadqiqoti, Komanda boshqaruvi",
      summary: "Mahsulot maqsadlarini aniq strategiya, jamoaviy hamkorlik va foydalanuvchi ehtiyojlari asosida amalga oshiruvchi mutaxassis.",
      experience: "Mahsulot yo‘nalishini rejalashtirish, ustuvor vazifalarni belgilash va ishlab chiqarish jamoasi bilan mijozlar ehtiyojini boshqarish.",
      degree: "Biznes boshqaruvi",
      school: "Iqtisodiyot universiteti"
    },
    "Data analyst": {
      skills: "SQL, Excel, Python, Tableau, Power BI",
      extra: "Ma’lumotlarni tozalash, Dashboard, Statistik tahlil",
      summary: "Ma’lumotlardan ishonchli qarorlar chiqarish va biznes ko‘rsatkichlarini tahlil qilish bo‘yicha tajribali mutaxassis.",
      experience: "Ma’lumotlarni yig‘ish va tozalash, dashboard yaratish hamda trend va KPI tahlillari bo‘yicha hisobot tayyorlash.",
      degree: "Amaliy statistika",
      school: "Milliy universitet"
    }
  };

  const roleTemplatesEn = {
    "Frontend Developer": {
      skills: "JavaScript, React, HTML, CSS, Git",
      extra: "Figma, REST API, Responsive design",
      summary: "Frontend specialist experienced in building modern, accessible, and responsive web interfaces.",
      experience: "Built reusable component-based interfaces, integrated REST APIs, and collaborated with cross-functional teams.",
      degree: "Computer Engineering",
      school: "University of Information Technologies"
    },
    "Backend Developer": {
      skills: "Node.js, REST API, SQL, Git, Docker",
      extra: "Databases, Authentication, Microservices",
      summary: "Developer experienced in reliable APIs, databases, and server-side application solutions.",
      experience: "Designed REST APIs, modeled database structures, and implemented secure authentication workflows.",
      degree: "Software Engineering",
      school: "University of Information Technologies"
    },
    "Full-stack Developer": {
      skills: "JavaScript, React, Node.js, SQL, Git",
      extra: "REST API, Docker, Responsive design",
      summary: "Developer experienced in delivering complete solutions across frontend and backend technologies.",
      experience: "Developed complete products across frontend and backend, integrated APIs, and managed deployment workflows.",
      degree: "Computer Engineering",
      school: "University of Information Technologies"
    },
    "UI/UX Designer": {
      skills: "Figma, UX Research, Prototyping, Design Systems",
      extra: "Usability Testing, Wireframes, Adobe XD",
      summary: "Designer skilled in user research and creating intuitive, modern product interfaces.",
      experience: "Created wireframes and interactive prototypes, ran usability tests, and applied consistent design systems.",
      degree: "Graphic Design",
      school: "University of Design and Creative Technologies"
    },
    "Product Manager": {
      skills: "Product Strategy, Agile, Roadmap, Analytics",
      extra: "Jira, User Research, Team Leadership",
      summary: "Product professional skilled at turning product goals into clear strategy and coordinated delivery.",
      experience: "Planned product roadmaps, prioritized requirements, and coordinated engineering teams around customer needs.",
      degree: "Business Administration",
      school: "School of Economics"
    },
    "Data Analyst": {
      skills: "SQL, Excel, Python, Tableau, Power BI",
      extra: "Data Cleaning, Dashboards, Statistical Analysis",
      summary: "Analyst experienced in turning data into reliable insights and actionable business decisions.",
      experience: "Collected and cleaned data, built dashboards, and prepared KPI and trend reports for stakeholders.",
      degree: "Applied Statistics",
      school: "National University"
    }
  };

  const templates = currentLang === "uz" ? roleTemplatesUz : roleTemplatesEn;
  const uzFallback = roleTemplatesUz[selectedRole] || roleTemplatesUz["Frontend dasturchi"];
  const enFallback = roleTemplatesEn[selectedRole] || roleTemplatesEn["Frontend Developer"];
  const template = templates[selectedRole] || (currentLang === "uz" ? uzFallback : enFallback);

  position.value = selectedRole;
  document.getElementById("experiencePosition").value = selectedRole;
  document.getElementById("experience").value = template.summary;
  document.querySelector("[data-description]").value = template.experience;
  document.getElementById("company").value = currentLang === "uz" ? "Texnologiya kompaniyasi" : "Technology Company";
  document.getElementById("jobPeriod").value = currentLang === "uz" ? "2023 — Hozir" : "2023 — Present";
  skills.value = template.skills;
  document.getElementById("extraSkills").value = template.extra;
  document.getElementById("degree").value = template.degree;
  document.getElementById("school").value = template.school;
  document.getElementById("targetCompany").value = currentLang === "uz" ? "Texnologiya kompaniyasi" : "Technology Company";
  document.getElementById("jobNote").value = template.summary;
  document.getElementById("coverTopic").value = currentLang === "uz"
    ? `${selectedRole} lavozimiga ariza`
    : `Application for ${selectedRole}`;
  generateCoverLetter();
  updatePreview();
  updateExperiencePreview();
  renderQuestions();
  saveForm();

  window.setTimeout(() => {
    generateButton.classList.remove("loading");
    generateButton.disabled = false;
    setDirectText(generateButton, translations[currentLang].generateResume);
    generateStatus.textContent = currentLang === "uz"
      ? "Rezyume tayyor! Natija ko‘rinish oynasida yangilandi."
      : "Your resume is ready! The preview has been updated.";
    updatePreview();
    updateExperiencePreview();
    renderQuestions();
    saveForm();
    const previewPanel = document.querySelector(".preview-panel");
    if (typeof previewPanel.animate === "function") {
      previewPanel.animate(
        [{ boxShadow: "inset 0 0 0 3px rgba(167,124,50,.55)" }, { boxShadow: "inset 0 0 0 0 rgba(167,124,50,0)" }],
        { duration: 850 }
      );
    }
    if (window.matchMedia("(max-width: 900px)").matches) {
      document.querySelector(".preview-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 250);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  generateResume();
});

document.getElementById("generateBtn").addEventListener("click", () => {
  generateResume();
});

document.querySelectorAll(".lang").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".lang").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    currentLang = button.dataset.lang;
    localStorage.setItem("resumeLanguage", currentLang);
    applyLanguage();
  });
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  localStorage.removeItem("resumeDraft");
  localStorage.removeItem("resumeProfilePhoto");
  profilePhoto = "";
  document.querySelectorAll("[data-experience-entry]").forEach((entry, index) => {
    if (index > 0) entry.remove();
  });
  updateExperienceRemoveButtons();
  translateTemplateFields();
  updatePreview();
  updateExperiencePreview();
});

const proModal = document.getElementById("proModal");
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const signedInView = document.getElementById("signedInView");
const accountBtn = document.getElementById("accountBtn");
const homeAccountBtn = document.getElementById("homeAccountBtn");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const planButtons = document.querySelectorAll(".plan-select");
const validPlans = ["normal", "standard", "premium"];
let pendingResume = false;

function openPlans() {
  proModal.classList.add("open");
}

function closePlans() {
  proModal.classList.remove("open");
}

function updatePlanButtons() {
  const t = translations[currentLang];
  let selectedPlan = localStorage.getItem("resumePlan") || "normal";
  if (!validPlans.includes(selectedPlan)) selectedPlan = "normal";
  planButtons.forEach(button => {
    const selected = button.dataset.plan === selectedPlan;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = selected ? t.selected : t.choose;
  });
}

function updateAccount() {
  const t = translations[currentLang];
  const email = localStorage.getItem("resumeDemoUser");
  accountBtn.textContent = email ? t.account : t.login;
  accountBtn.title = email || t.loginTitle;
  homeAccountBtn.textContent = email ? t.account : t.login;
  homeAccountBtn.title = email || t.loginTitle;
  loginForm.hidden = Boolean(email);
  signedInView.hidden = !email;
  document.getElementById("signedInEmail").textContent = email || "";
}

function openLogin() {
  updateAccount();
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  if (!localStorage.getItem("resumeDemoUser")) {
    window.requestAnimationFrame(() => loginEmail.focus());
  }
}

function closeLogin() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  pendingResume = false;
}

function openResume() {
  if (localStorage.getItem("resumeDemoUser")) {
    pendingResume = false;
    window.location.hash = "builder";
  } else {
    pendingResume = true;
    openLogin();
  }
}

document.getElementById("proCard").addEventListener("click", openPlans);
document.getElementById("plansBtn").addEventListener("click", openPlans);
document.getElementById("modalClose").addEventListener("click", closePlans);
proModal.addEventListener("click", event => {
  if (event.target === proModal) closePlans();
});
planButtons.forEach(button => {
  button.addEventListener("click", () => {
    localStorage.setItem("resumePlan", button.dataset.plan);
    updatePlanButtons();
    const planStatus = document.getElementById("planStatus");
    planStatus.dataset.visible = "true";
    planStatus.dataset.intent = "selection";
    planStatus.textContent = translations[currentLang].planChosen;
  });
});

accountBtn.addEventListener("click", () => {
  pendingResume = false;
  openLogin();
});
document.getElementById("loginModalClose").addEventListener("click", closeLogin);
loginModal.addEventListener("click", event => {
  if (event.target === loginModal) closeLogin();
});
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!loginForm.reportValidity()) return;
  if (loginPassword.value.length < 4) {
    loginPassword.setCustomValidity(translations[currentLang].loginPasswordError);
    loginPassword.reportValidity();
    loginPassword.setCustomValidity("");
    return;
  }
  localStorage.setItem("resumeDemoUser", loginEmail.value.trim());
  loginPassword.value = "";
  updateAccount();
  const shouldOpenResume = pendingResume;
  closeLogin();
  if (shouldOpenResume) window.location.hash = "builder";
});
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("resumeDemoUser");
  loginEmail.value = "";
  loginPassword.value = "";
  updateAccount();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePlans();
    closeLogin();
  }
});
updateAccount();
updatePlanButtons();

const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("resumeTheme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeBtn.title = translations[currentLang].lightMode;
  themeBtn.setAttribute("aria-label", translations[currentLang].enableLight);
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("resumeTheme", isDark ? "dark" : "light");
  themeBtn.title = isDark ? translations[currentLang].lightMode : translations[currentLang].darkMode;
  themeBtn.setAttribute("aria-label", isDark ? translations[currentLang].enableLight : translations[currentLang].enableDark);
});

const preferredLanguage = localStorage.getItem("resumeLanguage");
if (Object.prototype.hasOwnProperty.call(translations, preferredLanguage)) currentLang = preferredLanguage;
document.querySelectorAll(".lang").forEach(button => {
  button.classList.toggle("active", button.dataset.lang === currentLang);
});
applyLanguage();

function updateSitePage() {
  if (window.location.hash === "#builder" && !localStorage.getItem("resumeDemoUser")) {
    window.location.hash = "home";
    pendingResume = true;
    openLogin();
    return;
  }

  const isResumePage = window.location.hash === "#builder";
  const wasResumePage = document.body.classList.contains("resume-page");
  document.body.classList.toggle("resume-page", isResumePage);

  document.querySelectorAll(".site-nav a").forEach(link => {
    link.classList.toggle("active", link.hash === window.location.hash || (!window.location.hash && link.hash === "#home"));
  });

  if (isResumePage !== wasResumePage) window.scrollTo(0, 0);
}

document.querySelectorAll("[data-open-resume]").forEach(button => {
  button.addEventListener("click", openResume);
});
document.querySelectorAll('a[href="#builder"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openResume();
  });
});
document.getElementById("homeAccountBtn").addEventListener("click", () => {
  pendingResume = false;
  openLogin();
});
document.getElementById("backHomeBtn").addEventListener("click", event => {
  event.preventDefault();
  closePlans();
  closeLogin();
  window.location.hash = "home";
  window.scrollTo(0, 0);
});
window.addEventListener("hashchange", updateSitePage);
updateSitePage();

const aiLauncher = document.getElementById("aiLauncher");
const aiChat = document.getElementById("aiChat");
const aiClose = document.getElementById("aiClose");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");

function setAiOpen(open) {
  aiChat.classList.toggle("open", open);
  aiChat.setAttribute("aria-hidden", String(!open));
  aiLauncher.setAttribute("aria-expanded", String(open));
  if (open) {
    aiInput.focus();
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }
}

aiLauncher.addEventListener("click", () => setAiOpen(!aiChat.classList.contains("open")));
aiClose.addEventListener("click", () => setAiOpen(false));

function appendAiMessage(text, sender = "bot") {
  const message = document.createElement("div");
  message.className = `ai-message ${sender}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.appendChild(paragraph);
  aiMessages.appendChild(message);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return message;
}

function aiResponse(message) {
  const query = message.toLowerCase();
  const uz = true;
  const name = fullName?.value.trim();
  const role = position?.value.trim() || jobPosition?.options[jobPosition.selectedIndex]?.textContent;
  const skillText = skills?.value.trim();

  if (/(salom|hello|hi|salam)/.test(query)) {
    return uz
      ? "Salom! Rezyume bo‘limlarini to‘ldirish, kuchli so‘zlardan foydalanish yoki suhbatga tayyorlanishda yordam bera olaman."
      : "Hello! I can help you complete your resume, improve wording, or prepare for an interview.";
  }
  if (/(tekshir|check|review|shikoy)/.test(query)) {
    const missing = [];
    if (!name) missing.push(uz ? "ism va familiya" : "full name");
    if (!role) missing.push(uz ? "lavozim" : "job title");
    if (!skillText) missing.push(uz ? "ko‘nikmalar" : "skills");
    if (!experience?.value.trim()) missing.push(uz ? "tajriba tavsifi" : "experience description");
    return missing.length
      ? (uz
        ? `Hozirgi rezyumeda e’tibor qilingan bo‘limlar: ${missing.join(", ")}. Ularni to‘ldirish bilan rezyume aniqroq bo‘ladi.`
        : `The following fields need attention: ${missing.join(", ")}. Completing them will make your resume clearer.`)
      : (uz
        ? "Asosiy bo‘limlar to‘ldirilgan. Endi tajriba tavsifiga natija sonlar yoki natijaga yo‘naltirilgan fe’l qo‘shing, masalan: “10% tezlikka oshirish”."
        : "The main sections are complete. Improve the experience description with measurable results, for example: “Improved performance by 10%”.");
  }
  if (/(motivation|motivatsion|cover|xat)/.test(query)) {
    if (uz) {
      return `Motivatsion xat uchun “Motivatsion xat” bo‘limini oching va mavzuni kiriting. Kuchli struktura:\n1. Kimligingiz\n2. ${role || "Lavozim"}ga nima sababdan mos ekaningiz\n3. Kompaniyaga qo‘shadigan qiymatingiz`;
    }
    return `Open the Cover Letter section and enter a subject. Use this structure:\n1. Who you are\n2. Why you fit the ${role || "target role"}\n3. The value you bring to the company`;
  }
  if (/(intervy|interview|suhbat|savol)/.test(query)) {
    const questions = uz
      ? "Suhbatga tayyorlanish uchun “Suhbat savollari” bo‘limidan 5 ta savolni ko‘ring. Javoblarni STAR usuli bilan tuzing: Vaziyat, Vazifa, Harakat, Natija."
      : "Open Interview Questions for 5 role-specific prompts. Use the STAR method for answers: Situation, Task, Action, Result.";
    return questions;
  }
  if (/(ko‘nik|skill|texnolog)/.test(query)) {
    return skillText
      ? (uz
        ? `Sizning ko‘nikmalaringiz: ${skillText}. Ularni lavozimga mosroq tartibda yozing; eng kuchli 3–5 ko‘nikmani birinchi bo‘lib qo‘ying.`
        : `Your skills include: ${skillText}. Put the strongest 3–5 skills most relevant to the role first.`)
      : (uz
        ? "Ko‘nikmalar maydoniga texnologiya, vosita va kuchli soft skillarni vergul bilan kiriting."
        : "Add relevant technologies, tools, and strong soft skills separated by commas.");
  }
  if (/(tajriba|experience|ishga)/.test(query)) {
    return uz
      ? "Har bir tajribani “amal + natija” shaklida yozing. Masalan: “React komponentlarini optimallashtirdim — sahifa yuklanishi 20% tezlashdi.”"
      : "Write each experience as “action + result”. Example: “Optimized React components, reducing page load time by 20%.”";
  }
  if (/(qanday|how|yordam|help|sayt)/.test(query)) {
    return uz
      ? "Birinchi “Shaxsiy ma’lumotlar” bo‘limini to‘ldiring, keyin tajriba, ko‘nikmalar va ta’limni kiriting. Natija o‘ng tomondagi oldindan ko‘rishda darhol yangilanadi."
      : "Start with Personal information, then complete Experience, Skills, and Education. The preview on the right updates instantly.";
  }
  return uz
    ? "Savolingizni rezyume bo‘limlari, ko‘nikmalar, tajriba, motivatsion xat yoki suhbatga tayyorlanish bo‘yicha aniqlashtiring."
    : "Please clarify whether your question concerns resume sections, skills, experience, cover letters, or interview preparation.";
}

function sendAiPrompt(prompt) {
  const text = prompt.trim();
  if (!text) return;
  appendAiMessage(text, "user");
  aiInput.value = "";

  const typing = appendAiMessage("•••", "bot");
  typing.classList.add("typing");
  window.setTimeout(() => {
    typing.classList.remove("typing");
    typing.querySelector("p").textContent = aiResponse(text);
  }, 650);
}

aiForm.addEventListener("submit", event => {
  event.preventDefault();
  sendAiPrompt(aiInput.value);
});

document.querySelectorAll("[data-ai-prompt]").forEach(button => {
  button.addEventListener("click", () => sendAiPrompt(button.dataset.aiPrompt));
});
