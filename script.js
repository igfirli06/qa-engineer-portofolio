const translations = {
  en: {
    mainNavigation:"Main navigation",homeLink:"QA Engineer Portfolio home",
    skipToContent:"Skip to content",openMenu:"Open menu",closeMenu:"Close menu",
    switchToIndonesian:"Switch to Indonesian",switchToEnglish:"Switch to English",
    navAbout:"About",navSkills:"Skills",navProjects:"Projects",navProcess:"Testing process",navContact:"Contact",
    availability:"Open to QA opportunities",heroEyebrow:"Quality Assurance / Software Testing",
    heroTitle:'I look beyond the <span>happy path.</span>',heroTools:"Practice tools: Katalon Studio, Postman, Git",
    heroRole:"Junior QA Engineer | Manual & Automation Testing",
    heroDesc:"I enjoy exploring how applications work, validating user flows, and documenting issues clearly to help deliver reliable software experiences.",
    viewWork:"View QA projects",contactMe:"Contact Me",gpa:"GPA",degree:"Informatics Engineering",focus:"Testing Focus",
    profileEyebrow:"QA / PROFILE",profileTitle:"Testing mindset",
    profileOne:"Explore",profileOneDesc:"Understand requirements and user flows",profileTwo:"Validate",profileTwoDesc:"Check expected results and edge cases",
    profileThree:"Document",profileThreeDesc:"Report findings with clear evidence",currentFocus:"Current focus",
    currentFocusDesc:"Building practical QA skills through manual testing, API validation, and test automation practice.",
    aboutEyebrow:"A little about me",aboutTitle:'Quality starts with <span>curiosity.</span>',
    aboutText:"I am a D4 Informatics Engineering graduate with a 3.84 GPA and a strong interest in software quality assurance. I have a foundation in web development and software projects, and I am developing my QA practice through test design, functional testing, API testing, and automation with Katalon Studio.",
    aboutText2:"My approach is to understand the user journey, test both positive and negative scenarios, and communicate findings in a structured way. I value continuous learning, teamwork, and clear documentation.",
    education:"Education",informatics:"Informatics Engineering",polytechnic:"Politeknik Negeri Jember",experience:"Related Experience",jobTitle:"Software Engineer Intern",
    experienceDesc:"Contributed to a web-based application project and practiced software development workflows, testing, and collaboration.",
    skillsEyebrow:"What I work with",skillsTitle:'Skills & <span>toolkit.</span>',
    skillsIntro:"A practical toolkit, grouped by the kind of QA work it supports.",
    manualLabel:"01 / Manual QA",manual:"Manual Testing",
    manualDesc:"Functional testing, test scenarios, test cases, positive and negative testing.",
    manualItemOne:"Functional test scenarios",manualItemTwo:"Positive and negative cases",manualItemThree:"Expected-result checks",
    automationLabel:"02 / Automation and supporting skills",automation:"Test Automation",
    automationDesc:"Katalon Studio, test steps, assertions, and test execution.",
    automationItemOne:"Katalon Studio test execution",automationItemTwo:"Postman and REST API validation",
    automationItemThree:"Test plans, bug reports, and evidence",toolkitTitle:"Tools and foundations",
    projectsEyebrow:"Selected practice",projectsTitle:'QA <span>projects.</span>',
    projectsIntro:"A growing collection of testing exercises and practical documentation. Project status is stated transparently.",
    statusPractice:"Practice completed",curaDesc:"Practiced login validation with Katalon Studio, covering a successful login and an invalid-password scenario with text verification.",
    contribution:"QA contribution",
    curaContribution:"Practiced successful and invalid-password login checks, then verified the result message.",
    coverage:"Testing coverage",curaNote:"Note: This project currently documents login test practice only; it does not claim full application coverage.",
    statusLearning:"Learning / in progress",nutriDesc:"A web-based nutritional assessment project. QA portfolio extension: organize functional test scenarios for forms, data handling, and API behavior.",
    nutriContribution:"Organizing potential test scenarios for forms, data handling, and API behavior. Testing remains in progress.",
    potentialCoverage:"Potential test areas",nutriNote:"Add actual test results and evidence after executing the tests. Do not present planned tests as completed.",
    processEyebrow:"How I approach testing",processTitle:'A structured path from <span>brief to findings.</span>',
    step1:"Understand",step1Desc:"Review requirements and identify key user journeys.",step2:"Design",step2Desc:"Prepare scenarios, test cases, and expected results.",
    step3:"Execute",step3Desc:"Run tests, compare actual and expected results.",step4:"Report",step4Desc:"Record defects, evidence, and test summary.",
    contactEyebrow:"Let's connect",contactTitle:"Let's talk about software quality.",
    contactDesc:"I am open to entry-level QA opportunities, collaboration, and learning opportunities. Feel free to reach out.",
    emailLink:"Email (replace sample)",githubLink:"GitHub (replace sample)",linkedinLink:"LinkedIn (replace sample)",
    editContact:"These are sample links. Replace them with your own contact details before publishing.",
    footer:"Built with curiosity and a quality mindset."
  },
  id: {
    mainNavigation:"Navigasi utama",homeLink:"Beranda portfolio QA Engineer",
    skipToContent:"Lewati ke konten",openMenu:"Buka menu",closeMenu:"Tutup menu",
    switchToIndonesian:"Ganti ke Bahasa Indonesia",switchToEnglish:"Ganti ke Bahasa Inggris",
    navAbout:"Tentang",navSkills:"Keahlian",navProjects:"Proyek",navProcess:"Alur pengujian",navContact:"Kontak",
    availability:"Terbuka untuk peluang QA",heroEyebrow:"Quality Assurance / Pengujian Perangkat Lunak",
    heroTitle:'Saya menguji lebih dari sekadar <span>happy path.</span>',heroTools:"Tools latihan: Katalon Studio, Postman, Git",
    heroRole:"Junior QA Engineer | Manual & Automation Testing",
    heroDesc:"Saya senang mempelajari cara kerja aplikasi, memvalidasi alur pengguna, dan mendokumentasikan masalah dengan jelas untuk membantu menghasilkan perangkat lunak yang andal.",
    viewWork:"Lihat proyek QA",contactMe:"Hubungi Saya",gpa:"IPK",degree:"Teknik Informatika",focus:"Fokus Pengujian",
    profileEyebrow:"QA / PROFIL",profileTitle:"Pola pikir pengujian",
    profileOne:"Eksplorasi",profileOneDesc:"Memahami kebutuhan dan alur pengguna",profileTwo:"Validasi",profileTwoDesc:"Memeriksa hasil yang diharapkan dan kondisi khusus",
    profileThree:"Dokumentasi",profileThreeDesc:"Melaporkan temuan dengan bukti yang jelas",currentFocus:"Fokus saat ini",
    currentFocusDesc:"Mengembangkan keterampilan QA melalui manual testing, validasi API, dan latihan automation testing.",
    aboutEyebrow:"Tentang saya",aboutTitle:'Kualitas dimulai dari <span>rasa ingin tahu.</span>',
    aboutText:"Saya lulusan D4 Teknik Informatika dengan IPK 3,84 dan memiliki minat kuat pada software quality assurance. Saya memiliki dasar pengembangan web dan proyek perangkat lunak, serta terus mengembangkan kemampuan QA melalui perancangan pengujian, functional testing, API testing, dan automation menggunakan Katalon Studio.",
    aboutText2:"Pendekatan saya adalah memahami alur pengguna, menguji skenario positif maupun negatif, serta menyampaikan temuan secara terstruktur. Saya menghargai proses belajar berkelanjutan, kerja sama tim, dan dokumentasi yang jelas.",
    education:"Pendidikan",informatics:"Teknik Informatika",polytechnic:"Politeknik Negeri Jember",experience:"Pengalaman Terkait",jobTitle:"Magang Software Engineer",
    experienceDesc:"Berkontribusi pada proyek aplikasi berbasis web serta mempraktikkan alur kerja pengembangan perangkat lunak, pengujian, dan kolaborasi.",
    skillsEyebrow:"Keahlian yang saya gunakan",skillsTitle:'Keahlian & <span>tools.</span>',
    skillsIntro:"Perangkat kerja praktis yang dikelompokkan berdasarkan kebutuhan QA.",
    manualLabel:"01 / Manual QA",manual:"Manual Testing",
    manualDesc:"Functional testing, test scenario, test case, serta pengujian positif dan negatif.",
    manualItemOne:"Skenario functional testing",manualItemTwo:"Kasus positif dan negatif",manualItemThree:"Pemeriksaan hasil yang diharapkan",
    automationLabel:"02 / Automation dan pendukung",automation:"Test Automation",
    automationDesc:"Katalon Studio, langkah pengujian, assertion, dan eksekusi test.",
    automationItemOne:"Eksekusi test dengan Katalon Studio",automationItemTwo:"Validasi REST API dengan Postman",
    automationItemThree:"Test plan, bug report, dan bukti pengujian",toolkitTitle:"Tools dan dasar teknis",
    projectsEyebrow:"Latihan terpilih",projectsTitle:'Proyek <span>QA.</span>',
    projectsIntro:"Kumpulan latihan pengujian dan dokumentasi praktis yang terus dikembangkan. Status setiap proyek ditampilkan secara transparan.",
    statusPractice:"Latihan selesai",curaDesc:"Berlatih validasi login menggunakan Katalon Studio, mencakup login berhasil dan skenario kata sandi tidak valid dengan verifikasi teks.",
    contribution:"Kontribusi QA",
    curaContribution:"Berlatih menguji login berhasil dan kata sandi tidak valid, lalu memeriksa pesan hasilnya.",
    coverage:"Cakupan pengujian",curaNote:"Catatan: Proyek ini saat ini hanya mendokumentasikan latihan pengujian login, bukan seluruh fitur aplikasi.",
    statusLearning:"Belajar / proses",nutriDesc:"Proyek penilaian gizi berbasis web. Pengembangan portfolio QA: menyusun skenario functional testing untuk formulir, pengolahan data, dan perilaku API.",
    nutriContribution:"Menyusun kemungkinan skenario pengujian formulir, pengolahan data, dan perilaku API. Pengujian masih berlangsung.",
    potentialCoverage:"Area pengujian potensial",nutriNote:"Tambahkan hasil pengujian dan bukti aktual setelah tes dijalankan. Jangan menyatakan rencana tes sebagai tes yang sudah selesai.",
    processEyebrow:"Pendekatan pengujian",processTitle:'Alur terstruktur dari <span>kebutuhan ke temuan.</span>',
    step1:"Memahami",step1Desc:"Meninjau kebutuhan dan mengidentifikasi alur utama pengguna.",step2:"Merancang",step2Desc:"Menyiapkan skenario, test case, dan hasil yang diharapkan.",
    step3:"Menjalankan",step3Desc:"Menjalankan tes dan membandingkan hasil aktual dengan expected result.",step4:"Melaporkan",step4Desc:"Mencatat defect, bukti pengujian, dan ringkasan hasil.",
    contactEyebrow:"Mari terhubung",contactTitle:"Mari berdiskusi tentang kualitas perangkat lunak.",
    contactDesc:"Saya terbuka untuk peluang QA tingkat pemula, kolaborasi, dan kesempatan belajar. Silakan hubungi saya.",
    emailLink:"Email (ganti contoh)",githubLink:"GitHub (ganti contoh)",linkedinLink:"LinkedIn (ganti contoh)",
    editContact:"Tautan ini masih contoh. Ganti dengan detail kontak Anda sebelum dipublikasikan.",
    footer:"Dibuat dengan rasa ingin tahu dan pola pikir kualitas."
  }
};

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
const mobileMenu = document.getElementById("mobileMenu");
const menuToggle = document.getElementById("menuToggle");
const profileName = document.querySelector(".hero-name").textContent.trim();

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = `${language === "en" ? "QA Engineer Portfolio" : "Portfolio QA Engineer"} | ${profileName}`;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (translations[language][key]) element.setAttribute("aria-label", translations[language][key]);
  });
  languageToggle.textContent = language === "en" ? "ID" : "EN";
  languageToggle.setAttribute("aria-label", translations[language][language === "en" ? "switchToIndonesian" : "switchToEnglish"]);
  menuToggle.setAttribute("aria-label", translations[language][mobileMenu.classList.contains("hidden") ? "openMenu" : "closeMenu"]);
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "id" : "en"));

function setMenuOpen(isOpen) {
  mobileMenu.classList.toggle("hidden", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", translations[currentLanguage][isOpen ? "closeMenu" : "openMenu"]);
}

menuToggle.addEventListener("click", () => setMenuOpen(mobileMenu.classList.contains("hidden")));
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuToggle.focus());
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));

setLanguage("en");
