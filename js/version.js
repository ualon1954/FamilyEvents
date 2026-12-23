/* V1.1.90A19P2F14Z58D5D55Z41FIX67Q222 */
const APP_VERSION = Object.freeze({
  FRONTEND_VERSION: "1.1.90A19P2F14Z58D5D55Z41FIX67Q222",
  DATA_MODEL_VERSION: "2.0-STAGE5"
});

// Show the installed frontend release before authentication or network calls.
(function(){
  const label=document.getElementById('loginVersion');
  if(label)label.textContent=APP_VERSION.FRONTEND_VERSION.match(/Q\d+$/i)?.[0]||APP_VERSION.FRONTEND_VERSION;
})();
