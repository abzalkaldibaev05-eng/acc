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
    logout: "Chiqish"
  },
  en: {
    pageTitle: "Create a Resume",
    navLabel: "Resume sections",
    eyebrow: "NEW RESUME",
    pageHeading: "Create a Resume",
    subtitle: "Build a polished CV in just a few minutes",
    plans: "Plans",
    login: "Sign in",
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
    logout: "Sign out"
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
  document.getElementById("previewJob").textContent = experiencePosition.value.trim() || position.value.trim();
  document.querySelector(".company").textContent = company.value.trim();
  document.querySelector(".job-title span").textContent = jobPeriod.value.trim();
  document.querySelector(".education b").textContent = degree.value.trim();
  document.querySelector(".education span").textContent = school.value.trim();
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
  document.querySelector(".steps").setAttribute("aria-label", t.navLabel);
  document.getElementById("resumeLoader").setAttribute("aria-label", currentLang === "uz" ? "Rezyume tayyorlanmoqda" : "Preparing your resume");
  document.querySelector(".eyebrow").textContent = t.eyebrow;
  document.querySelector(".topbar h1").textContent = t.pageHeading;
  document.querySelector(".topbar-subtitle").textContent = t.subtitle;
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

  if (coverLetter.value) generateCoverLetter();
  updatePreview();
  renderQuestions();
}

function updatePreview() {
  const t = translations[currentLang];
  const name = fullName.value.trim() || (currentLang === "uz" ? "Ism Familiya" : "First Last");
  document.getElementById("previewName").textContent = name;
  document.getElementById("previewPosition").textContent = position.value.trim() || t.fields.position[0];
  document.getElementById("previewPhone").textContent = phone.value.trim() || "-";
  document.getElementById("previewEmail").textContent = email.value.trim() || "-";
  document.getElementById("previewAddress").textContent = address.value.trim() || "-";
  document.getElementById("previewSummary").textContent = experience.value.trim() || (currentLang === "uz" ? "Kasbiy tajriba haqida ma’lumot kiriting." : "Enter your professional experience.");
  document.getElementById("previewJob").textContent = position.value.trim() || t.fields.position[0];

  const words = name.trim().split(/\s+/).filter(Boolean);
  document.getElementById("avatarInitials").textContent = words.length ? words.map(word => word[0]).slice(0, 2).join("").toUpperCase() : "AR";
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
      const field = document.getElementById(id);
      if (field) field.value = value;
    });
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

form.addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("planStatus");
  status.dataset.visible = "true";
  status.dataset.intent = "purchase";
  status.textContent = translations[currentLang].purchasePrompt;
  document.querySelector(".plan-card[data-plan-card='premium']").classList.add("purchase-highlight");
  openPlans();
  document.querySelector(".plan-select[data-plan='premium']").focus();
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
  translateTemplateFields();
  updatePreview();
  updateExperiencePreview();
});

const proModal = document.getElementById("proModal");
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const signedInView = document.getElementById("signedInView");
const accountBtn = document.getElementById("accountBtn");
const planButtons = document.querySelectorAll(".plan-select");
const validPlans = ["normal", "standard", "premium"];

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
  loginForm.hidden = Boolean(email);
  signedInView.hidden = !email;
  document.getElementById("signedInEmail").textContent = email || "";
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
  updateAccount();
  loginModal.classList.add("open");
});
document.getElementById("loginModalClose").addEventListener("click", () => loginModal.classList.remove("open"));
loginModal.addEventListener("click", event => {
  if (event.target === loginModal) loginModal.classList.remove("open");
});
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  localStorage.setItem("resumeDemoUser", document.getElementById("loginEmail").value.trim());
  document.getElementById("loginPassword").value = "";
  updateAccount();
});
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("resumeDemoUser");
  updateAccount();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePlans();
    loginModal.classList.remove("open");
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
  const isResumePage = window.location.hash === "#builder";
  const wasResumePage = document.body.classList.contains("resume-page");
  document.body.classList.toggle("resume-page", isResumePage);

  document.querySelectorAll(".site-nav a").forEach(link => {
    link.classList.toggle("active", link.hash === window.location.hash || (!window.location.hash && link.hash === "#home"));
  });

  if (isResumePage !== wasResumePage) window.scrollTo(0, 0);
}

document.querySelectorAll("[data-open-resume]").forEach(button => {
  button.addEventListener("click", () => {
    window.location.hash = "builder";
  });
});
document.getElementById("homeAccountBtn").addEventListener("click", () => {
  updateAccount();
  loginModal.classList.add("open");
});
window.addEventListener("hashchange", updateSitePage);
updateSitePage();
