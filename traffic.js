// PILIH ELEMEN 
const lampuMerah = document.getElementById("lampu-merah");
const lampuKuning = document.getElementById("lampu-kuning");
const lampuHijau = document.getElementById("lampu-hijau");
const tombolMulai = document.getElementById("mulai"); 
const tombolBerhenti = document.getElementById("berhenti"); 
const btnMerah = document.getElementById("btn-merah"); 
const btnKuning = document.getElementById("btn-kuning"); 
const btnHijau = document.getElementById("btn-hijau"); 
const textStatus = document.getElementById("status"); 

// INTERVAL & URUTAN
let intervalOtomatis;
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];

// FUNGSI MATIKAN SEMUA LAMPU
function matikanSemua() {
  lampuMerah.classList.remove("nyala");
  lampuKuning.classList.remove("nyala");
  lampuHijau.classList.remove("nyala");
}

// FUNGSI NYALAKAN LAMPU SESUAI WARNA
function nyalakanLampu(warna) {
  matikanSemua();
  switch (warna) {
    case "merah":
      lampuMerah.classList.add("nyala");
      textStatus.textContent = "Status : Merah - BERHENTI";
      break;
    case "kuning":
      lampuKuning.classList.add("nyala");
      textStatus.textContent = "Status : Kuning - HATI-HATI";
      break;
    case "hijau":
      lampuHijau.classList.add("nyala");
      textStatus.textContent = "Status : Hijau - JALAN";
      break;
  }
}

// FUNGSI JALAN OTOMATIS
function jalanOtomatis() {
  const warna = urutan[indexLampu];
  console.log(warna);
  nyalakanLampu(warna);
  indexLampu++;
  if (indexLampu >= urutan.length) {
    indexLampu = 0;
  }
}

// EVENT MULAI OTOMATIS
tombolMulai.addEventListener("click", function () {
  clearInterval(intervalOtomatis); // Bersihkan interval sebelumnya
  indexLampu = 0;
  jalanOtomatis(); // Jalankan pertama kali
  intervalOtomatis = setInterval(jalanOtomatis, 5000); // Ulangi tiap 2 detik
});

// EVENT BERHENTI
tombolBerhenti.addEventListener("click", function () {
  clearInterval(intervalOtomatis);
  matikanSemua();
  textStatus.textContent = "Status : Mati";
});

// EVENT TOMBOL MANUAL
btnMerah.addEventListener("click", function () {
  nyalakanLampu("merah");
});

btnKuning.addEventListener("click", function () {
  nyalakanLampu("kuning");
});

btnHijau.addEventListener("click", function () {
  nyalakanLampu("hijau");
});
