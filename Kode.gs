/**
 * @OnlyCurrentDoc
 *
 * PILIH FOTO ELEMEN 3 - server (Google Apps Script)
 * Suara tersimpan di Google Sheet tempat skrip ini dipasang.
 * Jalankan fungsi "siapkan" satu kali sebelum Deploy.
 */

// Jumlah foto yang dipilih tiap orang
var JATAH = { grup: 1, sektor: 2 };
// Jumlah foto terbaik yang diambil: 5 grup + 2 x 5 sektor = 15
var TERBAIK = { grup: 5, sektor: 2 };

// [nomor serdik, nama, sektor]
var ANGGOTA = [
  ['045', 'Adam', 1], ['026', 'Ichsan', 1], ['255', 'Joshua Silalahi', 1],
  ['116', 'Calvin', 1], ['275', 'Imanuddin', 1], ['225', 'Alfi', 1],
  ['173', 'Josua Pane', 2], ['198', 'Iqbal Fahrudin', 2], ['199', 'Yudhan', 2],
  ['323', 'Bani', 2], ['250', 'Adib', 2], ['207', 'Andrew', 2],
  ['052', 'Diva', 3], ['107', 'Anggito', 3], ['237', 'Indra', 3],
  ['211', 'Sayyid', 3], ['132', 'Farhan', 3], ['171', 'Rafi', 3],
  ['228', 'Elvis', 4], ['360', 'Bagus', 4], ['103', 'Andi', 4],
  ['192', 'Zhirazzi', 4], ['153', 'Aji', 4], ['264', 'Fazrin', 4],
  ['007', 'Ridho', 5], ['325', 'Hanafi', 5], ['014', 'Owais', 5],
  ['252', 'Rosyid', 5], ['380', 'Andika', 5], ['177', 'Kholif', 5]
];

// Rentang nomor foto tiap kategori (0 = foto grup, 1-5 = sektor)
var RENTANG = [
  [9042, 9095], [9096, 9104], [9111, 9117], [9118, 9127], [9128, 9136], [9105, 9110]
];

