// ========== LOADER ==========
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 800);
    }
});

// ========== MULTI LANGUAGE SYSTEM ==========
const translations = {
    id: {
        navHome: "Beranda",
        navAbout: "Tentang",
        navSkills: "Keahlian",
        navProjects: "Proyek",
        navCertificates: "Sertifikat",
        navContact: "Kontak",
        welcomeText: "✨ SELAMAT DATANG DI PORTOFOLIO SAYA ✨",
        heroDesc: "Saya memiliki minat di bidang administrasi, digital marketing, serta memiliki pemahaman dasar dalam teknologi web.",
        contactMeBtn: "Hubungi Saya",
        downloadCvBtn: "Unduh CV",
        scrollText: "Gulir ke Bawah",
        aboutTitle: "Tentang Saya",
        aboutDesc1: "Saya memiliki minat di bidang administrasi dan digital marketing. Saya tertarik dalam pengelolaan data, media sosial, dan pemasaran digital.",
        aboutDesc2: "Selain itu, saya juga memiliki pengalaman dalam mempelajari teknologi web seperti HTML, CSS, JavaScript, Laravel, Github, VSCode dan PHP. Kemampuan ini membantu saya dalam memahami sistem digital dan mendukung pekerjaan berbasis teknologi.",
        countryText: "Indonesia",
        skillsTitle: "Keahlian Saya",
        skillsSub: "Kemampuan yang saya miliki",
        tabAdminBtn: "📂 Administrasi",
        tabDevBtn: "💻 Pengembangan",
        tabDesignBtn: "🎨 Desain",
        projectsTitle: "Portofolio Saya",
        projectsSub: "Beberapa project yang pernah saya buat",
        projectNoteDesc: "NoteFlow adalah website pencatatan dan tempat berbagi cerita sederhana yang memungkinkan pengguna menulis aktivitas, pengalaman, maupun cerita sehari-hari dengan tampilan yang mudah digunakan.",
        projectFoodDesc: "Nikmati sensasi pedas dan segar dari menu best seller seperti Ayam Geprek Sambal Naga dan Es Kopi Susu. Pakai kode PEDASMANIS20 (min. beli 2 item). Dijamin bikin nagih!",
        certTitle: "Sertifikat",
        certSub: "Sertifikat yang saya miliki",
        cert1: "Pengantar Literasi Keuangan",
        cert2: "Membuat Front-End Web Untuk Pemula",
        cert3: "Belajar Dasar Pemrograman JavaScript",
        cert4: "Pengenalan ke Logika Pemrograman",
        cert5: "Belajar Dasar Git dengan GitHub",
        cert6: "Dasar Pemrograman untuk Menjadi Pengembang Software",
        contactTitle: "Hubungi Saya",
        contactSub: "Silakan hubungi saya",
        getInTouch: "Hubungi Kami",
        countryContact: "Indonesia",
        btnWaText: "Kirim ke WhatsApp",
        btnEmailText: "Kirim ke Email",
        inputName: "Nama kamu",
        inputEmail: "Email kamu",
        inputMessage: "Pesan kamu",
        typing_array: ["Penggemar Digital Marketing 📊", "Ahli Administrasi 📂", "Pemula Web Developer 💻"],
        fill_alert: "⚠️ Harap isi Nama, Email, dan Pesan!",
        success_msg: "✅ Pesan berhasil dikirim! Nayla akan segera membalas. Terima kasih!",
        error_msg: "❌ Gagal mengirim pesan. Silakan kirim via WhatsApp."
    },
    en: {
        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navCertificates: "Certificates",
        navContact: "Contact",
        welcomeText: "✨ WELCOME TO MY PORTFOLIO ✨",
        heroDesc: "I am interested in administration, digital marketing, and have a basic understanding of web technology.",
        contactMeBtn: "Contact Me",
        downloadCvBtn: "Download CV",
        scrollText: "Scroll Down",
        aboutTitle: "About Me",
        aboutDesc1: "I am interested in administration and digital marketing. I am interested in data management, social media, and digital marketing.",
        aboutDesc2: "Additionally, I have experience learning web technologies such as HTML, CSS, JavaScript, Laravel, Github, VSCode, and PHP. These skills help me understand digital systems and support tech-based work.",
        countryText: "Indonesia",
        skillsTitle: "My Skills",
        skillsSub: "My capabilities",
        tabAdminBtn: "📂 Administration",
        tabDevBtn: "💻 Development",
        tabDesignBtn: "🎨 Design",
        projectsTitle: "My Portfolio",
        projectsSub: "Some projects I've made",
        projectNoteDesc: "NoteFlow is a simple note-taking and story-sharing website that allows users to write their daily activities, experiences, or stories with an easy-to-use interface.",
        projectFoodDesc: "Enjoy the spicy and fresh sensation from best-selling menus such as Ayam Geprek Sambal Naga and Ice Coffee Milk. Use code PEDASMANIS20 (min. purchase 2 items). Guaranteed to be addictive!",
        certTitle: "Certifications",
        certSub: "My certificates",
        cert1: "Introduction To Financial Literacy",
        cert2: "Create Front-End Web for Beginners",
        cert3: "Learn Basic JavaScript Programming",
        cert4: "Introduction to Programming Logic",
        cert5: "Learn Git Basics with GitHub",
        cert6: "Basic Programming to Become a Software Developer",
        contactTitle: "Contact Me",
        contactSub: "Please contact me",
        getInTouch: "Get in Touch",
        countryContact: "Indonesia",
        btnWaText: "Send to WhatsApp",
        btnEmailText: "Send to Email",
        inputName: "Your Name",
        inputEmail: "Your Email",
        inputMessage: "Your Message",
        typing_array: ["Digital Marketing Enthusiast 📊", "Administration Expert 📂", "Web Developer Beginner 💻"],
        fill_alert: "⚠️ Please fill in Name, Email, and Message!",
        success_msg: "✅ Message sent successfully! Nayla will reply soon. Thank you!",
        error_msg: "❌ Failed to send message. Please send via WhatsApp."
    }
};

