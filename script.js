// @ts-nocheck
// 1. Preloader & Notifikasi Toast Mewah
window.addEventListener('load', function () {
  const loader = document.getElementById('preloader');
  if (loader) {
    setTimeout(function () {
      loader.classList.add('hide-loader');
    }, 650);
  }
});

window.tampilToast = function (pesan = '') {
  const toast = document.getElementById('luxuryToast');
  if (!toast) return;
  toast.textContent = pesan;
  toast.classList.remove('hidden-view');
  setTimeout(function () {
    toast.classList.add('hidden-view');
  }, 2600);
};

// 2. Data Resmi Tabel Pinjaman Mingguan KSP Semarak Dana
const tabelPinjaman = [
  { plafon: 1000000, w12: 110000, w18: 82500, nextPlafon: 1250000, jaminanSingkat: '1 Dokumen (Pinjaman Ke-1)', jaminanFull: '1 Dokumen (Akta Anak / Buku Nikah / Ijazah)', keterangan: '*Pinjaman Pertama Rp 1.000.000: Syarat FC KTP Suami Istri & KK + 1 Jaminan (pilih salah satu: Akta Kelahiran Anak, Buku Nikah, atau Ijazah).' },
  { plafon: 1250000, w12: 137500, w18: 103000, nextPlafon: 1500000, jaminanSingkat: '2 Dokumen (Pinjaman Ke-1)', jaminanFull: '2 Dokumen (Akta Anak, Buku Nikah, Ijazah)', keterangan: '*Pinjaman Pertama Rp 1.250.000: Syarat FC KTP Suami Istri & KK + 2 Jaminan (kombinasi Akta Kelahiran Anak, Buku Nikah, atau Ijazah).' },
  { plafon: 1500000, w12: 165000, w18: 123500, nextPlafon: 1750000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 1750000, w12: 192500, w18: 144000, nextPlafon: 2000000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 2000000, w12: 220000, w18: 164500, nextPlafon: 2250000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 2250000, w12: 247500, w18: 185000, nextPlafon: 2500000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 2500000, w12: 275000, w18: 206000, nextPlafon: 2750000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 2750000, w12: 302500, w18: 226500, nextPlafon: 3000000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 3000000, w12: 330000, w18: 247000, nextPlafon: 3250000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 3250000, w12: 357500, w18: 267500, nextPlafon: 3500000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Jaminan Tertulis Anggota Lanjutan', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' },
  { plafon: 3500000, w12: 385000, w18: 288000, nextPlafon: 3500000, jaminanSingkat: 'Tertulis (Anggota Lanjutan)', jaminanFull: 'Plafon Maksimal Prioritas', keterangan: '*Plafon Lanjutan: Diperuntukkan bagi anggota dengan riwayat angsuran lancar serta melampirkan FC KTP Suami Istri, KK, dan jaminan tertulis.' }
];

function formatRupiah(angka = 0) {
  return 'Rp ' + Math.round(angka).toLocaleString('id-ID');
}

// 3. Database Nasabah (Tersimpan Otomatis di Browser)
const defaultNasabah = [
  { nama: 'Siti Aminah', norek: '8821001477', wa: '6281222726199', plafonIndex: 0, tenor: 12, terbayar: 8 },
  { nama: 'Ibu Rina', norek: '8821001502', wa: '6281222726199', plafonIndex: 1, tenor: 12, terbayar: 5 },
  { nama: 'Bapak Hendra', norek: '8821001618', wa: '6281222726199', plafonIndex: 6, tenor: 18, terbayar: 12 }
];

let daftarNasabah = JSON.parse(localStorage.getItem('ksp_sd_nasabah') || 'null') || defaultNasabah;
let nasabahLogin = JSON.parse(localStorage.getItem('ksp_sd_session') || 'null') || { isLoggedIn: false, nama: '', norek: '' };
let adminUnlocked = false;
let halamanAktif = 'beranda';