// nomor foto: ID file Google Drive
var FOTO = {
  9042: '1TyVILDN5YZP6dsmGTmruuNFbuqirW-QE',
  9043: '1s3dqPyb_M1mRNpoTfKG1r4lQZq869rrR',
  9044: '1LTlbvEmjl0Klu4oi235EiMRLttWfxjNt',
  9045: '1HXAI4VD3O3aUihAOxTdYCgKBxi4WAj5q',
  9046: '1iMxBXn3ehM-HVlPQF-BrAoG-2V1IsFEK',
  9047: '1GTa0PI-y8CBT0wyUj1x0FMI68O4FkwsQ',
  9048: '1GZ1X-MqGWIbUpWw5P3YtcWm9TlItYVeV',
  9049: '1EbdKWOwlmtn7E0e-Pjcu7wAY6f4HMwEM',
  9050: '19NABYFP_1DY1MpzAI7BQmPmCi44-CTFD',
  9051: '1KpBX_dDqx134du33INQkANfbEOpTUmzF',
  9052: '1Skkqq8KYsTS89lYCUaSv3YSo3b77xG2W',
  9053: '1_rb4yisCtnruo37tHEa83SaBv17FKDsx',
  9054: '1ij2-Jsq_29g5Ku16khWZ761xddIq8tMK',
  9055: '1lJZCb_qMC4Sv0GmPBi1e2lXiiq2hf-1d',
  9056: '1VA4IrbTxh3-6smjZLtYUX0ZP8Y5y1zxY',
  9057: '1O-HLeRCBKnAdQUrTwsR2w35yJ-l4-NPN',
  9058: '1CoXYqsWJqGOZYbEgQoXJwOPyMsPvrIDT',
  9059: '1WzLhZymYZsg3iktXuwXpMUw8ja0Byo39',
  9060: '1h-D_lBwHJypBS5UCraY76dBPRGr34nle',
  9061: '1EeIAOOw6V79gjbdE25-tb---QvnxmIZF',
  9062: '1GkG7MzLGypKVsoaBD9sZ7huE_Aak_MbG',
  9063: '1WqG87epZjF2uqjX4kDmuPBErRgxHpVgd',
  9064: '1H_BBGQV7GWU0GuBUdMApeSajF4ShiGmr',
  9065: '17ocq2hhtDdBLFSL3IyrGGwdwt3oQbEdC',
  9066: '1JWAZxx6Y1omHDNnvUrc8HJ9XHNWiZ6y8',
  9067: '1fLvCS5WBFGUn0DIV4XUTS8-GJRawb09J',
  9069: '1QThzN_cJSeSlt940h_9OZzCMWUVuPQ5O',
  9070: '1zBHyGIS06yN44bKjR4tDfHt_RrTlaoOv',
  9071: '1_Ptbpi_6P1uzVKkV2BAxc3pY02K-4Kck',
  9072: '1FaugU_kxH3sx0zBw_iuV57AjPMvv5RyJ',
  9073: '1PVGpRwtFsi3pFNAXv-XaEllErbwU9JKK',
  9074: '1mNnaZrimmGulGtveEIz7uRKHulu9U2Jz',
  9075: '1aKDra0hjwLpez7asirntlSrnosLb84Y5',
  9076: '1Dx6eSM_kJqMYoMFCxMq_TvZUZOKaYaaU',
  9077: '1WQSCJx1UbcmGOv57D575ilWm4Kc9RXqm',
  9078: '152stnFm1JwPZ6wVcwckjkZouQj-NO7S9',
  9079: '1Go7e8E1I0avB4StMcFkUM_jyHPUT7h1y',
  9080: '1xJaSk2_EGQYGQAxhrqLVAxVWYFzMMZgr',
  9081: '1ye2AGuAHHgSswp1FX3w1cwXPZWJEqG2F',
  9082: '1HGMHOvFxu1tIqQY29UGh4Thei7Q7swFv',
  9083: '1A7CJVZlVmEaUK-7sOQN7almQLK32BenP',
  9084: '1-uXhbZDCauus-8lfbTD1cUlcDamfizLK',
  9085: '16tPF0YCXS6-25_QSolq8PvFa-ibcdmOQ',
  9086: '14n45mAP1V4Ls9k_Ak7nq7dZSo2EjUO5e',
  9087: '13oPlo_rjcVH0fmtJ-yjpSRmYXVgaq1d8',
  9088: '1T5nDpLEgdjw-sPNRmivVlemo3QLX3mNt',
  9089: '1UnnlHEsK79QgQQVTvgDNCzMMMzROw50U',
  9090: '1guD2_8QXct_twUkQGDzLjTrVHmHne64S',
  9091: '1_voWrwGsMoH-lRkqCVM2Bg89GLH4GEzB',
  9092: '1jqYixr7i71qW7djicKzKvo7_V15Uth04',
  9093: '1BiwkNoj6oT1brBc5cs1W1vHl3cSZMBrK',
  9094: '1HNb5ChUoogrquxK4gFBnl0udOD9sq_5P',
  9095: '1Jdjfc_gB4OtnUhXli_87CV9YXPpFHzId',
  9096: '1liawsPWOCDU-1qkXuUSiTWXxVdUT0klf',
  9097: '1FMrgRly0OrDMdG1yHEqk3ZLoFFlXFCEF',
  9098: '10KbKx_gFbfB8rEXbSWNxydBSEwE1BRMS',
  9099: '1EbflIzqY9hpiQtGKG_O9k_iyMTVAUSk5',
  9100: '1z3SkyUV2dCxO6p_DN0vvWp5yBxRcAN8a',
  9102: '1v8exHc_2OapPoOMAEBW7rMS4ZZX8uSai',
  9103: '1FQdul7Q7eq-v2yCHVRMOJ_yusxvcBnmN',
  9104: '1Ockk5Ola7Cu3-gBMS022EIHR1-zp0rJm',
  9105: '1vu7I-uzdexSzDWYRl14GGoa_5e0OifFF',
  9106: '1A_k8d3oQmvjdJK-DH5jqGubMzJVvRiyd',
  9107: '1j1WPWlht3EFk8X1swajZAuQRZOlDwB02',
  9108: '15G42YMpB8nGh0-nn5EvXoS7gO8YuV8Ei',
  9109: '1E_4ehCg8NmL7pWIZ0SDh4XZj3bOSBHBP',
  9110: '1P_m-txgTKA4l6CF5WTt7SkuSrl-Q6vYd',
  9111: '1mt7cqhAHAyTH73v7gFmS6Avw1PHzPv2h',
  9112: '1UFEOanGfWNc7jbAu0xYFLon9rdTuxREB',
  9113: '1WDNmd9kyRL3ZN9DWWq4rhXgZuLFjCoY_',
  9114: '1h4e_RYCr_Usm2hc7KknljrIRBzZaUdwW',
  9115: '146SmbnC9w4F-cj8NJ9m0sbpKTo_5W4rv',
  9116: '1RJ8KU4vaFdQ7c0LgCkJqoMlqpGhFgHhi',
  9117: '1SNuISCR4cpcTqUOokuCeBJPfBNwdAKt0',
  9118: '1-LBSa9bN3rrSxtYXZrmIZoSV45DXYPq7',
  9119: '1rzJiHacJoxgoEoglfnqWuGVZoi-HZWz2',
  9120: '1z3lh2LCSanLfL8wnj8H1DSHaSY1qwoQl',
  9121: '1xlCl6h9EDzzN-5qtzTiizU0tQbSl77n_',
  9122: '1PVHTMLmM1MFtPF5G3e58p1sjz00uL80N',
  9123: '1iIw2u2MoPKE5MxjAXp2byY7q3QkiKgyt',
  9124: '1PomAFj2I09AJho16XYFkZoK2S-HMbbBU',
  9125: '171VD2UXpP-vNT-V0pWsVyRyYlCWaAW_d',
  9126: '1K_SpnDCRvMj-Z4kQglqmn4ySkHCV6BVe',
  9127: '1qnFmTr3pNOXaPJ1SfILFU8oMJ43Kci5J',
  9128: '1sOtulMvThK_JWlJHXJQLue-3B3J4oMgM',
  9129: '1Rq4YynWk_9erUx3EIKr_F873pjcrn4NF',
  9130: '1JqTG-pliVyXEPsXxXEQDZftV976Vzfi1',
  9131: '1HnX_t_UADq3gOaadGwNBVOsiHMxkxaIC',
  9132: '1n42UtxmHXvow_C36iJFoi2SSLMYoer2D',
  9133: '1WJqDaznva-Qa_brWbC-AHxS5pJwMfTsi',
  9134: '1m2qcrcm27kWpMg0pBnn_1NGRZGl8gjCX',
  9135: '1CEyZDhMXNRPM1vVRQAQxVw3q5td9f79a',
  9136: '1wPasuUziK2KkfQeHTeZYfRhTFiFIfvZs'
};

