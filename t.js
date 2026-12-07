(function(){
  try{
    var U='https://jjaqeyadhfzduezbcabv.supabase.co/rest/v1/analytics_events';
    var K='sb_publishable_190aw-g7L5d7rJ-WrFEe8w_cef2M4of';
    if(localStorage.getItem('an_off')||/^\/admin/.test(location.pathname))return;
    var v=localStorage.getItem('an_v');
    if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('an_v',v);}
    var dev=/Mobi|Android|iPhone/i.test(navigator.userAgent)?'mobile':'desktop';
    function send(o){
      o.visitor=v;o.device=dev;
      try{fetch(U,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:K,Authorization:'Bearer '+K,Prefer:'return=minimal'},body:JSON.stringify(o)}).catch(function(){});}catch(e){}
    }
    var last='';
    function view(){
      var p=location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/';
      if(p===last)return;last=p;
      var r='';try{if(document.referrer){var h=new URL(document.referrer).hostname;if(h!==location.hostname)r=h;}}catch(e){}
      send({type:'view',path:p,referrer:r||null});
    }
    ['pushState','replaceState'].forEach(function(f){var o=history[f];history[f]=function(){var x=o.apply(this,arguments);setTimeout(view,50);return x;};});
    window.addEventListener('popstate',function(){setTimeout(view,50);});
    view();
    document.addEventListener('click',function(e){
      var el=e.target&&e.target.closest&&e.target.closest('a,button,[role=button]');
      if(!el)return;
      var label=(el.getAttribute('aria-label')||el.textContent||el.title||'').replace(/\s+/g,' ').trim().slice(0,120);
      var sec='';var s=el.closest('section,article,header,footer,nav');
      if(s){var hd=s.querySelector('h1,h2,h3');sec=(hd?hd.textContent:(s.id||s.tagName.toLowerCase())).replace(/\s+/g,' ').trim().slice(0,100);}
      var href=el.getAttribute('href')||null;
      if(href&&href.length>480)href=href.slice(0,480);
      send({type:'click',path:(location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/'),label:label||null,href:href,section:sec||null});
    },true);
  }catch(e){}
})();