function simpanDatabase() {
  localStorage.setItem('ksp_sd_nasabah', JSON.stringify(daftarNasabah));
}

function simpanSesiLogin() {
  localStorage.setItem('ksp_sd_session', JSON.stringify(nasabahLogin));
}
// 4. Navigasi Lembaran (Beranda / Portal Nasabah / Admin Cabang)
window.bukaHalaman = function (tujuan = 'beranda') {
  const viewBeranda = document.getElementById('viewBeranda');
  const viewPortal = document.getElementById('viewPortal');
  const viewAdmin = document.getElementById('viewAdmin');
  const navSwitchBtn = document.getElementById('navSwitchBtn');

  halamanAktif = tujuan;
  viewBeranda.classList.add('hidden-view');
  viewPortal.classList.add('hidden-view');
  viewAdmin.classList.add('hidden-view');

  if (tujuan === 'portal') {
    viewPortal.classList.remove('hidden-view');
    navSwitchBtn.textContent = '← Beranda';
    cekStatusLogin();
  } else if (tujuan === 'admin') {
    viewAdmin.classList.remove('hidden-view');
    navSwitchBtn.textContent = '← Beranda';
    cekStatusAdmin();
  } else {
    viewBeranda.classList.remove('hidden-view');
    navSwitchBtn.textContent = 'Portal Nasabah ↗';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.toggleHalaman = function () {
  bukaHalaman(halamanAktif === 'beranda' ? 'portal' : 'beranda');
};

function cekStatusLogin() {
  const loginGate = document.getElementById('loginGate');
  const dashboardContent = document.getElementById('dashboardContent');

  if (nasabahLogin.isLoggedIn) {
    loginGate.classList.add('hidden-view');
    dashboardContent.classList.remove('hidden-view');
    sinkronDataNasabahLogin();
    updatePortal();
  } else {
    dashboardContent.classList.add('hidden-view');
    loginGate.classList.remove('hidden-view');
  }
}

function sinkronDataNasabahLogin() {
  const cocok = daftarNasabah.find(function (item) {
    return item.norek === nasabahLogin.norek;
  });
  if (cocok) {
    document.getElementById('selectPlafon').value = String(cocok.plafonIndex);
    document.getElementById('selectTenor').value = String(cocok.tenor);
    populateTerbayarOptions();
    document.getElementById('selectTerbayar').value = String(cocok.terbayar);
  }
}

window.isiAkunDemo = function () {
  document.getElementById('loginNama').value = 'Siti Aminah';
  document.getElementById('loginNorek').value = '8821001477';
  document.getElementById('loginErrorMsg').style.display = 'none';
};

window.logoutNasabah = function () {
  nasabahLogin = { isLoggedIn: false, nama: '', norek: '' };
  simpanSesiLogin();
  document.getElementById('formLoginNasabah').reset();
  cekStatusLogin();
  tampilToast('Anda telah keluar dari Portal Nasabah.');
};

const formLoginNasabah = document.getElementById('formLoginNasabah');
if (formLoginNasabah) {
  formLoginNasabah.addEventListener('submit', function (e) {
    e.preventDefault();
    const namaInput = document.getElementById('loginNama').value.trim();
    const norekInput = document.getElementById('loginNorek').value.trim();
    const errorMsg = document.getElementById('loginErrorMsg');

    if (namaInput.length < 3 || norekInput.length < 4) {
      errorMsg.style.display = 'block';
      return;
    }

    errorMsg.style.display = 'none';
    nasabahLogin = { isLoggedIn: true, nama: namaInput, norek: norekInput };
    simpanSesiLogin();
    cekStatusLogin();
    tampilToast('Selamat datang, ' + namaInput + '!');
  });
}

// 5. Kalkulator, Tabel Lengkap 11 Plafon & FAQ
const plafonRange = document.getElementById('plafonRange');
const tenorButtons = document.querySelectorAll('.tenor-btn');
const btnWa = document.getElementById('btnWa');
let selectedTenor = 12;

function renderFullTable() {
  const fullTableBody = document.getElementById('fullTableBody');
  if (!fullTableBody) return;
  fullTableBody.innerHTML = '';
  tabelPinjaman.forEach(function (item) {
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td><strong>' + formatRupiah(item.plafon) + '</strong></td>' +
      '<td>' + formatRupiah(item.w12) + '</td>' +
      '<td>' + formatRupiah(item.w18) + '</td>' +
      '<td>' + item.jaminanSingkat + '</td>';
    fullTableBody.appendChild(tr);
  });
}

window.toggleTabelLengkap = function () {
  const box = document.getElementById('fullTableBox');
  const btn = document.getElementById('btnToggleTabel');
  const tersembunyi = box.classList.toggle('hidden-view');
  btn.textContent = tersembunyi ? 'Lihat Semua Tabel Resmi (11 Plafon) ▾' : 'Tutup Tabel Lengkap ▴';
};

window.toggleFaq = function (el) {
  const ans = el.querySelector('.faq-answer');
  if (ans) {
    ans.classList.toggle('hidden-view');
  }
};

function updateCalculator() {
  const index = parseInt(plafonRange.value, 10);
  const data = tabelPinjaman[index];
  const angsuran = selectedTenor === 12 ? data.w12 : data.w18;

  document.getElementById('plafonDisplay').textContent = formatRupiah(data.plafon);
  document.getElementById('tenorDisplay').textContent = selectedTenor + ' Minggu';
  document.getElementById('installmentDisplay').textContent = formatRupiah(angsuran);
  document.getElementById('detailPlafon').textContent = formatRupiah(data.plafon);
  document.getElementById('detailTenor').textContent = selectedTenor + ' Minggu';
  document.getElementById('detailJaminan').textContent = data.jaminanSingkat;
  document.getElementById('keteranganPlafon').textContent = data.keterangan;

  const pesan =
    'Halo KSP Semarak Dana Cabang Pangandaran, saya ingin mengajukan Pinjaman Mingguan:\n' +
    '- Plafon: ' + formatRupiah(data.plafon) + '\n' +
    '- Tenor: ' + selectedTenor + ' Minggu\n' +
    '- Angsuran: ' + formatRupiah(angsuran) + '/minggu\n' +
    '- Ketentuan: ' + data.jaminanSingkat + '\n' +
    'Mohon info jadwal survei dan pengajuannya.';

  btnWa.href = 'https:' + '//' + 'wa.me/6281222726199?text=' + encodeURIComponent(pesan);
}

plafonRange.addEventListener('input', updateCalculator);
tenorButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tenorButtons.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    selectedTenor = parseInt(btn.dataset.tenor, 10);
    updateCalculator();
  });
});
// 6. Portal Nasabah & Kuitansi Digital
const selectPlafon = document.getElementById('selectPlafon');
const selectTenor = document.getElementById('selectTenor');
const selectTerbayar = document.getElementById('selectTerbayar');
const paymentDetailBox = document.getElementById('paymentDetailBox');
const payTabs = document.querySelectorAll('.pay-tab');
const payerNote = document.getElementById('payerNote');
let currentMethod = 'qris';

