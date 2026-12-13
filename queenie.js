const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

const dataPaket = {
  "Bali Escape": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
  "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", malam: 1, harga: 1350000 },
  "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", malam: 3, harga: 5750000,},
  "Labuan Bajo Explorer": {durasi: "3 Hari 2 Malam",malam: 2, harga: 3950000,},
  "Pantai Ora Fun": { durasi: "2 Hari 3 Malam", malam: 3, harga: 2500000 },
};


function formatInputDate(tanggal) {
  const y = tanggal.getFullYear();
  const m = String(tanggal.getMonth() + 1).padStart(2, "0");
  const d = String(tanggal.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
inputBerangkat.min = formatInputDate(new Date());

// Mengubah angka 2450000 menjadi "Rp 2.450.000"
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}
 
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlah = Number(inputJumlah.value);
  const berangkat = inputBerangkat.value;
  const daftarError = [];


  const tglBerangkat = new Date(berangkat + "T00:00:00");
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  // ===== Validasi =====
  if (nama === "") {
    daftarError.push("Isi nama!");
  } else if (nama.length < 3) {
    daftarError.push("Nama minimal 3 karakter!");
  }

  if (paket === "") {
    daftarError.push("Pilih paket terlebih dahulu!");
  }

  if (inputJumlah.value === "") {
    daftarError.push("Isi jumlah orang!");
  } else if (!Number.isInteger(jumlah)) {
    daftarError.push("Jumlah orang harus minimal 1!");
  } else if (jumlah > 20) {
    daftarError.push("Jumlah orang maksimal 20!");
  } else if (jumlah < 1) {
    daftarError.push("Jumlah orang minimal 1!");
  }

  if (berangkat === "") {
    daftarError.push("Pilih tanggal berangkat dahulu!");
  } else if (tglBerangkat < hariIni) {
    daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini!");
  }

  if (daftarError.length > 0) {
    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");
    return;
  }

  pesanError.classList.add("d-none");

  // ===== Isi invoice =====
  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;

  document.getElementById("outNama").textContent = nama;
  document.getElementById("outPaket").textContent = paket;
  document.getElementById("outBerangkat").textContent =
    formatTanggal(tglBerangkat);
  document.getElementById("outDurasi").textContent = detail.durasi;
  document.getElementById("outPeserta").textContent = jumlah + " orang";
  document.getElementById("outHarga").textContent = formatRupiah(detail.harga);
  document.getElementById("outTotal").textContent = formatRupiah(total);

  // ===== Tampilkan invoice, sembunyikan form =====
  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");
});
