import type { ParseErrorCode, ResultCategory } from '../types/instagram';

export type Language = 'id' | 'en';

export interface GuideStepContent {
  number: number;
  title: string;
  summary: string;
  details: string[];
  callout?: {
    tone: 'critical' | 'tip' | 'security';
    label: string;
    text: string;
  };
  iconKey:
    | 'profile'
    | 'accounts_center'
    | 'permissions'
    | 'create_export'
    | 'device'
    | 'email'
    | 'customize'
    | 'date_range'
    | 'json_format'
    | 'start_export'
    | 'wait'
    | 'download'
    | 'extract'
    | 'select_files'
    | 'analyze';
}

export interface FaqItemContent {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationBundle {
  metaTitle: string;
  brandSubtitle: string;
  skipToContent: string;
  nav: {
    home: string;
    guide: string;
    about: string;
    faq: string;
    themeToDark: string;
    themeToLight: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    privacyNote: string;
    guideButton: string;
    demoButton: string;
    howFastNote: string;
    editorialCaption: string;
  };
  upload: {
    sectionLabel: string;
    followersTitle: string;
    followersTag: string;
    followersHint: string;
    followersExamples: string;
    followersDropPrompt: string;
    followersAddMore: string;
    followingTitle: string;
    followingTag: string;
    followingHint: string;
    followingExamples: string;
    followingDropPrompt: string;
    followingReplace: string;
    dragActive: string;
    selectFile: string;
    removeFile: string;
    swapAction: string;
    validBadge: string;
    emptyValidBadge: string;
    accountsDetected: (count: number) => string;
    duplicatesMerged: (count: number) => string;
    analyzeButton: string;
    analyzingLabel: string;
    missingBothHint: string;
    missingFollowersHint: string;
    missingFollowingHint: string;
    fixErrorsHint: string;
    errors: Record<ParseErrorCode, string>;
    swappedToFollowingHint: string;
    swappedToFollowersHint: string;
  };
  guide: {
    sectionTitle: string;
    sectionSubtitle: string;
    openModalButton: string;
    modalTitle: string;
    modalSubtitle: string;
    stepOf: (current: number, total: number) => string;
    variationNote: string;
    previous: string;
    next: string;
    finish: string;
    close: string;
    jumpToStep: (step: number) => string;
    steps: GuideStepContent[];
  };
  dashboard: {
    heading: string;
    demoBannerTitle: string;
    demoBannerText: string;
    exitDemoButton: string;
    resetButton: string;
    resetConfirmTitle: string;
    resetConfirmBody: string;
    resetConfirmAction: string;
    resetCancelAction: string;
    processedSummary: (followersFiles: number, duplicatesRemoved: number, durationMs: number) => string;
    cards: {
      notFollowingBack: string;
      notFollowingBackSub: string;
      notFollowingBackRatio: (percent: number) => string;
      followers: string;
      followersSub: string;
      following: string;
      followingSub: string;
      mutual: string;
      mutualSub: string;
      notFollowedBack: string;
      notFollowedBackSub: string;
    };
    charts: {
      followingTitle: string;
      followingQuestion: string;
      followingDenominator: (total: number) => string;
      followersTitle: string;
      followersQuestion: string;
      followersDenominator: (total: number) => string;
      comparisonTitle: string;
      comparisonQuestion: string;
      mutualLabel: string;
      notFollowingBackLabel: string;
      notFollowedBackLabel: string;
      noFollowingData: string;
      noFollowersData: string;
      noAccountData: string;
      ofTotalUnique: (count: number) => string;
      hoverHint: string;
      srTableCaptionFollowing: string;
      srTableCaptionFollowers: string;
      srTableCaptionComparison: string;
    };
    tabs: Record<ResultCategory, string>;
    toolbar: {
      searchLabel: string;
      searchPlaceholder: string;
      clearSearch: string;
      sortAsc: string;
      sortDesc: string;
      exportCsv: string;
      exportTxt: string;
      copyList: string;
      showingCount: (shown: number, total: number) => string;
    };
    list: {
      copyUsername: string;
      copied: string;
      openProfile: string;
      invalidUsernameUrl: string;
      relationLabels: {
        mutual: string;
        not_following_back: string;
        not_followed_back: string;
      };
      emptyCategoryTitle: Record<ResultCategory, string>;
      emptyCategoryBody: Record<ResultCategory, string>;
      emptySearchTitle: string;
      emptySearchBody: (query: string) => string;
      paginationInfo: (page: number, totalPages: number) => string;
      prevPage: string;
      nextPage: string;
    };
  };
  about: {
    panelTitle: string;
    panelSubtitle: string;
    closePanel: string;
    storyParagraphs: string[];
    storyHandle: string;
    role: string;
    university: string;
    linksTitle: string;
    portfolio: string;
    github: string;
    instagram: string;
    repository: string;
    saweriaTitle: string;
    saweriaText: string;
    saweriaButton: string;
    saweriaNote: string;
    privacyTitle: string;
    privacyLead: string;
    privacyPoints: string[];
  };
  faq: {
    sectionTitle: string;
    sectionSubtitle: string;
    disclaimerLabel: string;
    disclaimer: string;
    items: FaqItemContent[];
  };
  footer: {
    tagline: string;
    aboutLink: string;
    madeBy: string;
    disclaimer: string;
    portfolioAriaLabel: string;
    instagramAriaLabel: string;
    githubAriaLabel: string;
    saweriaAriaLabel: string;
  };
  toasts: {
    copiedUsername: (username: string) => string;
    copiedList: (count: number) => string;
    copyFailed: string;
    exportedCsv: (filename: string) => string;
    exportedTxt: (filename: string) => string;
    analysisReady: (notFollowingBack: number) => string;
    demoLoaded: string;
    dataCleared: string;
    filesSwapped: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  id: {
    metaTitle: 'follback | Instagram Follower Analyzer',
    brandSubtitle: 'Instagram Follower Analyzer',
    skipToContent: 'Langsung ke konten utama',
    nav: {
      home: 'Beranda',
      guide: 'Panduan',
      about: 'Tentang',
      faq: 'FAQ',
      themeToDark: 'Aktifkan mode gelap',
      themeToLight: 'Aktifkan mode terang',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      titleLine1: 'Siapa yang',
      titleLine2: 'ngga follback?',
      subtitle:
        'Masukkan file ekspor JSON resmi Instagram kamu untuk melihat akun mutual, yang belum follback, dan followers yang belum kamu follow balik. Semua diproses lokal tanpa login.',
      privacyNote: 'Data diproses sepenuhnya di perangkatmu',
      guideButton: 'Bingung gimana caranya?',
      demoButton: 'Coba Demo',
      howFastNote: 'Mendukung beberapa file followers sekaligus (followers_1.json, followers_2.json, dst.)',
      editorialCaption: 'Dua file JSON resmi. Satu peta hubungan akun yang jujur.',
    },
    upload: {
      sectionLabel: 'Area unggah file JSON Instagram',
      followersTitle: 'Followers JSON',
      followersTag: 'Bisa multi-file',
      followersHint: 'Pilih satu atau beberapa file jika daftar followers kamu dipecah Meta.',
      followersExamples: 'followers.json, followers_1.json, followers_2.json',
      followersDropPrompt: 'Tarik file followers ke sini, atau klik untuk memilih',
      followersAddMore: 'Tambah file followers lain',
      followingTitle: 'Following JSON',
      followingTag: '1 file utama',
      followingHint: 'Pilih file daftar akun yang saat ini sedang kamu ikuti.',
      followingExamples: 'following.json',
      followingDropPrompt: 'Tarik file following ke sini, atau klik untuk memilih',
      followingReplace: 'Ganti file following',
      dragActive: 'Lepaskan file JSON di sini',
      selectFile: 'Pilih file JSON',
      removeFile: 'Hapus file',
      swapAction: 'Pindahkan ke kolom yang tepat',
      validBadge: 'Valid',
      emptyValidBadge: 'Kosong (valid)',
      accountsDetected: (count) => `${count.toLocaleString('id-ID')} akun terdeteksi`,
      duplicatesMerged: (count) => `${count.toLocaleString('id-ID')} duplikat digabung`,
      analyzeButton: 'Mulai Analisis',
      analyzingLabel: 'Memproses data...',
      missingBothHint: 'Pilih minimal satu file Followers JSON dan satu file Following JSON untuk memulai.',
      missingFollowersHint: 'Tambahkan file Followers JSON terlebih dahulu.',
      missingFollowingHint: 'Tambahkan file Following JSON terlebih dahulu.',
      fixErrorsHint: 'Perbaiki atau hapus file yang bermasalah di atas sebelum melanjutkan.',
      errors: {
        EMPTY_FILE: 'File ini kosong dan tidak berisi data JSON.',
        INVALID_JSON: 'Format JSON tidak valid atau file rusak. Pastikan file berasal dari ekspor format JSON, bukan HTML.',
        UNSUPPORTED_STRUCTURE:
          'Struktur JSON tidak dikenali sebagai daftar followers/following Instagram. Pastikan memilih file di dalam folder followers_and_following.',
        MISSING_FIELDS: 'Data akun ditemukan tetapi username tidak terbaca pada setiap entri.',
        SWAPPED_FILE: 'File ini terlihat tertukar dengan kolom satunya.',
        FILE_READ_ERROR: 'Gagal membaca file dari perangkat. Coba pilih ulang file tersebut.',
      },
      swappedToFollowingHint:
        'Struktur file ini cocok dengan Following (relationships_following), tetapi dimasukkan ke kolom Followers.',
      swappedToFollowersHint:
        'Struktur atau nama file ini cocok dengan Followers, tetapi dimasukkan ke kolom Following.',
    },
    guide: {
      sectionTitle: 'Belum punya file JSON dari Instagram?',
      sectionSubtitle:
        'Ikuti panduan 15 langkah singkat untuk mengunduh arsip followers dan following langsung dari Pusat Akun Meta tanpa aplikasi pihak ketiga.',
      openModalButton: 'Buka Panduan 15 Langkah',
      modalTitle: 'Cara Unduh File JSON Instagram',
      modalSubtitle: 'Panduan langkah demi langkah untuk follback',
      stepOf: (current, total) => `Langkah ${current} dari ${total}`,
      variationNote:
        'Catatan: Nama dan letak menu di aplikasi Instagram atau Pusat Akun Meta dapat sedikit berbeda tergantung versi aplikasi dan perangkat yang digunakan.',
      previous: 'Sebelumnya',
      next: 'Lanjut',
      finish: 'Selesai & Unggah File',
      close: 'Tutup panduan',
      jumpToStep: (step) => `Ke langkah ${step}`,
      steps: [
        {
          number: 1,
          title: 'Buka profil Instagram',
          summary: 'Masuk ke profil akun yang ingin kamu analisis.',
          details: [
            'Buka aplikasi Instagram menggunakan akun yang ingin kamu cek.',
            'Masuk ke halaman profil kamu.',
            'Ketuk ikon menu pengaturan (garis tiga) di pojok kanan atas profil.',
          ],
          iconKey: 'profile',
        },
        {
          number: 2,
          title: 'Masuk ke Pusat Akun Meta',
          summary: 'Buka menu pengaturan untuk menuju Pusat Akun Meta.',
          details: [
            'Buka menu "Pengaturan dan aktivitas".',
            'Pilih "Pusat Akun" (Accounts Center).',
            'Jika tidak langsung terlihat, cari melalui kolom pencarian di pengaturan akun.',
          ],
          iconKey: 'accounts_center',
        },
        {
          number: 3,
          title: 'Informasi dan izin Anda',
          summary: 'Temukan menu ekspor data akun.',
          details: [
            'Pilih menu "Informasi dan izin Anda".',
            'Cari opsi "Ekspor informasi Anda" atau "Unduh informasi Anda" sesuai versi aplikasi Instagram yang kamu pakai.',
          ],
          iconKey: 'permissions',
        },
        {
          number: 4,
          title: 'Buat ekspor',
          summary: 'Pilih akun Instagram yang datanya ingin diekspor.',
          details: [
            'Ketuk tombol "Buat ekspor" atau "Unduh atau transfer informasi".',
            'Jika beberapa akun terhubung di Pusat Akun Meta, pilih hanya akun Instagram yang ingin kamu analisis.',
          ],
          iconKey: 'create_export',
        },
        {
          number: 5,
          title: 'Ekspor ke perangkat',
          summary: 'Simpan hasil ekspor langsung ke perangkatmu.',
          details: [
            'Pilih opsi "Ekspor ke perangkat" (Unduh ke perangkat).',
            'Tidak perlu memilih layanan penyimpanan eksternal.',
          ],
          iconKey: 'device',
        },
        {
          number: 6,
          title: 'Pengaturan email',
          summary: 'Pastikan email pemberitahuan sudah benar.',
          details: [
            'Periksa atau isi alamat email yang aktif.',
            'Instagram akan mengirim pemberitahuan lewat email ketika arsip ekspor sudah siap diunduh.',
          ],
          iconKey: 'email',
        },
        {
          number: 7,
          title: 'Sesuaikan informasi',
          summary: 'Pilih HANYA data Followers dan Following.',
          details: [
            'Buka opsi untuk menyesuaikan informasi yang akan diekspor (beberapa informasi saja).',
            'Hapus centang pada data lain.',
            'Centang HANYA bagian "Followers and Following" (Pengikut dan Mengikuti).',
          ],
          callout: {
            tone: 'tip',
            label: 'Hemat waktu & lebih privat',
            text: 'follback tidak membutuhkan pesan DM, foto, video, riwayat pencarian, atau data pribadi lainnya.',
          },
          iconKey: 'customize',
        },
        {
          number: 8,
          title: 'Rentang tanggal',
          summary: 'Pilih "Sepanjang waktu" agar daftar lengkap.',
          details: [
            'Buka pengaturan "Rentang tanggal" (Date range).',
            'Pilih "Sepanjang waktu" (All time).',
            'Jika kamu memilih rentang terbatas (misalnya setahun terakhir), akun lama yang kamu follow atau yang mem-follow kamu bisa tidak ikut tercatat.',
          ],
          callout: {
            tone: 'tip',
            label: 'Kenapa sepanjang waktu?',
            text: 'Rentang waktu pendek hanya memuat aktivitas follow baru dan membuat hasil perbandingan jadi tidak lengkap.',
          },
          iconKey: 'date_range',
        },
        {
          number: 9,
          title: 'Pilih format JSON',
          summary: 'Wajib pilih format JSON, jangan HTML.',
          details: [
            'Buka bagian "Format" pada halaman pengaturan ekspor.',
            'Pilih format JSON.',
            'JANGAN memilih HTML karena file HTML tidak bisa dibaca otomatis oleh mesin analisis follback.',
          ],
          callout: {
            tone: 'critical',
            label: 'Langkah paling penting',
            text: 'Wajib pilih JSON. Jika terlanjur mengunduh format HTML, kamu perlu membuat permintaan ekspor baru dalam format JSON.',
          },
          iconKey: 'json_format',
        },
        {
          number: 10,
          title: 'Mulai ekspor',
          summary: 'Konfirmasi pengaturan lalu mulai proses ekspor.',
          details: [
            'Periksa kembali: akun sudah benar, data hanya Followers & Following, rentang Sepanjang waktu, format JSON.',
            'Ketuk "Mulai ekspor" (Buat file).',
            'Jika Instagram meminta kata sandi atau verifikasi, selesaikan hanya di aplikasi atau situs resmi Instagram/Meta.',
          ],
          callout: {
            tone: 'security',
            label: 'Catatan keamanan',
            text: 'follback tidak pernah meminta username login, password, atau kode OTP Instagram kamu.',
          },
          iconKey: 'start_export',
        },
        {
          number: 11,
          title: 'Tunggu file tersedia',
          summary: 'Instagram sedang menyiapkan file arsipmu.',
          details: [
            'Tunggu sampai Instagram selesai memproses permintaan ekspor.',
            'Durasi pemrosesan bervariasi tergantung ukuran akun dan antrean dari pihak Meta.',
          ],
          iconKey: 'wait',
        },
        {
          number: 12,
          title: 'Unduh file',
          summary: 'Unduh arsip ZIP resmi dari Instagram.',
          details: [
            'Setelah mendapat notifikasi email atau pemberitahuan di aplikasi, buka kembali menu "Ekspor informasi Anda".',
            'Unduh file yang tersedia. Umumnya file berbentuk arsip ZIP.',
          ],
          iconKey: 'download',
        },
        {
          number: 13,
          title: 'Ekstrak file ZIP',
          summary: 'Buka arsip ZIP dan cari folder followers_and_following.',
          details: [
            'Ekstrak file ZIP menggunakan pengelola file bawaan HP atau laptop.',
            'Buka folder hasil ekstrak, lalu cari folder "followers_and_following" (biasanya di dalam folder connections).',
            'Letak folder dan nama file bisa sedikit berbeda sesuai format ekspor Instagram terbaru.',
          ],
          iconKey: 'extract',
        },
        {
          number: 14,
          title: 'Pilih file JSON',
          summary: 'Masukkan file followers dan following ke follback.',
          details: [
            'Masukkan file followers (misalnya followers_1.json) ke kolom Followers JSON.',
            'Jika followers kamu terpecah jadi beberapa file (followers_1.json, followers_2.json, dst.), pilih semua file followers tersebut sekaligus.',
            'Masukkan file following.json ke kolom Following JSON.',
          ],
          iconKey: 'select_files',
        },
        {
          number: 15,
          title: 'Mulai analisis',
          summary: 'Klik "Mulai Analisis" dan lihat hasilnya langsung.',
          details: [
            'Pastikan kedua kolom sudah bertanda valid.',
            'Klik tombol "Mulai Analisis".',
            'Dashboard akan langsung menampilkan ringkasan, tiga grafik hubungan, dan daftar akun yang bisa dicari serta diekspor ke CSV atau TXT.',
          ],
          iconKey: 'analyze',
        },
      ],
    },
    dashboard: {
      heading: 'Hasil Analisis Hubungan Akun',
      demoBannerTitle: 'Mode Demo (Data Contoh Fiktif)',
      demoBannerText:
        'Semua username dan angka di bawah adalah data sintetis yang diproses oleh mesin analisis follback. Bukan berasal dari akun Instagram sungguhan.',
      exitDemoButton: 'Keluar Demo & Upload Asli',
      resetButton: 'Reset Analisis',
      resetConfirmTitle: 'Hapus data analisis dari sesi ini?',
      resetConfirmBody:
        'File yang dipilih dan seluruh hasil analisis di memori browser akan dikosongkan. Kamu bisa mengunggah file baru kapan saja.',
      resetConfirmAction: 'Ya, Hapus Data',
      resetCancelAction: 'Batal',
      processedSummary: (followersFiles, duplicatesRemoved, durationMs) =>
        `Diproses lokal dalam ${durationMs} ms dari ${followersFiles} file followers` +
        (duplicatesRemoved > 0 ? ` (${duplicatesRemoved} duplikat digabung)` : ''),
      cards: {
        notFollowingBack: 'Tidak Follback',
        notFollowingBackSub: 'Kamu follow, mereka belum follow balik',
        notFollowingBackRatio: (percent) => `${percent}% dari total following`,
        followers: 'Total Followers',
        followersSub: 'Akun unik yang mengikuti kamu',
        following: 'Total Following',
        followingSub: 'Akun unik yang kamu ikuti',
        mutual: 'Mutual',
        mutualSub: 'Saling mengikuti dua arah',
        notFollowedBack: 'Belum Kamu Follback',
        notFollowedBackSub: 'Mereka follow kamu, belum kamu follow balik',
      },
      charts: {
        followingTitle: 'Ringkasan Daftar Following',
        followingQuestion: 'Dari akun yang kamu follow, berapa yang follback?',
        followingDenominator: (total) => `Basis: ${total.toLocaleString('id-ID')} following`,
        followersTitle: 'Komposisi Daftar Followers',
        followersQuestion: 'Dari akun yang mem-follow kamu, berapa yang sudah mutual?',
        followersDenominator: (total) => `Basis: ${total.toLocaleString('id-ID')} followers`,
        comparisonTitle: 'Perbandingan Kategori Hubungan',
        comparisonQuestion: 'Bandingkan langsung ukuran tiap kelompok akun unik dari gabungan kedua file.',
        mutualLabel: 'Mutual',
        notFollowingBackLabel: 'Tidak follback',
        notFollowedBackLabel: 'Belum kamu follback',
        noFollowingData: 'Daftar following kosong sehingga rasio tidak dihitung.',
        noFollowersData: 'Daftar followers kosong sehingga komposisi tidak dihitung.',
        noAccountData: 'Belum ada akun unik untuk ditampilkan.',
        ofTotalUnique: (count) => `Total ${count.toLocaleString('id-ID')} akun unik`,
        hoverHint: 'Arahkan kursor atau sentuh segmen untuk menyorot detail.',
        srTableCaptionFollowing: 'Ringkasan persentase akun mutual dan tidak follback terhadap total following',
        srTableCaptionFollowers: 'Komposisi akun mutual dan belum kamu follback terhadap total followers',
        srTableCaptionComparison: 'Perbandingan jumlah akun pada setiap kategori hubungan',
      },
      tabs: {
        not_following_back: 'Tidak follback',
        mutual: 'Mutual',
        not_followed_back: 'Belum kamu follback',
        all_followers: 'Semua followers',
        all_following: 'Semua following',
      },
      toolbar: {
        searchLabel: 'Cari username',
        searchPlaceholder: 'Cari username...',
        clearSearch: 'Hapus pencarian',
        sortAsc: 'Urutkan A ke Z',
        sortDesc: 'Urutkan Z ke A',
        exportCsv: 'Export CSV',
        exportTxt: 'Export TXT',
        copyList: 'Salin Daftar',
        showingCount: (shown, total) =>
          `Menampilkan ${shown.toLocaleString('id-ID')} dari ${total.toLocaleString('id-ID')} akun`,
      },
      list: {
        copyUsername: 'Salin',
        copied: 'Tersalin',
        openProfile: 'Profil',
        invalidUsernameUrl: 'URL tidak tersedia',
        relationLabels: {
          mutual: 'Mutual',
          not_following_back: 'Tidak follback',
          not_followed_back: 'Belum kamu follback',
        },
        emptyCategoryTitle: {
          not_following_back: 'Semua yang kamu follow sudah follback',
          mutual: 'Belum ada akun mutual',
          not_followed_back: 'Kamu sudah follback semua followers kamu',
          all_followers: 'Daftar followers kosong',
          all_following: 'Daftar following kosong',
        },
        emptyCategoryBody: {
          not_following_back: 'Tidak ada akun pada kategori tidak follback dari file yang diunggah.',
          mutual: 'Tidak ditemukan akun yang saling mengikuti pada kedua file tersebut.',
          not_followed_back: 'Setiap akun di daftar followers sudah ada di daftar following kamu.',
          all_followers: 'File followers yang diunggah tidak memiliki entri akun.',
          all_following: 'File following yang diunggah tidak memiliki entri akun.',
        },
        emptySearchTitle: 'Username tidak ditemukan',
        emptySearchBody: (query) => `Tidak ada akun yang cocok dengan "${query}" di kategori ini.`,
        paginationInfo: (page, totalPages) => `Halaman ${page} dari ${totalPages}`,
        prevPage: 'Sebelumnya',
        nextPage: 'Berikutnya',
      },
    },
    about: {
      panelTitle: 'Tentang follback',
      panelSubtitle: 'Cerita pembuat & arsitektur privasi lokal',
      closePanel: 'Tutup panel tentang',
      storyParagraphs: [
        'follback dibikin karena gabut dan ngga tahu mau ngapain lagi. Sekalian penasaran kenapa followers makin lama makin berkurang, wkwk.',
        'Kalau mau pakai, silakan. Gratis 100%, ngga perlu login, dan data kamu diproses langsung di perangkatmu. Tenang, web ini juga ngga bakal minta akses ke akunmu yang ngga seberapa itu.',
        'Selamat mencoba! Kalau masih nemu bug, langsung DM Instagram gue biar bisa diperbaiki.',
      ],
      storyHandle: '@_aseptampan',
      role: 'Mahasiswa Informatika',
      university: 'Universitas Negeri Padang',
      linksTitle: 'Tautan Resmi',
      portfolio: 'Portofolio',
      github: 'GitHub',
      instagram: 'Instagram',
      repository: 'Repositori Proyek',
      saweriaTitle: 'Dukung Developer',
      saweriaText: 'Kalau web ini membantu, boleh traktir developer biar makin semangat ngulik wkwk.',
      saweriaButton: 'Traktir Developer',
      saweriaNote: 'Sepenuhnya sukarela via Saweria.',
      privacyTitle: 'Privasi & Pemrosesan Lokal',
      privacyLead:
        'follback berjalan sebagai aplikasi statis murni. Tidak ada server backend yang menerima file ekspor Instagram kamu.',
      privacyPoints: [
        'Tanpa login, tanpa password, dan tanpa cookie sesi Instagram.',
        'File JSON hanya dibaca di memori browser saat tab ini terbuka.',
        'Username dan daftar akun tidak disimpan ke localStorage atau database.',
        'Klik "Reset Analisis" atau muat ulang halaman untuk membersihkan seluruh data.',
      ],
    },
    faq: {
      sectionTitle: 'Pertanyaan yang Sering Diajukan',
      sectionSubtitle: 'Jawaban ringkas soal cara kerja follback, privasi, dan batasan satu snapshot.',
      disclaimerLabel: 'Pemberitahuan Independen',
      disclaimer:
        'Aplikasi ini merupakan proyek independen dan tidak berafiliasi dengan Instagram maupun Meta.',
      items: [
        {
          id: 'free',
          question: 'Apakah aplikasi ini gratis?',
          answer:
            'Ya, follback gratis digunakan sepenuhnya tanpa batas jumlah pengecekan dan tanpa perlu membuat akun.',
        },
        {
          id: 'login',
          question: 'Apakah harus login Instagram?',
          answer:
            'Tidak. Kamu tidak perlu memasukkan username login, kata sandi, atau kode OTP di sini. follback hanya membaca file ekspor JSON resmi yang kamu unduh sendiri dari Instagram.',
        },
        {
          id: 'storage',
          question: 'Apakah file JSON saya disimpan?',
          answer:
            'Tidak. File diproses langsung di memori browser perangkatmu dan tidak dikirim ke server mana pun. Saat halaman dimuat ulang atau tombol Reset Analisis ditekan, data langsung hilang dari memori.',
        },
        {
          id: 'why-json',
          question: 'Mengapa format harus JSON?',
          answer:
            'Format JSON terstruktur secara konsisten untuk dibaca program sehingga proses pencocokan ribuan username cepat dan akurat. Format HTML ditujukan untuk dibaca manusia di browser dan strukturnya sering berubah.',
        },
        {
          id: 'diff-count',
          question: 'Mengapa hasil analisis bisa berbeda dari Instagram?',
          answer:
            'File ekspor adalah potret data pada saat file dibuat. Perbedaan angka bisa muncul karena ada akun yang dinonaktifkan, dihapus, terkena pembatasan, baru saja berubah setelah file diunduh, atau karena rentang tanggal ekspor tidak dipilih "Sepanjang waktu".',
        },
        {
          id: 'all-time',
          question: 'Mengapa harus memilih rentang sepanjang waktu?',
          answer:
            'Jika kamu memilih rentang waktu pendek (misalnya 1 tahun terakhir), Instagram hanya menyertakan akun yang terhubung dalam periode tersebut. Akun lama bisa tidak tercatat sehingga hasil perbandingan tidak lengkap.',
        },
        {
          id: 'multiple-files',
          question: 'Bagaimana jika ada beberapa followers JSON?',
          answer:
            'Instagram sering memecah daftar followers besar menjadi followers_1.json, followers_2.json, dan seterusnya. Kamu bisa memilih semua file followers sekaligus di kolom Followers JSON, dan follback otomatis menggabungkan serta menghapus duplikatnya.',
        },
        {
          id: 'unfollow-vs-not-follback',
          question: 'Apakah tidak follback berarti sudah unfollow?',
          answer:
            'Belum tentu. Satu kali ekspor hanya menunjukkan status saat ini (snapshot), bukan riwayat masa lalu. Akun di daftar "Tidak follback" bisa jadi memang belum pernah mem-follow kamu balik sejak awal. Untuk mengetahui siapa yang benar-benar unfollow, diperlukan perbandingan dua file ekspor dari dua waktu berbeda (direncanakan untuk fitur mendatang).',
        },
        {
          id: 'auto-unfollow',
          question: 'Apakah aplikasi ini bisa unfollow otomatis?',
          answer:
            'Tidak. follback sengaja tidak menyediakan fitur unfollow otomatis atau scraping karena berisiko melanggar ketentuan layanan Instagram dan membahayakan keamanan akunmu.',
        },
        {
          id: 'official',
          question: 'Apakah aplikasi ini resmi dari Instagram?',
          answer:
            'Tidak. Aplikasi ini merupakan proyek independen yang dibuat oleh Muhammad Zahran dan tidak berafiliasi dengan Instagram maupun Meta.',
        },
      ],
    },
    footer: {
      tagline: 'Instagram Follower Analyzer berbasis browser, tanpa login dan tanpa server.',
      aboutLink: 'Tentang & Privasi',
      madeBy: 'Dibuat oleh Muhammad Zahran',
      disclaimer:
        'Aplikasi ini merupakan proyek independen dan tidak berafiliasi dengan Instagram maupun Meta.',
      portfolioAriaLabel: 'Buka Portofolio Muhammad Zahran di tab baru',
      instagramAriaLabel: 'Buka Instagram @_aseptampan di tab baru',
      githubAriaLabel: 'Buka profil GitHub NirxTech di tab baru',
      saweriaAriaLabel: 'Traktir Developer melalui Saweria di tab baru',
    },
    toasts: {
      copiedUsername: (username) => `@${username} disalin ke clipboard`,
      copiedList: (count) => `${count.toLocaleString('id-ID')} username disalin ke clipboard`,
      copyFailed: 'Gagal menyalin ke clipboard di browser ini',
      exportedCsv: (filename) => `Berhasil mengunduh ${filename}`,
      exportedTxt: (filename) => `Berhasil mengunduh ${filename}`,
      analysisReady: (count) =>
        `Analisis selesai. Ditemukan ${count.toLocaleString('id-ID')} akun yang tidak follback.`,
      demoLoaded: 'Mode demo aktif dengan data contoh fiktif.',
      dataCleared: 'Seluruh data analisis telah dihapus dari memori.',
      filesSwapped: 'File berhasil dipindahkan ke kolom yang sesuai.',
    },
  },
  en: {
    metaTitle: 'follback | Instagram Follower Analyzer',
    brandSubtitle: 'Instagram Follower Analyzer',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      guide: 'Guide',
      about: 'About',
      faq: 'FAQ',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      titleLine1: 'Who does not',
      titleLine2: 'follow back?',
      subtitle:
        'Import your official Instagram JSON export to inspect mutuals, non-followers, and accounts you have not followed back yet. Everything runs locally with zero login.',
      privacyNote: 'Data is processed entirely on your device',
      guideButton: 'Not sure how to get the files?',
      demoButton: 'Try Demo',
      howFastNote: 'Supports multiple split followers files (followers_1.json, followers_2.json, etc.)',
      editorialCaption: 'Two official JSON files. One honest relationship map.',
    },
    upload: {
      sectionLabel: 'Instagram JSON file upload workspace',
      followersTitle: 'Followers JSON',
      followersTag: 'Multi-file ready',
      followersHint: 'Select one or multiple files if Meta split your followers export.',
      followersExamples: 'followers.json, followers_1.json, followers_2.json',
      followersDropPrompt: 'Drop followers JSON file(s) here, or click to browse',
      followersAddMore: 'Add more followers files',
      followingTitle: 'Following JSON',
      followingTag: 'Single file',
      followingHint: 'Select the file listing accounts you currently follow.',
      followingExamples: 'following.json',
      followingDropPrompt: 'Drop following JSON file here, or click to browse',
      followingReplace: 'Replace following file',
      dragActive: 'Release JSON file(s) here',
      selectFile: 'Choose JSON file',
      removeFile: 'Remove file',
      swapAction: 'Move to the matching slot',
      validBadge: 'Valid',
      emptyValidBadge: 'Empty (valid)',
      accountsDetected: (count) => `${count.toLocaleString('en-US')} accounts detected`,
      duplicatesMerged: (count) => `${count.toLocaleString('en-US')} duplicates merged`,
      analyzeButton: 'Start Analysis',
      analyzingLabel: 'Analyzing data...',
      missingBothHint: 'Add at least one Followers JSON file and one Following JSON file to begin.',
      missingFollowersHint: 'Add your Followers JSON file(s) first.',
      missingFollowingHint: 'Add your Following JSON file first.',
      fixErrorsHint: 'Resolve or remove the invalid file(s) above before running analysis.',
      errors: {
        EMPTY_FILE: 'This file is empty and contains no JSON content.',
        INVALID_JSON: 'Invalid or corrupted JSON syntax. Make sure you exported JSON format, not HTML.',
        UNSUPPORTED_STRUCTURE:
          'Unrecognized JSON structure. Make sure you picked files inside the followers_and_following folder.',
        MISSING_FIELDS: 'Entries were found, but no valid Instagram usernames could be extracted.',
        SWAPPED_FILE: 'This file looks like it belongs in the other upload slot.',
        FILE_READ_ERROR: 'Could not read this file from your device. Please select it again.',
      },
      swappedToFollowingHint:
        'This file matches the Following schema (relationships_following), but was placed in Followers.',
      swappedToFollowersHint:
        'This file matches the Followers schema or naming, but was placed in Following.',
    },
    guide: {
      sectionTitle: 'Need your JSON files from Instagram first?',
      sectionSubtitle:
        'Follow this 15-step walkthrough to download your official followers and following archive straight from Meta Accounts Center.',
      openModalButton: 'Open 15-Step Guide',
      modalTitle: 'How to Download Instagram JSON Files',
      modalSubtitle: 'Step-by-step walkthrough for follback',
      stepOf: (current, total) => `Step ${current} of ${total}`,
      variationNote:
        'Note: Exact menu labels and positions in Instagram or Meta Accounts Center may vary slightly depending on your app version and device.',
      previous: 'Previous',
      next: 'Next',
      finish: 'Done & Upload Files',
      close: 'Close guide',
      jumpToStep: (step) => `Jump to step ${step}`,
      steps: [
        {
          number: 1,
          title: 'Open your Instagram profile',
          summary: 'Sign in to the account you want to inspect.',
          details: [
            'Open the Instagram app on the account you want to analyze.',
            'Go to your profile page.',
            'Tap the settings menu icon (three lines) in the top-right corner.',
          ],
          iconKey: 'profile',
        },
        {
          number: 2,
          title: 'Open Meta Accounts Center',
          summary: 'Navigate from Settings into Accounts Center.',
          details: [
            'Open "Settings and activity".',
            'Tap "Accounts Center".',
            'If it is located differently in your app version, use the search bar inside Settings.',
          ],
          iconKey: 'accounts_center',
        },
        {
          number: 3,
          title: 'Your information and permissions',
          summary: 'Locate the data export option.',
          details: [
            'Select "Your information and permissions".',
            'Tap "Export your information" or "Download your information" depending on your app version.',
          ],
          iconKey: 'permissions',
        },
        {
          number: 4,
          title: 'Create export',
          summary: 'Choose the Instagram profile to export.',
          details: [
            'Tap "Create export" (or "Download or transfer information").',
            'If multiple accounts are linked in Accounts Center, select only the Instagram account you want to analyze.',
          ],
          iconKey: 'create_export',
        },
        {
          number: 5,
          title: 'Export to device',
          summary: 'Download the archive straight to your device.',
          details: [
            'Choose "Export to device" (Download to device).',
            'Skip external cloud destinations that are not needed.',
          ],
          iconKey: 'device',
        },
        {
          number: 6,
          title: 'Notification email',
          summary: 'Verify where Instagram sends the ready notice.',
          details: [
            'Confirm or enter an active email address.',
            'Instagram can notify you there once your export archive is ready to download.',
          ],
          iconKey: 'email',
        },
        {
          number: 7,
          title: 'Customize information',
          summary: 'Select ONLY Followers and Following.',
          details: [
            'Open the option to customize which information to export ("Some of your information").',
            'Uncheck everything else.',
            'Check ONLY "Followers and following".',
          ],
          callout: {
            tone: 'tip',
            label: 'Faster export, better privacy',
            text: 'follback never needs your direct messages, photos, search history, or other personal data.',
          },
          iconKey: 'customize',
        },
        {
          number: 8,
          title: 'Date range',
          summary: 'Choose "All time" for complete results.',
          details: [
            'Open the "Date range" setting.',
            'Select "All time".',
            'Using a shorter range (like last year) can omit older accounts and make your comparison incomplete.',
          ],
          callout: {
            tone: 'tip',
            label: 'Why All time matters',
            text: 'Limited date ranges only include recent follow events, leaving out older connections.',
          },
          iconKey: 'date_range',
        },
        {
          number: 9,
          title: 'Choose JSON format',
          summary: 'Select JSON, NOT HTML.',
          details: [
            'Open the "Format" option on the export configuration screen.',
            'Select JSON.',
            'Do NOT select HTML. follback requires structured JSON files to read your lists accurately.',
          ],
          callout: {
            tone: 'critical',
            label: 'Most important step',
            text: 'You must pick JSON. If you exported HTML by mistake, create a new export using JSON format.',
          },
          iconKey: 'json_format',
        },
        {
          number: 10,
          title: 'Start export',
          summary: 'Review your choices and submit the request.',
          details: [
            'Double-check: right account, only Followers and following, All time range, JSON format.',
            'Tap "Start export" (Create files).',
            'If Instagram asks for your password or verification, complete it strictly inside the official Instagram/Meta app or site.',
          ],
          callout: {
            tone: 'security',
            label: 'Security reminder',
            text: 'follback never asks for your Instagram password, login session, or verification codes.',
          },
          iconKey: 'start_export',
        },
        {
          number: 11,
          title: 'Wait for your export',
          summary: 'Instagram prepares the download archive.',
          details: [
            'Wait until Meta finishes generating your export.',
            'Processing time varies depending on account size and Meta server queue.',
          ],
          iconKey: 'wait',
        },
        {
          number: 12,
          title: 'Download the archive',
          summary: 'Save the official ZIP file to your device.',
          details: [
            'Once notified, return to the official Instagram export page and download the file.',
            'Your export is normally delivered as a ZIP archive.',
          ],
          iconKey: 'download',
        },
        {
          number: 13,
          title: 'Extract the ZIP file',
          summary: 'Unzip and locate followers_and_following.',
          details: [
            'Extract the ZIP archive using your phone or computer file manager.',
            'Open the extracted folder and look for "followers_and_following" (commonly inside connections).',
            'Exact folder paths and filenames may vary slightly across Meta export versions.',
          ],
          iconKey: 'extract',
        },
        {
          number: 14,
          title: 'Select your JSON files',
          summary: 'Load followers and following into follback.',
          details: [
            'Drop or choose your followers file(s) in the Followers JSON area.',
            'If Instagram split your followers into multiple files (followers_1.json, followers_2.json, etc.), select all of them.',
            'Drop or choose following.json in the Following JSON area.',
          ],
          iconKey: 'select_files',
        },
        {
          number: 15,
          title: 'Start analysis',
          summary: 'Click "Start Analysis" to inspect the dashboard.',
          details: [
            'Confirm both upload slots show a valid status.',
            'Click "Start Analysis".',
            'Your dashboard immediately displays counts, three interactive charts, searchable tabs, and local CSV/TXT export.',
          ],
          iconKey: 'analyze',
        },
      ],
    },
    dashboard: {
      heading: 'Relationship Analysis Results',
      demoBannerTitle: 'Demo Mode (Synthetic Data)',
      demoBannerText:
        'All usernames and metrics below are fictional sample data processed by the real follback engine. No real Instagram account data is shown.',
      exitDemoButton: 'Exit Demo & Upload Real Data',
      resetButton: 'Reset Analysis',
      resetConfirmTitle: 'Clear analysis data from this session?',
      resetConfirmBody:
        'Selected files and computed results will be wiped from browser memory. You can upload new files anytime.',
      resetConfirmAction: 'Yes, Clear Data',
      resetCancelAction: 'Cancel',
      processedSummary: (followersFiles, duplicatesRemoved, durationMs) =>
        `Processed locally in ${durationMs} ms from ${followersFiles} followers file(s)` +
        (duplicatesRemoved > 0 ? ` (${duplicatesRemoved} duplicates merged)` : ''),
      cards: {
        notFollowingBack: 'Not Following Back',
        notFollowingBackSub: 'You follow them, they do not follow back',
        notFollowingBackRatio: (percent) => `${percent}% of your following`,
        followers: 'Total Followers',
        followersSub: 'Unique accounts following you',
        following: 'Total Following',
        followingSub: 'Unique accounts you follow',
        mutual: 'Mutual Followers',
        mutualSub: 'Following each other both ways',
        notFollowedBack: 'Not Followed Back by You',
        notFollowedBackSub: 'They follow you, you do not follow back',
      },
      charts: {
        followingTitle: 'Relationship Overview (Following)',
        followingQuestion: 'Out of every account you follow, how many follow back?',
        followingDenominator: (total) => `Base: ${total.toLocaleString('en-US')} following`,
        followersTitle: 'Followers Composition',
        followersQuestion: 'Out of everyone following you, how many are mutual?',
        followersDenominator: (total) => `Base: ${total.toLocaleString('en-US')} followers`,
        comparisonTitle: 'Relationship Comparison',
        comparisonQuestion: 'Direct size comparison across all three unique relationship groups.',
        mutualLabel: 'Mutual',
        notFollowingBackLabel: 'Not following back',
        notFollowedBackLabel: 'Not followed back by you',
        noFollowingData: 'Your following list is empty, so percentages are not calculated.',
        noFollowersData: 'Your followers list is empty, so composition is not calculated.',
        noAccountData: 'No unique accounts available to display.',
        ofTotalUnique: (count) => `${count.toLocaleString('en-US')} unique accounts`,
        hoverHint: 'Hover or tap any segment to highlight details.',
        srTableCaptionFollowing: 'Breakdown of mutual versus non-mutual accounts out of total following',
        srTableCaptionFollowers: 'Breakdown of mutual versus followers-only accounts out of total followers',
        srTableCaptionComparison: 'Direct count comparison across mutual, not following back, and followers-only groups',
      },
      tabs: {
        not_following_back: 'Not following back',
        mutual: 'Mutual',
        not_followed_back: 'Not followed back by you',
        all_followers: 'All followers',
        all_following: 'All following',
      },
      toolbar: {
        searchLabel: 'Search username',
        searchPlaceholder: 'Search username...',
        clearSearch: 'Clear search',
        sortAsc: 'Sort A to Z',
        sortDesc: 'Sort Z to A',
        exportCsv: 'Export CSV',
        exportTxt: 'Export TXT',
        copyList: 'Copy List',
        showingCount: (shown, total) =>
          `Showing ${shown.toLocaleString('en-US')} of ${total.toLocaleString('en-US')} accounts`,
      },
      list: {
        copyUsername: 'Copy',
        copied: 'Copied',
        openProfile: 'Profile',
        invalidUsernameUrl: 'URL unavailable',
        relationLabels: {
          mutual: 'Mutual',
          not_following_back: 'Not following back',
          not_followed_back: 'Not followed back',
        },
        emptyCategoryTitle: {
          not_following_back: 'Everyone you follow follows you back',
          mutual: 'No mutual accounts found',
          not_followed_back: 'You follow back all of your followers',
          all_followers: 'Followers list is empty',
          all_following: 'Following list is empty',
        },
        emptyCategoryBody: {
          not_following_back: 'No non-mutual following accounts were found in the uploaded files.',
          mutual: 'No overlapping accounts appeared in both lists.',
          not_followed_back: 'Every follower in your export also appears in your following list.',
          all_followers: 'The uploaded followers file contains zero entries.',
          all_following: 'The uploaded following file contains zero entries.',
        },
        emptySearchTitle: 'No matching username',
        emptySearchBody: (query) => `No accounts matched "${query}" in this category.`,
        paginationInfo: (page, totalPages) => `Page ${page} of ${totalPages}`,
        prevPage: 'Previous',
        nextPage: 'Next',
      },
    },
    about: {
      panelTitle: 'About follback',
      panelSubtitle: 'Creator story & local privacy architecture',
      closePanel: 'Close about panel',
      storyParagraphs: [
        'follback was built out of pure boredom and having nothing else to do. Also out of curiosity about why my follower count kept dropping, haha.',
        "Feel free to use it. It's 100% free, requires zero login, and processes everything directly on your device. Relax, this site isn't going to ask for access to your modest account either.",
        'Have fun trying it out! If you still spot a bug, just DM me on Instagram so I can fix it.',
      ],
      storyHandle: '@_aseptampan',
      role: 'Informatics Student',
      university: 'Universitas Negeri Padang',
      linksTitle: 'Official Links',
      portfolio: 'Portfolio',
      github: 'GitHub',
      instagram: 'Instagram',
      repository: 'Project Repository',
      saweriaTitle: 'Support Development',
      saweriaText:
        'If this tool saved you some time, feel free to buy the developer a coffee to keep the side projects rolling.',
      saweriaButton: 'Buy the Developer a Coffee',
      saweriaNote: 'Completely voluntary via Saweria.',
      privacyTitle: 'Privacy & Local Processing',
      privacyLead:
        'follback runs as a pure static frontend. No backend server ever receives your Instagram export files.',
      privacyPoints: [
        'No login, no password, and no Instagram session cookies.',
        'JSON files are parsed strictly in browser memory while this tab is open.',
        'Usernames and imported lists are never saved to localStorage or any database.',
        'Click "Reset Analysis" or refresh the page to clear all loaded data immediately.',
      ],
    },
    faq: {
      sectionTitle: 'Frequently Asked Questions',
      sectionSubtitle: 'Straight answers about how follback works, privacy, and single-snapshot limits.',
      disclaimerLabel: 'Independent Project Notice',
      disclaimer:
        'This application is an independent project and is not affiliated with Instagram or Meta.',
      items: [
        {
          id: 'free',
          question: 'Is this tool free?',
          answer:
            'Yes. follback is completely free with no account signup and no usage limits.',
        },
        {
          id: 'login',
          question: 'Do I have to log in to Instagram?',
          answer:
            'No. Never enter your Instagram password here. follback only reads the official JSON export files you download yourself from Instagram.',
        },
        {
          id: 'storage',
          question: 'Are my JSON files saved anywhere?',
          answer:
            'No. Files are parsed in your browser memory and never uploaded to a server. Refreshing the page or clicking Reset Analysis clears everything immediately.',
        },
        {
          id: 'why-json',
          question: 'Why does the format have to be JSON?',
          answer:
            'JSON provides structured data that can be compared accurately across thousands of accounts. HTML exports are built for human reading and their markup varies frequently.',
        },
        {
          id: 'diff-count',
          question: 'Why might the counts differ slightly from Instagram?',
          answer:
            'An export reflects a snapshot at the moment Meta created it. Differences can occur due to deactivated, deleted, or restricted accounts, recent changes after export, or selecting a limited date range instead of "All time".',
        },
        {
          id: 'all-time',
          question: 'Why should I choose the "All time" date range?',
          answer:
            'A shorter date range only includes recent follow connections, which leaves out older accounts and produces incomplete comparison results.',
        },
        {
          id: 'multiple-files',
          question: 'What if I have multiple followers JSON files?',
          answer:
            'Instagram often splits large follower lists into followers_1.json, followers_2.json, and more. You can select all of them together in the Followers JSON box, and follback automatically merges and deduplicates them.',
        },
        {
          id: 'unfollow-vs-not-follback',
          question: 'Does "not following back" mean they unfollowed me?',
          answer:
            'Not necessarily. A single export only shows your current relationship snapshot, not past history. An account may never have followed you back in the first place. Detecting actual unfollows requires comparing two separate exports over time (planned for a future release).',
        },
        {
          id: 'auto-unfollow',
          question: 'Can this tool automatically unfollow accounts?',
          answer:
            'No. follback intentionally does not automate unfollowing or scrape Instagram, because automated actions can violate Instagram terms and put your account at risk.',
        },
        {
          id: 'official',
          question: 'Is this an official Instagram tool?',
          answer:
            'No. This application is an independent project built by Muhammad Zahran and is not affiliated with Instagram or Meta.',
        },
      ],
    },
    footer: {
      tagline: 'Browser-based Instagram Follower Analyzer with zero login and zero servers.',
      aboutLink: 'About & Privacy',
      madeBy: 'Built by Muhammad Zahran',
      disclaimer:
        'This application is an independent project and is not affiliated with Instagram or Meta.',
      portfolioAriaLabel: "Open Muhammad Zahran's Portfolio in a new tab",
      instagramAriaLabel: 'Open Instagram @_aseptampan in a new tab',
      githubAriaLabel: 'Open GitHub profile NirxTech in a new tab',
      saweriaAriaLabel: 'Buy the Developer a Coffee via Saweria in a new tab',
    },
    toasts: {
      copiedUsername: (username) => `@${username} copied to clipboard`,
      copiedList: (count) => `${count.toLocaleString('en-US')} usernames copied to clipboard`,
      copyFailed: 'Could not copy to clipboard in this browser',
      exportedCsv: (filename) => `Downloaded ${filename}`,
      exportedTxt: (filename) => `Downloaded ${filename}`,
      analysisReady: (count) =>
        `Analysis complete. Found ${count.toLocaleString('en-US')} accounts not following back.`,
      demoLoaded: 'Demo mode active with fictional sample data.',
      dataCleared: 'All analysis data cleared from memory.',
      filesSwapped: 'File moved to the matching upload slot.',
    },
  },
};
