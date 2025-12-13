// ====== SHOW/HIDE PAGE (khusus cover) ======
function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");

    // scroll ke atas
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ====== AUDIO ======
const audio = document.getElementById("bgAudio");
const audioToggle = document.getElementById("audioToggle");
let isPlaying = false;

function playAudio() {
    audio.play().then(() => {
        isPlaying = true;
        audioToggle.textContent = "🔊";
    }).catch(() => {
        audioToggle.textContent = "▶️";
    });
}

audioToggle.addEventListener("click", () => {
    if (!isPlaying) {
        playAudio();
    } else {
        audio.pause();
        isPlaying = false;
        audioToggle.textContent = "🔇";
    }
});

// ====== BUKA UNDANGAN ======
document.getElementById("openInvitation").addEventListener("click", () => {
    // Hilangkan cover
    document.getElementById("cover").classList.add("hidden");

    // Tampilkan SEMUA halaman lain (biar bisa scroll)
    document.querySelectorAll(".page").forEach((p) => {
        if (p.id !== "cover") p.classList.remove("hidden");
    });

    playAudio();

    // Mulai dari paling atas halaman
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ====== KE COVER ======
document.getElementById("toCover").addEventListener("click", () => {
    showPage("cover");

    // Kunci lagi halaman lain
    document.querySelectorAll(".page").forEach((p) => {
        if (p.id !== "cover") p.classList.add("hidden");
    });

    audio.pause();
    isPlaying = false;
    audioToggle.textContent = "🔇";
});
// ====== CONFIG ======
const SHEETDB_URL = "https://sheetdb.io/api/v1/6ldoz8h48mmjl";
const OWNER_WHATSAPP = "6282383698061";
// ====== KIRIM RSVP ======
document.getElementById("sendRSVP").addEventListener("click", async () => {
    const nama = document.getElementById("rsvpName").value.trim();
    const hadir = document.getElementById("rsvpAttend").value;
    const jumlah = document.getElementById("rsvpJumlah").value;
    const pesan = document.getElementById("rsvpPesan").value.trim();
    const statusBox = document.getElementById("rsvpStatus");

    if (!nama || !hadir) {
        statusBox.textContent = "Nama & status kehadiran wajib diisi.";
        return;
    }

    const data = {
        data: [
            {
                Nama: nama,
                Kehadiran: hadir,
                Jumlah: jumlah,
                Pesan: pesan,
                Waktu: new Date().toLocaleString("id-ID")
            }
        ]
    };

    statusBox.textContent = "Mengirim...";

    try {
        await fetch(SHEETDB_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        statusBox.textContent = "Berhasil dikirim! Membuka WhatsApp...";

        // ====== BUKA WHATSAPP OWNER ======
        const waText = `RSVP Pernikahan\nNama: ${nama}\nKehadiran: ${hadir}\nJumlah: ${jumlah}\nPesan: ${pesan}`;
        const waURL = "https://wa.me/" + OWNER_WHATSAPP + "?text=" + encodeURIComponent(waText);

        setTimeout(() => {
            window.open(waURL, "_blank");
        }, 600);

    } catch (error) {
        statusBox.textContent = "Gagal mengirim. Coba lagi.";
        console.error("RSVP ERROR:", error);
    }
});
