/* Q218: one contact renderer for Home and About, with safe optional links. */
function renderSystemContactsQ218_(){
  const contacts=state.session?.role==='Admin'
    ?(state.adminData?.users||[]).filter(u=>u.role==='Admin'&&isTrue(u.active,true))
    :(state.systemAdministrators||[]);
  document.querySelectorAll('[data-system-contacts-q218]').forEach(container=>{
    container.replaceChildren();
    if(!contacts.length){
      const message=document.createElement('p');
      message.className='muted';message.textContent='טרם הוגדרו פרטי קשר של מנהל מערכת פעיל. יש לעדכן אותם בניהול משתמשי המערכת.';
      container.append(message);return;
    }
    contacts.forEach(contact=>{
      const card=document.createElement('article');card.className='system-contact-q218';
      const name=document.createElement('h3');name.textContent=String(contact.name||'מנהל המערכת');
      card.append(name);
      const add=(label,value,href)=>{
        const row=document.createElement('p'),title=document.createElement('span');title.textContent=label+': ';row.append(title);
        if(value){
          const text=document.createElement(href?'a':'bdi');text.textContent=value;text.dir='ltr';if(href)text.href=href;row.append(text);
        }else{const empty=document.createElement('span');empty.className='muted';empty.textContent='לא הוגדר';row.append(empty);}
        card.append(row);
      };
      const phone=String(contact.phone||'').trim(),email=String(contact.email||'').trim();
      const dial=phone.replace(/[\s()\-]/g,'');
      add('טלפון',phone,/^\+?\d{7,15}$/.test(dial)?'tel:'+dial:'');
      add('דוא״ל',email,/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)?'mailto:'+encodeURIComponent(email).replace(/%40/g,'@'):'');
      container.append(card);
    });
  });
}
if(typeof state!=='undefined'&&state.session)renderSystemContactsQ218_();
