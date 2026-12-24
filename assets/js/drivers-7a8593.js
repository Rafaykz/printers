
(function(){
  "use strict";
  var form=document.getElementById('pmd-search'), brand=document.getElementById('pmd-brand'), query=document.getElementById('pmd-query'), count=document.getElementById('pmd-count'), empty=document.getElementById('pmd-no-model');
  var groups=Array.from(document.querySelectorAll('.pmd-group'));
  if(!form || !brand || !query || !count) return;
  var normalize=function(s){return String(s).toLowerCase().replace(/[^a-z0-9]/g,'');};
  function filter(){
    var q=normalize(query.value), tokens=query.value.trim().split(/\s+/).map(normalize).filter(Boolean), b=brand.value, total=0;
    groups.forEach(function(g){
      var rows=Array.from(g.querySelectorAll('.pmd-row')), hits=0, brandOK=!b||g.dataset.brand===b;
      rows.forEach(function(r){var ok=brandOK&&(!q||r.dataset.pmdName.includes(q)||tokens.every(function(t){return r.dataset.pmdName.includes(t);}));r.hidden=!ok;if(ok)hits++;});
      g.hidden=!hits;g.querySelector('.pmd-count-badge').textContent=hits.toLocaleString()+' models / series';
      if(q||b)g.open=!!hits;else g.open=false;
      total+=hits;
    });
    count.textContent=total.toLocaleString()+(total===1?' matching model or series':' matching models and series')+(total===0?'. Try a shorter model number.':q||b?'. Select a country link.':'. Select a brand or type your model.');
    empty.hidden=total!==0;
  }
  form.addEventListener('submit',function(ev){ev.preventDefault();filter();});
  brand.addEventListener('change',filter);
  query.addEventListener('input',filter);
  function fromHash(){var m=location.hash.match(/^#models-(hp|canon|epson|brother)$/);if(m){brand.value=m[1];filter();var target=document.getElementById(m[0].slice(1));if(target)target.open=true;}}
  window.addEventListener('hashchange',fromHash);fromHash();
})();