/** Alamat /exec dibuka langsung di browser: hanya tanda bahwa server aktif. */
function doGet() {
  return ContentService.createTextOutput('Server pilih foto Elemen 3 aktif.');
}

/** Pintu masuk dari halaman GitHub Pages. Isi: {aksi, arg}. */
function doPost(e) {
  var jawab;
  try {
    var m = JSON.parse(e.postData.contents);
    var aksi = { masuk: masuk, simpan: simpan, lihatHasil: lihatHasil };
    if (!Object.prototype.hasOwnProperty.call(aksi, m.aksi)) throw new Error('Permintaan tidak dikenal.');
    jawab = { data: aksi[m.aksi].apply(null, m.arg || []) };
  } catch (err) {
    jawab = { galat: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(jawab)).setMimeType(ContentService.MimeType.JSON);
}

/** Jalankan sekali dari editor: membuat tab Suara, Hasil, Status, Pengaturan. */
function siapkan() {
  lembar_('Suara');
  lembar_('Pengaturan');
  tulisRekap_();
}

/** Dipanggil halaman saat nomor serdik dimasukkan. */
function masuk(nomor) {
  var a = cari_(nomor);
  var semua = bacaSuara_();
  var s = semua[a[0]];
  return {
    nomor: a[0], nama: a[1], sektor: a[2], jatah: JATAH, dibuka: dibuka_(),
    grup: daftar_(0), fotoSektor: daftar_(a[2]),
    suara: s || null,
    hasil: s || !dibuka_() ? hitung_(semua) : null
  };
}

/** Simpan atau ganti pilihan. Satu nomor serdik selalu satu baris. */
function simpan(nomor, grup, sektor) {
  var a = cari_(nomor);
  if (!dibuka_()) throw new Error('Pemilihan sudah ditutup.');
  grup = periksa_(grup, 0, JATAH.grup, 'foto grup');
  sektor = periksa_(sektor, a[2], JATAH.sektor, 'foto sektor');

  var kunci = LockService.getScriptLock();
  kunci.waitLock(20000);
  try {
    var sh = lembar_('Suara');
    var baris = sh.getLastRow() + 1;
    var data = sh.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (tiga_(data[i][1]) === a[0]) { baris = i + 1; break; }
    }
    sh.getRange(baris, 1, 1, 6).setNumberFormats([['dd/mm/yyyy hh:mm', '@', '@', '@', '@', '@']])
      .setValues([[new Date(), a[0], a[1], String(a[2]), grup.join(', '), sektor.join(', ')]]);
    SpreadsheetApp.flush();
    return tulisRekap_();
  } finally {
    kunci.releaseLock();
  }
}

/** Muat ulang hasil. Hanya untuk yang sudah memilih, atau setelah ditutup. */
function lihatHasil(nomor) {
  var a = cari_(nomor);
  var semua = bacaSuara_();
  if (!semua[a[0]] && dibuka_()) throw new Error('Kirim pilihan Anda dulu untuk melihat hasil.');
  return hitung_(semua);
}

// ---------- fungsi bantu ----------

function tiga_(n) {
  n = String(n == null ? '' : n).replace(/\D/g, '').replace(/^0+/, '');
  return n ? ('000' + n).slice(-Math.max(3, n.length)) : '';
}

