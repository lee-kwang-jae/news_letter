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
    // 이전 호 = 더 오래된 호, 다음 호 = 더 최근 호
    h+= cur<n-1 ? '<a href="'+href(cur+1)+'">‹ 이전 호</a>' : '<span class="pg off">‹ 이전 호</span>';
    var pages=[]; for(var i=0;i<n;i++){ if(i<2||i>n-3||Math.abs(i-cur)<=2) pages.push(i); }
    var last=-1;
    pages.forEach(function(i){
      if(last>=0&&i-last>1) h+='<span class="pg-dots">…</span>';
      h+= i===cur ? '<span class="pg cur" aria-current="page">'+(i+1)+'</span>' : '<a href="'+href(i)+'">'+(i+1)+'</a>';
      last=i;
    });
    h+= cur>0 ? '<a href="'+href(cur-1)+'">다음 호 ›</a>' : '<span class="pg off">다음 호 ›</span>';
    h+='</div><div class="pg-info">'+(cur+1)+' / '+n+' 페이지 · '+list[cur].no+'호 · '+list[cur].date.replace(/-/g,'.')+'</div>';
    h+='<details><summary>지난 뉴스레터 날짜별 보기</summary>';
    var mon='';
    list.forEach(function(x,i){
      var mm=x.date.slice(0,7);
      if(mm!==mon){ if(mon) h+='</div>'; mon=mm; h+='<div class="pg-month">'+mm.replace('-','년 ')+'월</div><div class="pg-list">'; }
      h+='<a href="'+href(i)+'"'+(i===cur?' class="pg cur"':'')+'>'+x.date.slice(8)+'일 · '+x.no+'호</a>';
    });
    h+='</div></details>';
    nav.innerHTML=h;
  }).catch(function(){ nav.hidden=true; });
})();
