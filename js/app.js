/**
 * N4G (Never For Get) — Script leve para geração dinâmica do QR Code do APK
 */
document.addEventListener('DOMContentLoaded', () => {
  const linkApk = document.getElementById('link-download-apk');
  const qrImg = document.getElementById('qr-apk-img');

  if (linkApk && qrImg) {
    // Resolve a URL absoluta do APK automaticamente com base no domínio atual (AWS, Alwaysdata ou local)
    const apkFullUrl = new URL(linkApk.getAttribute('href'), window.location.href).href;
    const encodedUrl = encodeURIComponent(apkFullUrl);
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=00112C&bgcolor=FFFFFF&data=${encodedUrl}`;
  }
});
