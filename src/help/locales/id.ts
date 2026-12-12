import type { HelpText } from '../types'

/** Indonesian (id): everyday "kamu" like the app, sentence case; the app's words (warga, mata-mata, room, host, Main online, Cari permainan, Aksi, Tebak, Brankas, Pasar Gelap, Temuan Langka, sadapan, Intel). */
// help-new-1117 (2026-11-17, against app int/u62-15-prep): #question-rounds, #game-night-weekly, #game-night-rewards, #game-night-intercepts, #practice-members, #membership-switch, #two-memberships, #sign-up-email; agent translation, unreviewed.
const id: HelpText = {
  title: 'Bantuan & FAQ',
  lede: 'Jawaban singkat soal cara main SpySocial, akunmu, hadiah, dan keanggotaan.',
  search: 'Cari bantuan',
  searchHint: 'Coba “voting” atau “tukar”',
  clear: 'Hapus',
  results: (n) => `${n} jawaban`,
  noResults: (q) => `Tidak ada yang cocok dengan “${q}”. Coba kata yang lebih pendek, atau kirim email ke kami.`,
  topics: 'Topik',
  stillStuck: 'Masih bingung? Email ke',
  sections: (o) => [
    {
      id: 'start',
      title: 'Mulai main',
      items: [
        {
          id: 'what-is-spysocial',
          q: 'Apa itu SpySocial?',
          a: [
            'Game pesta tipu-tipuan sosial gratis untuk 3 sampai 21 pemain. Sebagian besar pemain adalah warga yang tahu sebuah rahasia. Satu atau beberapa mata-mata tidak tahu dan berusaha membaur. Temukan mata-matanya, atau kelabui semua orang kalau kamu mata-matanya.',
            'Ada dua game: <b>Spy Talk</b>, di mana semua orang bertanya dan menjawab soal lokasi rahasia, dan <b>Spy Sketch</b>, di mana semua orang bergiliran menggambar kata rahasia.',
          ],
        },
        {
          id: 'from-a-video',
          q: "Saya datang dari sebuah video. Apa itu SpySocial?",
          a: [
            "SpySocial adalah game pesta tipu-tipuan sosial gratis untuk 3 sampai 21 pemain, di iPhone dan Android. Unduh di App Store atau Google Play, buat akun, lalu main bersama teman di room privat atau online. Bermain di browser ditutup untuk sementara; browser untuk akunmu. Game dimainkan di aplikasi.",
          ],
        },
        {
          id: 'how-many-players',
          q: 'Berapa pemain yang dibutuhkan?',
          a: [
            'Room privat dimainkan oleh 3 sampai 21 pemain.',
            '<b>Main online</b> mendudukkanmu di meja berisi 4 atau 8 pemain.',
            'Host memilih jumlah mata-mata, mengikuti jumlah pemain di room: dengan 8 pemain, bisa sampai 3 mata-mata.',
          ],
        },
        {
          id: 'is-it-free',
          q: 'Apakah SpySocial gratis?',
          a: [
            'Ya. Kedua game, Main online, room privat, dan Malam Permainan gratis, tanpa iklan.',
            `Keanggotaan opsional membuka paket premium dan beberapa tampilan untuk agenmu. Tidak ada yang kamu beli yang membantumu menang.${o.purchases ? ' Untuk berlangganan, buka <b>Brankas</b>, lalu <b>Keanggotaan</b>, dan pilih di <b>Pilih keanggotaan</b>.' : ' Keanggotaan mulai dijual saat peluncuran resmi.'}`,
          ],
        },
        {
          id: 'start-a-game',
          q: 'Bagaimana cara mulai main?',
          a: [
            '<b>Dengan teman:</b> ketuk <b>Room privat</b>, lalu <b>Buat room</b>, dan bagikan kode room, kode QR, atau link undangan. Butuh minimal 3 pemain.',
            '<b>Dengan siapa saja:</b> ketuk <b>Main online</b>, lalu <b>Cari permainan</b>.',
            o.practiceMembers ? "<b>Baru pertama kali?</b> <b>Cara bermain</b> di Beranda punya tutorial gratis beberapa menit untuk tiap game, lalu permainan latihan melawan agen AI untuk anggota. Glosariumnya juga ada di sana." : "<b>Baru pertama kali?</b> <b>Cara bermain</b> di Beranda punya tutorial beberapa menit untuk tiap game, lalu permainan latihan melawan agen AI. Glosariumnya juga ada di sana.",
          ],
        },
      ],
    },
    {
      id: 'how-to-play',
      title: 'Cara bermain',
      items: [
        {
          id: 'roles',
          q: 'Apa tugas warga dan mata-mata?',
          a: [
            '<b>Warga</b> melihat rahasianya: lokasi di Spy Talk, kata di Spy Sketch. Semua warga mendapat yang sama. Tunjukkan kamu tahu tanpa membocorkannya.',
            '<b>Mata-mata</b> melihat MATA-MATA. Dengarkan, bersikaplah seolah kamu juga tahu, dan tebak rahasianya sebelum ketahuan.',
            'Di <b>Mafia</b>, para mata-mata saling tahu dan punya chat pribadi. Di <b>Klasik</b>, setiap mata-mata main sendiri. Dengan 1 mata-mata, keduanya sama saja.',
          ],
        },
        {
          id: 'spy-talk',
          q: 'Bagaimana Spy Talk dimainkan?',
          a: [
            'Pertama, pertanyaan: bergiliran, setiap pemain mengajukan satu pertanyaan ke pemain berikutnya dan menjawab satu.',
            'Lalu diskusi bebas: ngobrol, kejar jawaban yang aneh, dan mulai voting.',
            'Bingung mau tanya apa? Kartu petunjuk di bawah layar punya satu pertanyaan. Menanyakan nama lokasi atau huruf pertamanya itu curang.',
          ],
        },
        ...(o.questionRounds
          ? [
            {
              id: 'question-rounds',
              q: 'Apa itu Ronde Pertanyaan?',
              a: [
                'Sebagian meja Spy Talk memainkan 2 ronde pertanyaan, bukan 1: room privat yang host-nya memilih 2 di <b>Aturan</b> room, dan Malam Permainan yang memakainya. Main online selalu 1 ronde.',
                'Di ronde 1, semua orang mengajukan satu pertanyaan dan menjawab satu. Begitu jawaban terakhir masuk, ronde 2 dimulai, terbalik: kamu ditanya oleh pemain yang tadi kamu tanyai. Di atas layar tertulis “Ronde 2”.',
                'Lalu diskusi, dengan waktu seperti biasa. Dua ronde memberi warga dua kali lebih banyak jawaban untuk diperiksa, dan mata-mata dua kali lebih banyak peluang untuk keceplosan.',
              ],
            },
            ]
          : []),
        {
          id: 'talk-out-loud',
          q: "Apa itu Tanya jawab lisan?",
          a: [
            "Aturan Spy Talk untuk yang main di satu ruangan atau lewat panggilan suara. Host menyalakannya di <b>Aturan</b> room; room baru mulai dengan aturan ini mati. Hanya di room privat dan Malam Permainan yang menyalakannya.",
            "Selama fase Pertanyaan, tak ada yang mengetik atau memakai mikrofon: penanya mengucapkan pertanyaannya lalu mengetuk <b>Selesai</b>, kemudian penjawab mengucapkan jawabannya dan mengetuk <b>Selesai</b>.",
            "Tak ada yang tertulis, jadi catatan tidak menyimpan riwayat pertanyaan.",
            "Sebaiknya biarkan mati, bahkan di satu meja: ketuk mikrofon lalu bertanyalah dengan lantang. Semua orang mendengarmu, dan aplikasi mengubah ucapanmu menjadi teks yang dilihat semua pemain di riwayat pertanyaan.",
            "Semua orang di room perlu aplikasi versi terbaru. Kalau ada yang masih versi lama, aturan ini tampil nonaktif sampai orang itu memperbarui aplikasinya.",
          ],
        },
        {
          id: 'spy-sketch',
          q: 'Bagaimana Spy Sketch dimainkan?',
          a: [
            'Pemain bergiliran menggambar di satu papan tulis bersama. Warga memberi petunjuk tanpa menggambar katanya terang-terangan. Mata-mata menambahkan sesuatu yang samar yang bisa cocok.',
            'Setelah semua dapat giliran, voting dan tebakan mata-mata terbuka. Ronde berlanjut sampai permainan selesai.',
            'Gambar di Spy Sketch tidak dibacakan, jadi pembaca layar (VoiceOver, TalkBack) tidak bisa mengikuti gambarnya.',
            "Garismu dimulai tepat di bawah jarimu. Kalau ingin melihat dulu di mana garis akan dimulai, aktifkan <b>Mode presisi</b> di <b>Pengaturan</b>, di bagian Menggambar, atau di papan: sebuah pensil muncul di atas jarimu, arahkan lalu gambar dari ujungnya (<b>Tahan diam</b> atau <b>Angkat lalu sentuh</b>).",
            ...(o.guestSaveBeforeBuy ? ["Papan gambarnya sendiri bisa dijangkau dengan pembaca layar: ia menyebut giliran siapa yang menggambar dan halamannya, dan di giliranmu cara menggambar (ketuk dua kali dan tahan, lalu geser)."] : []),
          ],
        },
        {
          id: 'drawings-checked',
          q: "Apakah gambar Spy Sketch diperiksa?",
          a: [
            "Ya, demi keamanan. Di meja Main online dan Malam Permainan, giliran menggambar yang selesai bisa diperiksa otomatis oleh OpenAI untuk mencari apa pun yang melanggar <rules>aturan komunitas</rules>.",
            "Pertama kali, aplikasi menampilkan <b>Gambar diperiksa</b>. Ketuk <b>Setuju</b> untuk main Spy Sketch online. Sebelum setuju, Spy Talk tetap bisa dimainkan.",
            o.drawingMinorPeer
              ? "Di room privat, gambar diperiksa kalau ada yang melaporkannya. Gambar juga bisa diperiksa otomatis selama ada orang selain si penggambar yang bisa melihatnya dan berusia di bawah 18 tahun atau belum memberi tahu umurnya. Gambar pemain yang mengaku berusia di bawah 18 tahun hanya mendapat pemeriksaan pertama yang dasar, dan hanya selama ada pemain lain di sana yang berusia di bawah 18 tahun atau belum memberi tahu umurnya; pemeriksaan kedua hanya berjalan kalau yang pertama menandainya."
              : "Di room privat, gambar diperiksa kalau ada yang melaporkannya. Gambar juga bisa diperiksa otomatis selama ada orang selain si penggambar yang bisa melihatnya dan berusia di bawah 18 tahun atau belum memberi tahu umurnya. Gambar pemain yang mengaku berusia di bawah 18 tahun hanya diperiksa kalau ada yang melaporkannya.",
            "OpenAI menerima gambar giliran itu dan kata ronde, tidak pernah nama atau pesanmu. Giliran yang melanggar aturan bisa dihapus dan bisa berujung peringatan, jeda, atau blokir. Setiap keputusan permanen ditinjau oleh manusia, dan kamu bisa mengajukan banding.",
            "Detail lengkap: <drawchecks>bagian Drawing Checks di Kebijakan Privasi</drawchecks>.",
          ],
        },
        {
          id: 'new-page',
          q: "Apa itu Halaman baru di Spy Sketch?",
          a: [
            "Jeda menggambar menghentikan permainan sampai 20 detik: amati gambarnya, chat, dan cek catatanmu. Semua yang masih bermain memilih <b>Simpan halaman ini</b> atau <b>Halaman baru</b>. Jeda selesai lebih cepat kalau semua sudah memilih.",
            "Halaman tetap dipakai hanya jika lebih dari separuh pemain yang masih bermain memilih menyimpannya. Seri, atau tidak ada yang memilih, berarti halaman kosong. Halaman sebelumnya tetap bisa dilihat.",
            "<b>Main online:</b> paling banyak satu halaman tambahan. Jeda datang setiap 2 ronde di meja 4 pemain, dan setelah setiap ronde di meja 8 pemain. Kalau meja menyimpan halamannya, jeda berikutnya datang setelah jumlah ronde yang sama.",
            "<b>Room privat dan Malam Permainan:</b> host (atau pengaturan malam itu) memilih <b>Halaman baru</b> di aturan: Mati, 2, 3, atau 4 halaman, atau Tanpa batas. Room baru mulai dengan 2, sesuai saran kami. Jeda datang saat lembar penuh.",
            "Tidak ada jeda yang dimulai pada 45 detik terakhir permainan.",
          ],
        },
        {
          id: 'voting',
          q: 'Bagaimana voting bekerja?',
          a: [
            'Buka <b>Aksi</b> dan ketuk <b>Voting</b>. Semua memilih satu pemain atau <b>Tidak memilih</b>, lalu konfirmasi. Pilihan yang sudah dikonfirmasi tidak bisa diubah.',
            '<b>Mayoritas:</b> seorang pemain gugur hanya kalau dipilih lebih dari separuh pemain yang masih bermain.',
            '<b>Suara terbanyak:</b> cukup dapat suara paling banyak, asalkan lebih banyak dari yang tidak memilih dan yang tidak memberi suara.',
            'Seri di posisi pertama tidak menggugurkan siapa pun, dan selalu butuh minimal 2 suara.',
            'Di meja Main online, setiap pemain bisa memulai satu voting dan menyebut siapa yang dituduh. Kalau voting menangkap mata-mata, semua yang sudah memakai jatahnya mendapatkannya kembali.',
            'Di meja 8 pemain, pemain dengan suara terbanyak gugur, sampai tersisa 4 pemain; lalu kembali ke suara mayoritas. Yang tidak memberi suara dihitung tidak memilih.',
            'Di hasil voting, pita hitam menunjukkan siapa yang memulai voting: “Dimulai oleh …”. Voting terakhir menampilkan pita merah <b>Voting terakhir</b> sebagai gantinya.',
          ],
        },
        {
          id: 'spy-guess',
          q: 'Bagaimana mata-mata menebak?',
          a: [
            'Mata-mata membuka <b>Aksi</b> dan mengetuk <b>Tebak</b>, lalu punya 60 detik untuk memilih rahasianya dari daftar sekitar 30 pilihan.',
            'Tebakan benar membuat semua mata-mata menang. Tebakan salah, atau waktu habis, membuat mata-mata itu gugur. Kalau dia yang terakhir, warga menang.',
            'Semua orang melihat siapa yang menebak, jadi kamu ketahuan.',
            "Kamu menebak sendiri: chat-mu ditutup sampai kamu mengonfirmasi.",
            'Kalau <b>Satu Tembakan</b> aktif (room privat dan Malam Permainan yang mengaktifkannya), tim mata-mata hanya punya satu tebakan: salah sekali, seluruh tim kalah.',
          ],
        },
        {
          id: 'winning',
          q: 'Bagaimana tiap pihak menang?',
          a: [
            '<b>Warga</b> menang dengan menggugurkan semua mata-mata lewat voting, atau saat mata-mata terakhir salah menebak.',
            '<b>Mata-mata</b> menang dengan tebakan benar, saat waktu permainan habis, atau saat voting menyisakan mata-mata sebanyak warga.',
            'Keluar dihitung seperti tersingkir lewat voting: jika mata-mata terakhir keluar, warga menang; jika terlalu banyak warga keluar, mata-mata menang. Jika itu terjadi sebelum pertanyaan selesai (di Spy Sketch, pada ronde pertama), permainan menampilkan “Tidak ada hasil” dan tidak dihitung.',
            "<b>Voting terakhir:</b> kalau tersisa tepat satu mata-mata, semua memilih sekali lagi saat waktu habis, saat tak ada lagi yang punya jatah voting, atau saat kesempatan terakhir untuk memulai voting sudah lewat. Tangkap mata-matanya, warga menang. Ini aktif di Main online dan jadi pengaturan di room privat. Meja Main online atau Malam Permainan juga bisa memainkannya saat tersisa dua mata-mata: tangkap salah satunya, warga menang.",
            "Hasil voting terakhir terbuka di bawah pita merah <b>Voting terakhir</b> beserta alasannya: “Waktu sudah bicara”, “Jatah voting sudah habis”, atau “Kesempatan terakhir sudah lewat”.",
            "<b>Informan</b> (Spy Talk dan Spy Sketch, room privat dan Malam Permainan yang mengaktifkannya, dengan minimal 2 mata-mata dan 6 pemain): kartu satu warga bertuliskan <b>Kamu tahu: Nama adalah mata-mata</b>, dengan satu mata-mata disebut, meski jumlahnya lebih. Kartu warga lain ikut menghitung informan, seperti “2 mata-mata · 1 informan”. Saat warga menang lewat voting atau tebakan salah mata-mata terakhir, para mata-mata, termasuk yang tertangkap, punya 30 detik untuk menyebut informannya dan mencuri kemenangan. Tidak berlaku setelah tebakan meleset dengan <b>Satu Tembakan</b>, atau saat mata-mata terakhir keluar.",
          ],
        },
        {
          id: 'special-rules',
          q: "Aturan khusus apa saja yang bisa dipakai room privat atau Malam Permainan?",
          a: [
            "<b>Jatah voting:</b> tiap pemain bisa memulai 1, 2, atau 3 voting per permainan, atau tanpa batas (room baru mulai di 1). Saat voting menangkap mata-mata, semua yang sudah memakai jatahnya mendapat satu kembali.",
            "Kalau tak ada pemain tersisa yang masih punya jatah, jam permainan melompat ke 5 detik terakhir. Kalau sisa jatah tidak lebih banyak dari mata-mata yang tersisa, ada kesempatan terakhir 15 detik untuk memulai voting. Kalau tak ada yang memulai voting tepat waktu, voting terakhir menyusul jika aktif (lihat cara tiap pihak menang, di atas); kalau tidak, mata-mata menang.",
            "<b>Jejak Kertas:</b> saat mata-mata tersingkir lewat voting, semua melihat pilihan voting-nya sepanjang permainan. Kalau peran tidak dibuka saat tersingkir, jejaknya menunggu sampai permainan selesai.",
            "<b>Satu Tembakan</b> dan <b>Informan</b>: lihat di atas, di tebakan mata-mata dan cara tiap pihak menang.",
            "<b>Tanya jawab lisan</b> punya jawabannya sendiri di atas. Di aplikasi, <b>Cara bermain</b> › <b>Fitur & Pengaturan</b> punya demo singkat untuk tiap aturan.",
          ],
        },
      ],
    },
    {
      id: 'ways-to-play',
      title: 'Pilihan bermain',
      items: [
        {
          id: 'play-online',
          q: 'Apa itu Main online?',
          a: [
            '<b>Cari permainan</b> mendudukkanmu di meja berisi 4 atau 8 pemain lain. Semua meja memakai aturan standar yang sama, tanpa host.',
            'Pemain yang tidak kamu kenal melihat warna Agen-mu, seperti Agen Toska, bukan namamu.',
            'Kamu butuh akun tersimpan (email terkonfirmasi, atau masuk dengan Apple atau Google) dan berusia minimal 13 tahun.',
            'Keluar dari permainan setelah peran dibagikan berarti jeda singkat dari Main online.',
            ...(o.guestSaveBeforeBuy ? ["Kalau permainan ditemukan untukmu saat SpySocial berjalan di latar belakang dan kamu melewatkannya, yang pertama hanya peringatan, tanpa jeda dari Main online. Biarkan aplikasi tetap terbuka saat mencari."] : []),
            ...(o.u6152 ? ["Anggota bisa menyalakan <b>Khusus anggota</b> untuk main hanya dengan anggota lain. Lebih sedikit pemain yang mencari dengan cara ini, jadi menemukan permainan bisa sedikit lebih lama. Tombol (i) di sebelahnya menjelaskan lebih lanjut, dengan <b>Lihat Keanggotaan</b> untuk yang belum punya keanggotaan."] : []),
          ],
        },
        {
          id: 'private-rooms',
          q: 'Bagaimana room privat bekerja?',
          a: [
            'Room yang dibuat pemain bersifat privat, untuk orang yang kamu kenal. Teman masuk dengan kode room, kode QR, atau link undangan. Tamu tanpa akun juga bisa masuk.',
            'Host mengatur aturannya: game, mata-mata, waktu, voting, dan paket. Pemain maksimal sampai 21, dan <b>Kunci room</b> mencegah pemain baru masuk.',
            'Paket gratis terbuka untuk semua orang. Di room privat, keanggotaan host membuka semua paket premium untuk seisi room, jadi yang lain tidak perlu keanggotaan. Keanggotaan pemain lain tidak menambah paket di sana. Di meja Main online, paket premium ikut dimainkan kalau ada satu pemain di meja itu yang jadi anggota.',
          ],
        },
        {
          id: 'game-night',
          q: 'Apa itu Malam Permainan?',
          a: [
            o.launch ? "Permainan online yang kami adakan, di malam yang kami umumkan di aplikasi, biasanya Jumat pukul 20.00–21.00 dan Sabtu pukul 14.00–15.00 waktu bagian timur AS. Di Beranda, buka <b>Kompetisi</b>, lalu tab <b>Malam Permainan</b>, dan ketuk <b>Main Sekarang</b>." : 'Permainan online yang kami adakan, di malam yang kami umumkan di aplikasi, biasanya Jumat pukul 20.00–21.00 dan Sabtu pukul 14.00–15.00 waktu bagian timur AS. Ketuk <b>Main Sekarang</b> di kartu Malam Permainan di Beranda.',
            "Malam Permainan butuh akun tersimpan: tamu menyimpan akunnya dulu.",
            o.gnRewards
              ? 'Setiap malam punya paket dan pengaturannya sendiri: tombol (i) di samping malam itu menampilkannya. Tombol <b>Hadiah</b> di kartunya menampilkan apa yang bisa kamu dapat: Intel Malam Permainan dan gelar ★.'
              : o.gnRewardsRules
                ? 'Setiap malam punya paket dan pengaturannya sendiri: tombol (i) di samping malam itu menampilkannya.'
                : 'Setiap malam punya paket, pengaturan, dan gelarnya sendiri. Tombol (i) di samping malam itu menampilkan paket dan pengaturannya, dan tombol <b>Hadiah</b> di kartunya menampilkan gelarnya.',
            'Gratis, dan tidak ada yang kamu beli yang memperbesar peluangmu. Aturan lengkapnya: <gnr>aturan Malam Permainan</gnr>.',
          ],
        },
        ...(o.launch
          ? [
            {
              id: 'compete',
              q: "Apa itu Kompetisi?",
              a: [
                "<b>Kompetisi</b> adalah kartu di Beranda dengan tiga tab: <b>Malam Permainan</b>, <b>Ranked</b>, dan <b>Turnamen</b>.",
                "Saat ini hanya tab Malam Permainan yang dipakai. Ranked dan Turnamen hadir nanti dan bertanda “Segera”.",
                "Di <b>Kompetisi</b>, tab <b>Ranked</b> dan <b>Turnamen</b> menampilkan kartu <b>Sementara itu, Malam Permainan</b>. Seluruh kartu adalah satu tombol: ketuk untuk membuka tab Malam Permainan.",
              ],
            },
            ]
          : []),
        ...(o.gnWeekly
          ? [
            {
              id: 'game-night-weekly',
              q: 'Kapan Malam Permainan diadakan?',
              a: [
                'Seminggu sekali: hari Jumat, biasanya pukul 20.00–21.00, lalu Malam Permainan yang sama dimainkan lagi hari Sabtu pukul 14.00–15.00, waktu bagian timur AS.',
                'Datang di salah satu malam, atau main di keduanya.',
                o.launch ? "Kami mengumumkan setiap malam di aplikasi, di Beranda, di Kompetisi, tab Malam Permainan." : 'Kami mengumumkan setiap malam di aplikasi, di kartu Malam Permainan di Beranda.',
              ],
            },
            ]
          : []),
        ...(o.gnRewards
          ? [
            {
              id: 'game-night-rewards',
              q: 'Apa yang kudapat di Malam Permainan?',
              a: [
                o.gnTiers4 ? `<b>Intel Malam Permainan</b> untuk setiap permainan yang kamu menangkan: 500, tetapi hanya jika kamu memainkan setidaknya separuh gilirannya sendiri. Kalah, atau permainan tanpa pemenang, memberi 0. Layar akhir menampilkan yang kamu dapat.` : '<b>Intel Malam Permainan</b> untuk setiap permainan yang kamu selesaikan: 500 untuk menang, 200 untuk kalah, 0 jika permainan berakhir tanpa pemenang. Layar akhir menampilkan yang kamu dapat.',
                "Tidak ada Intel Malam Permainan kalau kamu keluar sebelum selesai, dikeluarkan dari meja, atau tidak ikut bermain, kalau permainan dimulai setelah Malam Permainan ditutup (permainan yang dimulai tepat waktu dan selesai setelahnya tetap dibayar), kalau pemeriksaan permainan adil kami menandai permainan itu, atau di meja dengan spybot. Permainan yang berakhir lebih awal karena ada yang kabur tidak memberi apa-apa ke siapa pun.",
                '<b>Gelar ★</b> yang terus bertambah: <b>★ Operatif</b> untuk setiap permainan Malam Permainan yang kamu selesaikan, <b>★ Pahlawan Lokal</b> untuk setiap kemenangan sebagai warga, <b>★ Mata-Mata Ulung</b> untuk setiap kemenangan sebagai mata-mata, dan <b>★ Agen Ganda</b> untuk setiap malam kamu menang di kedua pihak. Pakai gelarnya dengan angkanya, misalnya ★ Operatif ×12.',
                ...(o.gnTiers4 ? [`Sebuah game dihitung untuk gelar ★ hanya jika kamu memainkan setidaknya separuh gilirannya sendiri. ★ Operative tetap menghitung kekalahan atau seri yang kamu mainkan.`] : []),
                'Intel Malam Permainan dan gelar ★ hanya milikmu: tidak bisa ditukar, dan keanggotaan tidak menambahkan apa pun. Pakai Intel-nya untuk sadapan Malam Permainan.',
                ...(o.launch
                  ? []
                  : o.resetDone ? ["Gelar dari Malam Permainan beta sudah diubah jadi hitungan di gelar-gelar ini. Saat reset, Intel Malam Permainan yang kamu dapat sudah kembali utuh, meski sudah kamu pakai, dan gelar ★-mu tetap ada. Sadapan Malam Permainan dan item-nya sudah di-reset seperti yang lain."] : ['Gelar dari Malam Permainan beta sudah diubah jadi hitungan di gelar-gelar ini. Saat reset sebelum peluncuran, Intel Malam Permainan yang kamu dapat kembali utuh, meski sudah kamu pakai, dan gelar ★-mu tetap ada. Sadapan Malam Permainan dan item-nya di-reset seperti yang lain.']),
                "Di tab <b>Malam Permainan</b>, <b>Cara Kerja Intel Malam Permainan</b> menjelaskan cara mendapat dan memakai Intel.",
              ],
            },
            ]
          : []),
        {
          id: 'practice-game',
          q: "Apa itu tutorial dan permainan latihan?",
          a: [
            "Di <b>Cara bermain</b>, pilih Spy Talk atau Spy Sketch. <b>Langkah 1, Tutorial:</b> permainan berpemandu beberapa menit melawan agen AI. Mainkan sebagai warga atau mata-mata: lulus salah satunya sudah cukup.",
            o.practiceMembers ? "<b>Langkah 2, Permainan latihan</b> (khusus anggota): permainan penuh 5 sampai 9 menit melawan agen AI, dinilai A sampai F. Terbuka setelah kamu lulus tutorial game itu, dan kamu bisa melanjutkan dari tempat terakhir." : "<b>Langkah 2, Permainan latihan:</b> permainan penuh 5 sampai 9 menit melawan agen AI, dinilai A sampai F. Terbuka setelah kamu lulus tutorial game itu, dan kamu bisa melanjutkan dari tempat terakhir.",
            'Setiap langkah tutorial atau permainan latihan punya kartu pelatih yang menjelaskan apa yang harus dilakukan. Setelah tombol utamanya diketuk, kontrol yang perlu dipakai tetap menyala sampai dipakai, dan kamu bisa keluar dari kartu mana pun.',
            "Tiap game punya empat: sebagai warga atau mata-mata, di meja 4 atau 8 pemain. Nilai A di kedelapannya memberimu gelar <b>Nilai Sempurna</b> (khusus akun tersimpan).",
            "Tutorial tiap game harus dilulusi sebelum kamu bisa memainkan game itu online, dengan akun tersimpan (nilai A–D mana pun lulus). Permainan latihan tidak diperlukan. Malam Permainan tidak pernah memintanya.",
          ],
        },
        ...(o.practiceMembers
          ? [
            {
              id: 'practice-members',
              q: 'Siapa yang bisa main permainan latihan?',
              a: [
                'Permainan latihan termasuk dalam setiap keanggotaan. Permainan yang tersimpan bisa dilanjutkan kapan saja.',
                ...(o.practiceAi
                  ? ['Anggota mendapat nilai huruf di setiap permainan dan, kalau kamu berusia 16 tahun ke atas dan mengetuk <b>Coba</b> saat aplikasi bertanya, masukan AI opsional untuk kalimatmu saat bermain; untuk yang lain, ponsel yang menilai. Untuk berhenti, matikan <b>Nilai kalimat latihanku dengan AI</b> di Pengaturan. Baris yang hanya membalikkan pertanyaan (“Kamu sendiri bagaimana?”) bukan jawaban, jadi nilainya rendah.']
                  : []),
                'Tutorial tetap gratis untuk semua orang. Kamu harus lulus tutorial sebuah game (nilai A–D mana pun) sebelum bisa memainkannya online.',
                'Tanpa keanggotaan, <b>Permainan latihan</b> di kartu terakhir tutorial berwarna abu-abu dan bertuliskan «Permainan latihan khusus anggota». Tutorial tetap dihitung. Baris di bawahnya adalah tautan ke <b>Keanggotaan</b>.',
                'Nilai dari ponsel sendiri, saat umpan balik AI mati, memperlakukan kalimat yang hanya membalikkan pertanyaan dengan cara yang sama.',
              ],
            },
            ]
          : []),
        {
          id: 'browser-play',
          q: "Bisakah saya main SpySocial di komputer?",
          a: [
            "Kamu bisa masuk di play.spysocial.app dengan akun SpySocial-mu. Di sana kamu melihat agenmu, Brankasmu, Pasar Gelap, dan pertukaranmu.",
            o.browserPlay ? "Ruangan, Main Online, dan Malam Permainan juga berjalan di browser." : o.webPlayClosed ? "Bermain di browser sudah ditutup. Browser dipakai untuk akunmu: Brankas, profil, dan pengaturanmu. Permainan dimainkan di aplikasi." : "Bermain di browser di play.spysocial.app terbuka untuk semua orang sampai Senin, 7 Desember pukul 00.00 ET. Setelah itu hanya terbuka untuk penguji dan kreator yang kami undang, lalu dibuka untuk semua orang nanti, bersama versi PC; kami akan mengumumkannya.",
            "Belum punya akun? Kamu bisa membuatnya di situs ini atau di aplikasi. Untuk sekarang, permainan dimainkan di aplikasi.",
          ],
        },
        {
          id: 'web-trading',
          q: "Bisakah saya bertukar atau memakai Pasar Gelap di web?",
          a: [
            "Bisa: orang dewasa yang boleh bertukar dapat memakai pertukaran dan Pasar Gelap di browser atau di aplikasi, dengan akun dan aturan yang sama. Pemain di bawah 18 tahun hanya boleh melihat, tidak boleh membeli atau menjual.",
          ],
        },
        ...(o.autoTranslation ? [
          {
            id: 'report-translation',
            q: "Terjemahannya salah. Bagaimana melaporkannya?",
            a: [
              "Di bawah pesan yang diterjemahkan, ketuk <b>Lihat aslinya</b> untuk membaca tulisan pemain. Terjemahan otomatis dan bisa salah pada slang atau candaan.",
              "Tidak ada tombol lapor untuk terjemahan: <b>Laporkan</b> dipakai untuk pelanggaran aturan. Untuk memberi tahu kami soal terjemahan yang buruk, kirim email ke <email/> dengan tangkapan layar pesannya dan kedua bahasanya.",
            ],
          },
        ] : []),
        {
          id: 'languages',
          q: 'Bisakah main dengan orang yang bicara bahasa lain?',
          a: [
            'SpySocial tersedia dalam 10 bahasa: Inggris, Spanyol, Rusia, Mandarin Sederhana, Hindi, Arab, Prancis, Bengali, Portugis Brasil, dan Indonesia.',
            ...(o.onePool
              ? [
                  'Setiap orang melihat permainan dalam bahasanya sendiri, termasuk rahasia dan petunjuknya, jadi satu meja bisa campur bahasa.',
                  o.autoTranslation
                    ? 'Untuk member, pesan dalam bahasa lain diterjemahkan ke bahasamu otomatis. Untuk menerjemahkan hanya saat diketuk, matikan <b>Terjemahkan pesan otomatis</b> di Pengaturan.'
                    : 'Ketuk <b>Terjemahkan</b> pada pesan untuk membacanya dalam bahasamu.',
                ]
              : ['Di room privat, host memilih bahasa permainan untuk rahasia dan petunjuk.', ...(o.autoTranslation ? ['Untuk member, pesan dalam bahasa lain diterjemahkan ke bahasamu otomatis. Untuk menerjemahkan hanya saat diketuk, matikan <b>Terjemahkan pesan otomatis</b> di Pengaturan.'] : [])]),
            ...(o.autoTranslation ? ['Terjemahan chat gratis untuk semua: dikerjakan penerjemah bawaan ponselmu, dan pesannya ditandai <b>Diterjemahkan oleh ponselmu</b>. Member mendapat terjemahan AI yang lebih pintar dan paham permainannya.'] : []),
            ...(o.autoTranslation ? ["Di bawah pesan yang diterjemahkan, ketuk <b>Lihat aslinya</b> untuk membacanya seperti aslinya."] : []),
            ...(o.u6153 ? ["Saat kamu mengganti bahasa di <b>Pengaturan</b>, aplikasi menampilkan indikator memuat sampai beralih ke bahasa baru."] : []),
          ],
        },
      ],
    },
    ...(o.webOpen
      ? [
          {
            id: 'browser',
            title: "Main di browser",
            items: [
              {
                id: 'browser-play',
                q: "Bisakah saya main SpySocial di browser?",
                a: [
                  "Bisa. Buka play.spysocial.app di komputer, tablet, atau ponsel. Tidak ada yang perlu diunduh.",
                  "Pakai Chrome, Edge, Firefox, atau Safari versi terbaru (Safari 16.4 atau lebih baru). Browser versi lama akan memberitahumu: perbarui atau coba browser lain.",
                  "Permainan dan akunnya sama dengan yang di aplikasi, jadi teman di ponsel dan teman di browser bisa main di satu room.",
                ],
              },
              {
                id: 'browser-start',
                q: "Bagaimana cara mulai main di browser?",
                a: [
                  "<b>Langsung:</b> ketuk <b>Lanjut sebagai tamu</b>. Tamu bisa ikut tutorial dan main di room privat.",
                  "<b>Sudah punya akun?</b> Ketuk <b>Masuk</b> dan masuk seperti di aplikasi. Agen, Brankas, dan temanmu ikut bersamamu.",
                  "<b>Dengan teman:</b> ketuk <b>Room privat</b>, lalu <b>Buat room</b>, dan bagikan kode room atau link undangan.",
                  o.webPublic
                    ? "<b>Dengan siapa saja:</b> ketuk <b>Main online</b>, lalu <b>Cari permainan</b>. Main online dan Malam Permainan butuh akun tersimpan."
                    : "Untuk sekarang, browser punya room privat. <b>Main online</b> dan <b>Malam Permainan</b> akan hadir di browser nanti; sampai saat itu, mainkan di aplikasi.",
                ],
              },
              {
                id: 'safari-guest',
                q: "Bagaimana agar akun tamu saya tidak hilang di iPhone atau Safari?",
                a: [
                  "Safari menghapus data situs jika kamu tidak membukanya selama 7 hari. Tamu hanya ada di data itu, jadi setelah 7 hari tidak dibuka, akun tamu hilang selamanya.",
                  "<b>Cara aman: simpan akunmu.</b> Buka halaman Akun, atau ketuk <b>Simpan akunmu</b> di Beranda, lalu tambahkan email, Apple, atau Google. Setelah itu kamu bisa masuk lagi di ponsel atau browser mana pun.",
                  "<b>Atau main dari Layar Utama</b> (lihat jawaban berikutnya). Safari tidak menghapus aplikasi Layar Utama setelah 7 hari. Tapi di iPhone dan iPad, aplikasi itu punya penyimpanan sendiri: tamu dari tab Safari tidak ikut pindah. Simpan dulu tamu itu, atau mulai tamu baru di aplikasi Layar Utama.",
                ],
              },
              {
                id: 'home-screen',
                q: "Bagaimana cara menambahkan SpySocial ke Layar Utama?",
                a: [
                  "<b>iPhone atau iPad (Safari):</b> buka play.spysocial.app, ketuk <b>Bagikan</b> (kotak dengan panah; di iPhone yang lebih baru ada di menu <b>•••</b>), lalu <b>Tambah ke Layar Utama</b>, lalu <b>Tambah</b>.",
                  "<b>Android (Chrome):</b> buka play.spysocial.app, ketuk menu <b>⋮</b>, lalu <b>Instal dan buat pintasan</b>, lalu <b>Instal</b>.",
                  "<b>Komputer (Chrome atau Edge):</b> buka play.spysocial.app, klik ikon instal di ujung kanan bilah alamat, lalu <b>Instal</b>. Atau cari <b>Instal SpySocial</b> di menu browser.",
                  "Setelah itu SpySocial terbuka di jendelanya sendiri, dengan ikonnya sendiri, seperti aplikasi.",
                  "Di iPhone dan iPad, aplikasi Layar Utama punya penyimpanan sendiri, terpisah dari Safari. Masuk di sana, atau simpan dulu tamu Safari-mu.",
                ],
              },
              ...(o.browserTranslate
                ? [
                    {
                      id: 'browser-translate',
                      q: "Bisakah browser saya menerjemahkan chat?",
                      a: [
                        "Bisa, di Chrome di komputer dan di sebagian ponsel Android. Jika kamu bukan member, penerjemah bawaan Chrome menerjemahkan pesan pemain lain, ditandai <b>Diterjemahkan oleh browsermu</b>.",
                        "Saat pertama kali memakai tiap bahasa, ketuk <b>Terjemahkan chat di browser ini</b>: Chrome mengunduh bahasa itu sekali, gratis.",
                        "Penerjemahan terjadi di dalam browser, di perangkatmu. Tidak ada yang dikirim ke kami atau ke siapa pun untuk diterjemahkan.",
                        "Safari dan Firefox belum punya fitur ini. Di sana kamu akan melihat <b>Terjemahan gratis tidak tersedia di browser ini</b>.",
                        "Member mendapat terjemahan AI yang lebih pintar dan paham permainannya, di browser mana pun.",
                      ],
                    },
                  ]
                : []),
            ],
          },
        ]
      : []),
    {
      id: 'in-game',
      title: 'Saat bermain',
      items: [
        ...(o.roleReveal
          ? [
            {
              id: 'role-reveal',
              q: "Bagaimana cara kerja pengungkapan peran?",
              a: [
                "Permainan online punya pengungkapan peran: Main online, Malam Permainan, dan room privat yang host-nya memilih <b>Online</b>. Ketuk kartumu: lampu padam dan lampu sorot menunjukkan peranmu.",
                "<b>Warga</b> melihat rahasianya dan berapa mata-mata di antara mereka: di Spy Talk lokasinya beserta gambarnya (setiap lokasi di paket kami punya gambar); di Spy Sketch hanya katanya.",
                "<b>Mata-mata</b> mendapat kartu gelap. Di Mafia, mata-mata lain muncul di sampingmu, lengkap dengan nama dan label merah MATA-MATA. Di Klasik, para mata-mata tidak saling kenal, jadi yang lain tampil sebagai <b>Tak dikenal</b>.",
                "Ketuk <b>Lanjutkan</b> kalau sudah siap. Permainan berlanjut setelah semua orang mengetuk “Lanjutkan”, atau saat waktunya habis.",
                "Kartumu tetap di bawah layar sepanjang permainan dengan tampilan yang sama: kartu warga tetap menampilkan gambar lokasi, dan kartu mata-mata di Mafia menuliskan nama mata-mata lain dengan warna merah.",
                "Di Mafia dengan lebih dari satu mata-mata, ketuk <b>SALURAN MATA-MATA</b> untuk chat diam-diam dengan mata-mata lain (saluran ini ditutup selama ada mata-mata yang menebak rahasianya): di kartumu sebelum permainan mulai, lalu di bilah atas, atau di samping chat saat voting. Cukup sekali ketuk; angka menunjukkan pesan baru, dan pesan dari mata-mata lain muncul dengan “… mencoba menghubungimu”.",
                "Label merah tetap ada di foto mata-mata lain sepanjang permainan. Warga tidak pernah melihat label, tombol, maupun chat-nya.",
                "Sedang di panggilan suara? Nyalakan <b>Suara sama untuk semua peran</b> (Pengaturan, Suara & musik) supaya mikrofonmu tidak menangkap suara pengungkapan mata-mata. Aplikasi hanya menanyakannya (<b>Main sambil teleponan?</b>) di room privat yang memilih <b>Online</b>.",
                "Semua kartu peran yang tertutup punya bagian belakang yang sama: kartu remi biru tua dan emas. Tidak ada yang menunjukkan perannya.",
              ],
            },
            {
              id: 'poker-face',
              q: "Online atau Satu ruangan: apa itu Muka datar?",
              a: [
                "Saat host membuat room privat, aplikasi bertanya <b>Kalian main di mana?</b> Pilih <b>Online</b> kalau masing-masing di ponselnya, di mana saja, termasuk lewat panggilan suara: pengungkapan peran penuh dan chat mata-mata sekali ketuk. Pilih <b>Satu ruangan</b> kalau duduk di satu meja: ini menyalakan <b>Muka datar</b>.",
                "Dengan Muka datar, semua kartu peran terlihat sama: tanpa kartu mata-mata yang gelap, tanpa label merah MATA-MATA, dan tak ada yang menyala saat pesan mata-mata masuk. Mode Mafia tetap menulis nama mata-mata lain, dengan tulisan kecil. Mata-mata membuka chat dengan menahan kartunya (di komputer, dengan klik kanan). Saat voting, mereka menekan lama tombol chat.",
                "Alasannya: di satu meja, lirikan ke ponsel sebelah bisa membongkar perannya. Muka datar mencegah ketidaksengajaan, bukan kecurangan. Kekurangannya: mata-mata lain lebih sulit dikenali dan diajak chat.",
                "Host bisa mengubahnya di antara permainan lewat <b>Aturan</b> di lobi, dan pemain yang masuk melihat <b>“Muka datar” aktif</b>. Di Malam Permainan, pengaturannya ditentukan per malam. Main online tidak punya fitur ini.",
              ],
            },
            ]
          : []),
        {
          id: 'voice-chat',
          q: "Apakah ada chat suara? Untuk apa mikrofonnya?",
          a: [
            "SpySocial tidak punya chat suara: tak ada yang mendengarmu lewat aplikasi. Mikrofon mengubah ucapanmu menjadi teks, jadi kamu tak perlu mengetik.",
            "Ketuk mikrofon, bicara, lalu ketuk lagi untuk berhenti. Ini berfungsi di chat permainan, chat lobi, dan pertanyaan Spy Talk.",
            "Pengenalan suara di ponselmu (atau browsermu) yang mengerjakannya. Kami hanya menerima teksnya, tidak pernah audionya. Detail: <privacy>Kebijakan Privasi</privacy>.",
            "Untuk mengobrol sambil main, pakai panggilan suara terpisah, misalnya di Discord atau telepon.",
            ...(o.roleReveal ? ["Kalau main lewat panggilan suara, host memilih <b>Online</b> di <b>Kalian main di mana?</b>, dan semua bisa menyalakan <b>Suara sama untuk semua peran</b> (Pengaturan, Suara & musik) supaya tak ada mikrofon yang menangkap suara pengungkapan mata-mata."] : []),
            "Di room privat Spy Talk, <b>Tanya jawab lisan</b> membuat semua bisa bertanya dan menjawab secara lisan, tanpa mengetik.",
          ],
        },
        {
          id: 'wax-seal',
          q: 'Apa itu Segel Lilin?',
          a: [
            'Segel di kiri atas layar permainan menyimpan <b>Keluar</b> dan <b>Info</b>, terlipat supaya tidak ada yang keluar tanpa sengaja. <b>Chat</b> dan <b>Catatan</b> punya tombol sendiri di kanan atas, cukup sekali ketuk. Angka di Chat berarti ada pesan baru.',
            'Segel ini ada di setiap layar permainan: voting dan hasilnya, tebakan mata-mata, dan layar akhir.',
            'Di voting, tebakan mata-mata, dan layar akhir, <b>Info</b> menjelaskan layar yang sedang kamu buka.',
            'Permainan latihan juga punya segel, berisi <b>Akhiri</b> dan <b>Info</b> di voting, tebakan, dan layar akhir. Permainan menunggu selama Info terbuka.',
            'Ketuk foto pemain untuk bertanya padanya di chat. Geser pesan untuk membalasnya.',
            'Di komputer, arahkan kursor ke pesan lalu klik panah yang muncul di sampingnya. Tutorial bekerja sama.',
            'Berbohong dan menggertak itu bagian dari permainan. Menyebut rahasianya terang-terangan, bukan.',
          ],
        },
        {
          id: 'notes',
          q: 'Bagaimana catatan bekerja?',
          a: [
            'Tekan lama foto pemain untuk membuka catatanmu tentang dia.',
            '<b>Papan</b> memilah pemain ke Curiga, Belum tahu, dan Percaya. Di Spy Talk, <b>Riwayat</b> menampilkan pertanyaan dan jawaban tiap pemain.',
            'Mata-mata punya papan temuan sendiri: <b>Temuanku</b>, dengan Mungkin, Ya, dan Bukan.',
            'Catatanmu pribadi, tersimpan di ponselmu, dan terhapus setelah layar akhir.',
          ],
        },
        {
          id: 'leave-rejoin',
          q: 'Bisakah keluar lalu kembali ke permainan?',
          a: [
            'Tombol <b>Keluar</b> menawarkan <b>Pergi sebentar</b>, yang menjaga kursimu (kartu di Beranda punya tombol <b>Kembali</b>), atau <b>Keluar untuk seterusnya</b>: kamu tak bisa kembali ke permainan itu, dan jika permainan itu dihitung, itu kekalahan bagimu.',
            'Host bisa mengetuk <b>Akhiri permainan untuk semua</b>. Tidak ada yang menang.',
            'Di meja Main online, keluar setelah peran dibagikan berarti jeda singkat dari Main online.',
          ],
        },
      ],
    },
    {
      id: 'friends',
      title: 'Teman & grup',
      items: [
        {
          id: 'add-friends',
          q: 'Bagaimana cara menambah teman?',
          a: [
            "<b>Langsung:</b> tunjukkan <b>Kode Teman</b>-mu dan biarkan dia memindainya di SpySocial. Kode baru muncul tiap 5 menit dan hanya bisa dipindai sampai 3 kali, jadi tangkapan layar cepat tidak berlaku.",
            '<b>Dari permainan privat</b> yang kalian mainkan bersama dalam 24 jam terakhir.',
            '<b>Khusus dewasa:</b> dari meja publik, atau lewat username yang persis, kalau dia mengizinkan.',
            'Pertemanan berlaku dua arah. Kamu bisa menghapus atau memblokir teman kapan saja, dan dia tidak diberi tahu. Tidak ada pesan pribadi.',
          ],
        },
        {
          id: 'parties',
          q: 'Apa itu grup?',
          a: [
            'Seorang ketua dan teman-teman yang main bersama, sampai 21 orang. Perlu keanggotaan untuk memulainya. ' + (o.partyNoMember ? "Jika ketua pergi, peran ketua pindah ke orang yang punya keanggotaan." : "Jika ketua pergi, peran ketua lebih dulu pindah ke orang yang punya keanggotaan."),
            ...(o.partyLeaderLapse ? ['Jika keanggotaan ketua berakhir, grup dibubarkan untuk semua; peran ketua tidak pindah ke siapa pun. Permainan yang sedang berjalan tetap sampai selesai, lalu masing-masing mencari sendiri.'] : []),
            ...(o.partyNoMember ? ['Jika ketua pergi dan tidak ada yang tersisa yang punya keanggotaan, grup dibubarkan untuk semua.'] : []),
            'Di meja Main online dan Malam Permainan, grup mengisi paling banyak setengah meja, ditandai untuk semua: sampai 2 orang di meja berisi 4, sampai 4 orang di meja berisi 8.',
            'Anggota grup yang mencari sendiri juga dihitung: bersama-sama tak pernah lebih dari setengah meja.',
            'Agar duduk di satu meja, cari dari grup: <b>Main online</b> sendirian adalah pencarian sendiri. Setelah permainan Main online, <b>Kembali ke Grup</b> membawamu kembali ke grup.',
            'Keluar dari permainan sebelum selesai memberimu jeda biasa dari Main online, dan grupmu tidak bisa mencari meja sampai jeda itu berakhir. Selama kamu masih punya kursi di permainan, kamu tetap di grup meski ponselmu tertidur.',
            'Grup mana pun bisa membuka room privat bersama, dan grup yang terlalu besar untuk satu meja main di sana.',
            'Chat grup mengikuti aturan yang sama dengan semua chat. Untuk melaporkan pesan, tekan lama pesan itu.',
          ],
        },
        {
          id: 'privacy-friends',
          q: 'Siapa yang bisa melihat aku online, atau mengundangku?',
          a: [
            'Kamu yang menentukan di <b>Privasi & Teman</b>: siapa yang bisa menambahmu, apakah teman melihatmu online, dan siapa yang bisa mengundangmu ke room dan grup.',
            'Teman hanya melihat Online, Main online, Di room privat, atau Di Malam Permainan, bukan room yang mana. Tidak ada yang bisa melihat daftar temanmu.',
            'Orang dewasa bisa punya profil publik dan pengikut. Pemain di bawah 18 tahun tidak.',
          ],
        },
        ...(o.u6152
          ? [
              {
                id: 'showcase-items',
                q: "Apa yang terjadi kalau aku mengetuk item di Etalase?",
                a: [
                  "Ketuk item mana pun di <b>Etalase</b> pemain, milikmu atau milik orang lain, untuk membuka halaman item itu.",
                  "Di halaman item, <b>Lihat di Arsip</b> membuka halaman item Unik di situs kami, dan <b>Lihat di Pasar</b> membuka harga item lainnya.",
                ],
              },
            ]
          : []),
      ],
    },
    {
      id: 'trading',
      title: 'Tukar item',
      items: [
        {
          id: 'who-can-trade',
          q: 'Siapa yang bisa tukar, dan apa saja?',
          a: [
            'Kamu bertukar dengan teman, di aplikasi atau di play.spysocial.app saat sudah masuk. Kamu butuh akun berusia minimal 7 hari, email terkonfirmasi, dan 3 permainan yang dihitung (permainan selesai yang berlangsung minimal 2 menit dan masuk ke statistikmu, dengan minimal 2 akun tersimpan lain di ponsel lain).',
            "7 hari itu dihitung sejak akun disimpan: waktu sebagai tamu tidak dihitung.",
            ...(o.resetDone ? [] : ['Pertukaran nonaktif sampai reset pada Jumat, 4 Desember.']),
            ...(o.resetDone ? ["Penguji yang memainkan 3 permainan yang dihitung selama uji beta tidak perlu 3 lagi."] : ["Penguji yang memainkan 3 permainan yang dihitung selama uji beta tidak perlu 3 lagi setelah peluncuran."]),
            'Tiap pihak menawarkan sampai 10 item, dan keduanya mengonfirmasi sebelum pertukaran terjadi. Pertukaran besar meminta kode yang kami kirim lewat email.',
            ...(o.interceptsInTrades ? ['Orang dewasa juga bisa memasukkan sadapan yang belum dibuka ke pertukaran: pilih berapa dari tiap tingkat. Masing-masing dihitung sebagai satu dari 10 item.'] : []),
            'Yang kamu masukkan ke pertukaran yang masih terbuka disimpan untuknya: tidak bisa masuk ke pertukaran lain atau ke Pasar Gelap pada saat yang sama. Jika Intel dalam pertukaran terpakai sebelum pertukaran terjadi, muncul peringatan di sisi itu, dan pertukaran tidak bisa terjadi sampai jumlahnya diturunkan.',
            'Aplikasi menandai item yang bisa ditukar. Keanggotaan dan isinya, hadiah level, dan item dari game arkade tidak pernah bisa.' + (o.gnRewardsRules ? " Begitu juga yang berasal dari kode, atau yang kami atau staf kami berikan kepadamu: tetap di akunmu." : " Begitu juga yang berasal dari kode, atau yang kami atau staf kami berikan kepadamu, termasuk Pilihan Developer: tetap di akunmu.") + (o.launch ? " Intel tidak pernah terikat ke satu akun, dari mana pun asalnya." : ''),
            "Item dengan tanda hadiah berasal dari hadiah atau kode: tetap di akunmu.",
            'Intel hanya bisa ditukar antar orang dewasa.',
            'Membeli atau menjual item, Intel, atau akun dengan uang sungguhan melanggar aturan.',
          ],
        },
        // site-origin-faq-1202: an item copy's origin, the app's four names (uniqueOrigin.ts), behind LIVE.originFaq.
        ...(o.originFaq
          ? [
              {
                id: 'item-origin',
                q: "Apa arti asal sebuah item?",
                a: [
                  "Halaman item menunjukkan dari mana salinan itu berasal: <b>Disadap</b> (langsung dari sadapan, termasuk sadapan Malam Permainan), <b>Ditempa</b> (dibuat lewat Tukar Tambah), <b>Dianugerahkan</b> (hadiah, giveaway, kode, atau pemberian dari kami) atau <b>Diraih</b> (Malam Permainan, pencapaian, level, dan keanggotaan).",
                  "Item yang dianugerahkan tidak bisa ditukar: item ini diberikan untukmu dan tetap di akun ini. Item yang diraih tetap mengikuti aturan tukarnya sendiri.",
                  "Hanya item Unik yang Disadap punya angka kelima, yaitu <b>Efek Brankas</b>: satu dari sepuluh sentuhan halus di kartu dan halamannya.",
                  "Lihat bagaimana setiap item Unik dicetak di <archive>Arsip</archive>.",
                ],
              },
            ]
          : []),
        {
          id: 'trade-protection',
          q: 'Apa itu perlindungan 7 hari? Bisakah membatalkan pertukaran?',
          a: [
            'Yang kamu dapat dari pertukaran dilindungi selama 7 hari. Item bisa langsung dipakai, tapi belum bisa ditukar, dihancurkan, atau dipakai untuk Tukar tambah, dan Intel yang diterima belum bisa dipakai.',
            ...(o.r21 ? ["Di <b>Brankas</b>, item yang dilindungi diberi label <b>Terlindungi</b>. Ketuk labelnya untuk melihat sisa waktunya."] : []),
            ...(o.interceptsInTrades ? ['Sadapan belum dibuka yang kamu dapat tetap tersegel selama 7 hari itu: belum bisa dibuka, ditukar, atau dijual.'] : []),
            'Dalam 7 hari itu kamu bisa membatalkan pertukaranmu, sekali tiap 90 hari. Semua pertukaranmu yang masih dilindungi dibatalkan di kedua arah, dan pertukaranmu dijeda 30 hari.',
            "Pembatalan itu juga membatalkan pembelian dan penjualanmu di Temuan Langka yang masih dalam 3 hari perlindungannya.",
            'Setelah 7 hari, pertukaran bersifat final. Kami juga bisa membatalkan pertukaran karena pencurian akun atau penipuan.',
          ],
        },
        {
          id: 'trade-deleted-account',
          q: 'Bagaimana kalau seseorang menghapus akunnya setelah bertukar?',
          a: [
            'Kalau pemain lain menghapus akunnya dalam 7 hari, pertukaran dibatalkan: kamu mendapat kembali yang kamu berikan, dan yang kamu terima darinya diambil kembali.',
            'Kalau kamu menghapus akunmu dalam 7 hari, yang kamu terima kembali ke pemain yang memberikannya.',
          ],
        },
        {
          id: 'trading-under-18',
          q: 'Bisakah pemain di bawah 18 tahun bertukar?',
          a: [
            'Bisa, dengan batasan: hanya item dengan item, dan hanya dengan teman yang ditambahkan langsung dengan Kode Teman.',
            'Tanpa hadiah, tanpa Intel, tanpa sadapan yang belum dibuka, dan tidak bisa membeli atau menjual di Pasar Gelap.',
            'Di iPhone dan iPad, pemain di bawah 18 tahun belum bisa bertukar sampai ada versi aplikasi yang meminta izin orang tua lewat Apple.',
          ],
        },
        {
          id: 'trading-paused',
          q: 'Kenapa pertukaranku dijeda?',
          a: [
            'Pertukaran dijeda sebentar setelah email atau cara masuk berubah, setelah masuk dari perangkat baru, setelah kamu membatalkan pertukaranmu (30 hari), atau saat kamu menguncinya sendiri.',
            'Jeda karena perangkat baru berlangsung 24 jam; karena perubahan email atau cara masuk, 3 hari.',
            'Ini melindungi itemmu kalau ada orang lain yang masuk ke akunmu.',
            'Kami juga bisa menjeda pertukaran sebuah akun, untuk melindunginya atau selama kami memeriksa dugaan penipuan.',
            "Pemeriksaan permainan adil menjeda pertukaran dan Pasar Gelap selama berlangsung. Selama reputasimu Diblokir, tukar item, hadiah, dan Pasar Gelap tetap tertutup sampai reputasi pulih: lihat <b>Reputasi</b> di Pengaturan.",
            'Jeda apa pun ini, termasuk kuncianmu sendiri, langsung menutup penawaran dan item yang kamu pasang di Pasar Gelap. Begitu juga blokir, penangguhan, atau pemeriksaan permainan adil. Item kembali kepadamu, Intel dari penawaran beli menunggu untuk kamu ambil, dan penawaran pemain lain pada itemmu kembali kepada mereka. Tidak ada yang dibuka lagi saat berakhir: kamu perlu memasangnya lagi.',
            'Jika kami mengeluarkan akunmu dari semua perangkat tanpa menjeda pertukaran, penawaran dan item yang kamu pasang di Pasar Gelap sebelum itu bertanda <b>Menunggu</b> dan tidak terpenuhi. Setelah login barumu bisa bertukar, ketuk <b>Kembalikan</b> pada tiap yang milikmu, atau hentikan.',
          ],
        },
      ],
    },
    {
      id: 'black-market',
      title: 'Pasar Gelap & Temuan Langka',
      items: [
        {
          id: 'what-is-black-market',
          q: 'Apa itu Pasar Gelap dan Temuan Langka?',
          a: [
            'Pasar Gelap, di <b>Brankas</b>, adalah tempat orang dewasa membeli dan menjual item yang bisa ditukar dengan Intel, tidak pernah dengan uang.',
            '<b>Item:</b> pasang penawaran beli atau jual di harga pilihanmu. Penawaran itu bertemu harga terbaik di sisi lain.',
            '<b>Temuan Langka:</b> setiap item Unik dipasang sendiri, dengan harga, dan penjual bisa menerima tawaran yang lebih rendah.',
            'Sadapan yang belum dibuka juga dijual di sana, per tingkat. Tidak ada yang bisa melihat siapa pembeli atau penjualnya.',
          ],
        },
        {
          id: 'black-market-who',
          q: 'Siapa yang bisa memakai Pasar Gelap?',
          a: [
            'Orang dewasa yang bisa bertukar: akun minimal 7 hari, email terkonfirmasi, 3 permainan yang dihitung (masing-masing minimal 2 menit), dan pertukaran tidak sedang dijeda.',
            "7 hari itu dihitung sejak akun disimpan: waktu sebagai tamu tidak dihitung.",
            'Pemain di bawah 18 tahun bisa melihat, tapi tidak bisa membeli, menjual, atau menawar.',
            ...(o.resetDone ? [] : ['Pasar Gelap ditutup bersama pertukaran sampai reset.']),
            "Item dengan tanda hadiah berasal dari hadiah atau kode: tetap di akunmu.",
          ],
        },
        {
          id: 'black-market-fees',
          q: 'Berapa biaya, batas, dan harga minimumnya?',
          a: [
            'Setiap item yang terjual kena biaya 2% (paling sedikit 1 Intel, paling banyak 5.000 Intel), yang dihapus dari permainan.',
            'Tidak ada tawaran yang boleh di bawah harga minimum item: nilai hancur satu salinannya. Untuk sadapan yang belum dibuka, itu rata-rata tingkatnya.',
            'Anggota bisa punya 8 penawaran terbuka sekaligus, yang lain 4. Selama penawaran terbuka, Intel atau itemnya ditahan (item tetap bisa dipakai).',
            "Harga bisa sampai 1.000.000 Intel per salinan, dan satu penawaran bisa sampai 1.000 salinan.",
            "Di Temuan Langka, kamu bisa memasang sampai 25 item Unik sekaligus dan punya sampai 20 tawaran terbuka di item pemain lain.",
            'Kamu bisa menghentikan penawaran kapan saja dan mengambil sisanya.',
          ],
        },
        ...(o.rarefindsOffers
          ? [
              {
                id: 'rare-finds-offers',
                q: "Bagaimana cara kerja penawaran di Temuan Langka?",
                a: [
                  ...(o.appU61 ? ["Penjual memilih seberapa jauh di bawah harga kamu boleh menawar: sampai 5%, 10%, atau 15%, atau tanpa penawaran."] : []),
                  "Intel penawaranmu ditahan selama menunggu. Kalau penjual tidak menjawab dalam 24 jam, penawaran berakhir dan Intel kembali.",
                  "Kamu bisa menarik penawaran setelah menunggu 30 menit.",
                  ...(o.appU61 ? ["Penjual bisa menerima, menolak, atau mengajukan harga balik di antara penawaranmu dan harganya. Harga balik tidak menahan Intel-mu: beli dengan harga itu, tolak, atau ajukan harga balik lagi."] : []),
                  "Setelah penjual menolak sebuah penawaran, tidak ada yang bisa menawar serendah itu lagi di listing tersebut: penawaran terendah naik.",
                  ...(o.appU61 ? ["Penjual melihat tawaran terendah yang baru. Kalau penolakan membuatnya naik sampai ke harga, listing itu tidak menerima tawaran lagi: hanya Beli Sekarang."] : []),
                  "Kalau banyak penawaranmu ditolak dan hampir tidak ada yang diterima, kamu tidak bisa membuat penawaran baru sampai 3 hari.",
                  ...(o.rarefindsOfferPush ? ["Dengan notifikasi Pasar Gelap aktif, kamu mendapat notifikasi saat penjual mengajukan harga balik, dan saat penawaranmu ditolak atau berakhir."] : []),
                ],
              },
            ]
          : []),
        {
          id: 'black-market-protection',
          q: 'Apakah penjualan di Pasar Gelap dilindungi?',
          a: [
            'Penjualan di Item langsung final.',
            'Item Unik yang dibeli di Temuan Langka dilindungi 3 hari: tidak bisa ditukar, dipasang, dihancurkan, atau dipakai Tukar tambah, dan Intel penjual menunggu. Dalam waktu itu penjualan bisa dibatalkan, seperti pertukaran.',
            ...(o.r21 ? ["Item itu bisa langsung dipakai: ada di <b>Brankas</b>-mu dengan label <b>Terlindungi</b> yang menunjukkan sisa waktunya."] : []),
            'Kalau pembeli atau penjual menghapus akunnya dalam 3 hari itu, penjualan dibatalkan: pembeli mendapat Intel-nya kembali, atau penjual mendapat item Unik-nya kembali.',
          ],
        },
        {
          id: 'item-paused',
          q: 'Kenapa item bertuliskan “Dijeda untuk ditinjau”?',
          a: [
            'Kami bisa menjeda satu item di Pasar Gelap untuk semua orang selagi kami memeriksanya, misalnya kalau peluang atau jumlahnya terlihat salah.',
            'Selama dijeda, tidak ada yang bisa membuat penawaran, daftar jual, atau penjualan baru untuk item itu. Hal lain tetap jalan dan itemmu tetap milikmu.',
            'Item itu dibuka lagi setelah kami selesai memeriksanya.',
          ],
        },
        {
          id: 'price-guide-few',
          q: "Mengapa panduan harga sebuah item tidak menampilkan garis?",
          a: [
            "Jika penjualan terlalu sedikit pada periode yang dipilih (24 jam, 7 hari, atau 30 hari), kartu menyebut penjualan terlalu sedikit untuk menunjukkan perubahan dan tidak menggambar garis.",
            "Garis dan perubahan muncul setelah penjualan cukup.",
          ],
        },
        {
          id: 'archive-holder',
          q: "Bisakah orang lain melihat bahwa aku memegang item Unik?",
          a: [
            "Setiap Unik punya halaman sendiri di archive.spysocial.app. Pemiliknya saat ini tampil sebagai “Dimiliki oleh @username”, dengan link ke profilnya, hanya kalau dia dewasa dengan profil publik.",
            "Untuk yang lain, termasuk pemain di bawah 18 tahun, tertulis “Pemilik disembunyikan”.",
            "Untuk menyembunyikan namamu, jadikan profilmu privat di <b>Privasi & Teman</b>. Namamu hilang dari Arsip dalam sekitar satu menit.",
          ],
        },
      ],
    },
    {
      id: 'rewards',
      title: 'Sadapan & Intel',
      items: [
        {
          id: 'intercepts',
          q: 'Apa itu sadapan?',
          a: [
            'Hadiah tersegel yang kamu dapat dengan bermain. Masing-masing berisi satu item kosmetik acak, seperti tampilan untuk agenmu atau selebrasi.',
            'Sadapan tidak pernah dijual dengan uang, dan keanggotaan tidak memberi lebih banyak atau peluang lebih baik.',
            o.launch ? 'Sebelum kamu membuka atau membelinya, aplikasi menampilkan peluang pastinya di <b>Peluang</b>.' : 'Sebelum kamu membukanya, aplikasi menampilkan peluang pastinya di <b>Peluang</b>.',
          ],
        },
        {
          id: 'intercept-tiers',
          q: 'Apa saja tingkat sadapan?',
          a: [
            'Lima tingkat, dari yang terendah: <b>Terbatas</b>, <b>Konfidensial</b>, <b>Rahasia</b>, <b>Sangat Rahasia</b>, dan <b>Enigma</b>.',
            'Tingkatnya ditetapkan saat kamu mendapatkannya. Makin tinggi tingkatnya, makin bagus peluangnya.',
            "Item <b>Unik</b> adalah salinan satu-satunya: permata prisma, bingkai foil pelangi, nama sandi, dan nomor yang tidak dimiliki salinan lain. Setiap salinan menyimpan warnanya sendiri di dalamnya.",
            ...(o.u6152 ? ["Nama sandi adalah nama item Unik, seperti <b>Kiriman Oniks</b>. Di bawahnya, dengan huruf lebih kecil, ada item Legendaris asalnya beserta nomornya: Pesawat Kertas #37."] : []),
          ],
        },
        {
          id: 'earn-intercepts',
          q: 'Bagaimana cara mendapat sadapan?',
          a: [
            '<b>Kemenangan:</b> setiap 10 kemenangan di Main online memberimu 5 sadapan, salah satunya tingkat Rahasia atau lebih.',
            "<b>Harian:</b> permainan Main online pertamamu tiap hari memberi satu. Tiap hari ke-7 berturut-turut menambah satu Rahasia atau lebih tinggi, dan tiap hari ke-30, satu Enigma.",
            ...(o.gnRewards ? ["<b>Malam Permainan:</b> permainanmu di sana memberi Intel Malam Permainan, yang bisa kamu pakai untuk mendapatkan sadapan Malam Permainan (di bawah)."] : o.gnRewardsRules ? [] : ["<b>Malam Permainan:</b> menangkan satu permainan di sana, sebagai warga atau mata-mata, dan kamu dapat satu Enigma, sekali per malam."]),
            `<b>Kode dan hadiah:</b> kode dari kreator atau dari kami berlaku sekali per akun, dan sadapannya terbuka setelah permainan Main online pertamamu yang dihitung. Kami juga memberi sebagian sebagai hadiah. Sadapan dari kode atau hadiah dan isinya hanya untukmu: tidak bisa ditukar, dijual, dipakai di Tukar tambah, atau diberikan, berapa pun permainan yang kamu mainkan. Kamu tetap bisa membukanya dan memakai isinya. Semuanya tetap di akunmu.${o.resetDone ? '' : " (Item hadiah dari sebelum 26 November masih bisa ditukar sampai reset sebelum peluncuran, yang menghapusnya.)"}`,

            "<b>Sambutan:</b> akun tersimpan mendapat sadapan pertama gratis. Seperti sadapan dari kode atau hadiah, sadapan itu dan isinya tetap di akunmu: tidak bisa ditukar atau dijual.",
            'Room privat tidak memberi sadapan.',
            ...(o.resetDone
              ? []
              : ['Sebelum 2.2 terbuka untuk semua orang, sadapan dimulai dari awal: yang didapat di versi uji coba dihapus. Pin Beta dan apa pun yang dibeli di toko tetap ada.']),
          ],
        },
        ...(o.gnRewards
          ? [
            {
              id: 'game-night-intercepts',
              q: 'Apa itu sadapan Malam Permainan?',
              a: [
                o.gnTiers4 ? `Sadapan yang kamu dapat dengan Intel Malam Permainan, di <b>Kompetisi</b>, pada tab <b>Malam Permainan</b>: <b>Tingkat 1</b> seharga 400 (kelangkaan apa pun, sampai Legendaris), <b>Tingkat 2</b> seharga 800 (Tak Biasa atau lebih baik), <b>Tingkat 3</b> seharga 1.600 (Langka atau lebih baik), dan <b>Tingkat 4</b> seharga 3.200 (Epik atau lebih baik, dengan peluang Unik).` : 'Sadapan yang kamu dapat dengan Intel Malam Permainan, di <b>Kompetisi</b>, pada tab <b>Malam Permainan</b>: <b>Tingkat 1</b> seharga 400 (kelangkaan apa pun, sampai Legendaris), <b>Tingkat 2</b> seharga 800 (Tak Biasa atau lebih baik), dan <b>Tingkat 3</b> seharga 10.000 (Epik atau lebih baik, dengan peluang Unik).',
                ...(o.r21 ? ["Kamu bisa mengambil sampai 5 sadapan dari satu tingkat sekaligus, sebanyak yang cukup dengan Intel Malam Permainan-mu, dan membukanya langsung di tab <b>Malam Permainan</b>."] : []),
                'Isinya dari koleksi khusus Malam Permainan, <b>After Hours</b>: 14 item ruang kartu untuk agenmu yang tidak ada di sadapan lain. Seperti semua sadapan, aplikasi menampilkan peluang pastinya.',
                ...(o.gnTiers4 ? [`Salinan duplikat item <b>After Hours</b> apa pun, bagaimanapun kamu mendapatkannya (dibuka, dibeli, atau lewat pertukaran), dihancurkan menjadi <b>Intel Malam Permainan</b>, bukan Intel, sebanyak yang ditampilkan aplikasi (tidak pernah salinan pertamamu).`] : []),
                ...(o.u6153 ? ["Latar Legendaris Malam Permainan adalah <b>Mati Lampu</b>, yang dulu bernama Ruang Belakang. Adegan istirahatnya adalah <b>Rain Window</b>."] : []),
                'Sadapan yang dibeli menunggu di <b>Belum dibuka</b>. Buka di tab <b>Malam Permainan</b> atau di <b>Brankas</b>, sama seperti yang sudah kamu punya. Berbeda dengan Intel Malam Permainan, sadapan ini dan isinya bisa ditukar seperti apa pun yang kamu dapat.',
                "Ketuk <b>Isinya</b> pada sebuah tingkat untuk melihat peluang per kelangkaan. Hanya peluang yang ditampilkan, bukan daftar item.",
              ],
            },
            ]
          : []),
        {
          id: 'change-your-look',
          q: "Bagaimana cara mengurutkan dan memfilter di Gaya?",
          a: [
            "Di Beranda, ketuk <b>Gaya</b>. Di sana, kotak <b>Urutkan & filter</b> mengatur urutan dan filter kelangkaan. Keduanya tetap saat berpindah kategori, dan penanda menunjukkan filter sedang aktif.",
            ...(o.r21 ? ["Ketuk tombol <b>Agen</b> / <b>Perlengkapan</b> untuk beralih antara tampilan agenmu (kulit, rambut, wajah, rambut wajah) dan perlengkapanmu (topi, kacamata, pakaian, latar)."] : []),
          ],
        },
        {
          id: 'vault-filter-empty',
          q: 'Mengapa Brankas saya bertuliskan «Tidak ada yang cocok» padahal saya punya item?',
          a: [
            'Pilihan di <b>Urutkan & Filter</b> atau pencarian menyembunyikannya. Ketuk <b>Hapus filter</b> langsung di layar itu untuk melihat semuanya lagi.',
            'Angka di atas sama dengan daftar yang terlihat, termasuk filter.',
          ],
        },
        {
          id: 'duplicates',
          q: 'Apa yang bisa kulakukan dengan duplikat?',
          a: [
            '<b>Hancurkan</b> salinan duplikat untuk mendapat Intel, sebanyak yang ditampilkan aplikasi.',
            ...(o.gnTiers4 ? [`Salinan duplikat item <b>After Hours</b> apa pun, bagaimanapun kamu mendapatkannya, dihancurkan menjadi Intel Malam Permainan.`] : []),
            '<b>Tukar tambah:</b> 5 duplikat dari satu kelangkaan memberimu 1 item acak dari kelangkaan berikutnya, dan 10 duplikat Legendaris memberimu satu item Unik.' + " Item dari hadiah atau kode tidak bisa dipakai di Tukar tambah." + (o.resetDone ? '' : " (Item hadiah dari sebelum 26 November masih bisa ditukar sampai reset sebelum peluncuran, yang menghapusnya.)"),

            'Hanya duplikat yang dihitung, bukan salinan pertamamu atau item Unik.',
            'Salinan yang kamu beli atau dapat dari pertukaran dihitung sebagai duplikat jika kamu punya salinan lain dari item itu. Satu-satunya salinanmu selalu tetap ada.',
          ],
        },
        {
          id: 'intel',
          q: 'Apa itu Intel?',
          a: [
            'Mata uang yang kamu dapat dengan bermain: dari permainanmu, permainan pertama tiap hari dan rentetan harian, serta dari menghancurkan duplikat.',
            'Rentetan harianmu: satu permainan Main online sehari menjaganya. Permainan yang kamu mulai sebelum hari baru juga menjaganya, walau selesai setelahnya.',
            o.resetDone ? 'Intel tidak pernah dijual dan tidak bernilai uang. Orang dewasa memakainya di Pasar Gelap dan bisa menukarnya dengan orang dewasa lain.' : "Intel tidak pernah dijual dan tidak bernilai uang. Pertukaran dan Pasar Gelap nonaktif sampai reset.",
            'Setiap perubahan Intel-mu tercatat sebagai satu baris di catatan Intel-mu, beserta alasannya. Lihat milikmu di <b>Riwayat Intel</b>, di dalam “Cara Kerja Intel”, pada pembaruan terbaru aplikasi.',
            'Di <b>Brankas</b>, Intel-mu punya ubin sendiri, tumpukan yang tumbuh sesuai jumlahnya. Ketuk untuk melihat yang didapat hari ini, didapat seluruhnya, dan dipakai seluruhnya. Intel yang tertahan di penawaran Pasar Gelap yang masih terbuka dihitung terpakai sampai kembali.',
          ],
        },
        ...(o.resetDone
          ? []
          : [
            {
              id: 'shops-closed',
              q: 'Kenapa toko tutup?',
              a: [
                'Pada Jumat, 4 Desember, toko-toko tutup selama reset. Aplikasi menulis <b>Toko ditutup selama ekonomi direset</b>.',
                'Toko dibuka lagi begitu reset selesai, sekitar 2 jam setelah tutup.',
              ],
            },
            ]),
        {
          id: 'verifying',
          q: 'Kenapa hadiah bertuliskan “Memverifikasi”?',
          a: [
            'Mulai hari peluncuran resmi, pemeriksaan permainan adil kami bisa menahan hadiah baru sebuah akun sampai 72 jam selama tim kami memeriksa tanda kuat farming, bot, atau curang.',
            'Kamu bisa meminta peninjauan di aplikasi.',
          ],
        },
        {
          id: 'missing-item',
          q: 'Item atau sadapanku hilang',
          a: [
            'Mungkin ditahan oleh penawaran terbuka di Pasar Gelap. Kamu bisa menghentikan penawaran kapan saja.',
            'Mungkin sudah kamu hancurkan atau pakai untuk Tukar tambah.',
            'Pertukaran yang dibatalkan mengembalikannya ke pemain yang memberikannya.',
            'Saat keanggotaan berakhir atau dananya dikembalikan, yang datang bersamanya tidak lagi tersedia.',
            ...(o.resetDone ? [] : ['Sadapan dari versi uji dan item-itemnya dihapus sebelum 2.2 dibuka untuk semua.']),
            'Bukan semua itu? Email ke <email/> dengan nama penggunamu, nama itemnya, dan kapan terakhir kamu melihatnya.',
          ],
        },
        {
          id: 'tester-rewards',
          q: 'Di mana hadiah penguji betaku?',
          a: [
            ...(o.testerGiftGame
              ? [
                o.resetDone
                  ? 'Hadiahnya sudah ditambahkan saat reset dan jadi milikmu. Semua yang ada di daftar penguji mendapat <b>Pin Beta</b> dan gelar <b>Penguji Beta</b>. Kartu terima kasih muncul saat kamu pertama kali membuka aplikasi setelah reset.'
                  : 'Hadiahnya datang saat 2.2 dirilis di toko aplikasi, di kartu terima kasih saat kamu membuka aplikasi, dan jadi milikmu. Semua yang ada di daftar penguji mendapat <b>Pin Beta</b> dan gelar <b>Penguji Beta</b>.',
                o.resetDone
                  ? "Penguji yang menyelesaikan setidaknya satu game dengan pemain lain sampai reset (dimainkan sampai selesai, di room mana pun, sehingga muncul di Statistik mereka; permainan latihan tidak dihitung) juga mendapat gelar <b>Penguji Lapangan</b>, 10 sadapan dari setiap tingkat, dan keanggotaan 1 bulan."
                  : "Selesaikan setidaknya satu game dengan pemain lain sampai reset sebelum peluncuran (dimainkan sampai selesai, di room mana pun, sehingga muncul di Statistikmu; permainan latihan tidak dihitung), dan kamu juga mendapat gelar <b>Penguji Lapangan</b>, 10 sadapan dari setiap tingkat, dan keanggotaan 1 bulan.",
                o.testerInterceptsTradable
                  ? '<b>Pin Beta</b>, gelar <b>Penguji Lapangan</b>, dan sadapan terima kasih bisa ditukar seperti apa pun yang kamu dapatkan sendiri.'
                  : '<b>Pin Beta</b> dan gelar <b>Penguji Lapangan</b> bisa ditukar seperti apa pun yang kamu dapatkan sendiri; seperti hadiah lain, sadapan terima kasih tetap di akunmu.',
              ]
              : [
                o.resetDone
                  ? 'Hadiahnya sudah ditambahkan saat reset dan jadi milikmu: <b>Pin Beta</b>, gelar <b>Penguji Beta</b> dan <b>Penguji Lapangan</b>, 10 sadapan dari setiap tingkat, dan keanggotaan 1 bulan. Kartu terima kasih muncul saat kamu pertama kali membuka aplikasi setelah reset.'
                  : 'Hadiahnya datang saat 2.2 dirilis di toko aplikasi, di kartu terima kasih saat kamu membuka aplikasi, dan jadi milikmu: <b>Pin Beta</b>, gelar <b>Penguji Beta</b> dan <b>Penguji Lapangan</b>, 10 sadapan dari setiap tingkat, dan keanggotaan 1 bulan.',
              ]),
            ...(o.resetDone ? [] : ['Yang kamu punya sekarang di versi uji hanya untuk pengujian dan dihapus sebelum peluncuran. Hadiahmu tidak bergantung padanya, selama kamu tetap memakai akun tersimpan yang sama.']),
            'Cara memakai pin: <b>Akun</b>, <b>Ubah agen</b>, <b>Aksesori</b>, <b>Pin Beta</b>, <b>Simpan</b>.',
            'Ada yang kurang? Email ke <email/> dengan nama penggunamu dan email yang kamu pakai selama pengujian. Akun tamu tidak ada di daftar, jadi biasanya penyebabnya akun yang berbeda.',
            ...(o.resetDone ? [] : ["Beta 3 diadakan pada Selasa, 24 November. Ucapan terima kasih $10 sudah dikirim lewat PayPal sebelum 1 Desember. Belum terima? Kirim email ke support@spysocial.app dengan nama pengguna dan email PayPal Anda."]),
          ],
        },
        ...(o.resetDone ? [
          {
            id: 'after-launch-reset',
            q: "Ke mana Intel dan item beta saya?",
            a: [
              "Saat reset, semua dari versi uji coba dihapus: Intel, sadapan, item, penawaran Pasar Gelap, pertukaran, dan keanggotaan uji coba. Semua orang memulai dari nol. Rentetan harian dimulai lagi dari hari 0, pembeku rentetan direset, dan nomor koleksi dimulai lagi dari #1." + (o.gnRewards ? " Intel Malam Permainan yang kamu dapat sudah kembali utuh, meski sudah kamu pakai, dan gelar ★-mu tetap ada." : ''),
              "Akun, teman, paket, XP, level, pencapaian permainan, statistik, gelar dari kode, dan apa pun yang kamu beli di toko tetap ada. Jika kamu ada di daftar penguji, <b>Pin Beta</b> dan gelar <b>Penguji Beta</b> diberikan kembali (gelar <b>Penguji Lapangan</b> juga, jika kamu memainkan satu game yang dihitung sebelum reset), dan kamu menerima hadiah terima kasih.",
              "Merasa ada yang salah? Kirim email ke <email/> dengan nama penggunamu.",
            ],
          },
        ] : []),
        ...(o.resetDone
          ? []
          : [
            {
              id: 'beta-reset',
              q: "Aplikasi bilang semuanya direset sebelum peluncuran. Apa artinya?",
              a: [
                "Kamu bermain di akses awal, selagi SpySocial masih disempurnakan. Pada reset peluncuran, ekonomi mulai dari nol: Intel jadi 0 dan rentetan hariannya mulai lagi, semua sadapan beserta item-nya dihapus (termasuk yang dari hadiah dan kode), pertukaran yang terbuka dan listing Pasar Gelap dibatalkan, dan nomor koleksi mulai lagi.",
                "<b>Kapan?</b> Intel dan item direset pada Jumat, 4 Desember.",
                "Yang tetap ada: akun, teman, dan paketmu, XP dan level, pencapaian, statistik, nilai permainan latihan, semua yang kamu beli di toko aplikasi (termasuk keanggotaan dan pembelian), serta hadiah dan gelar dari kreator. Para penguji tetap punya <b>Pin Beta</b> dan gelar penguji.",
                ...(o.gnRewards ? [o.gnTiers4 ? `Gelar ★ Malam Permainanmu tetap ada, dan semua Intel Malam Permainan yang kamu dapat dari bermain kembali utuh, walau sudah dipakai. Yang didapat dari menghancurkan salinan tidak kembali.` : "Gelar ★ Malam Permainanmu tetap ada, dan semua Intel Malam Permainan yang kamu dapatkan kembali utuh, walau sudah dipakai."] : []),
                `Waktu keanggotaan yang diberikan untuk uji coba berakhir saat reset. ${o.purchases ? '' : 'Keanggotaan dibuka untuk dijual saat peluncuran penuh. '}Penguji yang pernah bermain dengan orang lain mendapat keanggotaan 1 bulan sebagai terima kasih: lihat “Di mana hadiah penguji betaku?”.`,

                "Merasa ada yang salah? Kirim email ke <email/> dengan username-mu.",
                "Pemberitahuan ini muncul di Brankas, Pasar Gelap, dan layar pertukaran. Ketuk untuk membaca lebih lanjut, atau ketuk X untuk menyembunyikannya di ponsel itu.",
              ],
            },
            ]),
      ],
    },
    {
      id: 'membership',
      title: 'Keanggotaan',
      items: [
        {
          id: 'membership-includes',
          q: 'Apa saja isi keanggotaan?',
          a: [
            ...(o.purchases ? [] : ['Keanggotaan mulai dijual saat peluncuran resmi.']),
            'Semua paket premium, termasuk yang baru. Semua orang memainkannya di room yang kamu host dan di mejamu di Main online.',
            'Buat paket sendiri di pembuat paket dan bagikan ke komunitas.',
            '+50% XP di setiap permainan, dan room khusus anggota di Main online.',
            ...(o.practiceMembers ? ['Permainan latihan, termasuk dalam setiap keanggotaan, dengan nilai huruf' + (o.practiceAi ? ' dan masukan AI opsional (16+).' : '.')] : []),
            'Bingkai, label, dan gelar pangkatmu. Kamu bisa memimpin grup dan punya 8 penawaran terbuka di Pasar Gelap, bukan 4.',
            'Keanggotaan tidak pernah mengubah cara kamu bermain atau skormu. Paket gratis tetap gratis untuk semua.',
          ],
        },
        {
          id: 'pack-creator',
          q: "Bagaimana cara kerja pembuat paket?",
          a: [
            "Dengan keanggotaan (usia 13 tahun ke atas), buka <b>Paket</b>, lalu pembuat paket. Paket butuh 5 sampai 200 entri agar bisa dimainkan atau dikirim ke <b>Komunitas</b>.",
            "Paketmu bisa dimainkan di room privat yang kamu host selama kamu anggota.",
            "Kirim satu ke <b>Komunitas</b> dan kami memeriksanya dalam 72 jam: pemeriksaan otomatis membaca teksnya dulu, lalu seseorang memutuskan. Statusnya <b>Sedang ditinjau</b>, lalu <b>Di komunitas</b>, atau <b>Perlu diperbaiki</b> beserta alasannya: ubah dan kirim lagi.",
            "Paket populer bisa jadi <b>Unggulan</b>. Anggota lain menambahkan paket komunitas ke <b>Paketku</b> untuk dimainkan di room mereka.",
            "Pemain di bawah 18 tahun tidak menerima jawaban kami antara pukul 22.00 dan 07.00.",
            "Halaman paket menampilkan foto pembuatnya dan <b>oleh nama</b>: ketuk untuk membuka profilnya, atau ketuk <b>Lainnya dari nama</b> untuk paket lain.",
          ],
        },
        ...(o.u6153
          ? [
            {
              id: 'membership-cards',
              q: "Apa itu kartu Keanggotaan di aplikasi?",
              a: [
                "Di tempat anggota mendapat lebih, ada kartu singkat yang menyebutkannya. Ketuk bagian mana saja untuk membuka <b>Keanggotaan</b> di Brankas. Kartu itu tidak pernah membeli apa pun sendiri.",
                "<b>Pasar Gelap</b>, Penawaranmu: 8 penawaran terbuka untuk anggota, 4 untuk yang lain.",
                "<b>Grup</b>: anggota yang memimpinnya.",
                "Pemilih paket di room yang kamu host: semua paket premium dan paket komunitas mana pun yang kamu tambahkan, plus pembuat paket untuk membuat paketmu sendiri.",
                "<b>Lemari</b>: anggota memakai bingkai dan gelar peringkatnya.",
                "Halaman paket komunitas: anggota menambahkannya ke <b>Paketku</b>.",
              ],
            },
          ]
          : []),
        {
          id: 'membership-plans',
          q: 'Apa itu Agen, Elite, dan Dalang?',
          a: [
            '<b>Agen</b> adalah keanggotaan bulanan, <b>Elite</b> keanggotaan tahunan, dan <b>Dalang</b> adalah keanggotaan seumur hidup: sekali bayar, tanpa perpanjangan.',
            'Dalang menambahkan ketiga bingkai logam, gelar Kartu Emas, selebrasi Badai Emas, dan item agen yang hanya ada di keanggotaan seumur hidup.',
            'Seumur hidup berarti selama kami menyediakan SpySocial, bukan seumur hidupmu. Tidak ada uji coba gratis, dan keanggotaan tidak dibagikan lewat Berbagi Keluarga.',
            ...(o.purchases ? ["Di AS, Agen seharga US$3,99 per bulan, Elite US$24,99 per tahun, dan Dalang US$59,99 sekali bayar. App Store atau Google Play menampilkan harga dalam mata uangmu sebelum kamu membeli.", "Keanggotaan hanya dijual di aplikasi SpySocial untuk iPhone dan Android, tidak di situs web. Keanggotaan terikat ke akunmu, jadi berlaku di ponsel mana pun tempat kamu masuk."] : []),
          ],
        },
        ...(o.membershipSwitch
          ? [
            {
              id: 'membership-switch',
              q: 'Bisakah aku pindah antara keanggotaan bulanan dan tahunan?',
              a: [
                'Bisa, di aplikasi: buka <b>Brankas</b>, lalu <b>Keanggotaan</b>. Di paket bulanan, ketuk <b>Naik ke Elite</b> (tahunan) atau <b>Naik ke Dalang</b> (seumur hidup). Di paket tahunan juga ada <b>Ganti ke bulanan</b>: bingkai, gelar, dan label Elite berganti jadi milik Agen, dan keuntungan lain tetap ada.',
                'Kamu tidak pernah ditagih dua kali. Di Google Play, paket baru langsung dimulai dan waktu yang sudah kamu bayar jadi waktu di paket baru. Di App Store, Apple yang menentukan kapan paket baru dimulai, sering di perpanjangan berikutnya, dan menghitung waktu yang sudah kamu bayar.',
                'Keanggotaan yang ditagih lewat toko lain diganti di toko itu: membeli paket lain di sini akan membuatmu ditagih dua kali.',
                ...(o.googlePassStop
                  ? ['Saat kamu membeli keanggotaan seumur hidup, keanggotaan bulanan atau tahunan yang ditagih lewat Google Play otomatis berhenti diperpanjang: kamu tetap memilikinya sampai tanggal berakhirnya, dan tidak ada tagihan lagi. Apple tidak mengizinkan ini, jadi batalkan sendiri yang lewat App Store.']
                  : []),
              ],
            },
            {
              id: 'two-memberships',
              q: 'Aplikasi bilang aku punya dua keanggotaan aktif',
              a: [
                'Kamu membayar dua sekaligus: misalnya keanggotaan seumur hidup dan bulanan, atau satu di tiap toko. Aplikasi memberi tahu mana yang kamu butuhkan dan mana yang harus dibatalkan, saat kamu membukanya dan di tab <b>Keanggotaan</b>.',
                'Ketuk <b>Kelola langganan</b> untuk membatalkan yang berlebih di tokonya. Membatalkan hanya menghentikan tagihan berikutnya: waktu yang sudah kamu bayar tetap milikmu.',
                ...(o.googlePassStop ? ['Kalau yang berlebih ditagih lewat Google Play, <b>Hentikan perpanjangan</b> menghentikannya langsung dari aplikasi.'] : []),
                'Tidak ada yang diblokir sementara itu: <b>Nanti</b> menyembunyikan pesannya sampai kamu membuka aplikasi lagi.',
              ],
            },
            ]
          : []),
        ...(o.memberLoyalty
          ? [
            {
              id: 'member-time',
              q: "Apa itu “Member sejak”?",
              a: [
                "Selama kamu member, <b>Akun</b> menunjukkan kapan keanggotaanmu dimulai dan sudah berapa lama kamu menjadi member, dan <b>Brankas</b> menunjukkan capmu: 1, 3, dan 6 bulan, 1, 2, dan 3 tahun, lalu setiap tahun.",
                "Yang dihitung adalah waktu keanggotaanmu aktif tanpa jeda: langganan, keanggotaan seumur hidup, hadiah, atau kode. Waktu yang dananya dikembalikan dan pembelian uji coba tidak dihitung.",
                "Waktu ini didapat dengan bertahan. Pada hari pertama keanggotaanmu tidak aktif lagi (setelah masa tenggang yang diberikan toko saat pembayaran gagal), waktu member dan capmu hilang. Kalau kamu menjadi member lagi, “Member sejak” dan waktumu mulai dari nol.",
                "Keanggotaan <b>seumur hidup</b> adalah pengecualian: waktumu dihitung sejak hari pertamamu sebagai member, termasuk bulan-bulan langganan sebelumnya, dan terus bertambah, dengan setiap cap yang kami tambahkan nanti.",
                "Pemain lain hanya melihat sudah berapa lama, beserta capmu, di lembar pemainmu, tidak pernah tanggal atau harganya. Matikan <b>Tampilkan waktu memberku</b> di Pengaturan untuk menyembunyikannya. Waktu akun di bawah 13 tahun tidak pernah ditampilkan ke orang lain.",
                "Cap hanya mengubah tampilan profilmu: tanpa XP, tanpa peluang lebih baik, dan tidak bisa diperdagangkan.",
              ],
            },
            {
              id: 'membership-price',
              q: "Apakah hargaku akan naik?",
              a: [
                "Selama langgananmu diperpanjang tanpa jeda, kamu tetap membayar harga yang sekarang, meski harganya naik untuk member baru. Toko masih bisa menyesuaikannya karena pajak setempat atau mata uang.",
                "Kalau kamu pindah ke langganan yang lain, kamu membayar harga paket itu saat ini. Kalau keanggotaanmu berakhir dan kamu kembali nanti, kamu mungkin membayar harga saat itu. Keanggotaan seumur hidup dibayar sekali dan tidak pernah diperpanjang.",
              ],
            },
            ]
          : []),
        {
          id: 'cancel-membership',
          q: 'Bagaimana perpanjangan otomatis dan pembatalan?',
          a: [
            'Agen dan Elite diperpanjang otomatis sampai kamu membatalkannya: di App Store, paling lambat 24 jam sebelum periodenya berakhir; di Google Play, sebelum tanggal perpanjangan. Manfaatnya tetap ada sampai akhir periode yang sudah dibayar.',
            '<b>iPhone atau iPad:</b> Pengaturan, namamu, Langganan, SpySocial.',
            '<b>Android:</b> aplikasi Google Play Store, foto profilmu, Pembayaran & langganan, Langganan, SpySocial.',
            o.googlePassStop
              ? '<b>Kelola langganan</b> di aplikasi membuka halaman yang sama. Menghapus aplikasi atau akun tidak membatalkan langganan. Membeli keanggotaan seumur hidup otomatis menghentikan langganan yang ditagih lewat Google Play, tapi tidak yang lewat App Store.'
              : '<b>Kelola langganan</b> di aplikasi membuka halaman yang sama. Menghapus aplikasi atau akun, atau membeli keanggotaan seumur hidup, tidak membatalkan langganan.',
            ...(o.memberLoyalty ? ["Di <b>Brankas</b>, <b>Batalkan Keanggotaan</b> (di bawah Kelola langganan) lebih dulu menampilkan satu layar berisi faktanya: kalau keanggotaanmu berakhir, waktu member dan capmu diulang dari nol, dan harga terkuncimu berakhir. Satu-satunya tombolnya, <b>Lanjut Batalkan</b>, langsung menuju toko. <b>Kelola langganan</b> sendiri tetap langsung membuka toko. Tidak ada yang berubah sebelum akhir periode yang sudah dibayar."] : []),
          ],
        },
        {
          id: 'restore-purchases',
          q: 'Bagaimana cara memulihkan keanggotaanku?',
          a: [
            'Ketuk <b>Pulihkan pembelian</b> di aplikasi saat ponselmu masuk ke akun App Store atau Google Play yang dipakai untuk membayar.',
            'Keanggotaanmu pindah ke akun SpySocial yang sedang kamu pakai, dan lepas dari akun lain tempatnya dulu, termasuk akun yang sudah dihapus.',
          ],
        },
        {
          id: 'charged-no-membership',
          q: "Saya ditagih tapi tidak punya keanggotaan, atau ditagih dua kali.",
          a: [
            "Pertama, ketuk <b>Pulihkan pembelian</b> di aplikasi saat ponselmu masuk ke akun App Store atau Google Play yang dipakai untuk membayar. Keanggotaan akan dipindahkan ke akun SpySocial yang sedang kamu pakai.",
            "Ditagih dua kali, atau ingin uangmu kembali? Apple dan Google yang mengurus pengembalian dana: ajukan ke Apple di reportaproblem.apple.com, atau ke Google lewat riwayat pesanan Google Play.",
            "Masih buntu? Kirim email ke <email/> dengan nama penggunamu dan ID pesanan dari tanda terima Apple atau Google. Jangan pernah mengirim nomor kartu.",
          ],
        },
        {
          id: 'refunds',
          q: 'Bisakah aku minta pengembalian dana?',
          a: [
            'Apple dan Google mengurus pengembalian dana sesuai kebijakan mereka: minta ke Apple di reportaproblem.apple.com, atau ke Google lewat riwayat pesanan Google Play-mu.',
            'Kalau pembelian dikembalikan dananya, apa yang dibukanya akan dihapus.',
          ],
        },
      ],
    },
    {
      id: 'account',
      title: 'Akunmu',
      items: [
        {
          id: 'guest-or-saved',
          q: 'Akun tamu atau tersimpan: apa bedanya?',
          a: [
            '<b>Tamu</b> bisa langsung ikut tutorial dan main di room privat. Akun tamu hanya ada di satu ponsel, dan keluar dari akun menghapusnya selamanya.',
            `Akun <b>tersimpan</b> (Apple, Google, atau emailmu${o.passwordless ? ', dengan kode yang kami kirim lewat email, tanpa kata sandi' : ''}) menyimpan nama, progres, dan keanggotaanmu di ponsel mana pun, dan membuka Main online, Malam Permainan, dan fitur teman.`,
            "Tamu yang mengetuk Main online akan melihat <b>Simpan akunmu untuk main online</b>: main online butuh akun tersimpan, supaya semua orang di permainan bisa dilaporkan dan diblokir.",
            'Kamu bisa menyimpan akun tamu kapan saja dari halaman Akun, tanpa kehilangan apa pun. Teman, Pertukaran, dan Pasar Gelap meminta tamu menyimpan akunnya dulu.',
            ...(o.guestSaveBeforeBuy ? ["Untuk membeli keanggotaan, tamu menyimpan akun dulu (dengan Apple, Google, atau email) agar keanggotaan tidak pernah hilang. Pembelian dilanjutkan setelah akun tersimpan."] : []),
            ...(o.u6152 ? ["Sampai akunmu disimpan, kartu <b>Simpan akunmu</b> muncul di layar akhir setiap permainan. Ketuk × agar kartu itu tidak muncul lagi di ponsel itu."] : []),
          ],
        },
        ...(o.emailCodes22
          ? [
            {
              id: 'sign-up-email',
              q: 'Bagaimana cara daftar dengan email?',
              a: [
                'Ketuk <b>Lanjut dengan Email</b> dan ketik email-mu. Kami mengirim kode 6 digit: ketik kodenya di aplikasi, dan akunmu sudah jadi. Tanpa kata sandi.',
                'Kodenya berlaku 1 jam. Belum masuk? Cek folder spam atau sampah, atau ketuk <b>Kirim Ulang Kode</b> setelah satu menit.',
                ...(o.passwordless
                  ? []
                  : ['Versi aplikasi yang lebih lama meminta kata sandi. Kalau muncul pesan bahwa kata sandi terlalu umum atau pernah muncul dalam kebocoran data, pilih yang lain: tidak ada akun yang dibuat, tidak ada email yang dikirim, dan kamu bisa langsung mencoba lagi.']),
              ],
            },
            ]
          : []),
        {
          id: 'lost-account',
          q: 'Akunku hilang. Bisa kembali?',
          a: [
            '<b>Akun tersimpan</b> kembali di ponsel mana pun: buka SpySocial dan masuk dengan cara yang sama seperti dulu (Apple, Google, atau email yang sama). Email lain, atau Sembunyikan Email Saya dari Apple, membuka akun baru yang kosong, dan sering kali itu sebabnya progres seperti hilang.',
            '<b>Akun tamu</b> hanya ada di satu ponsel. Kalau aplikasinya dihapus, ponselnya hilang, atau kamu keluar dari akun, akun itu hilang selamanya dan kami tidak bisa mengembalikannya.',
            'Jika aplikasi menampilkan <b>Tidak bisa membuka akun kamu</b>, akunmu masih tersimpan di ponsel, hanya saja tidak bisa dibaca saat itu. Ketuk <b>Coba lagi</b>, atau tutup aplikasi lalu buka lagi.',
            'Keanggotaan tidak hilang: <b>Pulihkan pembelian</b> mengembalikannya. Kami tidak bisa menggabungkan akun atau memindahkan item antar-akun.',
            'Kalau dulu akunmu tersimpan, email ke <email/> dengan nama penggunamu dan cara kamu masuk, dan kami akan memeriksanya.',
          ],
        },
        {
          id: 'cant-sign-in',
          q: 'Aku tidak bisa masuk',
          a: [
            ...(o.passwordless ? ['Kamu bisa masuk dengan Apple, Google, atau kode 6 digit yang kami kirim lewat email. Sekarang tidak ada kata sandi lagi: kalau aplikasi masih memintanya, perbarui di App Store atau Google Play.'] : []),
            "Di layar sambutan, ketuk <b>Sudah punya akun? Masuk</b>, lalu masuk dengan cara yang sama seperti sebelumnya.",
            'Masuklah dengan cara yang sama seperti dulu. Email lain, atau Sembunyikan Email Saya dari Apple, membuka akun baru yang kosong, bukan akunmu.',
            'Jika aplikasi terbuka di layar Masuk dengan <b>Sesimu di Perangkat Ini Telah Berakhir</b>, sesimu di sana diakhiri dari pihak kami, biasanya karena akun itu dikeluarkan dari semua perangkat. Masuk lagi dengan cara yang sama: progresmu tersimpan. Akun tamu tidak bisa masuk lagi.',
            'Kalau aplikasi menulis “Akun ini tidak bisa masuk”, email ke <email/> dari alamat akun itu dan kami akan memeriksanya.',
            'Kalau akun itu diblokir, email kami ke alamat tersebut berisi nomor referensi, alasannya, dan cara mengajukan banding.',
          ],
        },
        {
          id: 'code-not-arriving',
          q: 'Kode atau email masukku tidak sampai',
          a: [
            'Pengirimnya noreply@mail.spysocial.app. Cek folder spam, dan cek huruf demi huruf alamat yang kamu ketik.',
            o.passwordless
              ? 'Kamu bisa minta kode baru setelah 60 detik dengan <b>Kirim Ulang Kode</b>. Kode berlaku 1 jam: pakai yang ada di email terbaru. Kalau aplikasi bilang terlalu banyak email, tunggu beberapa menit lalu coba sekali.'
              : 'Kamu bisa minta email lain setelah 60 detik. Pakai yang terbaru.',
            ...(o.pasteCode ? ["Sudah menyalin kode dari emailmu? Ketuk <b>Tempel Kode</b> di aplikasi, dan kotaknya terisi sendiri."] : []),
            'Kalau akunmu memakai Apple atau Google, kamu bisa masuk dengan itu.',
            'Masih belum ada? Email ke <email/> dengan alamat persisnya dan kira-kira kapan kamu mencoba, dan kami akan mengeceknya di sisi kami.',
          ],
        },
        {
          id: 'lost-email',
          q: 'Emailku hilang, atau aku ingin menggantinya',
          a: [
            'Aplikasi tidak bisa mengganti email akun tersimpan, jadi tulis ke <email/>.',
            'Kalau alamat lama masih bisa kamu baca, kirim dari alamat itu dan sebutkan alamat barunya. Kami juga akan mengirim email ke alamat baru, dan kamu membalasnya.',
            'Kalau alamat lama sudah tidak ada, coba dulu pulihkan lewat penyedia emailmu. Kalau akunmu juga punya masuk lewat Apple atau Google, kamu tetap bisa masuk dengan itu. Kami tidak bisa menjanjikan penggantian tanpa alamat lama, karena dari situlah kami tahu akun itu milikmu.',
            'Setelah email diganti, pertukaranmu dijeda 3 hari, dan penawaran serta item yang kamu pasang di Pasar Gelap ditutup.',
          ],
        },
        {
          id: 'stolen-account',
          q: 'Ada orang yang masuk ke akunku. Apa yang harus kulakukan?',
          a: [
            'Pertama, amankan email akun SpySocial-mu, dan akun Apple atau Google kalau kamu masuk dengan itu. Siapa pun yang bisa membaca email itu bisa masuk ke akunmu.',
            'Dalam 7 hari sejak pertukaran yang tidak kamu lakukan, ketuk <b>Batalkan Pertukaranku</b> di halaman pertukaranmu. Semua pertukaranmu yang masih dilindungi dibatalkan, dan pertukaranmu dijeda 30 hari. Ini bisa dilakukan sekali tiap 90 hari.',
            'Lalu tulis ke <email/> dengan nama penggunamu, kira-kira kapan kejadiannya, dan apa yang hilang. Beri tahu kami juga kalau menurutmu masih ada orang yang masuk ke akunmu.',
            'Setelah 7 hari, pertukaran bersifat final, dan penjualan Item di Pasar Gelap langsung final. Kami tidak akan pernah meminta kode masukmu.',
          ],
        },
        {
          id: 'change-name',
          q: 'Bagaimana cara mengganti nama?',
          a: [
            o.launch ? "Ganti nama tampilan, username (sekali tiap 30 hari), serta warna ke-2 dan ke-3 di <b>Pengaturan</b>." : 'Ganti nama tampilanmu kapan saja di halaman Akun, dan username sekali tiap 30 hari.',
            ...(o.launch ? [] : ['Akun baru dimulai dengan nama tampilan acak dalam bahasa aplikasimu.']),
            o.launch ? "Saat membuat akun baru, kamu memilih @username dan satu warna, dan nama tampilanmu dibuat dari username itu. Nama itu tidak pernah memakai nama dari akun Google atau Apple-mu." : "Saat kamu membuat akun baru, @username-mu dibuat dari nama tampilan yang kamu ketik dan mengikutinya sampai kamu mengetik sendiri atau melempar dadu. Username tidak pernah memakai nama dari akun Google atau Apple-mu.",
            'Di meja Main online, pemain yang tidak kamu kenal melihat warna Agen-mu. Nama harus mengikuti <rules>aturan komunitas</rules>.',
          ],
        },
        {
          id: 'birth-year',
          q: 'Tahun lahirku salah. Bisa diperbaiki?',
          a: [
            'Tidak bisa diubah di aplikasi: email ke <email/> dari alamat email akunmu.',
            'Kami mengubahnya ke tahun yang lebih baru (usia lebih muda) atas permintaanmu atau orang tuamu, dan ke tahun yang lebih lama hanya dengan bukti usia.',
            'Kalau usia setelah dikoreksi di bawah 13 tahun, akunnya dihapus.',
          ],
        },
        {
          id: 'delete-account',
          q: 'Bagaimana cara menghapus akunku?',
          a: [
            "Di aplikasi: <b>Akun</b>, <b>Pengaturan</b>, <b>Akun & masuk</b>, <b>Hapus akun</b> (baris merah). Ketuk <b>Kirim Kode</b> dan ketik kode 6 digit yang kami kirim lewat email: profil dan riwayat permainanmu langsung dihapus. Ini tidak bisa dibatalkan. Akun tamu juga dihapus di sana, atau dengan keluar dari akun.",
            'Kamu juga bisa minta lewat email: lihat <delete>Hapus akunmu</delete>.',
            "Menghapus akunmu tidak membatalkan keanggotaanmu. Batalkan dulu di App Store atau Google Play, atau kamu akan terus ditagih.",
          ],
        },
        {
          id: 'data-copy',
          q: 'Bisakah aku mendapat salinan dataku?',
          a: [
            'Bisa. Email ke <email/> dari alamat email akunmu. Kami mengirim salinannya dalam file yang bisa dibaca mesin (JSON), dalam waktu satu bulan.',
            'Akun tamu tidak punya email, jadi simpan dulu dengan email. Selengkapnya: <privacy>Kebijakan Privasi</privacy>.',
          ],
        },
      ],
    },
    {
      id: 'safety',
      title: 'Keamanan',
      items: [
        {
          id: 'report-block',
          q: 'Bagaimana cara melaporkan atau memblokir seseorang?',
          a: [
            "Di lobi, tekan lama kartunya. Di permainan, tekan lama fotonya: <b>Laporkan</b> dan <b>Blokir</b> ada di bagian bawah catatanmu tentang dia. Di layar akhir, ketuk kartunya.",
            'Setiap laporan dibaca oleh manusia, dan pemain itu tidak tahu siapa yang melapor.',
            'Memblokir memisahkan kalian: tidak ada yang bisa masuk ke room tempat yang lain berada. Buka blokir di Pengaturan, di <b>Privasi & keamanan</b>: <b>Pemain diblokir</b>.',
            'Berbohong dan menggertak itu bagian dari permainan dan tidak bisa dilaporkan.',
            'Di meja dengan grup, pilih <b>Main sekongkol</b> jika kamu kira mereka bekerja sama di luar permainan. <b>Laporkan Grup</b> mencakup semua anggota grup mereka di meja itu.',
          ],
        },
        {
          id: 'child-safety-urgent',
          q: "Seseorang membahayakan anak. Apa yang harus saya lakukan?",
          a: [
            "Jika anak dalam bahaya mendesak, hubungi nomor darurat setempat lebih dulu: 999 di Inggris, 911 di AS, 112 di UE.",
            "Lalu laporkan pemainnya di aplikasi (tekan lama kartunya, lalu <b>Laporkan</b>, dan pilih <b>Keselamatan anak</b>) dan kirim email ke <email/> dengan subjek “Child safety”. Kami menghapus kontennya, memblokir akun yang terlibat, dan melaporkannya ke National Center for Missing & Exploited Children (NCMEC) sesuai ketentuan hukum AS. <safety>Halaman keselamatan</safety> kami menjelaskan lebih lanjut.",
          ],
        },
        {
          id: 'moderators',
          q: 'Siapa yang memoderasi SpySocial?',
          a: [
            'Tim kami membaca setiap laporan dan memutuskan tindakannya. Moderator sukarelawan tepercaya membantu, dengan izin kami: di meja Malam Permainan, untuk pesan yang dilaporkan, dan untuk paket komunitas.',
            'Kamu bisa mengajukan banding atas keputusan apa pun lewat email ke <email/>.',
          ],
        },
        {
          id: 'reputation',
          q: "Apa itu reputasiku?",
          a: [
            "Setiap akun punya reputasi. Lihat milikmu di Pengaturan, di <b>Reputasi</b>: Sangat Baik, Baik, Buruk, Berisiko, atau Diblokir. Akun baru mulai dari Baik.",
            "Reputasimu berasal dari catatanmu: sudah berapa lama kamu main, dan ada tidaknya laporan, peringatan, chat dibisukan, atau jeda. Skor pastinya tidak ditampilkan. Catatan lama makin kecil bobotnya dan tidak dihitung lagi setelah 90 hari.",
            "Akun baru dan pemain dengan reputasi lebih rendah lebih banyak gambarnya dicek otomatis.",
            "Selama reputasimu Diblokir, Main online, room publik, Malam Permainan, tukar item, hadiah, dan Pasar Gelap tertutup untukmu, dan room privat mungkin juga. Kamu tetap bisa masuk dan itemmu tetap milikmu. Reputasi pulih seiring waktu selama kamu main jujur.",
            "Merasa ini salah? Kirim email ke <email/> dan kami akan memeriksanya.",
          ],
        },
        {
          id: 'giveaways',
          q: "Apakah ada giveaway yang sedang berjalan? Bagaimana cara ikut?",
          a: [
            "Ada: kami membuat satu giveaway per platform, masing-masing dengan 5 pemenang yang mendapat 3 bulan Keanggotaan. Lihat halaman Giveaway untuk masing-masing. Semuanya berakhir 14 Des 2026 pukul 23.59 ET (waktu Timur AS), dan pemenang diumumkan 15 Des.",
            "Aturan resmi dan cara ikut ada di <giveaway>www.spysocial.app/giveaway</giveaway>. Hanya untuk peserta di AS, usia 18 tahun ke atas.",
            "Satu hadiah per orang untuk semua giveaway kami.",
            "Waspada penipuan: kami hanya mengirim pesan dari akun resmi kami (Instagram @spysocial.game, X @spysocialgame, Threads @spysocial.game, dan pemilik server Discord SpySocial) dan tidak pernah meminta kata sandi, pembayaran, atau kode.",
          ],
        },
        {
          id: 'under-18',
          q: 'Apa aturan untuk pemain di bawah 18 tahun?',
          a: [
            'Kamu harus berusia minimal 13 tahun untuk bermain.',
            'Di room atau grup mana pun yang ada pemain di bawah 18 tahun atau pemain yang belum memberi tahu usianya, link, alamat email, nomor telepon, akun media sosial, dan info pribadi lain (alamat rumah, tempat tinggal seseorang, sekolah, nama asli) diblokir untuk semua orang.',
            'Pemain di bawah 18 tahun tidak punya profil publik dan tidak bisa diikuti, hanya bertukar item dengan item bersama teman dari Kode Teman, dan tidak bisa membeli atau menjual di Pasar Gelap.',
            'Di iPhone dan iPad, teman, grup, dan tukar item menunggu versi aplikasi yang meminta izin orang tua lewat Apple.',
            'Orang tua dan wali: lihat <safety>halaman Keamanan</safety> kami.',
          ],
        },
        {
          id: 'under-13',
          q: 'Aplikasi menulis “SpySocial khusus pemain berusia 13 tahun ke atas”',
          a: [
            o.storeAgeSignals
              ? 'SpySocial khusus pemain berusia 13 tahun ke atas. Kami tidak memverifikasi atau memperkirakan usia: aplikasi mengandalkan tahun lahir yang kamu berikan dan rentang usia yang dibagikan Apple atau Google.'
              : 'SpySocial khusus pemain berusia 13 tahun ke atas. Kami tidak memverifikasi atau memperkirakan usia: aplikasi mengandalkan tahun lahir yang kamu berikan.',
            'Tahun lahir di bawah 13 tahun langsung menghapus akun, dan akun itu tidak bisa dipulihkan.',
            ...(o.storeAgeSignals ? ['Kalau akun Apple atau Google-mu menunjukkan usia yang salah, perbaiki di sana dan aplikasi akan mengizinkanmu bermain. Kalau orang tua atau wali menolak SpySocial lewat toko aplikasi, hanya mereka yang bisa mengubahnya.'] : []),
          ],
        },
      ],
    },
    ...(o.steam
      ? [
          {
            id: 'steam',
            title: "SpySocial di Steam",
            items: [
              {
                id: 'steam-help',
                q: "Bagaimana cara mendapat bantuan untuk SpySocial di Steam?",
                a: [
                  "Kirim email ke <email/>. Sebutkan bahwa kamu main di Steam, lalu tulis nama pengguna SpySocial-mu, apa yang terjadi, dan kapan (dengan zona waktumu). Setiap pesan dibaca langsung oleh orang sungguhan.",
                  "Untuk kabar terbaru dan pemain yang mencari teman main, gabung ke <discord>Discord</discord> kami.",
                ],
              },
              {
                id: 'steam-account',
                q: "Apakah saya butuh akun untuk main di Steam?",
                a: [
                  "Ya, akun SpySocial. Buat akun di dalam permainan dengan kode yang kami kirim lewat email, atau masuk dengan Apple atau Google. Di Steam tidak bisa main sebagai tamu.",
                  "Ini akun yang sama dengan di aplikasi dan di browser, jadi agen, Brankas, dan temanmu ikut bersamamu.",
                ],
              },
              {
                id: 'steam-different',
                q: "Apakah versi Steam berbeda?",
                a: [
                  "Ini permainan yang sama, dengan akun yang sama seperti di ponsel dan di browser.",
                  "Tidak ada yang dijual di versi Steam, dan tidak ada iklan.",
                  "Di Steam tidak ada tombol mikrofon: ketik pertanyaan dan jawabanmu di chat.",
                ],
              },
            ],
          },
        ]
      : []),
    {
      id: 'troubleshooting',
      title: 'Mengatasi masalah',
      items: [
        {
          id: 'which-version',
          q: "Versi mana yang seharusnya saya punya?",
          a: [
            "Kotak <whatsnew>Versi terbaru</whatsnew> di halaman Yang baru menunjukkan SpySocial terbaru untuk iPhone, Android, dan web, tanggal pembaruan terakhirnya, dan isinya.",
            "Untuk mengecek aplikasimu, buka <b>Pengaturan</b>: di bagian bawah tertulis <b>Aplikasimu sudah versi terbaru</b> kalau kamu sudah punya pembaruan terbaru.",
          ],
        },
        {
          id: 'update-not-showing',
          q: 'Pembaruan baru tidak muncul',
          a: [
            'Pembaruan diunduh di latar belakang. Tutup SpySocial sepenuhnya (geser keluar), buka, lalu tutup dan buka sekali lagi.',
            'Kalau itu versi baru di App Store atau Google Play, perbarui di sana.',
            'Versi lama aplikasi masih bisa dibuka, tetapi fitur online memerlukan pembaruan.',
            "Kalau ada pembaruan yang sudah diunduh dan menunggu, aplikasi menampilkan <b>Pembaruan siap</b>. Ketuk <b>Perbarui sekarang</b> untuk menyelesaikannya, atau <b>Nanti</b> untuk menunggu.",
          ],
        },
        {
          id: 'update-ready',
          q: "Apa arti pop-up “Pembaruan siap”?",
          a: [
            "Versi baru sudah selesai diunduh. Ketuk <b>Perbarui sekarang</b> untuk menyelesaikannya: hanya beberapa detik. Di beberapa ponsel, aplikasi malah meminta kamu menutup lalu membuka SpySocial lagi; lakukan itu.",
            "Ketuk <b>Nanti</b> untuk menyembunyikannya sementara. Tidak ada yang terkunci.",
            "Main online butuh versi terbaru, jadi di versi lama kamu tidak bisa main online: Beranda menampilkan <b>Perbarui sekarang</b> yang membuka App Store atau Google Play. Semua fitur offline tetap berfungsi.",
          ],
        },
        {
          id: 'time-to-update',
          q: "Aplikasi bilang Saatnya memperbarui",
          a: [
            "SpySocial hanya membolehkan main online di versi terbaru. Di layar <b>Saatnya memperbarui</b>, ketuk <b>Buka App Store</b> (atau <b>Buka Google Play</b>), perbarui aplikasinya, lalu ketuk <b>Periksa lagi</b>.",
            "Kalau pembaruan tidak mau terunduh, penyimpanan ponselmu mungkin hampir penuh. Kosongkan sedikit ruang, lalu ketuk <b>Periksa lagi</b>.",
            "Semua fitur offline tetap berfungsi selama kamu memperbarui.",
          ],
        },
        {
          id: 'very-busy',
          q: "Kenapa aplikasi bilang sedang sangat ramai?",
          a: [
            "Layar <b>Sedang Sangat Ramai</b> berbunyi “SpySocial sedang sangat ramai. Kamu bisa segera masuk.” Artinya banyak orang mencoba masuk pada saat yang sama.",
            "Kamu tidak perlu melakukan apa-apa: aplikasi akan memasukkanmu sendiri, biasanya dalam sekitar satu menit.",
            "Permainan yang sudah berjalan tetap lanjut.",
            "Jangan instal ulang atau hapus aplikasinya. Akunmu aman.",
            "Untuk melihat keadaannya, cek <b>#help</b> di <discord>Discord</discord> kami.",
          ],
        },
        {
          id: 'laggy',
          q: "Game-nya lag",
          a: [
            "Buka <b>Pengaturan</b>, lalu <b>Performa</b>, dan nyalakan <b>Mode performa</b> (efek lebih sedikit, game lebih mulus). Mode ini mematikan sekaligus <b>Latar bergerak</b>, <b>Item berkilau</b>, <b>Agen diam</b>, <b>Kilau pemuatan</b>, dan <b>Denyut dan cahaya</b>. Untuk memilih satu per satu, matikan dulu <b>Mode performa</b>, lalu matikan yang kamu mau. <b>Momen besar</b> (selebrasi penuh, pengungkapan peran, dan pembalikan kartu) punya sakelar sendiri: Mode performa tidak menyentuhnya, dan kamu bisa mematikannya terpisah. Mati = lebih mulus di ponsel lama.",
            "Membuka banyak Sadapan? Aktifkan <b>Buka Cepat</b> di <b>Pengaturan</b>, <b>Tampilan</b>: langsung terbuka ke hasil. Yang kamu dapat sama saja.",
            "Tutup aplikasi lain, mulai ulang SpySocial, dan pastikan koneksi Wi-Fi atau data selulermu stabil.",
          ],
        },
        {
          id: 'cant-join',
          q: 'Kenapa aku tidak bisa masuk ke room?',
          a: [
            'Periksa kodenya: huruf A sampai Z dan angka 2 sampai 9 (0 dan 1 dibaca O dan I).',
            'Permainan yang sedang berlangsung tidak bisa dimasuki: tunggu sampai selesai. Room-nya juga bisa penuh atau dikunci.',
            'Kalau host mengganti kode, link dan kode QR lama tidak berlaku lagi. Kalau host mengeluarkanmu, kamu tidak bisa kembali ke room itu.',
            'Undangan ke room yang sudah tidak ada langsung menampilkan <b>Undangan ini tidak berlaku</b> atau <b>Room ditutup</b>, sebelum menanyakan tahun lahirmu.',
            'Main online dan Malam Permainan butuh akun tersimpan.',
          ],
        },
        {
          id: 'connection-lost',
          q: 'Koneksiku putus saat bermain',
          a: [
            'Aplikasi tersambung lagi sendiri saat koneksimu kembali.',
            'Pesan chat yang tidak terkirim menampilkan <b>Tidak terkirim</b>. Jika koneksimu kembali dalam 2 menit, pesan itu terkirim lagi sendiri; setelah itu, ketuk pesannya untuk mengirim.',
            'Kalau kamu sampai di Beranda, ketuk <b>Kembali</b> di kartu room-mu. Kursimu tetap disimpan.',
            'Jika aplikasi bilang tidak mendapat jawaban setelah voting, tebakan, pembelian, penghancuran, atau pertukaran, mungkin itu tetap berhasil. Periksa dulu, lalu coba lagi jika belum: tidak ada yang dibayar atau ditukar dua kali.',
          ],
        },
        {
          id: 'app-crashes',
          q: 'Aplikasinya terus crash',
          a: [
            'Perbarui SpySocial di App Store atau Google Play kalau ada pembaruan.',
            'Tutup sepenuhnya (geser keluar), buka, lalu tutup dan buka sekali lagi.',
            'Mulai ulang ponselmu dan cek masih ada ruang kosong: pembaruan bisa gagal di ponsel yang penuh.',
            'Masih crash? Pakai <b>Pengaturan & bantuan</b>, <b>Bantuan & dukungan</b>, <b>Laporkan masalah</b> kalau bisa dibuka, atau email ke <email/> dengan model ponsel, versi sistem, apa yang sedang kamu lakukan, dan waktunya beserta zona waktumu.',
            'Kalau kamu sedang bermain, aplikasi menyambungkanmu lagi, atau ketuk <b>Kembali</b> di kartu room-mu di Beranda. Kursimu tetap disimpan.',
          ],
        },
        ...(o.u6153
          ? [
            {
              id: 'tablet-keyboard',
              q: "Apakah keyboard di layar mengubah tata letak di tablet?",
              a: [
                "Di browser tablet, keyboard di layar tidak lagi mengubah game ke tata letak menyamping: layar tetap tegak selama kamu mengetik.",
                "Halaman terangkat agar kolom yang kamu ketik tetap di atas tombol.",
                "Tablet yang diputar menyamping tetap memakai tata letak tablet aplikasi, bukan tata letak komputer yang lebar.",
              ],
            },
          ]
          : []),
        {
          id: 'game-not-counted',
          q: 'Permainanku tidak dihitung',
          a: [
            'Permainan masuk rekam jejakmu kalau sudah berakhir, berlangsung minimal 2 menit, dan kamu punya kursi, baik kamu main sampai selesai, keluar lebih awal (kalah), atau sedang pergi.',
            'Yang tidak dihitung: permainan yang diakhiri host, permainan yang kurang dari 2 menit, permainan dengan pemain yang terlalu sedikit, pembagian yang dibatalkan, permainan yang ditinggalkan, dikeluarkan dari room, kursi yang tidak pernah kamu datangi, atau menonton. Permainan tanpa pemenang bukan menang dan bukan kalah.',
            'Statistikmu memisahkan Main online dan room privat, jadi cek pengalih di bagian atas.',
            'Room privat tidak pernah memberi Intel atau sadapan, dan permainan Main online hanya memberinya kalau menghasilkan XP.',
            'Untuk bertukar, kamu butuh 3 permainan selesai yang dihitung (masing-masing minimal 2 menit) dan tidak ditandai oleh pemeriksaan permainan adil kami, masing-masing dengan minimal 2 akun tersimpan lain di ponsel lain. Dua ponsel di satu Wi-Fi tidak masalah; akun lain di ponselmu sendiri tidak termasuk 2 akun itu.',
            'Kalau seharusnya dihitung, email ke <email/> dengan nama penggunamu, kode room (kalau ada), dan kapan kamu bermain.',
          ],
        },
        {
          id: 'notifications',
          q: 'Aku tidak menerima notifikasi',
          a: [
            'Izinkan notifikasi untuk SpySocial di pengaturan ponselmu.',
            'Di aplikasi, <b>Privasi & Teman</b> punya tombol untuk permintaan teman, undangan, paket baru, pertukaran, dan Pasar Gelap.',
            'Di Android, notifikasi teman, grup, pertukaran, dan Pasar Gelap ada dalam satu kategori di pengaturan ponsel, <b>Teman, Grup & Pertukaran</b>: mematikannya di sana menghentikan semuanya.',
            'Notifikasi permainan datang saat kamu mencari di Main online, dan pengingat Malam Permainan saat kamu mengetuk <b>Ingatkan aku</b>. Tamu tidak menerimanya.',
            'Pemain di bawah 18 tahun tidak menerima notifikasi sosial, atau jawaban kami soal paket yang mereka kirim ke Komunitas, antara pukul 22.00 dan 07.00.',
          ],
        },
        {
          id: 'contact-support',
          q: 'Bagaimana cara menghubungi dukungan?',
          a: [
            'Email ke <email/>. Untuk urusan akun, kirim dari alamat email akun itu. Setiap pesan dibaca oleh manusia.',
            'Untuk kabar terbaru, Malam Permainan, dan pemain yang mencari teman main, gabung ke <discord>Discord</discord> kami.',
            'Di Beranda, bagian <b>Cari pemain</b> di kartu atas membuka server Discord kami. Tombol ini untuk pemain berusia 16 tahun ke atas, dan pemain 16 atau 17 tahun melihat catatan keamanan singkat lebih dulu.',
          ],
        },
      ],
    },
  ],
}

export default id