function populateTerbayarOptions() {
  const tenor = parseInt(selectTenor.value, 10);
  const nilaiLama = parseInt(selectTerbayar.value || '8', 10);
  selectTerbayar.innerHTML = '';

  for (let i = 0; i <= tenor; i++) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = i === 0 ? '0 Minggu (Belum Ada Angsuran)' : i === tenor ? i + ' dari ' + tenor + ' Minggu (Lunas)' : i + ' dari ' + tenor + ' Minggu Sudah Terbayar';
    selectTerbayar.appendChild(opt);
  }
  selectTerbayar.value = nilaiLama <= tenor ? String(nilaiLama) : String(tenor);
}

function renderPaymentBox() {
  if (currentMethod === 'qris') {
    paymentDetailBox.innerHTML =
      '<div style="text-align:center;"><span style="font-size:0.78rem;color:var(--gold-light);letter-spacing:1px;">SCAN QRIS KSP SEMARAK DANA</span>' +
      '<div class="qr-sim"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
      '<p style="font-size:0.8rem;margin-bottom:0;">Mendukung DANA, OVO, GoPay, ShopeePay & Semua Mobile Banking</p></div>';
  } else if (currentMethod === 'bank') {
    paymentDetailBox.innerHTML =
      '<span style="font-size:0.78rem;color:var(--text-muted);">Virtual Account / Transfer Antar Bank</span>' +
      '<div class="va-display"><span class="va-code">8821081222726199</span><button type="button" class="copy-btn" onclick="salinKode(\'8821081222726199\')">Salin</button></div>' +
      '<p style="font-size:0.8rem;margin-bottom:0;">Atas Nama: <strong>KSP Semarak Dana Cabang Pangandaran</strong></p>';
  } else {
    paymentDetailBox.innerHTML =
      '<span style="font-size:0.78rem;color:var(--text-muted);">E-Wallet (DANA / OVO / GoPay) & Setor Tunai</span>' +
      '<div class="va-display"><span class="va-code">0812-2272-6199</span><button type="button" class="copy-btn" onclick="salinKode(\'081222726199\')">Salin</button></div>' +
      '<p style="font-size:0.8rem;margin-bottom:0;">Atau konfirmasi penjemputan setoran tunai oleh petugas lapangan.</p>';
  }
}

