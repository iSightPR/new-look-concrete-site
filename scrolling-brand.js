// The logo changes size without replacing the home link or navigation.
(() => {
  const css = document.createElement('style');
  css.textContent = `
    @media screen {
      html:has([data-brand-bar]) {overflow-anchor:none}
      .nlc-header[data-small] .nlc-brand img {width:100px!important; height:auto!important}
      .nlc-header[data-small] .nlc-header-inner {min-height:84px!important}
      @media (prefers-reduced-motion: no-preference) {
        .nlc-header .nlc-brand img,.nlc-header .nlc-header-inner {transition:width .26s ease,height .26s ease,min-height .26s ease!important}
      }
      @media (prefers-reduced-motion: reduce) {
        .nlc-header .nlc-brand img,.nlc-header .nlc-header-inner {transition:none!important}
      }
    }`;
  document.head.appendChild(css);
  let header, mark;
  function compact() {
    header?.toggleAttribute('data-small',window.scrollY > 24);
  }

  function bind() {
    if (mark?.isConnected) return;
    mark = document.querySelector('.nlc-header .nlc-brand img');
    if (!mark) return;
    header = mark.closest('header,nav');
    if (!header) return;
    header.dataset.brandBar = '';
    mark.dataset.brandMark = '';
    compact();
  }
  window.addEventListener('scroll',compact,{passive:true});
  window.addEventListener('pageshow',compact);
  new MutationObserver(bind).observe(document.body,{childList:true,subtree:true});
  bind();
})();
