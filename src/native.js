(function () {
  var cap = window.Capacitor, isNative = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var isElectron = /Electron/i.test(navigator.userAgent);
  if (isNative || isElectron) document.body.classList.add('is-native');

  // PWA: تسجيل الـService Worker على الويب فقط
  if (!isNative && !isElectron && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(function () {});

  if (!isNative) return;
  var P = cap.Plugins || {};
  try { P.StatusBar && P.StatusBar.setBackgroundColor && P.StatusBar.setBackgroundColor({ color: '#f59e0b' }); } catch (e) {}

  // زر الرجوع في أندرويد: إغلاق آخر نافذة مفتوحة ثم الخروج
  var layers = [['successModal', 'closeSuccessModal'], ['settingsModal', 'closeSettingsModal'], ['updateModal', 'closeUpdateModal'],
    ['crimeDetailModal', 'closeCrimeDetailModal'], ['fullTextModal', 'closeFullTextModal'], ['lawModal', 'closeModal']];
  function closeTop() {
    for (var i = 0; i < layers.length; i++) {
      var el = document.getElementById(layers[i][0]);
      if (el && !el.classList.contains('hidden') && typeof window[layers[i][1]] === 'function') { window[layers[i][1]](); return true; }
    }
    var sb = document.getElementById('sidebarDrawer');
    if (sb && !sb.classList.contains('translate-x-full')) { window.toggleSidebar(); return true; }
    var rs = document.getElementById('searchResultsSection');
    if (rs && !rs.classList.contains('hidden') && typeof window.clearGlobalSearch === 'function') { window.clearGlobalSearch(); return true; }
    return false;
  }
  if (P.App) P.App.addListener('backButton', function () { if (!closeTop()) P.App.exitApp(); });
})();
