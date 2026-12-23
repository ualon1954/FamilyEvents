/* Q220: one UI gate for initial load, login, restore, failure and logout. */
let authUiEpochQ220=0;
function authUiEpochQ220_(){return authUiEpochQ220;}
function resetLoginUiQ220_(){
  const find=id=>document.getElementById(id);
  const feedback=find('loginError');
  if(feedback){feedback.textContent='';feedback.hidden=true;feedback.className='login-feedback';}
  for(const name of ['Email','Password']){
    const input=find('login'+name),field=find('login'+name+'Field'),error=find('login'+name+'Error');
    if(input)input.setAttribute('aria-invalid','false');
    field?.classList.remove('is-invalid');
    if(error){error.textContent='';error.hidden=true;}
  }
  const password=find('loginPassword'),toggle=find('togglePassword');
  if(password){password.value='';password.type='password';}
  if(toggle){
    toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label','הצג סיסמה');toggle.title='הצג סיסמה';
    if(typeof loginEyeIconV185==='function')toggle.innerHTML=loginEyeIconV185(false);
  }
  const button=find('loginBtn'),label=find('loginBtnLabel');
  if(button){button.disabled=false;button.classList.remove('is-loading');}
  if(label)label.textContent='כניסה למערכת';
}
function authUiSetQ220_(phase){
  if(!['login','loading','ready'].includes(phase))throw new Error('Unknown authentication UI phase');
  if(phase!=='ready')authUiEpochQ220++;
  if(phase==='login')resetLoginUiQ220_();
  const ready=phase==='ready';
  document.body.dataset.authPhase=phase;
  for(const element of [document.querySelector('.topbar'),document.getElementById('app')]){
    if(!element)continue;
    element.inert=!ready;
    if(ready)element.removeAttribute('aria-hidden');else element.setAttribute('aria-hidden','true');
  }
  // Do not depend on the later MENU_* constants during initial restoreSession().
  const nav=document.getElementById('mainNav'),button=document.getElementById('mobileMenuBtn');
  nav?.classList.remove('mobile-open','open');
  if(button){button.disabled=!ready;button.classList.remove('open');button.setAttribute('aria-expanded','false');button.innerHTML='☰';}
  if(phase==='login'){
    document.body.classList.remove('role-routing-v18');
    const startup=document.getElementById('startupOverlayF14Z32');if(startup)startup.hidden=true;
    document.getElementById('loginOverlay')?.classList.add('show');
  }
  return authUiEpochQ220;
}
authUiSetQ220_('loading');
