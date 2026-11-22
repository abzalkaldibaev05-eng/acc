const form = document.getElementById("resumeForm");
const fullName = document.getElementById("fullName");
const position = document.getElementById("position");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const address = document.getElementById("address");
const experience = document.getElementById("experience");
const skills = document.getElementById("skills");
let currentLang = "uz";

const resumeLoader = document.getElementById("resumeLoader");
if (sessionStorage.getItem("resumeLoaderShown")) {
  resumeLoader.classList.add("hidden");
} else {
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      resumeLoader.classList.add("hidden");
      sessionStorage.setItem("resumeLoaderShown", "true");
    }, 3000);
  });
}

const sectionTitles = {
  personal: ["Shaxsiy ma'lumotlar", "Rezyumeingiz uchun asosiy ma'lumotlarni kiriting"],
  experience: ["Ish tajribasi", "Oxirgi ish joyingiz va vazifalaringiz"],
  skills: ["Ko'nikmalar", "Kasbiy ko'nikma va texnologiyalarni kiriting"],
  education: ["Ta'lim", "O'quv ma'lumotlaringizni kiriting"],
  job: ["Lavozim", "Qaysi lavozimga topshiryapsiz"],
  cover: ["Motivatsion xat", "Ariza uchun professional xat yarating"],
  interview: ["Suhbat savollari", "Intervyuga tayyorlanish uchun savollar"]
};

function updatePreview() {
  const name = fullName.value.trim() || "Ism Familiya";
  document.getElementById("previewName").textContent = name;
  document.getElementById("previewPosition").textContent = position.value.trim() || (currentLang === "uz" ? "Lavozim" : "Position");
  document.getElementById("previewPhone").textContent = phone.value.trim() || "-";
  document.getElementById("previewEmail").textContent = email.value.trim() || "-";
  document.getElementById("previewAddress").textContent = address.value.trim() || "-";
  document.getElementById("previewSummary").textContent = experience.value.trim() || (currentLang === "uz" ? "Kasbiy tajriba haqida ma’lumot kiriting." : "Enter information about your professional experience.");
  document.getElementById("previewJob").textContent = position.value.trim() || (currentLang === "uz" ? "Lavozim" : "Position");

  const words = name.trim().split(/\s+/).filter(Boolean);
  document.getElementById("avatar").textContent = words.length ? words.map(word => word[0]).slice(0, 2).join("").toUpperCase() : "AR";

  const skillList = skills.value.split(",").map(item => item.trim()).filter(Boolean);
  document.getElementById("previewSkills").innerHTML = skillList.length
    ? skillList.map(skill => `<li>${escapeHtml(skill)}</li>`).join("")
    : `<li>${currentLang === "uz" ? "Ko‘nikmalar" : "Skills"}</li>`;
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
  saveStatus.classList.add("saving");
  saveStatus.lastChild.textContent = " Saqlanmoqda...";
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    const draft = {};
    form.querySelectorAll("input[id], textarea[id]").forEach(field => {
      draft[field.id] = field.value;
    });
    localStorage.setItem("resumeDraft", JSON.stringify(draft));
    saveStatus.classList.remove("saving");
    saveStatus.lastChild.textContent = " Avto-saqlandi";
  }, 500);
}

restoreForm();
form.addEventListener("input", saveForm);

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

    document.querySelector(".form-heading h2").textContent = sectionTitles[sectionName][0];
    document.querySelector(".form-heading p").textContent = sectionTitles[sectionName][1];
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
  input.addEventListener("input", () => {
    document.getElementById("previewJob").textContent = experiencePosition.value.trim() || position.value.trim();
    document.querySelector(".company").textContent = company.value.trim();
    document.querySelector(".job-title span").textContent = jobPeriod.value.trim();
    document.querySelector(".education b").textContent = degree.value.trim();
    document.querySelector(".education span").textContent = school.value.trim();
    document.querySelector(".education small").textContent =
      `${educationStart.value.trim()} — ${educationEnd.value.trim()}`.replace(/^ — $/, "");
  });
});

const jobPosition = document.getElementById("jobPosition");
const targetCompany = document.getElementById("targetCompany");

jobPosition.addEventListener("change", () => {
  position.value = jobPosition.value;
  updatePreview();
  saveForm();
});
targetCompany.addEventListener("input", () => saveForm());