let currentLang = "id";
let typingTimeout = null;
const typingElement = document.querySelector(".typing");

function updateLanguage() {
    const ids = ["navHome","navAbout","navSkills","navProjects","navCertificates","navContact","welcomeText","heroDesc","scrollText","aboutTitle","aboutDesc1","aboutDesc2","countryText","skillsTitle","skillsSub","projectsTitle","projectsSub","projectNoteDesc","projectFoodDesc","certTitle","certSub","cert1","cert2","cert3","cert4","cert5","cert6","contactTitle","contactSub","getInTouch","countryContact","btnWaText","btnEmailText"];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && translations[currentLang][id]) el.textContent = translations[currentLang][id];
    });
    ["tabAdminBtn","tabDevBtn","tabDesignBtn"].forEach(id => {
        const el = document.getElementById(id);
        if (el && translations[currentLang][id]) el.innerHTML = translations[currentLang][id];
    });
    const contactBtn = document.querySelector(".btn-hero");
    if (contactBtn) contactBtn.innerHTML = `${translations[currentLang].contactMeBtn} <i class="fas fa-arrow-right"></i>`;
    const downloadBtn = document.getElementById("downloadCvBtn");
    if (downloadBtn) downloadBtn.innerHTML = `${translations[currentLang].downloadCvBtn} <i class="fas fa-download"></i>`;
    ["inputName","inputEmail","inputMessage"].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = translations[currentLang][["inputName","inputEmail","inputMessage"][i]];
    });
    restartTypingEffect();
}

function restartTypingEffect() {
    if (!typingElement) return;
    if (typingTimeout) clearTimeout(typingTimeout);
    const texts = translations[currentLang].typing_array;
    let textIndex = 0, charIndex = 0, isDeleting = false;
    function typeEffect() {
        const currentText = texts[textIndex];
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingTimeout = setTimeout(typeEffect, 2000);
            return;
        }
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingTimeout = setTimeout(typeEffect, 500);
            return;
        }
        typingTimeout = setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    typingTimeout = setTimeout(typeEffect, 100);
}

document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        currentLang = btn.getAttribute("data-lang");
        document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        updateLanguage();
        localStorage.setItem("nayla_lang", currentLang);
    });
});
const savedLang = localStorage.getItem("nayla_lang");
if (savedLang === "id" || savedLang === "en") {
    currentLang = savedLang;
    document.querySelectorAll(".lang-btn").forEach(btn => {
        if (btn.getAttribute("data-lang") === currentLang) btn.classList.add("active");
        else btn.classList.remove("active");
    });
}
updateLanguage();

// ========== KIRIM EMAIL PAKAI Web3Forms ==========
// ⚠️ IMPORTANT: GANTI access_key dengan key dari web3forms.com!
const WEB3FORMS_ACCESS_KEY = "f1ba2e48-d9fa-4cbe-a9b4-96b1706a6a74"; // <-- GANTI INI!

const sendEmailBtn = document.getElementById("sendEmailBtn");
if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", async function() {
        const nama = document.getElementById("inputName")?.value.trim() || "";
        const email = document.getElementById("inputEmail")?.value.trim() || "";
        const pesan = document.getElementById("inputMessage")?.value.trim() || "";
        
        if (nama === "" || email === "" || pesan === "") {
            alert(translations[currentLang].fill_alert);
            return;
        }
        
        if (!email.includes("@") || !email.includes(".")) {
            alert("⚠️ Email tidak valid! Contoh: nama@gmail.com");
            return;
        }
        
        // Tampilkan loading
        const originalText = sendEmailBtn.innerHTML;
        sendEmailBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        sendEmailBtn.disabled = true;
        
        try {
            const formData = new URLSearchParams();
            formData.append("access_key", WEB3FORMS_ACCESS_KEY);
            formData.append("name", nama);
            formData.append("email", email);
            formData.append("message", pesan);
            formData.append("subject", "📧 Pesan dari Portfolio Nayla");
            formData.append("_replyto", email);
            
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: formData.toString()
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert(translations[currentLang].success_msg);
                document.getElementById("inputName").value = "";
                document.getElementById("inputEmail").value = "";
                document.getElementById("inputMessage").value = "";
            } else {
                console.error("Web3Forms error:", result);
                alert(translations[currentLang].error_msg + "\nError: " + (result.message || "Unknown"));
            }
        } catch (error) {
            console.error("Error:", error);
            alert(translations[currentLang].error_msg);
        } finally {
            sendEmailBtn.innerHTML = originalText;
            sendEmailBtn.disabled = false;
        }
    });
}

