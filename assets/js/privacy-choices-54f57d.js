
(function(){var s=document.getElementById('pm-optout-state'),b=document.getElementById('pm-optout-btn');
function off(){try{return localStorage.getItem('pm_analytics_optout')==='1'}catch(e){return false}}
function show(){b.hidden=false;if(off()){s.textContent='Off. We will not collect analytics from this browser.';b.textContent='Turn analytics back on';}else{s.textContent='On.';b.textContent='Turn off analytics';}}
b.addEventListener('click',function(){var o=!off();try{localStorage.setItem('pm_analytics_optout',o?'1':'0')}catch(e){}
if(window.pmApplyPrivacy)window.pmApplyPrivacy();show();});show();})();