function cari_(nomor) {
  var n = tiga_(nomor);
  for (var i = 0; i < ANGGOTA.length; i++) if (ANGGOTA[i][0] === n) return ANGGOTA[i];
  throw new Error('Nomor serdik tidak terdaftar di Elemen 3.');
}

function daftar_(kategori) {
  var r = RENTANG[kategori], hasil = [];
  for (var n = r[0]; n <= r[1]; n++) if (FOTO[n]) hasil.push({ n: n, id: FOTO[n] });
  return hasil;
}

function periksa_(pilihan, kategori, jumlah, label) {
  var r = RENTANG[kategori], unik = {};
  (Array.isArray(pilihan) ? pilihan : []).forEach(function (n) {
    n = Number(n);
    if (FOTO[n] && n >= r[0] && n <= r[1]) unik[n] = true;
  });
  var bersih = Object.keys(unik).map(Number).sort();
  if (bersih.length !== jumlah) throw new Error('Pilih tepat ' + jumlah + ' ' + label + '.');
  return bersih;
}

function lembar_(nama) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(nama);
  if (sh) return sh;
  sh = ss.insertSheet(nama);
  if (nama === 'Suara') {
    sh.getRange(1, 1, 1, 6).setValues([['Waktu', 'No. serdik', 'Nama', 'Sektor', 'Foto grup', 'Foto sektor']]).setFontWeight('bold');
  }
  if (nama === 'Pengaturan') {
    sh.getRange(1, 1, 2, 2).setValues([['Pemilihan dibuka', 'YA'], ['Ubah B1 menjadi TIDAK untuk menutup pemilihan.', '']]);
  }
  return sh;
}

function dibuka_() {
  return String(lembar_('Pengaturan').getRange(1, 2, 1, 1).getValues()[0][0]).trim().toUpperCase() !== 'TIDAK';
}

function bacaSuara_() {
  var data = lembar_('Suara').getDataRange().getValues(), hasil = {};
  var angka = function (s) { return (String(s).match(/\d+/g) || []).map(Number); };
  for (var i = 1; i < data.length; i++) {
    var n = tiga_(data[i][1]);
    if (n) hasil[n] = { grup: angka(data[i][4]), sektor: angka(data[i][5]) };
  }
  return hasil;
}

/** Peringkat per kategori; "seri" = ada suara sama di batas terakhir yang lolos. */
function hitung_(semua) {
  var skor = {}, sudah = 0;
  ANGGOTA.forEach(function (a) {
    var s = semua[a[0]];
    if (!s) return;
    sudah++;
    s.grup.concat(s.sektor).forEach(function (n) { skor[n] = (skor[n] || 0) + 1; });
  });
  return {
    sudah: sudah, total: ANGGOTA.length,
    kategori: RENTANG.map(function (_, k) {
      var jatah = k === 0 ? TERBAIK.grup : TERBAIK.sektor;
      var urut = daftar_(k).map(function (f) { return { n: f.n, id: f.id, suara: skor[f.n] || 0 }; })
        .filter(function (f) { return f.suara > 0; })
        .sort(function (x, y) { return y.suara - x.suara || x.n - y.n; });
      var batas = urut[jatah - 1];
      var seri = !!batas && !!urut[jatah] && urut[jatah].suara === batas.suara;
      urut.forEach(function (f, i) {
        f.lolos = i < jatah && !(seri && f.suara === batas.suara);
        f.seri = seri && f.suara === batas.suara;
      });
      return {
        sektor: k, jatah: jatah, seri: seri,
        pemilih: ANGGOTA.filter(function (a) { return semua[a[0]] && (k === 0 || a[2] === k); }).length,
        foto: urut.filter(function (f) { return f.lolos || f.seri; })
      };
    })
  };
}

function tulisRekap_() {
  var semua = bacaSuara_(), h = hitung_(semua);
  var isi = [['Kategori', 'Foto', 'Jumlah suara', 'Status', 'Tautan']];
  h.kategori.forEach(function (k) {
    k.foto.forEach(function (f) {
      isi.push([k.sektor ? 'Sektor ' + k.sektor : 'Grup', 'DSC0' + f.n, f.suara,
        f.seri ? 'SERI, perlu diputuskan' : 'Terpilih', 'https://drive.google.com/file/d/' + f.id + '/view']);
    });
  });
  var sh = lembar_('Hasil');
  sh.clearContents();
  sh.getRange(1, 1, isi.length, 5).setValues(isi);

  var status = [['No. serdik', 'Nama', 'Sektor', 'Status']].concat(ANGGOTA.map(function (a) {
    return [a[0], a[1], a[2], semua[a[0]] ? 'Sudah' : 'BELUM'];
  }));
  sh = lembar_('Status');
  sh.clearContents();
  sh.getRange(1, 1, status.length, 1).setNumberFormat('@');
  sh.getRange(1, 1, status.length, 4).setValues(status);
  return h;
}
