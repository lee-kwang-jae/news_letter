(function(){
  var nav=document.getElementById('pager'); if(!nav) return;
  var root=(document.querySelector('meta[name=newsletter-root]')||{}).content||'./';
  var onRoot=(root==='./');
  fetch(root+'issues.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(list){
    var p=location.pathname, cur=0;
    var m=p.match(/issues\/(\d{4}-\d\d-\d\d)/);
    if(m){ list.forEach(function(x,i){ if(x.date===m[1]) cur=i; }); }
    var href=function(i){ return i===0 ? root : root+'issues/'+list[i].date+'/'; };
    var n=list.length, h='<div class="pg-row">';
    // 일반 페이지 이동과 같게: 이전 호 = 앞 페이지(1페이지에는 없음), 다음 호 = 뒤 페이지(마지막에는 없음)
    if(cur>0) h+='<a href="'+href(cur-1)+'">‹ 이전 호</a>';
    var pages=[]; for(var i=0;i<n;i++){ if(i<2||i>n-3||Math.abs(i-cur)<=2) pages.push(i); }
    var last=-1;
    pages.forEach(function(i){
      if(last>=0&&i-last>1) h+='<span class="pg-dots">…</span>';
      h+= i===cur ? '<span class="pg cur" aria-current="page">'+(i+1)+'</span>' : '<a href="'+href(i)+'">'+(i+1)+'</a>';
      last=i;
    });
    if(cur<n-1) h+='<a href="'+href(cur+1)+'">다음 호 ›</a>';
    h+='</div><div class="pg-info">'+(cur+1)+' / '+n+' 페이지 · '+list[cur].no+'호 · '+list[cur].date.replace(/-/g,'.')+'</div>';
    nav.innerHTML=h;
  }).catch(function(){ nav.hidden=true; });
})();
