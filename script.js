const PROJECT_DETAILS = {
  nebengo: {
    image: "assets/nebengo-preview.jpg",
    imageAlt: "Preview antarmuka Nebengo mobile app dan admin dashboard",
    tag: "Full-Stack & Mobile Platform",
    title: "Nebengo — Platform Ride-Sharing & Mobile App",
    desc: "Sistem transportasi ride-sharing end-to-end yang menghubungkan penumpang dan pengemudi dengan manajemen backend terpusat, notifikasi real-time, serta aplikasi mobile lintas platform.",
    features: [
      "Model domain lengkap: User, Driver, Ride, Booking, Rating, dan verifikasi Document.",
      "REST API aman dengan Laravel Sanctum serta admin dashboard menggunakan Filament 5.",
      "Komunikasi real-time berbasis WebSocket menggunakan Laravel Reverb & Pusher.",
      "Integrasi pembayaran digital Midtrans, penyimpanan file AWS S3, dan push notification Firebase.",
      "Aplikasi mobile Flutter dengan struktur fitur modular (core & features) serta konfigurasi Docker."
    ],
    tech: ["Laravel 12", "PHP 8.2+", "Filament 5", "Flutter", "Laravel Reverb", "Midtrans", "Firebase", "AWS S3", "Docker"]
  },
  wedding: {
    image: "assets/wedding-preview.jpg",
    imageAlt: "Preview antarmuka Digital Wedding Invitation CMS",
    tag: "Web Full-Stack & CMS",
    title: "Digital Wedding Invitation CMS",
    desc: "Platform manajemen konten (CMS) sekaligus penyedia halaman publik dinamis untuk undangan pernikahan digital dengan arsitektur web modern yang cepat dan type-safe.",
    features: [
      "Routing dinamis Next.js 14 App Router: /admin untuk CMS dan /u/[slug] untuk halaman undangan publik.",
      "Server-Side Rendering (SSR) untuk kecepatan akses halaman tamu undangan.",
      "Pengelolaan data mempelai, jadwal acara, foto, dan urutan layout melalui Prisma ORM & PostgreSQL.",
      "Keamanan rute admin menggunakan NextAuth serta integrasi penyimpanan/layanan Supabase.",
      "Antarmuka responsif dan modular dengan React & Tailwind CSS."
    ],
    tech: ["Next.js 14", "TypeScript", "React", "Prisma ORM", "PostgreSQL", "NextAuth", "Supabase", "Tailwind CSS"]
  }
};

// Theme toggle
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// Modal logic
const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalTech = document.getElementById("modalTech");
const closeModalBtn = document.getElementById("closeModalBtn");

function openModal(projectKey) {
  const data = PROJECT_DETAILS[projectKey];
  if (!data) return;

  if (data.image) {
    modalImage.src = data.image;
    modalImage.alt = data.imageAlt || data.title;
    modalImage.hidden = false;
  } else {
    modalImage.hidden = true;
  }

  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  modalFeatures.innerHTML = "";
  data.features.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalFeatures.appendChild(li);
  });

  modalTech.innerHTML = "";
  data.tech.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    modalTech.appendChild(span);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.project));
});

closeModalBtn.addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Copy email & toast
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
let toastTimer;

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
