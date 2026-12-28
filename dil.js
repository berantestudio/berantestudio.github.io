/* Stüdyo ana sayfasının dili: dışarıdan gelen ve tarayıcısı Türkçe olmayan kişi İngilizce sayfaya geçer.
   Sitenin içinden (dil bağlantısından) gelen olduğu yerde kalır. Hiçbir şey kaydedilmez. */
if (!/^tr\b/i.test(navigator.language || 'tr') && document.referrer.indexOf(location.origin) !== 0) location.replace('en/');
