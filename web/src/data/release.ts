export const repo = 'https://github.com/insanansharyrasul/ipb_auto_logbook';
const latest = `${repo}/releases/latest/download`;

export const downloads = [
  { id: 'windows', name: 'Windows', file: 'IPB-Auto-Logbook-Setup.exe', how: 'Jalankan file setup, lalu buka aplikasinya dari menu Start.' },
  { id: 'mac', name: 'macOS', file: 'IPB-Auto-Logbook-macOS.zip', how: 'Ekstrak ke satu folder, lalu buka IPB-Auto-Logbook.' },
  { id: 'linux', name: 'Linux', file: 'IPB-Auto-Logbook-Linux.tar.gz', how: 'Ekstrak ke satu folder, lalu jalankan IPB-Auto-Logbook.' },
].map((d) => ({ ...d, url: `${latest}/${d.file}` }));

export const extension = {
  file: 'IPB-Auto-Logbook-Chrome-Extension.zip',
  url: `${latest}/IPB-Auto-Logbook-Chrome-Extension.zip`,
};
