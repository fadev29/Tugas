// ==========================================
// BAGIAN 1: FITUR NOTIFIKASI & MODAL LOGIN
// ==========================================

// Fungsi Notifikasi (Digunakan untuk Login)
function showNotification(message, color = "green") {
  const notif = document.getElementById("notification");

  notif.innerText = message;
  notif.style.backgroundColor = color;
  notif.style.display = "block";

  setTimeout(() => {
    notif.style.display = "none";
  }, 3000);
}

// Fungsi Modal Login
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

// Logika Login Sederhana
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    showNotification("Username dan Password wajib diisi!", "orange");
    return;
  }

  // Username dan password statis untuk demo
  if (username === "fachri" && password === "123") {
    showNotification("Login berhasil!", "green");
    closeLogin();
  } else {
    showNotification("Username atau Password salah!", "red");
  }
}

// Tutup modal jika user mengklik area luar kotak modal
window.onclick = function (event) {
  const modal = document.getElementById("loginModal");

  if (event.target === modal) {
    closeLogin();
  }
};

// ==========================================
// BAGIAN 2: LOGIKA FORM KONTAK (SESUAI TUGAS)
// ==========================================

const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("status-message");
const submitBtn = document.getElementById("btn-submit");

contactForm.addEventListener("submit", async function (e) {
  // 1. Mencegah page refresh bawaan dari form submit
  e.preventDefault();

  // 2. DOM Selection & Ambil Nilai dari input
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const subjek = document.getElementById("subjek").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  // Reset status message setiap kali tombol ditekan
  statusMessage.className = "";
  statusMessage.textContent = "";

  // 3. Tantangan Opsional: Validasi Kustom dengan Regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    statusMessage.textContent = "Format email tidak valid! Gunakan format seperti nama@email.com";
    statusMessage.classList.add("status-error");
    return;
  }

  // 4. Tantangan Opsional: Efek Loading pada tombol
  const originalBtnText = submitBtn.textContent;
  submitBtn.innerHTML = "Mengirim... ⏳";
  submitBtn.disabled = true;

  // 5. Simulasi Pengiriman Data menggunakan fetch API
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify({
        title: subjek,
        body: `Pesan dari: ${nama} (${email})\n\n${pesan}`,
        userId: 1, // Data dummy
      }),
    });

    if (!response.ok) throw new Error("Gagal mengirim pesan");

    // 6. DOM Manipulation: Pesan Sukses
    statusMessage.textContent = "Pesan berhasil terkirim! Terima kasih.";
    statusMessage.classList.add("status-success");

    // Kosongkan form setelah berhasil
    contactForm.reset();
  } catch (error) {
    // 7. DOM Manipulation: Pesan Gagal
    statusMessage.textContent = "Terjadi kesalahan pada server. Pesan gagal dikirim.";
    statusMessage.classList.add("status-error");
    console.error("Error:", error);
  } finally {
    // Matikan efek loading dan kembalikan tombol ke kondisi semula
    submitBtn.textContent = originalBtnText;
    submitBtn.disabled = false;
  }
});
