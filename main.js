(function(){
    var nav=document.getElementById('navOuter');
    var onScroll=function(){ nav.classList.toggle('pinned', window.scrollY>10); };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
    document.getElementById('year').textContent=new Date().getFullYear();
    var items=document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)){ items.forEach(function(el){el.classList.add('in')}); return; }
    var fired=0;
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ fired++; e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -6% 0px',threshold:0.06});
    items.forEach(function(el,i){ el.style.transitionDelay=(i%3)*50+'ms'; io.observe(el); });
    /* safety net: if the observer never fires (some mobile browsers), reveal everything */
    setTimeout(function(){ if(fired===0){ items.forEach(function(el){ el.classList.add('in'); }); } },1200);
    window.addEventListener('load',function(){ setTimeout(function(){ if(fired===0){ items.forEach(function(el){ el.classList.add('in'); }); } },600); });
  })();
