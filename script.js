// Ganti nomor ini dengan nomor WhatsApp bisnis kamu.
// Gunakan kode negara tanpa tanda +.
// Contoh: 6281234567890
const WHATSAPP_NUMBER = "6285325924099";

// ================================
// 1. MENU NAVIGASI RESPONSIF
// ================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Tutup menu setelah salah satu link dipilih.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// ================================
// 2. TAHUN OTOMATIS PADA FOOTER
// ================================

document.getElementById("year").textContent = new Date().getFullYear();

// ================================
// 3. FORMULIR PEMESANAN WHATSAPP
// ================================

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Mengambil data dari formulir.
  const customerName = document.getElementById("customerName").value.trim();
  const serviceChoice = document.getElementById("serviceChoice").value;
  const budgetChoice = document.getElementById("budgetChoice").value;
  const deadlineChoice = document.getElementById("deadlineChoice").value;
  const projectDetails = document.getElementById("projectDetails").value.trim();

  // Membuat isi pesan WhatsApp yang rapi (seperti struk).
  const message =
    `Halo Scrapspace Studio! 👋\n` +
    `Saya ingin konsultasi & pesan jasa desain.\n\n` +
    `📝 *DETAIL PESANAN*\n` +
    `------------------------\n` +
    `👤 *Nama:* ${customerName}\n` +
    `🎨 *Layanan:* ${serviceChoice}\n` +
    `💰 *Budget:* ${budgetChoice}\n` +
    `⏳ *Deadline:* ${deadlineChoice}\n` +
    `------------------------\n` +
    `💡 *Detail Kebutuhan:*\n${projectDetails}\n\n` +
    `Mohon dibantu ya kak, terima kasih! ✨`;

  // Membuka WhatsApp dengan pesan otomatis.
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

// ================================
// 4. LIGHTBOX (ZOOM GAMBAR PORTFOLIO)
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.querySelector(".lightbox-close");

  // Ambil semua gambar di dalam portfolio
  const portfolioImages = document.querySelectorAll(".portfolio-images img");

  // Tambahkan event klik ke setiap gambar
  portfolioImages.forEach((img) => {
    img.addEventListener("click", function () {
      lightbox.classList.add("active");
      lightboxImg.src = this.src; // Ambil src gambar yang diklik
    });
  });

  // Tutup lightbox jika tombol X diklik
  closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  // Tutup lightbox jika area gelap di luar gambar diklik
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  });

  // Tutup lightbox jika tombol ESC di keyboard ditekan
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      lightbox.classList.remove("active");
    }
  });
});
