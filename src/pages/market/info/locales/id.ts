/**
 * The Market's notes in Indonesian (kamu, as the app). The help center's names: Pasar Gelap, Brankas, Tukar Tambah
 * (Trade Up), dihancurkan (shred), sadapan, Temuan Langka, Unik, Main online, Kompetisi, Malam Permainan; market trades
 * are "transaksi".
 */
import type { MarketInfo } from '..'

const id: MarketInfo = {
  stats: {
    priced: (n: number) => `Item yang sekarang punya harga di Pasar Gelap. Item mendapat harga setelah ada minimal ${n} transaksi antara minimal tiga pasangan pemain yang berbeda.`,
    trades1d: 'Penjualan di Pasar Gelap sejauh ini hari ini. Hari dimulai tengah malam UTC.',
    trades30d: 'Penjualan di Pasar Gelap dalam 30 hari terakhir.',
    intel30d: 'Intel yang dibayar pemain dalam penjualan di Pasar Gelap selama 30 hari terakhir. Intel adalah mata uang permainan ini sendiri, didapat dengan bermain. Intel tidak bernilai uang.',
  },
  lists: {
    rises: 'Seberapa banyak harganya naik dalam waktu yang kamu pilih: harga sekarang dibanding harga di awal. Hanya item yang punya harga di kedua ujung yang masuk daftar.',
    falls: 'Seberapa banyak harganya turun dalam waktu yang kamu pilih: harga sekarang dibanding harga di awal. Hanya item yang punya harga di kedua ujung yang masuk daftar.',
    traded: 'Berapa kali item terjual di Pasar Gelap dalam waktu yang kamu pilih.',
    valuable: 'Intel yang dibayar pemain untuk item ini dalam waktu yang kamu pilih, semua penjualannya dijumlahkan.',
  },
  windowLabel: 'Periode',
  windows: 'Hari ini membandingkan harga dengan harga kemarin; 7, 30, 90, dan 180 hari membandingkannya dengan harga sekian hari yang lalu. Penjualan dan Intel dihitung dalam hari-hari yang sama.',
  price: (n: number) => `Median (nilai tengah) Intel yang dibayar dalam penjualan 7 hari terakhir, atau 30 atau 90 hari bila penjualannya sedikit. Tanda pisah: kurang dari ${n} transaksi dalam 90 hari, jadi belum ada harga.`,
  rarity: (ladder: string) => `Kelangkaan, dari yang paling umum: ${ladder}. Makin langka sebuah item, makin jarang ia keluar dari sadapan. 5 duplikat dari satu kelangkaan bisa ditukar tambah menjadi 1 item acak dari kelangkaan berikutnya.`,
  join: ', ',
  sealed: 'Sadapan tersegel, dijual per tingkat. Isinya satu item acak, dan makin tinggi tingkatnya, makin baik peluangnya. Aplikasi menampilkan peluang pastinya sebelum kamu membukanya.',
  item: {
    price: (n: number) => `Median (nilai tengah) dari yang dibayar pemain dalam 7 hari terakhir, tiap pasangan akun dihitung sekali sehari, jadi satu transaksi aneh tidak menggesernya. Jika dalam 7 hari ada kurang dari ${n} transaksi atau tiga pasangan, dipakai 30, lalu 90 hari terakhir. Transaksi antarakun yang terhubung tidak pernah dihitung.`,
    guide: 'Harga panduan yang ditampilkan aplikasi untuk item ini di Pasar Gelap.',
    floor: 'Intel yang didapat jika satu duplikat dihancurkan di aplikasi. Tidak ada tawaran di Pasar Gelap yang boleh di bawahnya.',
    floorSealed: 'Rata-rata nilai hancur tingkatnya. Tidak ada tawaran di Pasar Gelap yang boleh di bawahnya.',
    changes: {
      today: 'Harga sekarang dibanding harga kemarin. Angka yang lebih kecil adalah selisihnya dalam Intel.',
      m1: 'Harga sekarang dibanding harga 30 hari lalu. Angka yang lebih kecil adalah selisihnya dalam Intel.',
      m3: 'Harga sekarang dibanding harga 90 hari lalu. Angka yang lebih kecil adalah selisihnya dalam Intel.',
      m6: 'Harga sekarang dibanding harga 180 hari lalu. Angka yang lebih kecil adalah selisihnya dalam Intel.',
    },
    chart: (n: number) => `Garisnya adalah harga item setiap hari. Titik adalah median hari itu sendiri, pada hari dengan minimal ${n} transaksi dari tiga pasangan pemain. Batang menghitung penjualan setiap hari. Hari dihitung dalam UTC.`,
    stats: {
      trades7: 'Penjualan item ini di Pasar Gelap dalam 7 hari terakhir.',
      trades30: 'Penjualan item ini di Pasar Gelap dalam 30 hari terakhir.',
      value30: 'Intel yang dibayar untuk item ini dalam 30 hari terakhir, semua penjualannya dijumlahkan.',
      trades180: 'Penjualan item ini di Pasar Gelap dalam 180 hari terakhir.',
    },
  },
  about: {
    title: 'Tentang item ini',
    titleSealed: 'Tentang sadapan ini',
    set: 'Koleksi',
    setName: { series: 'Seri 1', gn: 'After Hours' },
    setTip: {
      series: 'Koleksi sadapan tempat item ini berada. Item ini keluar dari kelima tingkat sadapan, dari Terbatas sampai Enigma.',
      gn: 'Koleksi khusus Malam Permainan: 14 item ruang kartu untuk agenmu yang tidak ada di sadapan lain.',
    },
    get: 'Cara mendapatkannya',
    getSeries: [
      'Buka sadapan. Kamu mendapatkannya dengan bermain: setiap 10 kemenangan di Main online memberimu 5, dan permainan Main online pertamamu tiap hari memberi satu.',
      'Makin tinggi tingkatnya, makin baik peluangnya. Aplikasi menampilkan peluang pastinya sebelum kamu membukanya.',
    ],
    getGn: [
      'Buka sadapan Malam Permainan. Sadapan ini didapat dengan Intel Malam Permainan, yang kamu kumpulkan dari permainan Malam Permainan, di tab Malam Permainan pada Kompetisi.',
      'Tidak ada sadapan lain yang berisi item ini. Aplikasi menampilkan peluang pastinya sebelum kamu membukanya.',
    ],
    tradeUp: (below: string) => `Tukar Tambah, di Brankas: 5 duplikat dari kelangkaan tepat di bawahnya (${below}) memberimu 1 item acak dari kelangkaan ini.`,
    tradeUpGn: (below: string) => `Tukar Tambah, di tab Malam Permainan: 5 duplikat After Hours dari kelangkaan tepat di bawahnya (${below}) memberimu 1 item After Hours acak dari kelangkaan ini.`,
    buy: 'Beli di Pasar Gelap, di Brankas aplikasi, dengan Intel. Pasar Gelap hanya untuk orang dewasa.',
    trade: 'Pertukaran dan penjualan',
    tradeLines: [
      'Orang dewasa yang bisa bertukar menjualnya di Pasar Gelap, dan pemain yang bisa bertukar menukarnya dengan teman.',
      'Salinan dari kode, hadiah, atau sadapan sambutan tetap di akun: ada tanda hadiahnya dan tidak bisa ditukar atau dijual.',
      'Yang kamu dapat dari pertukaran dilindungi selama 7 hari: bisa langsung dipakai, tapi belum bisa ditukar, dihancurkan, atau dipakai untuk Tukar Tambah. Penjualan di Pasar Gelap langsung final.',
      'Setiap item yang terjual di Pasar Gelap kena biaya 2% (paling sedikit 1 Intel, paling banyak 5.000 Intel), yang dihapus dari permainan.',
    ],
    uniques: 'Unik',
    uniqueLines: [
      '10 duplikat Legendaris bisa ditukar tambah menjadi item Unik: satu dari 10 salinan itu menjadi satu-satunya, dengan warna, pola, dan nomor serinya sendiri.',
      'Setiap item Unik dijual sendiri-sendiri di Temuan Langka, jadi tidak punya harga pasar.',
    ],
    uniqueLink: 'Lihat item Uniknya di Arsip',
    sealedWhat: 'Apa ini',
    sealedSeries: [
      'Sadapan tersegel dari tingkat ini. Isinya satu item acak untuk agen atau profilmu.',
      'Makin tinggi tingkatnya, makin baik peluangnya. Aplikasi menampilkan peluang pastinya sebelum kamu membukanya.',
    ],
    sealedGn: [
      'Sadapan Malam Permainan. Isinya satu item acak dari After Hours, koleksi khusus Malam Permainan.',
      'Aplikasi menampilkan peluang pastinya sebelum kamu membukanya.',
    ],
    sealedGetSeries: [
      'Kamu mendapatkannya dengan bermain: setiap 10 kemenangan di Main online memberimu 5, permainan Main online pertamamu tiap hari memberi satu, dan tiap hari ke-7 berturut-turut menambah satu Rahasia atau lebih tinggi.',
      'Ruang privat tidak memberi sadapan.',
    ],
    sealedGetGn: ['Sadapan ini didapat dengan Intel Malam Permainan, yang kamu kumpulkan dari permainan Malam Permainan, di tab Malam Permainan pada Kompetisi.'],
    sealedTrade: [
      'Orang dewasa bisa menjual sadapan yang belum dibuka di Pasar Gelap, per tingkat, dan memasukkannya ke pertukaran.',
      'Sadapan yang kamu dapat dari pertukaran tetap tersegel selama 7 hari: belum bisa dibuka, ditukar, atau dijual.',
      'Sadapan dari kode, hadiah, atau sadapan sambutan tetap di akun, begitu juga isinya.',
    ],
  },
}

export default id
