// An explicit tap hands the one-use reference to the Android app.
// No web API calls, storage, analytics or automatic redirects on this page.
const reference = location.hash.slice(1);
if (/^AM1\.[1-9]\d{0,15}\.[a-zA-Z0-9_-]{1,40}\.[a-zA-Z0-9_-]{32}$/.test(reference) &&
    /Android/i.test(navigator.userAgent)) {
  const openButton = document.querySelector('#open');
  openButton.href = 'intent://lumovey.up.railway.app/phone/#Intent;scheme=https;package=app.lumovey.companion;S.reference='+reference+';end';
  openButton.textContent = 'Открыть помощник';
  document.querySelector('#lead').textContent = 'В первый раз скачайте и установите помощник, затем вернитесь сюда и нажмите «Открыть помощник». Не пересылайте эту ссылку.';
}
