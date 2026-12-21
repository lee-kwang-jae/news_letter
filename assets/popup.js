/* 우리동네 하남소식 · 성과 알림 팝업
 * - 기간: 아래 CFG.start ~ CFG.end (한국시간) 사이에만 뜨고, 끝나면 저절로 꺼집니다.
 * - "확인"을 누른 브라우저에는 다시 뜨지 않습니다. 닫기(X)·바깥 클릭·Esc는 이번 방문만 닫습니다.
 * - 시험 보기: 주소 끝에 ?popup=test 를 붙이면 기간·확인 기록과 상관없이 뜹니다.
 * - 뉴스레터 본문 CSS와 섞이지 않도록 Shadow DOM 안에 그립니다.
 * - 새 성과로 바꿀 때는 CFG(기간·id)와 아래 HTML 문구만 고칩니다. id를 바꾸면 "확인" 기록이 새로 시작됩니다.
 */
(function () {
  var CFG = {
    id: 'railway5-2026-12',
    start: '2026-12-21T00:00:00+09:00',
    end: '2026-12-26T00:00:00+09:00', /* 금요일(12/25) 밤 12시까지 */
    delay: 800
  };
  var KEY = 'hn_popup_done_' + CFG.id;
  var test = /[?&]popup=test\b/.test(location.search);
  var now = Date.now();
  if (!test && (now < Date.parse(CFG.start) || now >= Date.parse(CFG.end))) return;
  try { if (!test && localStorage.getItem(KEY)) return; } catch (e) {}

  var FONT = ``;
  var CSS = `:host{--mint:#6fe3c8;--mint2:#4fd8bb;--red:#ef4650;--vio:#9b87f5;--bg:#17191e;--card:#202328;--tx:#fff;--sub:#aab0ba}
*{box-sizing:border-box;font-family:'Pretendard Variable','Pretendard',-apple-system,'Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',sans-serif}
.pop-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:12px;opacity:0;pointer-events:none;transition:opacity .25s;color:#fff;line-height:1.5}
.pop-overlay.on{opacity:1;pointer-events:auto}
.pop{position:relative;width:100%;max-width:400px;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:var(--bg);border:1px solid rgba(255,255,255,.08);border-radius:22px;overflow:hidden;transform:translateY(14px) scale(.985);transition:transform .3s cubic-bezier(.2,.9,.3,1)}
.pop-overlay.on .pop{transform:none}
.pop-body{overflow-y:auto;-webkit-overflow-scrolling:touch}
.head{background:linear-gradient(120deg,#2a5f58 0%,#33766a 100%);padding:22px 22px 20px}
.eyebrow{display:flex;align-items:center;gap:8px;margin:0 0 14px 0;font-size:12.5px;font-weight:600;color:rgba(255,255,255,.88);letter-spacing:-.01em}
.eyebrow i{width:9px;height:9px;border-radius:50%;background:var(--mint);box-shadow:0 0 0 3px rgba(111,227,200,.28);flex:none}
h2{margin:0;font-size:29px;line-height:1.3;font-weight:800;letter-spacing:-.045em;color:#fff}
h2 em{font-style:normal;color:var(--mint)}
.pop-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border:none;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:22px;line-height:1;cursor:pointer;z-index:2;padding:0}
.pop-x::after{content:"";position:absolute;inset:-8px}
.main{padding:14px 14px 4px}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.c{position:relative;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:12px 12px 14px;min-width:0}
.c.l{background:linear-gradient(165deg,#3a2229 0%,#262026 42%,#1f2127 100%)}
.c.r{background:linear-gradient(165deg,#2b2640 0%,#232130 42%,#1f2127 100%)}
.top{display:flex;align-items:flex-start;justify-content:space-between;gap:6px;margin-bottom:12px}
.ic{width:42px;height:42px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex:none}
.l .ic{background:rgba(239,70,80,.16)}.r .ic{background:rgba(155,135,245,.16)}
.ic svg{width:34px;height:auto;display:block}
.badge{font-size:11.5px;font-weight:700;letter-spacing:-.02em;padding:2px 7px;border-radius:4px;border:1px solid;white-space:nowrap}
.l .badge{color:#ff6b73;border-color:#c0353d;background:rgba(239,70,80,.1)}
.r .badge{color:#b3a6ff;border-color:#6d5fcf;background:rgba(155,135,245,.1)}
.k{margin:0;font-size:13.5px;font-weight:700;color:#fff;letter-spacing:-.02em}
.big{margin:1px 0 14px;font-size:24px;line-height:1.2;font-weight:800;letter-spacing:-.045em;white-space:nowrap}
.l .big{color:var(--red)}.r .big{color:var(--vio)}
.desc{margin:10px 0 0;font-size:12.5px;line-height:1.55;color:var(--sub);letter-spacing:-.02em}
.route{position:relative;height:24px;display:flex;align-items:center}
.route .gd{display:flex;gap:4px;margin-right:6px}
.route .gd b{width:6px;height:6px;border-radius:50%;background:#6b7079}
.route .ln{flex:1;height:4px;background:var(--red)}
.route .d1{width:15px;height:15px;border-radius:50%;background:#1f2127;border:3px solid var(--red);flex:none;margin-left:-2px}
.route .d2{width:16px;height:16px;border-radius:50%;background:var(--red);flex:none;box-shadow:0 0 0 5px rgba(239,70,80,.28)}
.rl{display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;color:#8e949e;margin-top:3px}
.rl b{color:#fff;font-weight:800}
.rl .a{margin-left:8px}
.gtx{display:flex;align-items:center;justify-content:center;height:30px}
.gtx .n{width:26px;height:26px;border-radius:50%;background:var(--vio);color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;flex:none}
.gtx .ln{flex:1;height:4px;background:var(--vio);min-width:8px}
.gtx .m{width:30px;height:30px;border-radius:50%;background:#1f2127;border:3px solid var(--vio);box-shadow:0 0 0 5px rgba(155,135,245,.28);color:#fff;font-size:10.5px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;margin:0 -1px}
.gl{text-align:center;font-size:11.5px;font-weight:600;color:#8e949e;margin-top:3px}
.wide{background:var(--card);border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:16px 18px 14px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:6px}
.wide .k{font-size:14px;font-weight:700;color:#cdd2d9}
.wide .num{margin:2px 0 8px;font-size:31px;line-height:1.15;font-weight:800;letter-spacing:-.045em;color:var(--mint2)}
.wide .fin{margin:0;font-size:12.5px;font-weight:800;color:#fff;letter-spacing:-.02em}
.bars{display:flex;align-items:flex-end;gap:28px;flex:none;padding-right:4px;border-bottom:1px solid rgba(255,255,255,.14);padding-bottom:0;position:relative}
.col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.col .v{font-size:13px;font-weight:800;color:#9aa0aa;margin-bottom:4px}
.col .v.hi{color:var(--mint2);font-size:15px}
.col .bx{width:34px;background:#3b3e45;border-radius:4px 4px 0 0}
.col .bx.hi{width:36px;background:linear-gradient(180deg,#2fc9ad,#0f6f63);border-radius:5px 5px 0 0}
.xl{display:flex;gap:28px;padding-right:4px;margin-top:5px;justify-content:center}
.xl span{font-size:12.5px;font-weight:600;color:#9aa0aa;width:36px;text-align:center}
.barwrap{flex:none}
.msg{text-align:center;padding:10px 12px 14px}
.msg .s{margin:0 0 4px;font-size:14px;font-weight:700;color:#c5cad2;letter-spacing:-.02em}
.msg .t{margin:0;font-size:18px;line-height:1.4;font-weight:800;letter-spacing:-.045em;color:#fff}
.msg .t mark{background:rgba(111,227,200,.24);color:#fff;padding:0 6px;border-radius:4px}
.pop-foot{border-top:1px solid rgba(255,255,255,.09);position:relative;display:flex;justify-content:center;padding:11px 14px 14px}
.ok{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:46px;padding:0 20px 0 28px;border:1px solid rgba(111,227,200,.55);border-radius:999px;background:rgba(111,227,200,.14);color:var(--mint);font-size:16.5px;font-weight:800;letter-spacing:-.02em;cursor:pointer;position:relative}
.ok::after{content:"";position:absolute;inset:-6px -10px}
.ok .xx{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:rgba(111,227,200,.22);font-style:normal;font-size:17px;line-height:1;padding-bottom:1px}
.ok:active{background:rgba(111,227,200,.26)}
@media (max-height:720px){
  .head{padding:16px 20px 15px}.eyebrow{margin-bottom:9px}h2{font-size:25px}
  .main{padding:10px 12px 2px}.row2{gap:8px;margin-bottom:8px}.c{padding:10px 10px 11px}.top{margin-bottom:8px}.big{font-size:22px;margin-bottom:10px}
  .wide{padding:12px 16px 10px}.wide .num{font-size:28px;margin-bottom:5px}
  .msg{padding:6px 10px 10px}.msg .t{font-size:16.5px}.ok{height:42px}.pop-foot{padding:9px 14px 11px}
}
@media (max-height:660px){
  .head{padding:13px 18px 12px}.eyebrow{margin-bottom:6px}h2{font-size:23px}
  .main{padding:8px 10px 0}.row2{gap:7px;margin-bottom:7px}.c{padding:8px 9px 9px}.top{margin-bottom:5px}.ic{width:36px;height:36px}.big{font-size:21px;margin-bottom:6px}
  .desc{margin-top:6px}.wide{padding:9px 14px 8px;margin-bottom:2px}.wide .num{font-size:26px;margin-bottom:3px}.col .bx.hi{height:46px!important}
  .msg{padding:4px 8px 8px}.msg .t{font-size:16px}.ok{height:40px}.pop-foot{padding:7px 14px 9px}
}
@media (max-width:360px){h2{font-size:24px}.big{font-size:21px}.desc{font-size:12px}.bars,.xl{gap:20px}}
@media (prefers-reduced-motion:reduce){.pop,.pop-overlay{transition:none}}`;
  var HTML = `<div class="pop-overlay" id="pop" role="dialog" aria-modal="true" aria-labelledby="pop-title">
  <div class="pop">
    <div class="pop-body">
      <div class="head">
        <p class="eyebrow"><i></i>제5차 국가철도망 구축계획(안)</p>
        <h2 id="pop-title">하남 철도,<br><em>국가계획에 반영</em>됐습니다!</h2>
      </div>
      <div class="main">
        <div class="row2">
          <div class="c l">
            <div class="top">
              <span class="ic"><svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 14c0-5 3-9 9-9h17c5 0 9 3 10 9v2H2z" fill="#f4f6f8"/><path d="M2 12h36v2.5H2z" fill="#ef4650"/><path d="M12 7h5v3h-5zM19 7h5v3h-5zM26 7h4l3 3h-7z" fill="#5b6575"/><circle cx="11" cy="17" r="1.6" fill="#9aa3af"/><circle cx="29" cy="17" r="1.6" fill="#9aa3af"/></svg></span>
              <span class="badge">신규사업 반영</span>
            </div>
            <p class="k">위례신사선</p>
            <p class="big">하남연장</p>
            <div class="route"><span class="gd"><b></b><b></b><b></b></span><span class="d1"></span><span class="ln"></span><span class="d2"></span></div>
            <div class="rl"><span class="a">위례</span><b>감일</b></div>
            <p class="desc">위례 본선을<br>하남 감일까지 잇습니다</p>
          </div>
          <div class="c r">
            <div class="top">
              <span class="ic"><svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 14c0-5 3-9 9-9h17c5 0 9 3 10 9v2H2z" fill="#f4f6f8"/><path d="M2 12h36v2.5H2z" fill="#9b87f5"/><path d="M12 7h5v3h-5zM19 7h5v3h-5zM26 7h4l3 3h-7z" fill="#5b6575"/><circle cx="11" cy="17" r="1.6" fill="#9aa3af"/><circle cx="29" cy="17" r="1.6" fill="#9aa3af"/></svg></span>
              <span class="badge">신규사업 반영</span>
            </div>
            <p class="k">GTX-D·F</p>
            <p class="big">하남 경유</p>
            <div class="gtx"><span class="n">D</span><span class="ln"></span><span class="m">하남</span><span class="ln"></span><span class="n">F</span></div>
            <div class="gl">GTX-D·F</div>
            <p class="desc">하남교산 등<br>3기 신도시 광역교통 개선</p>
          </div>
        </div>

        <div class="wide">
          <div>
            <p class="k">철도 신규사업</p>
            <p class="num">100조 투자</p>
            <p class="fin">끝까지 관철했습니다!</p>
          </div>
          <div class="barwrap">
            <div class="bars">
              <div class="col"><span class="v">43조</span><span class="bx" style="height:20px"></span></div>
              <div class="col"><span class="v hi">103.6조</span><span class="bx hi" style="height:56px"></span></div>
            </div>
            <div class="xl"><span>4차</span><span>5차</span></div>
          </div>
        </div>

        <div class="msg">
          <p class="s">하남 철도 국가계획 반영!</p>
          <p class="t">이광재가 6개월간 <mark>쉼 없이 달렸습니다!</mark></p>
        </div>
      </div>
    </div>
    <div class="pop-foot"><button class="ok" id="pop-ok" aria-label="확인 (닫기, 다시 뜨지 않음)"><span>확인</span><i class="xx" aria-hidden="true">&times;</i></button></div>
  </div>
</div>`;

  function count(name) {
    try { window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: name, title: '팝업', event: true }); } catch (e) {}
  }

  function build() {
    if (document.getElementById('hn-popup-host')) return;
    if (FONT) { var f = document.createElement('style'); f.textContent = FONT; document.head.appendChild(f); }

    var host = document.createElement('div');
    host.id = 'hn-popup-host';
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style>' + HTML;
    document.body.appendChild(host);

    var ov = root.getElementById('pop');
    var okBtn = root.getElementById('pop-ok');
    var prevOverflow = '';
    function open() {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      ov.classList.add('on');
      count('popup-' + CFG.id + '-view');
      try { okBtn.focus({ preventScroll: true }); } catch (e) {}
    }
    function close() {
      ov.classList.remove('on');
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') { count('popup-' + CFG.id + '-close'); close(); } }
    ov.addEventListener('click', function (e) { if (e.target === ov) { count('popup-' + CFG.id + '-close'); close(); } });
    okBtn.addEventListener('click', function () {
      count('popup-' + CFG.id + '-ok');
      try { if (!test) localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      close();
    });
    document.addEventListener('keydown', onKey);
    setTimeout(open, CFG.delay);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