// ========== KIRIM KE WHATSAPP ==========
const sendWABtn = document.getElementById("sendWA");
if (sendWABtn) {
    sendWABtn.addEventListener("click", () => {
        const nama = document.getElementById("inputName")?.value.trim() || "";
        const email = document.getElementById("inputEmail")?.value.trim() || "";
        const pesan = document.getElementById("inputMessage")?.value.trim() || "";
        
        if (nama === "" || pesan === "") {
            alert(translations[currentLang].fill_alert);
            return;
        }
        
        const text = `Halo Nayla!%0A%0A📝 *Pesan dari Portfolio*%0A%0A👤 *Nama:* ${nama}%0A📧 *Email:* ${email}%0A💬 *Pesan:* ${pesan}`;
        window.open(`https://wa.me/6285853784113?text=${text}`, "_blank");
    });
}

// ========== NAVBAR SCROLL ==========
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ========== HAMBURGER MENU ==========
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");
if (hamburger) {
    hamburger.addEventListener("click", () => {
        menu.classList.toggle("active");
        const spans = hamburger.querySelectorAll("span");
        if (menu.classList.contains("active")) {
            spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            spans[1].style.opacity = "0";
            spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
        } else {
            spans.forEach(s => s.style.transform = "none");
            spans[1].style.opacity = "1";
        }
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        menu?.classList.remove("active");
        if (hamburger) {
            const spans = hamburger.querySelectorAll("span");
            spans.forEach(s => s.style.transform = "none");
            spans[1].style.opacity = "1";
        }
    });
});

// ========== BUTTON CONTACT ==========
document.querySelector(".btn-hero")?.addEventListener("click", () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
});
document.querySelector(".scroll-indicator")?.addEventListener("click", () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
});

// ========== TAB SKILL ==========
document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll(".skill-content").forEach(c => c.classList.remove("active"));
        document.getElementById(tab.getAttribute("data-tab"))?.classList.add("active");
    });
});

// ========== SCROLL REVEAL ==========
const fadeElements = document.querySelectorAll(".fade-up");
function checkFadeUp() {
    fadeElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
}
window.addEventListener("scroll", checkFadeUp);
window.addEventListener("load", checkFadeUp);

// ========== NAVBAR ACTIVE LINK ==========
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
function updateActiveLink() {
    let current = "";
    const scrollPosition = window.scrollY + 150;
    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
    });
}
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ========== ANIMASI CARD ==========
const allCards = document.querySelectorAll(".card, .cert-card, .skill-card");
function revealCards() {
    allCards.forEach(card => {
        if (card.getBoundingClientRect().top < window.innerHeight - 50) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}
allCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});
window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// ========== LOGO CLICK ==========
document.querySelector(".logo")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========== PARTICLES ==========
function createParticles() {
    const heroBg = document.querySelector(".hero-bg");
    if (!heroBg) return;
    document.querySelectorAll(".particle").forEach(p => p.remove());
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.style.cssText = `position:absolute; width:${Math.random()*4+2}px; height:${Math.random()*4+2}px; background:rgba(58,160,255,${Math.random()*0.5+0.2}); border-radius:50%; top:${Math.random()*100}%; left:${Math.random()*100}%; pointer-events:none; animation:floatParticle ${5+Math.random()*10}s linear infinite; animation-delay:${Math.random()*5}s;`;
        heroBg.appendChild(particle);
    }
}
window.addEventListener("load", () => setTimeout(createParticles, 500));

function fixTypingOnMobile() {
    if (!typingElement) return;
    if (window.innerWidth <= 768) {
        typingElement.style.whiteSpace = "normal";
        typingElement.style.borderRight = "none";
        typingElement.style.display = "block";
    } else {
        typingElement.style.whiteSpace = "nowrap";
        typingElement.style.borderRight = "2px solid #3aa0ff";
        typingElement.style.display = "inline-block";
    }
}
window.addEventListener("resize", fixTypingOnMobile);
fixTypingOnMobile();

console.log("✅ Portfolio Nayla - Ready!");
console.log("📧 Silakan ganti WEB3FORMS_ACCESS_KEY dengan key dari web3forms.com");