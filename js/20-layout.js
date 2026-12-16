// 20-layout.js — V62: ícones da base comum (westterj.github.io/core) em todo [data-icon]
"use strict";
(self.__mods=self.__mods||{})['20-layout.js']='V63';
(function () {
  const fill = () => document.querySelectorAll('[data-icon]:empty').forEach(el => { el.innerHTML = CoreIcons.icon(el.dataset.icon); });
  fill();
  new MutationObserver(fill).observe(document.body, { childList: true, subtree: true });
})();
