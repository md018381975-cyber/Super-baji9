/* Image URL registry. Edit the values below to change the corresponding image. */
window.SUPER_BAJI_IMAGE_LINKS = {
  "image001": "https://superbaji9.com/assets/img/cc7ebf25db2e.jpg",
  "image002": "https://superbaji9.com/assets/img/fc5546cacc0d.png",
  "image003": "images/image003.webp",
  "image004": "https://flagcdn.com/w20/bd.png",
  "image005": "images/image005.webp",
  "image006": "https://flagcdn.com/w20/bd.png",
  "image007": "images/image007.webp",
  "image008": "https://flagcdn.com/w20/bd.png",
  "image009": "images/image009.webp",
  "image010": "https://superbaji9.com/assets/img/fc5546cacc0d.png",
  "image011": "https://superbaji9.com/assets/img/fc5546cacc0d.png",
  "image012": "images/image012.webp",
  "image013": "images/image013.webp",
  "image014": "images/image014.webp",
  "image015": "images/image015.webp",
  "image016": "images/image016.webp",
  "image017": "https://superbaji9.com/assets/img/17a8f50314a8.png",
  "image018": "https://superbaji9.com/assets/img/68c7df02afa4.png",
  "image019": "https://superbaji9.com/assets/img/25f72ae8dbae.png",
  "image020": "https://superbaji9.com/assets/img/a1861a9a2aeb.png",
  "image021": "https://superbaji9.com/assets/img/25f72ae8dbae.png",
  "image022": "https://rox-x.com/crashs.png",
  "image023": "https://rox-x.com/game.center.png",
  "image024": "https://rox-x.com/lv1.668bed97.png",
  "image025": "https://rox-x.com/lv1.668bed97.png",
  "image026": "https://superbaji9.com/assets/img/192b16f5b175.png",
  "image027": "https://superbaji9.com/assets/img/fe03685071fe.png",
  "image028": "https://superbaji9.com/assets/img/192b16f5b175.png",
  "image029": "https://superbaji9.com/assets/img/192b16f5b175.png",
  "image030": "https://superbaji9.com/assets/img/fe03685071fe.png",
  "image031": "https://superbaji9.com/assets/img/192b16f5b175.png",
  "image032": "https://superbaji9.com/assets/img/fe03685071fe.png",
  "image033": "https://superbaji9.com/assets/img/192b16f5b175.png",
  "image034": "",
  "image035": "https://superbaji9.com/assets/img/772745bdc376.gif",
  "image036": "https://superbaji9.com/assets/img/ef7e5d399cd9.gif",
  "image037": "https://superbaji9.com/assets/img/e64b55212a8e.png",
  "image038": "https://superbaji9.com/assets/img/a60f711af8cd.png",
  "image039": "https://superbaji9.com/assets/img/fc4dfc78baf9.png",
  "image040": "https://superbaji9.com/assets/img/fc5546cacc0d.png",
  "image041": "https://ck111vip.com/wps_750x253++_20251022205438.webp",
  "image042": "images/image042.svg",
  "image043": "images/image043.svg",
  "image044": "images/image044.svg",
  "image045": "https://superbaji9.com/assets/img/aceb7e7bcb4a.png",
  "image046": "https://superbaji9.com/assets/img/772745bdc376.gif",
  "image047": "https://superbaji9.com/assets/img/571245b57d43.png",
  "image048": "https://superbaji9.com/assets/img/83124a83e80c.png",
  "image049": "icon-192x192.png"
};
(function () {
  function applyImageLinks() {
    document.querySelectorAll('img[data-image-key]').forEach(function (img) {
      var key = img.getAttribute('data-image-key');
      var url = window.SUPER_BAJI_IMAGE_LINKS[key];
      if (url) img.src = url;
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyImageLinks, { once: true });
  } else {
    applyImageLinks();
  }
})();
