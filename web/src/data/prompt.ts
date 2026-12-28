export const csvPrompt = `Buatkan CSV logbook dari catatan kegiatanku di bawah.

Aturan:
- Baris pertama harus persis: tanggal,mulai,selesai,keterangan,file,tipe,lokasi,berita
- Satu baris untuk satu kegiatan, urut dari tanggal paling awal
- tanggal: DD/MM/YYYY. mulai dan selesai: HH:MM, format 24 jam
- keterangan: satu atau dua kalimat
- file: files/ diikuti nama file bukti yang kutulis
- tipe: offline, online, atau hybrid
- lokasi: tempat kegiatan
- berita: kegiatan, ujian, atau bimbingan
- Apit keterangan dan lokasi dengan tanda kutip ganda
- Jangan mengarang. Kalau ada data yang kurang, tanyakan dulu
- Berikan hasilnya sebagai file logbook.csv, atau dalam satu blok kode

Catatanku:
`;