window.salinKode = function (teks = '') {
  if (navigator.clipboard) { navigator.clipboard.writeText(teks); }
  tampilToast('Nomor berhasil disalin: ' + teks);
};

window.bukaKuitansi = function () {
  const nama = nasabahLogin.nama || 'Nasabah KSP Semarak Dana';
  const norek = nasabahLogin.norek || '-';
  const index = parseInt(selectPlafon.value, 10);
  const tenor = parseInt(selectTenor.value, 10);
  const terbayar = parseInt(selectTerbayar.value, 10);
  const data = tabelPinjaman[index];
  const angsuran = tenor === 12 ? data.w12 : data.w18;
  const sisaMinggu = tenor - terbayar;
  const namaMetode = currentMethod === 'qris' ? 'QRIS Instan' : currentMethod === 'bank' ? 'Transfer Bank' : 'E-Wallet / Tunai';

  document.getElementById('receiptDetails').innerHTML =
    '<div><span>Nama Nasabah</span><strong>' + nama + '</strong></div>' +
    '<div><span>No. Rekening</span><span>' + norek + '</span></div>' +
    '<div><span>Plafon Pinjaman</span><span>' + formatRupiah(data.plafon) + '</span></div>' +
    '<div><span>Progres Angsuran</span><span>' + terbayar + ' dari ' + tenor + ' Minggu</span></div>' +
    '<div><span>Nominal Setoran</span><strong style="color:var(--gold-primary);">' + formatRupiah(angsuran) + '</strong></div>' +
    '<div><span>Sisa Tagihan</span><span>' + formatRupiah(sisaMinggu * angsuran) + '</span></div>' +
    '<div><span>Metode Bayar</span><span>' + namaMetode + '</span></div>';

  document.getElementById('receiptModal').classList.remove('hidden-view');
};

window.tutupKuitansi = function () {
  document.getElementById('receiptModal').classList.add('hidden-view');
};

