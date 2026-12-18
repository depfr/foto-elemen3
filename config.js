// Suara dikirim ke Google Form yang terhubung ke Sheet "Suara Foto Elemen 3".
var FORM = {
  alamat: 'https://docs.google.com/forms/d/e/1FAIpQLSfzdwrZ_-2aF0nGBcC72SB3XIs9O_NIJaZ5d6_Igm_kLtpWAA/formResponse',
  kolom: 'entry.373212530'
};

// Jumlah foto yang dipilih tiap orang
var JATAH = { grup: 5, sektor: 2 };

// Ubah menjadi false untuk menutup pemilihan
var DIBUKA = false;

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