const coverLetter = document.getElementById("coverLetter");
document.getElementById("generateCoverBtn").addEventListener("click", () => {
  const selectedPosition = jobPosition.value;
  const companyName = targetCompany.value.trim() || "sizning kompaniyangiz";
  const applicant = fullName.value.trim() || "Men";
  if (currentLang === "en") {
    coverLetter.value = `Dear Hiring Manager,\n\nI am writing to apply for the ${selectedPosition} position at ${companyName}. With professional experience in ${skills.value.trim()}, I am confident that I can contribute effectively to your team.\n\nI would welcome the opportunity to discuss how my experience and motivation can support your company's goals.\n\nSincerely,\n${applicant}`;
  } else {
    coverLetter.value = `Hurmatli ish beruvchi,\n\nMen ${companyName} kompaniyasining ${selectedPosition} lavozimiga ariza topshirayotgan ${applicant}man. ${skills.value.trim()} yo'nalishlarida kasbiy tajribaga egaman va jamoangizga samarali hissa qo‘sha olishga ishonaman.\n\nTajribam va motivatsiyam kompaniyangiz maqsadlariga xizmat qilishi mumkinligi haqida suhbatlashishga tayyorman.\n\nHurmat bilan,\n${applicant}`;
  }
  saveForm();
});

document.getElementById("copyCoverBtn").addEventListener("click", async event => {
  if (!coverLetter.value) return;
  await navigator.clipboard.writeText(coverLetter.value);
  event.currentTarget.textContent = "Nusxa olindi ✓";
  window.setTimeout(() => event.currentTarget.textContent = "Matndan nusxa olish", 1500);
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
  const positionName = jobPosition.value;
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
  const button = document.getElementById("generateBtn");
  button.classList.add("loading");
  button.innerHTML = '<svg viewBox="0 0 24 24"><path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/></svg> AI tayyorlamoqda...';

  window.setTimeout(() => {
    updatePreview();
    button.classList.remove("loading");
    button.innerHTML = '<svg viewBox="0 0 24 24"><path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/></svg>' + (currentLang === "uz" ? " AI bilan rezyume yaratish" : " Generate resume with AI");
  }, 650);
});

document.querySelectorAll(".lang").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".lang").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    currentLang = button.dataset.lang;

    if (currentLang === "en") {
      document.getElementById("previewPosition").textContent = position.value.trim() || "Position";
      document.querySelector(".resume-main section:first-child h3").textContent = "Professional Summary";
      document.querySelector(".resume-main section:nth-child(2) h3").textContent = "Experience";
      document.querySelector(".resume-main section:nth-child(3) h3").textContent = "Education";
      document.querySelector(".resume-aside section:first-child h3").textContent = "Contact";
      document.querySelector(".resume-aside section:nth-child(2) h3").textContent = "Skills";
      document.querySelector(".print-button").lastChild.textContent = " Print";
    } else {
      document.querySelector(".resume-main section:first-child h3").textContent = "Kasbiy maqsad";
      document.querySelector(".resume-main section:nth-child(2) h3").textContent = "Tajriba";
      document.querySelector(".resume-main section:nth-child(3) h3").textContent = "Ta’lim";
      document.querySelector(".resume-aside section:first-child h3").textContent = "Aloqa";
      document.querySelector(".resume-aside section:nth-child(2) h3").textContent = "Ko‘nikmalar";
      document.querySelector(".print-button").lastChild.textContent = " Chop etish";
    }
    updatePreview();
    renderQuestions();
  });
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  localStorage.removeItem("resumeDraft");
  updatePreview();
});

const proModal = document.getElementById("proModal");
document.getElementById("proCard").addEventListener("click", () => proModal.classList.add("open"));
document.getElementById("modalClose").addEventListener("click", () => proModal.classList.remove("open"));
proModal.addEventListener("click", event => {
  if (event.target === proModal) proModal.classList.remove("open");
});
document.getElementById("notifyBtn").addEventListener("click", event => {
  event.currentTarget.textContent = "Xabarnoma yoqildi ✓";
  event.currentTarget.disabled = true;
});

const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("resumeTheme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeBtn.title = "Kun rejimi";
  themeBtn.setAttribute("aria-label", "Kun rejimini yoqish");
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("resumeTheme", isDark ? "dark" : "light");
  themeBtn.title = isDark ? "Kun rejimi" : "Tun rejimi";
  themeBtn.setAttribute("aria-label", isDark ? "Kun rejimini yoqish" : "Tun rejimini yoqish");
});