function updatePortal() {
  const nama = nasabahLogin.nama || 'Nasabah KSP Semarak Dana';
  const norek = nasabahLogin.norek || '-';
  const index = parseInt(selectPlafon.value, 10);
  const tenor = parseInt(selectTenor.value, 10);
  const terbayar = parseInt(selectTerbayar.value, 10);
  const data = tabelPinjaman[index];
  const angsuran = tenor === 12 ? data.w12 : data.w18;
  const sisaMinggu = tenor - terbayar;
  const sisaTagihan = sisaMinggu * angsuran;
  const persen = Math.round((terbayar / tenor) * 100);

  document.getElementById('displayNama').textContent = nama;
  document.getElementById('displayHp').textContent = norek;
  document.getElementById('displayJaminan').textContent = data.jaminanFull;
  document.getElementById('progressBar').style.width = persen + '%';
  document.getElementById('paidWeeksText').textContent = 'Terbayar: ' + terbayar + ' dari ' + tenor + ' Minggu (' + persen + '%)';
  document.getElementById('remainWeeksText').textContent = sisaMinggu === 0 ? 'Status: Lunas Penuh' : 'Sisa: ' + sisaMinggu + ' Minggu Lagi';
  document.getElementById('weeklyAmount').textContent = formatRupiah(angsuran);
  document.getElementById('remainingTotal').textContent = formatRupiah(sisaTagihan);
  document.getElementById('nextWeekLabel').textContent = sisaMinggu === 0 ? 'Lunas' : 'Minggu ke-' + (terbayar + 1);
  document.getElementById('statusBadge').textContent = sisaMinggu === 0 ? 'Lunas • Siap Cair Baru' : 'Aktif • Lancar';
  document.getElementById('topupEligibilityText').textContent = 'Dengan riwayat angsuran lancar pada plafon ' + formatRupiah(data.plafon) + ', Anda berhak mengajukan kenaikan plafon berikutnya hingga ' + formatRupiah(data.nextPlafon) + '.';

  const scheduleBody = document.getElementById('scheduleBody');
  scheduleBody.innerHTML = '';
  for (let m = 1; m <= tenor; m++) {
    const sudahBayar = m <= terbayar;
    const statusHtml = sudahBayar ? '<span class="status-lunas">Terbayar</span>' : '<span class="status-pending">Belum Bayar</span>';
    const ketText = sudahBayar ? 'Terverifikasi Admin' : m === terbayar + 1 ? 'Tagihan minggu ini' : 'Jadwal mendatang';
    const tr = document.createElement('tr');
    tr.innerHTML = '<td>Minggu ke-' + m + '</td><td><strong>' + formatRupiah(angsuran) + '</strong></td><td>' + ketText + '</td><td>' + statusHtml + '</td>';
    scheduleBody.appendChild(tr);
  }

  const catatan = payerNote.value.trim() ? '\n- Catatan: ' + payerNote.value.trim() : '';
  const namaMetode = currentMethod === 'qris' ? 'QRIS Instan' : currentMethod === 'bank' ? 'Transfer Bank / VA' : 'E-Wallet / Setor Tunai';
  const targetMinggu = sisaMinggu === 0 ? 'Pelunasan' : 'Minggu ke-' + (terbayar + 1) + ' dari ' + tenor + ' Minggu';

  const pesanBayar =
    'Halo Petugas KSP Semarak Dana Cabang Pangandaran, saya konfirmasi pembayaran angsuran:\n' +
    '- Nama Nasabah: ' + nama + '\n' +
    '- No. Rekening: ' + norek + '\n' +
    '- Plafon Pinjaman: ' + formatRupiah(data.plafon) + '\n' +
    '- Pembayaran: ' + targetMinggu + '\n' +
    '- Nominal Transfer: ' + formatRupiah(angsuran) + '\n' +
    '- Sisa Setelah Bayar: ' + (sisaMinggu > 0 ? (sisaMinggu - 1) + ' Minggu' : '0 Minggu (Lunas)') + '\n' +
    '- Metode: ' + namaMetode + catatan + '\n' +
    'Mohon di-correct di sistem admin.';

  const pesanTopup =
    'Halo KSP Semarak Dana Cabang Pangandaran, saya ingin mengajukan Kenaikan Plafon Lanjutan:\n' +
    '- Nama Nasabah: ' + nama + '\n' +
    '- No. Rekening: ' + norek + '\n' +
    '- Plafon Saat Ini: ' + formatRupiah(data.plafon) + ' (Terbayar ' + terbayar + '/' + tenor + ' Minggu)\n' +
    '- Pengajuan Plafon Baru: ' + formatRupiah(data.nextPlafon) + '\n' +
    'Mohon info jadwal survei dan pencairannya.';

  const baseWa = 'https:' + '//' + 'wa.me/6281222726199?text=';
  document.getElementById('btnKonfirmasiBayar').href = baseWa + encodeURIComponent(pesanBayar);
  document.getElementById('btnAjukanTopup').href = baseWa + encodeURIComponent(pesanTopup);
}

