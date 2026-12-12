(function(){
  window.TT = window.TT || {};

  (function(){
    const path = window.location.pathname;
    if(/\.html$/.test(path) && !/\/404\.html$/.test(path)){
      const clean = path.replace(/index\.html$/, '').replace(/\.html$/, '');
      history.replaceState(null, '', clean + window.location.search + window.location.hash);
    }
  })();

  if('scrollRestoration' in history){ history.scrollRestoration = 'manual'; }

  function toTop(){
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }

  function dropHash(){
    const h = window.location.hash;
    if(h && !/access_token|refresh_token|type=|error/.test(h)){
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  if(!window.location.hash){ toTop(); }

  window.addEventListener('load', function(){
    if(window.location.hash){ setTimeout(dropHash, 50); } else { toTop(); }
  });

  window.addEventListener('hashchange', function(){ setTimeout(dropHash, 50); });

  window.addEventListener('beforeunload', toTop);
  window.addEventListener('pagehide', toTop);

  document.addEventListener('DOMContentLoaded', function(){
    if(!window.location.hash){ toTop(); }
  });

  window.addEventListener('pageshow', function(e){
    if(e.persisted){
      toTop();
      document.body.classList.remove('tt-leaving');
      document.body.classList.add('tt-loaded');
    }
  });

  function onReady(){
    requestAnimationFrame(function(){
      document.body.classList.add('tt-loaded');
    });
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }

  document.addEventListener('click', function(e){
    const link = e.target.closest('a[href]');
    if(!link) return;

    let url;
    try{ url = new URL(link.href, window.location.href); } catch(err){ return; }

    const isSameOrigin = url.origin === window.location.origin;
    const isSamePageAnchor = url.pathname === window.location.pathname && url.hash;
    const opensNewTab = link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0;

    if(!isSameOrigin || isSamePageAnchor || opensNewTab) return;

    e.preventDefault();
    document.body.classList.add('tt-leaving');
    document.body.classList.remove('tt-loaded');
    setTimeout(function(){
      window.location.href = link.href;
    }, 180);
  });

  let observer = null;
  if('IntersectionObserver' in window){
    observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  }

  window.TT.observeReveals = function(root){
    const scope = root || document;
    const els = scope.querySelectorAll('.reveal:not(.tt-observed)');
    els.forEach(function(el){
      el.classList.add('tt-observed');
      if(observer){ observer.observe(el); } else { el.classList.add('in-view'); }
    });
  };

  window.TT.observeReveals();

  document.querySelectorAll('[data-year]').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

  const navToggle = document.querySelector('.nav-toggle');
  const topNav = document.querySelector('.top-nav');
  const navBackdrop = document.querySelector('.nav-backdrop');

  function closeMobileNav(){
    if(navToggle){ navToggle.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }
    if(topNav) topNav.classList.remove('open');
    if(navBackdrop) navBackdrop.classList.remove('open');
    document.body.classList.remove('tt-nav-open');
  }

  function openMobileNav(){
    if(navToggle){ navToggle.classList.add('open'); navToggle.setAttribute('aria-expanded', 'true'); }
    if(topNav) topNav.classList.add('open');
    if(navBackdrop) navBackdrop.classList.add('open');
    document.body.classList.add('tt-nav-open');
  }

  if(navToggle && topNav){
    navToggle.addEventListener('click', function(){
      if(topNav.classList.contains('open')){ closeMobileNav(); } else { openMobileNav(); }
    });
    topNav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMobileNav);
    });
    if(navBackdrop){
      navBackdrop.addEventListener('click', closeMobileNav);
    }
  }
})();
