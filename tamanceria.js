// Fungsi suara Bahasa Indonesia (Text-to-Speech bawaan browser)
function bicara(teks) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const suara = new SpeechSynthesisUtterance(teks);
    suara.lang = 'id-ID';
    suara.rate = 0.9;
    suara.pitch = 1.1;
    window.speechSynthesis.speak(suara);
  }
}

// Ganti Tab Menu
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Data & Render Huruf A-Z
const daftarHuruf = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const gridHuruf = document.getElementById('gridHuruf');
daftarHuruf.forEach(h => {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.innerHTML = `<span class="big-char">${h}</span><span class="sub-label">${h.toLowerCase()}</span>`;
  card.addEventListener('click', () => bicara(`Huruf ${h}`));
  gridHuruf.appendChild(card);
});

// Data & Render Angka 1-10
const daftarAngka = [
  { n: 1, kata: 'Satu', ikon: '🍎' },
  { n: 2, kata: 'Dua', ikon: '🍎🍎' },
  { n: 3, kata: 'Tiga', ikon: '⭐⭐⭐' },
  { n: 4, kata: 'Empat', ikon: '🍌🍌🍌🍌' },
  { n: 5, kata: 'Lima', ikon: '🖐️' },
  { n: 6, kata: 'Enam', ikon: '🎈🎈🎈🎈🎈🎈' },
  { n: 7, kata: 'Tujuh', ikon: '🌈' },
  { n: 8, kata: 'Delapan', ikon: '🐙' },
  { n: 9, kata: 'Sembilan', ikon: '🌸' },
  { n: 10, kata: 'Sepuluh', ikon: '👐' }
];
const gridAngka = document.getElementById('gridAngka');
daftarAngka.forEach(a => {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.innerHTML = `<span class="big-char">${a.n}</span><span class="sub-label">${a.kata}</span><div class="ikon-angka">${a.ikon}</div>`;
  card.addEventListener('click', () => bicara(a.kata));
  gridAngka.appendChild(card);
});

// Data & Render Warna
const daftarWarna = [
  { nama: 'Merah', kode: '#ef4444' },
  { nama: 'Kuning', kode: '#facc15' },
  { nama: 'Biru', kode: '#3b82f6' },
  { nama: 'Hijau', kode: '#22c55e' },
  { nama: 'Oranye', kode: '#f97316' },
  { nama: 'Ungu', kode: '#a855f7' },
  { nama: 'Merah Muda', kode: '#ec4899' },
  { nama: 'Cokelat', kode: '#92400e' }
];
const gridWarna = document.getElementById('gridWarna');
daftarWarna.forEach(w => {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.innerHTML = `<div class="color-circle" style="background:${w.kode};"></div><span class="sub-label">${w.nama}</span>`;
  card.addEventListener('click', () => bicara(`Warna ${w.nama}`));
  gridWarna.appendChild(card);
});

// Data & Render Hewan
const daftarHewan = [
  { nama: 'Kucing', emoji: '🐱', suara: 'Meong meong' },
  { nama: 'Anjing', emoji: '🐶', suara: 'Guk guk' },
  { nama: 'Singa', emoji: '🦁', suara: 'Roar!' },
  { nama: 'Gajah', emoji: '🐘', suara: 'Gajah yang besar' },
  { nama: 'Kelinci', emoji: '🐰', suara: 'Kelinci suka wortel' },
  { nama: 'Burung', emoji: '🐦', suara: 'Cuit cuit' },
  { nama: 'Ikan', emoji: '🐟', suara: 'Ikan berenang di air' },
  { nama: 'Sapi', emoji: '🐮', suara: 'Mooo!' }
];
const gridHewan = document.getElementById('gridHewan');
daftarHewan.forEach(h => {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.innerHTML = `<div class="emoji-hewan">${h.emoji}</div><span class="sub-label">${h.nama}</span>`;
  card.addEventListener('click', () => bicara(`${h.nama}. ${h.suara}`));
  gridHewan.appendChild(card);
});

// Logika Kuis Sederhana
const soalKuis = [
  { emoji: '🐱', tanya: 'Hewan apakah ini?', jawab: 'Kucing', opsi: ['Kucing', 'Sapi', 'Ikan', 'Burung'] },
  { emoji: '🐘', tanya: 'Hewan besar berbelalai ini adalah?', jawab: 'Gajah', opsi: ['Kelinci', 'Gajah', 'Kucing', 'Singa'] },
  { emoji: '🍌', tanya: 'Apa warna buah pisang ini?', jawab: 'Kuning', opsi: ['Biru', 'Merah', 'Kuning', 'Ungu'] },
  { emoji: '🍎', tanya: 'Apa warna buah apel ini?', jawab: 'Merah', opsi: ['Hijau', 'Cokelat', 'Merah', 'Hitam'] },
  { emoji: '🐟', tanya: 'Hewan yang berenang di air adalah?', jawab: 'Ikan', opsi: ['Burung', 'Ikan', 'Anjing', 'Singa'] }
];

let indexSoal = 0;
let skor = 0;
const quizEmoji = document.getElementById('quizEmoji');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const skorEl = document.getElementById('skor');

function muatSoal() {
  const s = soalKuis[indexSoal];
  quizEmoji.textContent = s.emoji;
  quizQuestion.textContent = s.tanya;
  quizFeedback.textContent = '';
  quizOptions.innerHTML = '';

  s.opsi.forEach(pilihan => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = pilihan;
    btn.addEventListener('click', () => {
      if (pilihan === s.jawab) {
        quizFeedback.textContent = '🎉 Hebat! Jawabanmu Benar!';
        quizFeedback.style.color = '#16a34a';
        skor += 10;
        skorEl.textContent = skor;
        bicara('Hebat! Jawabanmu benar!');
      } else {
        quizFeedback.textContent = `😊 Hampir benar! Jawabannya adalah ${s.jawab}.`;
        quizFeedback.style.color = '#dc2626';
        bicara(`Coba lagi ya, jawabannya adalah ${s.jawab}`);
      }
    });
    quizOptions.appendChild(btn);
  });
}

document.getElementById('btnNext').addEventListener('click', () => {
  indexSoal = (indexSoal + 1) % soalKuis.length;
  muatSoal();
});

muatSoal();