selectPlafon.addEventListener('change', updatePortal);
selectTenor.addEventListener('change', function () { populateTerbayarOptions(); updatePortal(); });
selectTerbayar.addEventListener('change', updatePortal);
payerNote.addEventListener('input', updatePortal);

payTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    payTabs.forEach(function (t) { t.classList.remove('active'); });
    tab.classList.add('active');
    currentMethod = tab.dataset.method;
    renderPaymentBox();
    updatePortal();
  });
});
// 7. Dashboard Admin Correct Angsuran (PIN: 2026)
function cekStatusAdmin() {
  const gate = document.getElementById('adminPinGate');
  const dash = document.getElementById('adminDashboardContent');
  if (adminUnlocked) {
    gate.classList.add('hidden-view');
    dash.classList.remove('hidden-view');
    renderAdminTable();
  } else {
    dash.classList.add('hidden-view');
    gate.classList.remove('hidden-view');
  }
}

window.logoutAdmin = function () {
  adminUnlocked = false;
  document.getElementById('formLoginAdmin').reset();
  cekStatusAdmin();
  tampilToast('Panel Admin dikunci.');
};

const formLoginAdmin = document.getElementById('formLoginAdmin');
if (formLoginAdmin) {
  formLoginAdmin.addEventListener('submit', function (e) {
    e.preventDefault();
    const pin = document.getElementById('inputAdminPin').value.trim();
    const err = document.getElementById('adminPinError');
    if (pin === '2026') {
      err.style.display = 'none';
      adminUnlocked = true;
      cekStatusAdmin();
      tampilToast('Akses Admin Cabang Berhasil!');
    } else {
      err.style.display = 'block';
    }
  });
}

const formTambahNasabah = document.getElementById('formTambahNasabah');
if (formTambahNasabah) {
  formTambahNasabah.addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = document.getElementById('admNama').value.trim();
    const norek = document.getElementById('admNorek').value.trim();
    const wa = document.getElementById('admWa').value.trim() || '6281222726199';
    const plafonIndex = parseInt(document.getElementById('admPlafon').value, 10);
    const tenor = parseInt(document.getElementById('admTenor').value, 10);
    const terbayar = Math.min(parseInt(document.getElementById('admTerbayar').value, 10) || 0, tenor);

    daftarNasabah.unshift({ nama: nama, norek: norek, wa: wa, plafonIndex: plafonIndex, tenor: tenor, terbayar: terbayar });
    simpanDatabase();
    formTambahNasabah.reset();
    renderAdminTable();
    tampilToast('Data nasabah ' + nama + ' tersimpan!');
  });
}

window.correctAngsuran = function (idx = 0, delta = 1) {
  const item = daftarNasabah[idx];
  if (!item) return;
  const baru = item.terbayar + delta;
  if (baru < 0 || baru > item.tenor) {
    tampilToast('Batas angsuran tercapai.');
    return;
  }
  item.terbayar = baru;
  simpanDatabase();
  renderAdminTable();
  tampilToast('Correct berhasil: ' + item.nama + ' (' + item.terbayar + '/' + item.tenor + ' Minggu)');
};

