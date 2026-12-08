/**
 * Bank Soal Ujian SMP — Portal CBT Browser
 *
 * Kunci jawaban disimpan dalam format Base64:
 *   "QQ==" -> "A"
 *   "Qg==" -> "B"
 *   "Qw==" -> "C"
 *   "RA==" -> "D"
 */

window.EXAM_CONFIG = {
  validToken: "1899",
  teacherPin: "9981",
  durationMinutes: 45,
  categoryDurations: {
    "Kelas 7 - Informatika": 60,
    "Kelas 9 - Informatika": 60,
    "Kelas 9 - Web Programming": 60,
  },
  maxViolations: 5,
};

window.EXAM_BANK = {
  "Kelas 7 - Informatika": [
    {
      id: "K7-INF-01",
      question: "Berpikir komputasional adalah cara berpikir untuk ....",
      options: {
        A: "bermain komputer",
        B: "menyelesaikan persoalan yang penyelesaiannya dapat dikembangkan untuk dilakukan komputer",
        C: "memperbaiki komputer",
        D: "membuat komputer menjadi manusia",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-02",
      question: "Salah satu fondasi berpikir komputasional adalah ....",
      options: {
        A: "menggambar",
        B: "mengetik",
        C: "dekomposisi",
        D: "mencetak",
      },
      answer: "Qw==",
    },
    {
      id: "K7-INF-03",
      question: "Dekomposisi adalah ....",
      options: {
        A: "menggabungkan semua masalah menjadi satu",
        B: "membagi masalah kompleks menjadi masalah yang lebih kecil",
        C: "menghapus masalah",
        D: "mengabaikan masalah",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-04",
      question:
        "Menyaring bagian penting dari suatu permasalahan dan mengabaikan bagian yang tidak penting disebut ....",
      options: {
        A: "abstraksi",
        B: "algoritma",
        C: "iterasi",
        D: "debugging",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-05",
      question: "Algoritma merupakan ....",
      options: {
        A: "kumpulan gambar",
        B: "langkah-langkah terstruktur untuk melakukan suatu pekerjaan",
        C: "perangkat keras komputer",
        D: "jaringan internet",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-06",
      question: "Contoh algoritma dalam kehidupan sehari-hari adalah ....",
      options: {
        A: "langkah-langkah memasak mi instan",
        B: "menonton televisi",
        C: "mendengarkan musik",
        D: "melihat gambar",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-07",
      question: "Solusi yang baik dalam Informatika pada umumnya diusahakan agar ....",
      options: {
        A: "rumit dan panjang",
        B: "efisien dan efektif",
        C: "mahal dan sulit",
        D: "lambat tetapi aman",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-08",
      question: "Data yang disusun dalam bentuk daftar dalam Informatika sering disebut ....",
      options: {
        A: "list",
        B: "sound",
        C: "sprite",
        D: "stage",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-09",
      question: "Pemrograman visual memungkinkan pengguna membuat program dengan cara ....",
      options: {
        A: "menyusun elemen visual/blok",
        B: "menggambar di kertas",
        C: "mengetik surat",
        D: "mencetak dokumen",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-10",
      question: "Aplikasi pemrograman visual yang dipelajari dalam buku adalah ....",
      options: {
        A: "Excel",
        B: "Word",
        C: "Scratch",
        D: "Paint",
      },
      answer: "Qw==",
    },
    {
      id: "K7-INF-11",
      question: "Dalam Scratch, objek yang digunakan dalam sebuah proyek disebut ....",
      options: {
        A: "worksheet",
        B: "sprite",
        C: "cell",
        D: "formula",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-12",
      question: "Backdrop pada Scratch digunakan sebagai ....",
      options: {
        A: "latar gambar",
        B: "tempat menyimpan rumus",
        C: "pengolah data",
        D: "alat mencetak",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-13",
      question: "Blok Motion pada Scratch digunakan untuk ....",
      options: {
        A: "mengolah angka",
        B: "membuat pergerakan sprite",
        C: "membuat tabel",
        D: "mencari informasi",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-14",
      question: "Perintah yang digunakan untuk menjalankan suatu perintah secara berulang disebut ....",
      options: {
        A: "looping/pengulangan",
        B: "printing",
        C: "saving",
        D: "copying",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-15",
      question: "Data adalah ....",
      options: {
        A: "fakta atau keterangan yang dapat dikumpulkan dan dianalisis",
        B: "hanya gambar",
        C: "hanya suara",
        D: "hanya angka",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-16",
      question: "Data yang dinyatakan dalam bentuk angka disebut data ....",
      options: {
        A: "kualitatif",
        B: "kuantitatif",
        C: "visual",
        D: "digital",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-17",
      question: "Contoh data kuantitatif adalah ....",
      options: {
        A: "warna rambut",
        B: "pendapat siswa",
        C: "tinggi badan",
        D: "jenis olahraga favorit",
      },
      answer: "Qw==",
    },
    {
      id: "K7-INF-18",
      question: "Contoh data kualitatif adalah ....",
      options: {
        A: "berat badan",
        B: "tinggi badan",
        C: "nilai ujian",
        D: "warna mata",
      },
      answer: "RA==",
    },
    {
      id: "K7-INF-19",
      question: "Data yang telah diolah sehingga mempunyai makna dapat menjadi ....",
      options: {
        A: "informasi",
        B: "perangkat keras",
        C: "program",
        D: "jaringan",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-20",
      question: "Salah satu perangkat yang dapat digunakan untuk mengumpulkan data foto adalah ....",
      options: {
        A: "kamera",
        B: "keyboard saja",
        C: "speaker",
        D: "printer",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-21",
      question: "Data yang disajikan dalam bentuk tabel dapat dibuat menjadi ....",
      options: {
        A: "grafik",
        B: "kabel",
        C: "keyboard",
        D: "folder",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-22",
      question: "Perangkat pengolah lembar kerja menggunakan kumpulan baris dan kolom yang disebut ....",
      options: {
        A: "worksheet",
        B: "sprite",
        C: "backdrop",
        D: "browser",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-23",
      question: "Pertemuan antara baris dan kolom pada worksheet disebut ....",
      options: {
        A: "range",
        B: "cell",
        C: "workbook",
        D: "ribbon",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-24",
      question: "Kumpulan beberapa cell disebut ....",
      options: {
        A: "range",
        B: "formula bar",
        C: "workbook",
        D: "menu",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-25",
      question: "Pada alamat cell D3, huruf D menunjukkan ....",
      options: {
        A: "baris",
        B: "kolom",
        C: "worksheet",
        D: "halaman",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-26",
      question: "Pada alamat cell D3, angka 3 menunjukkan ....",
      options: {
        A: "kolom",
        B: "baris",
        C: "workbook",
        D: "range",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-27",
      question: "Fungsi Freeze Panes digunakan untuk ....",
      options: {
        A: "menghapus data",
        B: "membuat baris atau kolom tertentu tetap terlihat saat melakukan scroll",
        C: "mencetak data",
        D: "membuat akun",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-28",
      question: "Literasi informasi adalah kemampuan untuk ....",
      options: {
        A: "mengakses, menilai, mengevaluasi, dan menggunakan informasi secara efektif",
        B: "bermain game sepanjang hari",
        C: "membuat komputer",
        D: "memperbaiki jaringan listrik",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-29",
      question: "Data yang telah diatur atau diolah sehingga memiliki makna disebut ....",
      options: {
        A: "informasi",
        B: "hardware",
        C: "algoritma",
        D: "aplikasi",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-30",
      question: "Salah satu tempat untuk memperoleh informasi di internet adalah ....",
      options: {
        A: "mesin pencari",
        B: "kalkulator",
        C: "printer",
        D: "keyboard",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-31",
      question: "Contoh mesin pencari adalah ....",
      options: {
        A: "Google",
        B: "Excel",
        C: "Scratch",
        D: "PowerPoint",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-32",
      question: "Agar hasil pencarian lebih sesuai dengan kebutuhan, kita perlu menggunakan ....",
      options: {
        A: "kata kunci yang relevan",
        B: "kata secara acak",
        C: "angka sebanyak-banyaknya",
        D: "gambar tanpa keterangan",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-33",
      question: "Mesin pencari bekerja melalui beberapa proses, yaitu ....",
      options: {
        A: "crawling, indexing, dan ranking",
        B: "typing, printing, dan scanning",
        C: "copying, pasting, dan deleting",
        D: "drawing, coloring, dan saving",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-34",
      question: "Proses mesin pencari menjelajahi halaman web disebut ....",
      options: {
        A: "ranking",
        B: "indexing",
        C: "crawling",
        D: "printing",
      },
      answer: "Qw==",
    },
    {
      id: "K7-INF-35",
      question: "Proses menyimpan informasi hasil crawling ke dalam database disebut ....",
      options: {
        A: "indexing",
        B: "browsing",
        C: "chatting",
        D: "downloading",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-36",
      question: "Proses menentukan peringkat halaman web berdasarkan berbagai faktor disebut ....",
      options: {
        A: "crawling",
        B: "ranking",
        C: "editing",
        D: "uploading",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-37",
      question: "Informasi yang dapat dipercaya sebaiknya berasal dari sumber yang ....",
      options: {
        A: "kredibel",
        B: "tidak dikenal",
        C: "tidak jelas",
        D: "tidak memiliki sumber",
      },
      answer: "QQ==",
    },
    {
      id: "K7-INF-38",
      question: "Pernyataan yang dapat dibuktikan kebenarannya disebut ....",
      options: {
        A: "opini",
        B: "fakta",
        C: "hoaks",
        D: "komentar",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-39",
      question: "Pernyataan yang berisi pendapat atau pandangan seseorang disebut ....",
      options: {
        A: "fakta",
        B: "opini",
        C: "data mentah",
        D: "indeks",
      },
      answer: "Qg==",
    },
    {
      id: "K7-INF-40",
      question: "Informasi palsu atau berita bohong disebut ....",
      options: {
        A: "fakta",
        B: "opini",
        C: "hoaks",
        D: "data",
      },
      answer: "Qw==",
    },
  ],

  "Kelas 8 - Informatika": [
    {
      id: "K8-INF-01",
      question:
        "Jaringan komputer yang menghubungkan perangkat-perangkat dalam area geografis terbatas seperti satu gedung sekolah atau laboratorium disebut...",
      options: {
        A: "LAN (Local Area Network)",
        B: "WAN (Wide Area Network)",
        C: "MAN (Metropolitan Area Network)",
        D: "PAN (Personal Area Network)",
      },
      answer: "QQ==",
    },
    {
      id: "K8-INF-02",
      question:
        "Dalam berpikir komputasional, proses memecah masalah besar dan kompleks menjadi bagian-bagian kecil yang lebih mudah diselesaikan disebut...",
      options: {
        A: "Abstraksi",
        B: "Pengenalan Pola",
        C: "Dekomposisi",
        D: "Algoritma",
      },
      answer: "Qw==",
    },
    {
      id: "K8-INF-03",
      question: "Berapakah hasil konversi bilangan biner 1010 menjadi bilangan desimal?",
      options: {
        A: "8",
        B: "10",
        C: "12",
        D: "14",
      },
      answer: "Qg==",
    },
    {
      id: "K8-INF-04",
      question:
        "Upaya penipuan digital dengan menyamar sebagai pihak resmi melalui email atau tautan palsu untuk mencuri data pribadi dan kata sandi disebut...",
      options: {
        A: "Phishing",
        B: "Backup",
        C: "Firewall",
        D: "Enkripsi",
      },
      answer: "QQ==",
    },
    {
      id: "K8-INF-05",
      question:
        "Perangkat jaringan yang bertugas menentukan jalur terbaik dan menghubungkan dua atau lebih jaringan berbeda (misalnya jaringan sekolah ke internet) adalah...",
      options: {
        A: "Repeater",
        B: "Hub",
        C: "Modem Kabel",
        D: "Router",
      },
      answer: "RA==",
    },
    {
      id: "K8-INF-06",
      question:
        "Topologi jaringan yang menghubungkan setiap komputer ke satu perangkat pusat seperti switch atau hub berbentuk menyerupai bintang adalah...",
      options: {
        A: "Topologi Bus",
        B: "Topologi Ring",
        C: "Topologi Star",
        D: "Topologi Mesh",
      },
      answer: "Qw==",
    },
  ],

  "Kelas 9 - Informatika": [
    {
      id: "K9-INF-01",
      question:
        "Proses menyaring detail yang tidak penting dan fokus pada informasi yang penting disebut ...",
      options: {
        A: "abstraksi",
        B: "dekomposisi",
        C: "pengenalan pola",
        D: "penyusunan algoritma",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-02",
      question:
        "Proses menyusun langkah-langkah yang logis dan terstruktur untuk menyelesaikan masalah disebut ...",
      options: {
        A: "abstraksi",
        B: "dekomposisi",
        C: "pengenalan pola",
        D: "penyusunan algoritma",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-03",
      question:
        "Struktur data yang bentuknya seperti pohon terbalik dan memiliki akar disebut ...",
      options: {
        A: "stack",
        B: "graph",
        C: "tree",
        D: "tabel",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-04",
      question: "Simpul yang paling atas pada struktur data tree disebut ...",
      options: {
        A: "leaf",
        B: "root",
        C: "child",
        D: "ruas",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-05",
      question: "Simpul pada tree yang tidak memiliki anak (child) disebut ...",
      options: {
        A: "root",
        B: "parent",
        C: "leaf",
        D: "ruas",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-06",
      question: "Data berikut yang cocok disimpan dalam struktur data tree adalah ...",
      options: {
        A: "jaringan pertemanan di media sosial",
        B: "struktur folder di komputer",
        C: "rute jalan antarkota",
        D: "jalur penerbangan",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-07",
      question:
        "Pada struktur data graph, sesuatu yang dihubungkan (misalnya nama orang atau kota) disebut ...",
      options: {
        A: "ruas",
        B: "simpul",
        C: "akar",
        D: "daun",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-08",
      question: "Pada struktur data graph, penghubung antarsimpul disebut ...",
      options: {
        A: "akar",
        B: "simpul",
        C: "ruas",
        D: "leaf",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-09",
      question:
        "Data jalur transportasi antarkota paling tepat disimpan dalam struktur data ...",
      options: {
        A: "stack",
        B: "folder",
        C: "tabel",
        D: "graph",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-10",
      question: "Langkah pertama dalam analisis data adalah ...",
      options: {
        A: "membuat diagram",
        B: "menentukan tujuan analisis data",
        C: "membersihkan data",
        D: "mempublikasikan hasil",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-11",
      question:
        "Data yang dikumpulkan sendiri, misalnya melalui wawancara atau kuesioner, disebut data ...",
      options: {
        A: "primer",
        B: "sekunder",
        C: "acak",
        D: "tunggal",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-12",
      question:
        "Memeriksa data agar lengkap, tidak ada kesalahan, dan tidak ganda disebut ...",
      options: {
        A: "mengeksplorasi data",
        B: "mengumpulkan data",
        C: "menyiapkan dan membersihkan data",
        D: "memvisualisasikan data",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-13",
      question:
        "Diagram yang paling tepat untuk menunjukkan perubahan data dari waktu ke waktu (tren) adalah ...",
      options: {
        A: "diagram batang",
        B: "diagram lingkaran",
        C: "diagram pencar",
        D: "diagram garis",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-14",
      question:
        "Diagram yang paling tepat untuk menunjukkan proporsi atau komposisi data adalah ...",
      options: {
        A: "diagram lingkaran",
        B: "diagram garis",
        C: "diagram batang",
        D: "diagram pencar",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-15",
      question: "Diagram pencar digunakan untuk menunjukkan ...",
      options: {
        A: "perbandingan satu data saja",
        B: "hubungan antara dua variabel",
        C: "perubahan data setiap tahun",
        D: "komposisi data",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-16",
      question:
        "Kode program yang ditulis satu kali lalu dapat dipakai berulang kali disebut ...",
      options: {
        A: "syntax",
        B: "bug",
        C: "reusable code",
        D: "flowchart",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-17",
      question:
        "Komponen program yang dapat digunakan kembali lebih dari satu kali disebut ...",
      options: {
        A: "modul",
        B: "variabel",
        C: "konstanta",
        D: "keluaran",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-18",
      question: "Pada Scratch, modul dibuat melalui menu ...",
      options: {
        A: "Looks",
        B: "Sound",
        C: "Events",
        D: "My Blocks",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-19",
      question: "Masukan yang diterima oleh sebuah modul disebut ...",
      options: {
        A: "return",
        B: "parameter",
        C: "terminator",
        D: "simpul",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-20",
      question: "Modul yang menjadi titik awal jalannya program disebut modul ...",
      options: {
        A: "tampil",
        B: "luas",
        C: "utama",
        D: "linear",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-21",
      question:
        "Modul yang mengembalikan nilai (memiliki return statement) disebut ...",
      options: {
        A: "function",
        B: "procedure",
        C: "library",
        D: "pseudocode",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-22",
      question: "Modul yang tidak mengembalikan nilai apa pun disebut ...",
      options: {
        A: "function",
        B: "parameter",
        C: "library",
        D: "procedure",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-23",
      question: "Library dalam bahasa Indonesia berarti ...",
      options: {
        A: "perulangan",
        B: "pustaka",
        C: "percabangan",
        D: "variabel",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-24",
      question: "Salah satu manfaat library adalah ...",
      options: {
        A: "membuat komputer menjadi lebih berat",
        B: "menghapus kode program",
        C: "kode dapat digunakan kembali tanpa ditulis ulang",
        D: "menambah kesalahan program",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-25",
      question: "Blok move 10 steps pada Scratch termasuk library ...",
      options: {
        A: "gerakan",
        B: "suara",
        C: "kontrol",
        D: "tampilan",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-26",
      question:
        "Pemrograman yang menyusun program dengan cara menyeret dan menghubungkan blok disebut pemrograman ...",
      options: {
        A: "tekstual",
        B: "bahasa C",
        C: "Python",
        D: "visual blok",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-27",
      question: "Berikut yang termasuk bahasa pemrograman visual blok adalah ...",
      options: {
        A: "Python",
        B: "Scratch",
        C: "C",
        D: "Excel",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-28",
      question: "Berikut yang termasuk bahasa pemrograman tekstual adalah ...",
      options: {
        A: "Scratch",
        B: "Blockly",
        C: "Python",
        D: "flowchart",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-29",
      question: "Perintah untuk menampilkan teks pada bahasa Python adalah ...",
      options: {
        A: "print()",
        B: "repeat",
        C: "blockly",
        D: "return",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-30",
      question: "Perintah untuk menampilkan teks pada bahasa C adalah ...",
      options: {
        A: "input()",
        B: "print()",
        C: "range()",
        D: "printf()",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-31",
      question:
        "Perhatikan kode Python berikut. Keluaran kode tersebut adalah ...\n```python\nx = 5\ny = 3\nprint(x + y)\n```",
      options: {
        A: "2",
        B: "8",
        C: "15",
        D: "53",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-32",
      question:
        'Perhatikan kode Python berikut. Tulisan "Halo" akan ditampilkan sebanyak ...\n```python\nfor i in range(3):\n    print("Halo")\n```',
      options: {
        A: "1 kali",
        B: "2 kali",
        C: "3 kali",
        D: "4 kali",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-33",
      question:
        "Diagram yang menggambarkan urutan langkah atau alur proses dengan simbol-simbol disebut ...",
      options: {
        A: "flowchart",
        B: "pseudocode",
        C: "library",
        D: "parameter",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-34",
      question: "Simbol terminator pada flowchart digunakan untuk menunjukkan ...",
      options: {
        A: "keputusan",
        B: "proses",
        C: "masukan",
        D: "titik awal dan titik akhir",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-35",
      question: "Simbol keputusan pada flowchart digunakan untuk ...",
      options: {
        A: "memulai program",
        B: "percabangan dengan kondisi tertentu",
        C: "mengakhiri program",
        D: "menghubungkan halaman",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-36",
      question:
        "Sebuah flowchart menghitung luas persegi dengan rumus luas = sisi × sisi. Jika sisi = 4, hasil yang dicetak adalah ...",
      options: {
        A: "8",
        B: "12",
        C: "16",
        D: "20",
      },
      answer: "Qw==",
    },
    {
      id: "K9-INF-37",
      question: "Pseudocode adalah ...",
      options: {
        A: "versi sederhana dari algoritma yang mudah dibaca manusia",
        B: "program yang langsung dapat dijalankan komputer",
        C: "gambar yang menggunakan simbol-simbol",
        D: "kumpulan blok pada Scratch",
      },
      answer: "QQ==",
    },
    {
      id: "K9-INF-38",
      question: "Kata CETAK pada pseudocode berfungsi untuk ...",
      options: {
        A: "membaca masukan",
        B: "menghapus data",
        C: "mengulang perintah",
        D: "menampilkan keluaran",
      },
      answer: "RA==",
    },
    {
      id: "K9-INF-39",
      question:
        "Perhatikan pseudocode berikut. Jika sisi = 5, luas yang dicetak adalah ...\n```text\nBACA sisi\nluas <- sisi * sisi\nCETAK luas\n```",
      options: {
        A: "10",
        B: "25",
        C: "20",
        D: "55",
      },
      answer: "Qg==",
    },
    {
      id: "K9-INF-40",
      question:
        "Perhatikan pseudocode berikut. Jika r = 2, luas yang dicetak adalah ...\n```text\nBACA r\nluas <- 3,14 * r * r\nCETAK luas\n```",
      options: {
        A: "6,28",
        B: "25,12",
        C: "12,56",
        D: "3,14",
      },
      answer: "Qw==",
    },
  ],

  "Kelas 7 - Web Programming": [
    {
      id: "K7-WEB-01",
      question:
        "Kepanjangan dari HTML yang menjadi bahasa markah dasar untuk membangun kerangka halaman web adalah...",
      options: {
        A: "High Text Machine Language",
        B: "HyperText Markup Language",
        C: "Hyperlink Text Management Language",
        D: "Home Tool Markup Language",
      },
      answer: "Qg==",
    },
    {
      id: "K7-WEB-02",
      question:
        "Tag HTML manakah yang digunakan untuk membuat judul utama berukuran paling besar pada halaman web?",
      options: {
        A: "<h1>",
        B: "<h6>",
        C: "<head>",
        D: "<title>",
      },
      answer: "QQ==",
    },
    {
      id: "K7-WEB-03",
      question:
        "Untuk membuat sebuah paragraf teks baru di dalam dokumen HTML, tag yang benar digunakan adalah...",
      options: {
        A: "<br>",
        B: "<hr>",
        C: "<p>",
        D: "<div>",
      },
      answer: "Qw==",
    },
    {
      id: "K7-WEB-04",
      question:
        "Tag <a> digunakan untuk membuat hyperlink. Atribut wajib yang menentukan alamat URL tujuan pada tag tersebut adalah...",
      options: {
        A: "src",
        B: "alt",
        C: "link",
        D: "href",
      },
      answer: "RA==",
    },
    {
      id: "K7-WEB-05",
      question:
        "Tag HTML yang berfungsi menampilkan gambar pada halaman web serta memiliki atribut src dan alt adalah...",
      options: {
        A: "<picture>",
        B: "<img>",
        C: "<media>",
        D: "<photo>",
      },
      answer: "Qg==",
    },
    {
      id: "K7-WEB-06",
      question:
        "Bagian struktur HTML yang berisi seluruh konten terlihat oleh pengguna (seperti teks, gambar, dan tombol) berada di dalam tag...",
      options: {
        A: "<head>",
        B: "<meta>",
        C: "<body>",
        D: "<style>",
      },
      answer: "Qw==",
    },
  ],

  "Kelas 8 - Web Programming": [
    {
      id: "K8-WEB-01",
      question:
        "Untuk membuat daftar berurutan menggunakan angka (1, 2, 3) pada HTML, tag pembungkus yang tepat adalah...",
      options: {
        A: "<ol>",
        B: "<ul>",
        C: "<li>",
        D: "<dl>",
      },
      answer: "QQ==",
    },
    {
      id: "K8-WEB-02",
      question:
        "Dalam pembuatan tabel HTML, tag yang berfungsi untuk mendefinisikan satu baris (table row) adalah...",
      options: {
        A: "<td>",
        B: "<th>",
        C: "<tr>",
        D: "<table>",
      },
      answer: "Qw==",
    },
    {
      id: "K8-WEB-03",
      question:
        "Bahasa desain web yang digunakan untuk mengatur warna, jenis huruf, ukuran, dan tata letak elemen HTML adalah...",
      options: {
        A: "SQL",
        B: "CSS",
        C: "JSON",
        D: "XML",
      },
      answer: "Qg==",
    },
    {
      id: "K8-WEB-04",
      question:
        "Dalam penulisan selektor CSS, tanda karakter apakah yang digunakan untuk memilih elemen berdasarkan atribut class?",
      options: {
        A: "Tanda pagar (#)",
        B: "Tanda bintang (*)",
        C: "Tanda titik dua (:)",
        D: "Tanda titik (.)",
      },
      answer: "RA==",
    },
    {
      id: "K8-WEB-05",
      question:
        "Properti CSS yang digunakan untuk mengubah warna teks suatu elemen menjadi biru adalah...",
      options: {
        A: "font-color: blue;",
        B: "text-style: blue;",
        C: "color: blue;",
        D: "background-color: blue;",
      },
      answer: "Qw==",
    },
    {
      id: "K8-WEB-06",
      question:
        "Atribut pada elemen <input> HTML yang membuat kolom isian tidak boleh dikosongkan sebelum formulir dikirim adalah...",
      options: {
        A: "placeholder",
        B: "required",
        C: "disabled",
        D: "readonly",
      },
      answer: "Qg==",
    },
  ],

  "Kelas 9 - Web Programming": [
    {
      id: "K9-WEB-01",
      question: 'Dalam analogi restoran, "dapur" melambangkan...',
      options: {
        A: "Client",
        B: "Server",
        C: "Browser",
        D: "Pengunjung",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-02",
      question: "Tombol di XAMPP Control Panel untuk menjalankan Apache adalah...",
      options: {
        A: "Start",
        B: "Stop",
        C: "Exit",
        D: "Config",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-03",
      question: "Fungsi <br> di dalam echo adalah untuk...",
      options: {
        A: "Menebalkan tulisan",
        B: "Menghapus tulisan",
        C: "Pindah baris",
        D: "Mengganti warna",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-04",
      question: "Komentar beberapa baris di PHP ditulis dengan...",
      options: {
        A: "//",
        B: "#",
        C: "<!-- -->",
        D: "/* */",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-05",
      question: "$nama dan $Nama di PHP dianggap...",
      options: {
        A: "Sama",
        B: "Dua variabel yang berbeda",
        C: "Error",
        D: "Tidak boleh dipakai",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-06",
      question: "$tinggi = 158.5; Variabel $tinggi bertipe...",
      options: {
        A: "Integer",
        B: "String",
        C: "Float",
        D: "Boolean",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-07",
      question: "Tipe data boolean hanya memiliki dua nilai, yaitu...",
      options: {
        A: "true dan false",
        B: "0 dan 1",
        C: "ya dan tidak",
        D: "benar saja",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-08",
      question: 'Jika $nama = "Andi"; maka echo "Nama saya $nama"; menampilkan...',
      options: {
        A: "Nama saya $nama",
        B: "Nama saya nama",
        C: "Andi",
        D: "Nama saya Andi",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-09",
      question: "Hasil dari 2 ** 3 adalah...",
      options: {
        A: "5",
        B: "6",
        C: "8",
        D: "9",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-10",
      question: "$skor = 100; $skor += 50; Nilai $skor sekarang adalah...",
      options: {
        A: "50",
        B: "150",
        C: "100",
        D: "5000",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-11",
      question: "Operator != artinya…",
      options: {
        A: "Tidak sama dengan",
        B: "Sama dengan",
        C: "Lebih dari",
        D: "Kurang dari",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-12",
      question: "Operator && bernilai benar jika…",
      options: {
        A: "Salah satu syarat benar",
        B: "Selalu salah",
        C: "Membalik nilai",
        D: "Kedua syarat benar",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-13",
      question:
        'Perhatikan kode berikut: Tulisan yang muncul adalah...\n```php\n$nilai = 82;\nif ($nilai >= 90) {\n  echo "Nilai A";\n} else if ($nilai >= 80) {\n  echo "Nilai B";\n} else if ($nilai >= 70) {\n  echo "Nilai C";\n} else {\n  echo "Nilai D";\n}\n```',
      options: {
        A: "Nilai A",
        B: "Nilai B",
        C: "Nilai C",
        D: "Nilai D",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-14",
      question: "Bagian default pada switch dijalankan jika...",
      options: {
        A: "Dijalankan paling pertama",
        B: "Selalu dijalankan",
        C: "Tidak ada case yang cocok",
        D: "Program dihentikan",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-15",
      question: "Kegunaan perulangan adalah...",
      options: {
        A: "Menjalankan kode yang sama berkali-kali tanpa menulisnya berulang",
        B: "Menyimpan data",
        C: "Mengambil keputusan",
        D: "Membuat form",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-16",
      question: "Kode for ($i = 1; $i <= 3; $i++) { echo $i; } menampilkan...",
      options: {
        A: "3",
        B: "1",
        C: "12",
        D: "123",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-17",
      question:
        "Perulangan yang cocok dipakai ketika kita tahu berapa kali pengulangan dilakukan adalah...",
      options: {
        A: "while",
        B: "for",
        C: "if",
        D: "switch",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-18",
      question: "$i++ berarti...",
      options: {
        A: "Mengurangi $i satu angka",
        B: "Mengalikan $i",
        C: "Menaikkan $i satu angka",
        D: "Menghapus $i",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-19",
      question: "Fungsi break di dalam perulangan adalah...",
      options: {
        A: "Menghentikan seluruh perulangan",
        B: "Melewati satu putaran saja",
        C: "Mengulang dari awal",
        D: "Menghapus array",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-20",
      question: "Perulangan yang tidak pernah berhenti disebut...",
      options: {
        A: "Loop manis",
        B: "Infinite loop",
        C: "Array",
        D: "Function",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-21",
      question: "Array adalah...",
      options: {
        A: "Variabel yang hanya menyimpan satu angka",
        B: "Variabel yang hanya menyimpan satu huruf",
        C: "Sebuah tombol",
        D: "Variabel yang bisa menyimpan banyak data sekaligus",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-22",
      question: "Indeks pertama pada array adalah...",
      options: {
        A: "0",
        B: "1",
        C: "2",
        D: "-1",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-23",
      question: '$buah = ["Apel", "Jeruk", "Mangga"]; echo $buah[2]; menampilkan...',
      options: {
        A: "Apel",
        B: "Jeruk",
        C: "Mangga",
        D: "Error",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-24",
      question: "Fungsi count($buah) digunakan untuk...",
      options: {
        A: "Menghapus data",
        B: "Menghitung jumlah data array",
        C: "Mengurutkan data",
        D: "Menambah data",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-25",
      question: '$buah[] = "Melon"; berfungsi untuk...',
      options: {
        A: "Mengubah data pertama",
        B: "Menghapus Melon",
        C: "Mengurutkan array",
        D: "Menambah data di posisi paling belakang",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-26",
      question: "Tanda => dipakai pada...",
      options: {
        A: "Array asosiatif (pasangan key dan value)",
        B: "Perbandingan angka",
        C: "Pengurangan",
        D: "Komentar",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-27",
      question: "foreach digunakan untuk...",
      options: {
        A: "Menghitung angka",
        B: "Membuat fungsi",
        C: "Membaca seluruh isi array",
        D: "Membuka file",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-28",
      question: "Function adalah...",
      options: {
        A: "Satu buah angka",
        B: "Blok kode yang diberi nama dan bisa dipanggil kapan saja",
        C: "Jenis variabel",
        D: "Jenis komentar",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-29",
      question: "Kata kunci untuk membuat fungsi di PHP adalah...",
      options: {
        A: "make",
        B: "new",
        C: "create",
        D: "function",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-30",
      question: "Parameter pada function adalah...",
      options: {
        A: "Data yang dikirim ke dalam function",
        B: "Hasil akhir function",
        C: "Komentar",
        D: "Nama file",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-31",
      question:
        "Perhatikan kode berikut: Hasil yang ditampilkan adalah...\n```php\nfunction tambah($a, $b) {\n  return $a + $b;\n}\necho tambah(4, 6);\n```",
      options: {
        A: "46",
        B: "4",
        C: "10",
        D: "24",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-32",
      question: 'strtoupper("halo") menghasilkan...',
      options: {
        A: "halo",
        B: "HALO",
        C: "Halo",
        D: "hALO",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-33",
      question: 'strlen("Halo") menghasilkan...',
      options: {
        A: "4",
        B: "3",
        C: "5",
        D: "2",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-34",
      question: "rand(1, 6) menghasilkan...",
      options: {
        A: "Selalu 1",
        B: "Selalu 6",
        C: "Jumlah dari 1 dan 6",
        D: "Angka acak dari 1 sampai 6",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-35",
      question: "Kode PHP yang disisipkan di dalam HTML dibungkus dengan...",
      options: {
        A: "<script> ... </script>",
        B: "<php> ... </php>",
        C: "<?php ... ?>",
        D: "<html> ... </html>",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-36",
      question: 'date("d-m-Y") digunakan untuk menampilkan...',
      options: {
        A: "Nama pengguna",
        B: "Tanggal hari ini",
        C: "Hasil perhitungan",
        D: "Jumlah data array",
      },
      answer: "Qg==",
    },
    {
      id: "K9-WEB-37",
      question: "Atribut name pada <input> berfungsi sebagai...",
      options: {
        A: "Warna kotak isian",
        B: "Ukuran kotak isian",
        C: "Jenis huruf",
        D: "Label data agar bisa diambil oleh PHP",
      },
      answer: "RA==",
    },
    {
      id: "K9-WEB-38",
      question: "$_POST digunakan untuk...",
      options: {
        A: "Menerima data yang dikirim dari form",
        B: "Membuat perulangan",
        C: "Menulis komentar",
        D: "Menggabungkan teks",
      },
      answer: "QQ==",
    },
    {
      id: "K9-WEB-39",
      question: "Fungsi isset() digunakan untuk...",
      options: {
        A: "Membulatkan angka",
        B: "Mengubah huruf menjadi besar",
        C: "Mengecek apakah data sudah ada/dikirim",
        D: "Menghitung jumlah karakter",
      },
      answer: "Qw==",
    },
    {
      id: "K9-WEB-40",
      question: '<form method="post"> berarti data form...',
      options: {
        A: "Ditampilkan di alamat (URL)",
        B: "Dikirim secara tersembunyi ke server",
        C: "Dihapus",
        D: "Disimpan di kertas",
      },
      answer: "Qg==",
    },
  ],
};
