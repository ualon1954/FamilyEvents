/* Q217: guide navigation is read-only and preserves the active event in the app. */
(function(){
  'use strict';
  const guide=document.querySelector('.em-guide');
  if(!guide)return;
  const search=guide.querySelector('#guide-search');
  const articles=[...guide.querySelectorAll('[data-guide-article]')];
  const normalize=text=>String(text||'').normalize('NFKD').replace(/[\u0591-\u05c7]/g,'').toLocaleLowerCase().replace(/\s+/g,' ').trim();
  const indexed=articles.map(article=>({article,text:normalize(article.textContent)}));
  const filter=()=>{
    const terms=normalize(search.value).split(' ').filter(Boolean);
    let found=0;
    indexed.forEach(({article,text})=>{
      const match=terms.every(term=>text.includes(term));
      article.hidden=!match;if(match)found++;
      const link=guide.querySelector('[data-guide-topic="'+article.dataset.guideArticle+'"]');
      if(link)link.hidden=!match;
    });
    guide.querySelector('#guide-search-status').textContent=terms.length?`נמצאו ${found} נושאים מתוך ${articles.length}`:'';
    guide.querySelector('#guide-empty').hidden=found!==0;
  };
  search.addEventListener('input',filter);
  guide.querySelector('[data-guide-clear]').addEventListener('click',()=>{search.value='';filter();search.focus();});
  const scrollToElement=element=>element?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  guide.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if(link && (event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
    if(link?.hasAttribute('data-guide-page') && document.querySelector('#page-guide') && typeof showPage==='function'){
      event.preventDefault();showPage(link.dataset.guidePage);return;
    }
    if(link?.hasAttribute('data-guide-topic')){
      event.preventDefault();scrollToElement(guide.querySelector('#guide-'+link.dataset.guideTopic));
      guide.querySelectorAll('[data-guide-topic]').forEach(item=>item.removeAttribute('aria-current'));
      link.setAttribute('aria-current','location');return;
    }
    if(link?.hasAttribute('data-guide-top')){event.preventDefault();scrollToElement(guide);}
    if(event.target.closest('[data-guide-print]'))window.print();
  });
  const standalone=document.body.classList.contains('em-guide-standalone');
  if(standalone){
    const toggle=document.querySelector('[data-guide-theme]');
    const apply=light=>{document.body.classList.toggle('light',light);toggle.textContent=light?'מצב כהה':'מצב בהיר';toggle.setAttribute('aria-pressed',String(light));};
    apply(false);
    toggle.addEventListener('click',()=>apply(!document.body.classList.contains('light')));
    guide.querySelector('.em-guide-separate')?.remove();
  }
})();
