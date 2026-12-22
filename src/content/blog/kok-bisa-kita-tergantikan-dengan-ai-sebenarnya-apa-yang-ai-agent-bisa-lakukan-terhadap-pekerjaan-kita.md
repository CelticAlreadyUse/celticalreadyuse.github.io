---
title: >-
  Kok bisa Kita tergantikan dengan AI ? sebenarnya apa yang AI Agent Bisa
  lakukan terhadap Pekerjaan Kita?
description: "Melampaui Otomatisasi: Memahami Peran Agentic AI dalam Alur Kerja Perusahaan"
author: Kanisius Wahyu Santoso
cover: ../../assets/blog/ea538d80-c9c2-42bf-a128-7b8f4d83634b.gif
date: 2026-12-22
lang: id
translationKey: apa-yang-sebenarnya-ai-bisa-lakukan
---
study research: [https://drive.google.com/file/d/1KrJaiD9qXRdH6BtdOhK24AZP\_qUNNCYm/view?usp=drive\_link](https://drive.google.com/file/d/1KrJaiD9qXRdH6BtdOhK24AZP_qUNNCYm/view?usp=drive_link)

*Bagaimana AI agent, orkestrasi workflow, dan pengawasan manusia dapat mengatasi kesenjangan antara proses bisnis yang dirancang dan pelaksanaannya di organisasi.*

## 1. Kesenjangan Eksekusi: Ketika Proses yang Terdokumentasi Tidak Berjalan Sebagaimana Mestinya

Sebagian besar perusahaan sebenarnya sudah memiliki struktur operasional yang cukup jelas. Standard Operating Procedure (SOP), Responsibility Assignment Matrix (RACI), dan diagram alur kerja digunakan untuk menentukan bagaimana suatu pekerjaan harus dilakukan, siapa yang bertanggung jawab, dan bagaimana pekerjaan tersebut berpindah dari satu bagian ke bagian lainnya.

Namun, proses yang terdokumentasi dengan baik tidak selalu menghasilkan pelaksanaan yang efisien.

Sebagai contoh, sebuah permintaan pengadaan barang mungkin membutuhkan informasi dari bagian keuangan, persetujuan manajemen, verifikasi vendor, serta pembaruan data pada sistem Enterprise Resource Planning (ERP). Setiap aktivitas tersebut mungkin sudah memiliki prosedur masing-masing. Namun, keseluruhan proses tetap dapat mengalami keterlambatan akibat informasi yang belum lengkap, data yang tidak konsisten, kepemilikan tugas yang tidak jelas, atau koordinasi manual antardepartemen.

Masalah ini tidak selalu disebabkan oleh buruknya dokumentasi. Sering kali, persoalannya terletak pada pelaksanaan proses itu sendiri.

Penelitian Badakhshan et al. (2022), yang menggunakan studi kasus pada delapan perusahaan internasional, menjelaskan bagaimana *process mining* dapat memberikan visibilitas terhadap pelaksanaan proses bisnis melalui data aktivitas digital (*event data*). Penelitian tersebut menyoroti pentingnya visualisasi proses, analisis kinerja, dan intervensi manajerial berbasis bukti.

Perbedaan ini penting: diagram proses menggambarkan bagaimana suatu pekerjaan seharusnya berjalan, sedangkan data operasional memperlihatkan bagaimana pekerjaan tersebut benar-benar berlangsung.

Perusahaan mungkin sudah mengetahui siapa yang bertanggung jawab menyetujui sebuah invoice. Namun, informasi tersebut belum menjelaskan mengapa invoice yang sama masih belum diproses selama tiga hari.

Di antara proses yang dirancang dan proses yang benar-benar dijalankan, terdapat kesenjangan yang perlu menjadi perhatian dalam pengembangan otomatisasi perusahaan.

## 2. Dari Otomatisasi Tradisional Menuju Eksekusi Berbasis Konteks

Teknologi otomatisasi tradisional masih memiliki peran penting. Namun, efektivitasnya sangat bergantung pada karakteristik pekerjaan yang ditangani.

Robotic Process Automation (RPA), misalnya, sangat berguna untuk mengotomatisasi aktivitas digital yang berulang dengan input terstruktur dan pola interaksi yang dapat diprediksi. Contohnya adalah pemindahan data antarsistem, ekstraksi informasi dari kolom tertentu, dan pengisian informasi ke aplikasi bisnis.

Sementara itu, workflow engine memiliki fungsi yang berbeda. Teknologi ini mengatur koordinasi aktivitas bisnis melalui aturan, status, kondisi, dan jalur persetujuan yang telah ditentukan sebelumnya.

Keduanya bekerja dengan baik ketika logika pelaksanaan proses cukup jelas dan dapat didefinisikan.

Namun, proses bisnis dalam organisasi sering kali melibatkan informasi tidak terstruktur, interpretasi kontekstual, dan pengecualian yang tidak seluruhnya dapat direpresentasikan melalui aturan statis.

Sebagai ilustrasi, pertimbangkan proses pengolahan invoice. Sistem otomatisasi konvensional mungkin dapat mengekstrak nomor invoice, menghitung total pembayaran, dan memperbarui catatan akuntansi. Namun, bagaimana jika nama supplier pada invoice berbeda dengan nama yang tercatat dalam kontrak? Bagaimana jika dokumen pendukung memiliki ketentuan yang tidak biasa?

Persoalannya bukan lagi sekadar memindahkan informasi. Sistem perlu memahami bukti yang tersedia, membandingkan beberapa sumber, dan menentukan apakah ketidaksesuaian tersebut dapat ditangani secara otomatis atau harus diteruskan kepada manusia.

Ng et al. (2021), melalui tinjauan literatur sistematis mengenai *intelligent automation*, membahas perkembangan serta keterbatasan pendekatan otomatisasi dalam menangani pekerjaan dengan kompleksitas yang semakin tinggi.

Kehadiran generative AI memperkenalkan kemampuan tambahan, yaitu mengolah informasi tidak terstruktur dan memahami konteks. Namun, kemampuan menghasilkan interpretasi yang masuk akal tidak menjamin bahwa tindakan yang diambil juga benar.

Di sinilah terdapat prinsip penting:

**AI tidak seharusnya menggantikan otomatisasi deterministik ketika otomatisasi deterministik sudah cukup. AI sebaiknya melengkapi sistem yang ada ketika suatu proses benar-benar membutuhkan interpretasi kontekstual dan pengambilan keputusan yang dinamis.**

Dengan demikian, arsitektur otomatisasi perusahaan dapat menggabungkan RPA, workflow engine, aturan bisnis konvensional, dan AI agent tanpa harus menggantikan seluruh teknologi yang telah digunakan sebelumnya.

![](../../assets/blog/image.png)

## 3. Apa yang Membedakan AI Agent dari Chatbot?

Chatbot berbasis AI pada umumnya berfungsi memberikan respons terhadap permintaan pengguna. Sementara itu, sistem agentic AI memiliki kemampuan lebih lanjut untuk berinteraksi dengan berbagai tools dan menjalankan tugas guna mencapai tujuan tertentu.

Secara konseptual, sebuah AI agent dapat dipahami melalui tiga komponen utama:

- **Model:** menyediakan kemampuan penalaran dan interpretasi.
- **Tools:** memberikan akses terhadap sistem eksternal, API, database, dan sumber daya operasional lainnya.
- **Instructions dan policies:** menentukan tujuan, batasan, serta tindakan yang diizinkan.

Model ini sejalan dengan panduan engineering OpenAI dalam *A Practical Guide to Building AI Agents* (2026).

Sebagai contoh, sebuah agent untuk pemrosesan invoice dapat diberi tanggung jawab memvalidasi invoice berdasarkan purchase order dan data supplier.

Tugasnya dapat mencakup:

1. Mengambil dokumen invoice dan mengekstrak informasi yang diperlukan.
2. Mengakses purchase order melalui API yang telah diizinkan.
3. Membandingkan nominal, identitas supplier, dan ketentuan kontrak.
4. Mengidentifikasi informasi yang tidak lengkap atau tidak konsisten.
5. Menghasilkan hasil validasi dalam format terstruktur.
6. Meneruskan pengecualian yang berada di luar kewenangannya kepada manusia.

Perbedaan mendasarnya adalah agent menghasilkan keluaran operasional, bukan sekadar respons dalam bentuk teks.

Hasil tersebut harus dapat diverifikasi melalui catatan sumber, hasil validasi, log eksekusi, dan kondisi akhir pada sistem yang diakses.

Agent juga perlu dievaluasi berdasarkan kriteria yang dapat diukur. Penjelasan yang meyakinkan bukanlah bukti bahwa tindakan eksternal benar-benar berhasil dilakukan.

## 4. Multi-Agent System: Spesialisasi dan Koordinasi

Ketika proses bisnis semakin kompleks, salah satu pendekatan arsitektur yang dapat digunakan adalah membagi tanggung jawab ke dalam beberapa agent dengan spesialisasi berbeda.

Namun, penggunaan banyak agent tidak secara otomatis menghasilkan sistem yang lebih baik dibandingkan satu agent.

Dalam publikasi engineering *Building Effective Agents* (2024), Anthropic menyarankan agar pengembangan dimulai dari arsitektur paling sederhana yang mampu memenuhi kebutuhan. Kompleksitas tambahan berupa orkestrasi dan banyak agent sebaiknya diterapkan ketika memberikan peningkatan yang dapat diukur.

Ketika tanggung jawab memang dapat dipisahkan, pendekatan multi-agent dapat memberikan batasan peran yang lebih jelas.

Pada proses pemrosesan invoice, misalnya, tanggung jawab dapat dibagi sebagai berikut:

| Agent | Tanggung Jawab |
| -------------------- | ------------------------------------------------- |
| Intake Agent | Menormalisasi dokumen yang masuk |
| Validation Agent | Memeriksa kelengkapan data dan aturan |
| Reconciliation Agent | Membandingkan data antarsistem |
| Execution Agent | Melakukan pembaruan sistem yang diizinkan |
| Notification Agent | Mengirimkan pemberitahuan hasil atau pengecualian |

Agent-agent tersebut tidak harus beroperasi secara independen tanpa batasan. Pelaksanaan tugasnya tetap dikoordinasikan oleh sebuah *orchestrator*.

Orchestrator mengelola pembagian tugas, status workflow, percobaan ulang (*retry*), tenggat waktu, pencegahan duplikasi, dan eskalasi. Sementara itu, setiap agent menjalankan tugas spesifik berdasarkan batasan yang telah ditetapkan.

Pemisahan ini penting karena penalaran dan pengendalian proses merupakan dua tanggung jawab engineering yang berbeda.

Model AI mungkin menentukan bahwa suatu dokumen membutuhkan pemeriksaan tambahan. Namun, orchestrator yang seharusnya menentukan bagaimana tugas tersebut dimasukkan ke antrean, ditugaskan, dipantau, dan dilanjutkan kembali.

## 5. Masalah Handoff: Kontrak Terstruktur Antar-Agent

Salah satu tantangan utama dalam otomatisasi terdistribusi adalah mempertahankan konteks ketika pekerjaan berpindah dari satu tahap eksekusi ke tahap berikutnya.

Jika satu agent hanya mengirimkan pesan dalam bentuk teks bebas kepada agent lain, informasi penting dapat menjadi ambigu atau bahkan hilang.

Pendekatan yang lebih baik adalah memperlakukan setiap *handoff* sebagai pertukaran informasi terstruktur dengan kontrak yang telah ditentukan.

Sebagai contoh, Validation Agent seharusnya tidak hanya mengembalikan:

"Invoice terlihat benar."

Agent tersebut seharusnya menghasilkan keluaran yang mencakup:

- Identitas tugas dan status eksekusi.
- Informasi invoice yang telah divalidasi.
- Catatan sumber yang digunakan dalam pemeriksaan.
- Aturan validasi yang diterapkan.
- Ketidaksesuaian yang ditemukan.
- Klasifikasi sensitivitas data.
- Rekomendasi tindakan berikutnya.

Dengan pendekatan ini, setiap hasil pekerjaan menjadi unit informasi terstandarisasi yang dapat digunakan oleh agent lain, workflow engine, maupun pemeriksa manusia.

Kontrak tersebut perlu menentukan skema data, field wajib, status yang valid, dan kondisi kesalahan.

Selain itu, informasi mengenai asal-usul data (*data provenance*) juga harus dipertahankan: dari mana informasi berasal, versi dokumen yang digunakan, serta pemeriksaan apa saja yang telah dilakukan.

Pendekatan ini membuat proses lebih mudah dilanjutkan setelah terjadi kegagalan, diperiksa ketika audit, dan dievaluasi pada setiap tahapan eksekusi.

## 6. Orkestrasi, Manajemen State, dan Observabilitas

Sistem agentic AI untuk perusahaan bukan sekadar kumpulan model yang saling terhubung melalui API.

Sistem tersebut membutuhkan infrastruktur eksekusi yang memadai.

Orchestrator harus mengelola siklus hidup setiap tugas, termasuk:

- Pembuatan tugas dan identitas unik.
- Status eksekusi serta aturan perpindahan status.
- Pengarahan tugas kepada agent yang sesuai.
- Kebijakan retry dan penanganan timeout.
- Idempotensi dan pencegahan duplikasi.
- Mekanisme persetujuan dan eskalasi.
- Status akhir pelaksanaan tugas.

Manajemen state menjadi sangat penting dalam konteks ini.

Bayangkan Execution Agent berhasil memperbarui sistem akuntansi, tetapi layanan mengalami gangguan sebelum hasilnya tercatat. Jika workflow langsung mengulangi tindakan yang sama tanpa memeriksa status transaksi sebelumnya, sistem berpotensi menghasilkan transaksi ganda.

Karena itu, eksekusi tugas perlu memperhatikan idempotensi, status transaksi eksternal, dan mekanisme pemulihan.

Observabilitas juga tidak cukup hanya mengandalkan application log.

Perusahaan perlu mengetahui tugas apa yang dijalankan, agent mana yang terlibat, tools eksternal apa yang dipanggil, kondisi validasi mana yang terpenuhi, serta apakah hasil akhir benar-benar telah dikonfirmasi.

Sistem sebaiknya menyimpan tiga kategori informasi yang berbeda:

1. **Process state:** status tugas dan perkembangan eksekusi saat ini.
2. **Event logs:** catatan kronologis dari aktivitas penting selama eksekusi.
3. **Artifacts:** dokumen pendukung, hasil validasi, persetujuan, dan bukti lainnya.

Ketiga mekanisme tersebut menjadi fondasi bagi keandalan operasional dan kemampuan audit.

![image.png](../../assets/blog/image-1.png)

## 7. Governance: Menentukan Batas Otonomi AI

Agent yang memiliki akses terhadap sistem perusahaan juga memperkenalkan risiko operasional dan keamanan baru.

Agent dapat memproses informasi sensitif, berinteraksi dengan layanan eksternal, atau menjalankan tindakan yang memiliki konsekuensi finansial maupun organisasional.

Karena itu, tingkat otonomi seharusnya ditentukan melalui kebijakan yang eksplisit, bukan dengan menganggap skor kepercayaan model sebagai izin untuk melakukan tindakan.

NIST AI Risk Management Framework dan Generative AI Profile (NIST AI 600-1, 2024) memberikan landasan untuk memahami risiko terkait keandalan, confabulation, keamanan informasi, privasi, dan interaksi manusia dengan AI.

Dalam implementasinya, kebijakan perusahaan perlu menentukan:

- Informasi apa yang boleh diakses oleh agent.
- Operasi apa yang dapat dijalankan secara mandiri.
- Tindakan apa yang memerlukan persetujuan sebelumnya.
- Kondisi apa yang mengharuskan eskalasi.
- Bagaimana keputusan dan tindakan eksternal dicatat.

Hak akses sebaiknya mengikuti prinsip *least privilege*. Agent yang bertanggung jawab memvalidasi invoice tidak otomatis harus memiliki izin untuk menyetujui pembayaran atau mengubah informasi rekening bank supplier.

Pengawasan manusia juga perlu diintegrasikan ke dalam workflow sebagai mekanisme kontrol formal.

Agent harus menghentikan proses dan meminta intervensi manusia ketika menemukan data yang saling bertentangan, bukti yang tidak memadai, tindakan di luar kewenangan, atau konsekuensi yang sulit dibatalkan.

Hal yang penting adalah pemeriksa manusia harus menerima paket bukti yang terstruktur, bukan sekadar notifikasi umum.

Paket tersebut perlu memuat catatan relevan, hasil validasi, ketidaksesuaian, kebijakan yang berlaku, dan pilihan tindakan yang tersedia.

Tujuannya bukan menghilangkan manusia dari proses operasional, melainkan memastikan keterlibatan manusia terjadi ketika penilaian, akuntabilitas, dan pengelolaan risiko benar-benar diperlukan.

## 8. Mengukur Apakah Otomatisasi Benar-Benar Memberikan Nilai

Penerapan AI agent tidak otomatis menghasilkan peningkatan operasional.

Perusahaan perlu menetapkan kondisi awal (*baseline*) sebelum implementasi dan mengevaluasi hasil setelah sistem diterapkan.

Beberapa metrik yang relevan antara lain:

| Metrik | Hal yang Diukur |
| -------------------------------- | ----------------------------------------------------------------- |
| End-to-end cycle time | Total waktu untuk menyelesaikan satu kasus |
| Handoff waiting time | Waktu tunggu antar-tahap eksekusi |
| Straight-through processing rate | Persentase kasus yang selesai tanpa intervensi manual |
| Exception rate | Persentase kasus yang membutuhkan penanganan khusus |
| First-pass success rate | Persentase kasus yang selesai dengan benar tanpa pengerjaan ulang |
| Cost per case | Biaya operasional untuk memproses satu kasus |
| Error leakage | Kesalahan yang lolos ke sistem berikutnya atau pelanggan |
| SLA compliance | Persentase kasus yang selesai sesuai target layanan |

Metrik tersebut harus dianalisis secara bersamaan.

Sebagai contoh, peningkatan *straight-through processing rate* belum tentu menunjukkan perbaikan apabila sistem juga menghasilkan lebih banyak kesalahan pada tahap berikutnya.

Demikian pula, pengurangan waktu proses belum tentu menjadi peningkatan apabila hal tersebut mengorbankan kepatuhan atau kualitas data.

Tujuan pengukuran adalah memastikan bahwa otomatisasi memperbaiki keseluruhan proses, bukan hanya mempercepat satu aktivitas tertentu.

![image.png](../../assets/blog/image-2.png)

## 9. Pendekatan Implementasi yang Praktis

Membangun arsitektur multi-agent berskala besar bukanlah langkah awal yang tepat bagi setiap perusahaan.

Pendekatan implementasi yang lebih rasional dimulai dari analisis proses.

Pertama, identifikasi workflow yang memiliki volume transaksi cukup tinggi, data eksekusi yang dapat diamati, dan risiko operasional yang masih dapat dikendalikan.

Selanjutnya, tentukan baseline berupa waktu pemrosesan, waktu tunggu, frekuensi pengecualian, pengerjaan ulang, dan biaya per kasus.

Setelah itu, identifikasi aktivitas mana yang sebaiknya tetap menggunakan mekanisme deterministik dan aktivitas mana yang benar-benar membutuhkan interpretasi kontekstual.

Agent hanya perlu diperkenalkan ketika kemampuannya mampu mengatasi keterbatasan yang telah diidentifikasi.

Implementasi awal sebaiknya sudah mencakup kontrak input-output terstruktur, akses tools yang terkontrol, log eksekusi, manajemen state, serta titik persetujuan manusia yang eksplisit.

Jalankan sistem melalui pilot terbatas sebelum memberikan kewenangan eksekusi yang lebih luas.

Bandingkan hasilnya dengan baseline awal, termasuk tingkat kegagalan, biaya operasional, kebutuhan intervensi manusia, dan kualitas hasil pekerjaan.

Setelah arsitektur menunjukkan peningkatan yang dapat diukur, barulah perusahaan mempertimbangkan penambahan agent atau penerapan pada proses bisnis lainnya.

## Kesimpulan

Masa depan otomatisasi perusahaan tidak harus dipahami sebagai perpindahan dari otomatisasi tradisional menuju AI yang sepenuhnya otonom.

Perkembangan yang lebih tepat adalah menuju eksekusi yang terkoordinasi, ketika sistem deterministik, AI agent, dan pengambil keputusan manusia bekerja dalam satu struktur tata kelola.

RPA tetap relevan untuk aktivitas berulang. Workflow engine tetap menjadi komponen penting dalam koordinasi proses deterministik. AI agent memperkenalkan kemampuan interpretasi kontekstual dan eksekusi berbasis tools ketika pendekatan konvensional tidak lagi memadai.

Namun, efektivitas sistem tersebut tidak hanya bergantung pada kecerdasan model yang digunakan.

Keberhasilannya juga ditentukan oleh kualitas handoff, keandalan orkestrasi, integritas data operasional, batas otonomi, dan kemampuan untuk memverifikasi setiap tindakan yang dilakukan.

Pada akhirnya, keberhasilan otomatisasi perusahaan seharusnya tidak diukur dari banyaknya tugas yang diklaim dapat dilakukan oleh AI, tetapi dari seberapa andal organisasi mampu menyelesaikan, mengukur, dan mempertanggungjawabkan keseluruhan proses bisnisnya.

---

## Referensi

1. Badakhshan, P., et al. (2022). *Creating business value with process mining*. The Journal of Strategic Information Systems, 31(4), 101745. [https://doi.org/10.1016/j.jsis.2022.101745](https://doi.org/10.1016/j.jsis.2022.101745)
2. Ng, K. K. H., et al. (2021). *A systematic literature review on intelligent automation: Aligning concepts from theory, practice, and future perspectives*. Advanced Engineering Informatics, 47, 101246. [https://doi.org/10.1016/j.aei.2021.101246](https://doi.org/10.1016/j.aei.2021.101246)
3. Mosqueira-Rey, E., et al. (2022). *Human-in-the-loop machine learning: A state of the art*. Artificial Intelligence Review, 56, 3005–3054. [https://doi.org/10.1007/s10462-022-10246-w](https://doi.org/10.1007/s10462-022-10246-w)
4. Chang, Y., et al. (2024). *A Survey on Evaluation of Large Language Models*. ACM Transactions on Intelligent Systems and Technology, 15(3). [https://doi.org/10.1145/3641289](https://doi.org/10.1145/3641289)
5. Rosemann, M., et al. (2024). *Business process management in the age of AI – three essential drifts*. Information Systems and E-Business Management, 22, 415–429. [https://doi.org/10.1007/s10257-024-00689-9](https://doi.org/10.1007/s10257-024-00689-9)
6. NIST. (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. [https://doi.org/10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1)
7. NIST. (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (AI 600-1)*. [https://doi.org/10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)
8. Anthropic. (2024). *Building Effective Agents*. [https://www.anthropic.com/research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents)
9. OpenAI. (2026). *A Practical Guide to Building AI Agents*. [https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
10. Chowa, S. S., et al. (2026). *From language to action: A review of large language models as autonomous agents and tool users*. Artificial Intelligence Review, 59, 71. [https://doi.org/10.1007/s10462-025-11471-9](https://doi.org/10.1007/s10462-025-11471-9)