function renderAdminTable() {
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  daftarNasabah.forEach(function (item, idx) {
    const pData = tabelPinjaman[item.plafonIndex] || tabelPinjaman[0];
    const cicilan = item.tenor === 12 ? pData.w12 : pData.w18;
    const sisaMinggu = item.tenor - item.terbayar;
    const sisaTagihan = sisaMinggu * cicilan;

    const pesanWaNasabah =
      'Halo ' + item.nama + ' (No. Rek: ' + item.norek + '), setoran angsuran KSP Semarak Dana sebesar ' +
      formatRupiah(cicilan) + ' telah kami VERIFIKASI (Correct).\n' +
      '- Progres: ' + item.terbayar + ' dari ' + item.tenor + ' Minggu\n' +
      '- Sisa Tagihan: ' + formatRupiah(sisaTagihan) + ' (' + sisaMinggu + ' Minggu lagi).\nTerima kasih.';

    const linkWaNasabah = 'https:' + '//' + 'wa.me/' + item.wa + '?text=' + encodeURIComponent(pesanWaNasabah);

    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td><strong>' + item.nama + '</strong><br><small style="color:var(--text-muted);">' + item.norek + '</small></td>' +
      '<td>' + formatRupiah(pData.plafon) + '<br><small style="color:var(--gold-light);">' + formatRupiah(cicilan) + '/mgg</small></td>' +
      '<td><strong>' + item.terbayar + '/' + item.tenor + ' Mgg</strong><br><small>Sisa: ' + formatRupiah(sisaTagihan) + '</small></td>' +
      '<td>' +
      '<button type="button" class="btn-correct" onclick="correctAngsuran(' + idx + ', 1)">✓ Correct (+1)</button>' +
      '<button type="button" class="btn-undo" onclick="correctAngsuran(' + idx + ', -1)">-1</button>' +
      '<a href="' + linkWaNasabah + '" class="btn-wa-mini">Kirim Bukti WA</a>' +
      '</td>';
    tbody.appendChild(tr);
  });
}

// 8. Link Maps, Lowongan Kerja, Dock Mobile & Animasi
const baseWaGlobal = 'https:' + '//' + 'wa.me/6281222726199?text=';
const btnLamarWa = document.getElementById('btnLamarWa');
if (btnLamarWa) {
  btnLamarWa.href = baseWaGlobal + encodeURIComponent('Halo KSP Semarak Dana Cabang Pangandaran, saya tertarik melamar lowongan kerja posisi Staff Marketing / CS. Mohon info jadwal interviewnya.');
}

const dockWaLink = document.getElementById('dockWaLink');
if (dockWaLink) {
  dockWaLink.href = baseWaGlobal + encodeURIComponent('Halo KSP Semarak Dana Cabang Pangandaran, saya ingin konsultasi layanan pinjaman / angsuran.');
}

const btnMaps = document.getElementById('btnMaps');
if (btnMaps) {
  btnMaps.href = 'https:' + '//' + 'https://google.com';
}

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const card = document.getElementById('tiltCard');
if (card) {
  card.addEventListener('mousemove', function (e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = 'rotateY(' + (x / 18) + 'deg) rotateX(' + (-y / 18) + 'deg)';
  });
  card.addEventListener('mouseleave', function () {
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

document.querySelectorAll('.counter').forEach(function (counter) {
  const target = Number(counter.dataset.target);
  let count = 0;
  const step = Math.ceil(target / 30);
  const timer = setInterval(function () {
    count += step;
    if (count >= target) { counter.textContent = target; clearInterval(timer); }
    else { counter.textContent = count; }
  }, 40);
});

renderFullTable();
updateCalculator();
populateTerbayarOptions();
renderPaymentBox();
updatePortal();
