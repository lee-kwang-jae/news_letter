"""새 호 발행 (2026-12-19 통합 구조).

사용: python -I .agents/tools/publish_issue.py --start <작업폴더>   (새 호 작업폴더 만들기, 예: scratch/work)
      python -I .agents/tools/publish_issue.py <작업폴더>            (발행 준비)
      python -I .agents/tools/publish_issue.py --stubs               (호별 고정 주소만 다시 생성)
  작업폴더 = index.html (예전 양식 그대로, images/ 상대경로, 달력 build_calendar.py 반영 완료) + images/
처리:
  1) 이미지 최적화(JPG 가로 1200px·품질 82) 후 issues/YYYY-MM-DD/ 에 저장 — 공통 자산은 assets/ 1벌
  2) mp4 는 보관하지 않음 (포스터 + 유튜브 링크로 대체)
  3) issues.json 갱신(같은 날짜는 덮어씀), 루트 index.html = 최신 호
  4) 사이트 용량이 한도(1GB)의 80% 넘으면 가장 오래된 호부터 삭제 (최신 호 제외)
  5) 호별 고정 주소 <호수>/index.html 생성 (공유 링크용, 그 호의 미리보기 태그만 담고 본문으로 이동)
  6) git add/commit/push 는 하지 않음 — 호출한 쪽에서 한다
"""
import json, re, shutil, sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
BASE = "https://lee-kwang-jae.github.io/news_letter/"
SHARED = ("top01.png", "top.png", "kjicon.png", "hanamnow.png")
MAX_W, LIMIT_MB, RATIO = 1200, 1024, 0.8


def optimize(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    if src.suffix.lower() in (".jpg", ".jpeg"):
        im = Image.open(src)
        if im.width > MAX_W:
            im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
        tmp = dst.with_suffix(".tmp.jpg")
        im.convert("RGB").save(tmp, "JPEG", quality=82, optimize=True, progressive=True)
        if tmp.stat().st_size < src.stat().st_size:
            tmp.replace(dst)
        else:
            tmp.unlink(); shutil.copy2(src, dst)
    else:
        shutil.copy2(src, dst)


def rewrite(html, date, no, root):
    up = "" if root else "../../"
    imgbase = f"issues/{date}/images/" if root else "images/"
    html = re.sub(r"(?:\./)?images/(top01\.png|top\.png|kjicon\.png|hanamnow\.png)",
                  lambda m: f"{up}assets/{m.group(1)}", html)
    html = re.sub(r'(src|poster)="images/', rf'\1="{imgbase}', html)
    html = re.sub(r"https://lee-kwang-jae\.github\.io/news_letter(?:_0\d)?/images/",
                  f"{BASE}issues/{date}/images/", html)
    page = f"{BASE}{no}/" if root else f"{BASE}issues/{date}/"
    html = re.sub(r'(<meta property="og:url" content=")[^"]*"', rf'\g<1>{page}"', html)
    return html.replace('<a href="index.html"', f'<a href="{up or "./"}"')


def drop_player(html):
    """이광재TV 쇼츠: 당일(루트 최신 호)은 페이지 안 재생(iframe), 지난 호 사본(issues/)은 포스터+유튜브 링크로 바꾼다."""
    def rep(m):
        vid, poster = m.group(1), m.group(2)
        return (f'<a href="https://youtube.com/shorts/{vid}" target="_blank" rel="noopener" style="display:block;width:100%;height:100%">'
                f'<img src="images/{poster}" alt="이광재TV 쇼츠" style="width:100%;height:100%;object-fit:cover;border-radius:16px"></a>')
    return re.sub(r'<!-- YT-PLAY:START --><iframe src="https://www\.youtube\.com/embed/([\w-]+)[^"]*"[^>]*?data-poster="([^"]+)"[^>]*></iframe><!-- YT-PLAY:END -->', rep, html)


def drop_video(html):
    m = re.search(r'<video id="video-([\w-]+)" poster="images/([^"]+)".*?</video>', html, re.S)
    if not m:
        return html
    vid, poster = m.groups()
    yt = f"https://youtube.com/shorts/{vid}"
    rep = (f'<a href="{yt}" target="_blank" rel="noopener" style="display:block;width:100%;height:100%">'
           f'<img src="images/{poster}" alt="이광재TV 쇼츠" style="width:100%;height:100%;object-fit:cover;border-radius:16px"></a>')
    html = html[:m.start()] + rep + html[m.end():]
    return html.replace('href="javascript:void(0)" onclick="playNewsletterVideo()"',
                        f'href="{yt}" target="_blank" rel="noopener"')


def inject(html, up, voice):
    html = html.replace("</head>", f'<link rel="stylesheet" href="{up}assets/pager.css">\n'
                        f'<meta name="newsletter-root" content="{up or "./"}">\n</head>', 1)
    if voice:
        html = html.replace("<!-- 목차 -->", '<!-- VOICE:START -->\n<div id="voice-box" hidden></div>\n<!-- VOICE:END -->\n<!-- 목차 -->', 1)
    block = ('<!-- PAGER:START -->\n<nav id="pager" class="pager" aria-label="지난 뉴스레터"></nav>\n'
             f'<script src="{up}assets/pager.js" defer></script>\n'
             + (f'<script src="{up}assets/voice.js" defer></script>\n' if voice else "")
             + (f'<script src="{up}assets/popup.js" defer></script>\n' if voice and (ROOT / "assets" / "popup.js").exists() else "")
             + '<!-- PAGER:END -->\n')
    i = html.rfind("<script data-goatcounter")
    return html[:i] + block + html[i:]


def normalize(html):
    """발행된 호(루트 또는 issues/)를 작업용 원형(images/ 상대경로, 페이저·음성 없음)으로 되돌린다."""
    html = re.sub(r"<!-- PAGER:START -->.*?<!-- PAGER:END -->\n", "", html, flags=re.S)
    html = re.sub(r"<!-- VOICE:START -->.*?<!-- VOICE:END -->\n", "", html, flags=re.S)
    html = re.sub(r'<link rel="stylesheet" href="[^"]*assets/pager\.css">\n', "", html)
    html = re.sub(r'<meta name="newsletter-root" content="[^"]*">\n', "", html)
    html = re.sub(r"(?:\.\./\.\./)?assets/(top01\.png|top\.png|kjicon\.png|hanamnow\.png)", r"images/\1", html)
    html = re.sub(r"issues/\d{4}-\d\d-\d\d/images/", "images/", html)
    return html.replace('<a href="./"', '<a href="index.html"').replace('<a href="../../"', '<a href="index.html"')


def start(work):
    """새 호 작업폴더 만들기: 현재 최신 호 양식을 복사하고 공통 자산만 넣는다."""
    work = Path(work).resolve()
    (work / "images").mkdir(parents=True, exist_ok=True)
    (work / "index.html").write_text(normalize((ROOT / "index.html").read_text(encoding="utf-8")), encoding="utf-8")
    for n in SHARED:
        if (ROOT / "assets" / n).exists():
            shutil.copy2(ROOT / "assets" / n, work / "images" / n)
    print(f"작업폴더 준비: {work} (index.html 은 전 호 내용 — 새 호 내용으로 교체)")


STUB = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head}
<script>
(function(){{
  var go=function(u){{ location.replace(u+location.search+location.hash); }};
  fetch('../issues.json',{{cache:'no-cache'}}).then(function(r){{return r.json()}})
    .then(function(l){{ go(l[0].no==={no}?'../':'../issues/{date}/'); }})
    .catch(function(){{ go('../issues/{date}/'); }});
}})();
</script>
</head>
<body>
<p><a href="../issues/{date}/">우리동네 하남소식 {no}호 보기</a></p>
</body>
</html>
"""


def stubs(issues):
    """호별 고정 주소 <호수>/ : 미리보기 로봇은 그 호의 태그를 읽고, 사람은 본문으로 이동한다.
    (GitHub Pages 는 ?호수 를 무시해 지난 링크에도 최신 호가 나왔다 — 2026-12-23)"""
    keep = {str(i["no"]) for i in issues}
    for d in ROOT.iterdir():
        if d.is_dir() and d.name.isdigit() and d.name not in keep:
            shutil.rmtree(d)
    for i in issues:
        no, date = i["no"], i["date"]
        html = (ROOT / "issues" / date / "index.html").read_text(encoding="utf-8")
        head = re.findall(r'<title>.*?</title>|<meta (?:property="og:|name="twitter:|name="description")[^>]*>|<link rel="image_src"[^>]*>', html[:html.index("</head>")], re.S)
        head = re.sub(r'(<meta property="og:url" content=")[^"]*"', rf'\g<1>{BASE}{no}/"', "\n".join(head))
        (ROOT / str(no)).mkdir(exist_ok=True)
        (ROOT / str(no) / "index.html").write_text(STUB.format(head=head, no=no, date=date), encoding="utf-8")


def size(p):
    return sum(f.stat().st_size for f in p.rglob("*") if f.is_file())


def main():
    if sys.argv[1] == "--stubs":
        return stubs(json.loads((ROOT / "issues.json").read_text(encoding="utf-8")))
    if sys.argv[1] == "--start":
        return start(sys.argv[2])
    work = Path(sys.argv[1]).resolve()
    raw = normalize((work / "index.html").read_text(encoding="utf-8"))
    m = re.search(r"(\d+)호 \| (\d+)년 (\d+)월 (\d+)일", raw)
    no, y, mo, d = map(int, m.groups())
    date = f"{y:04d}-{mo:02d}-{d:02d}"
    raw = drop_video(raw)          # mp4 는 보관하지 않음
    arch = drop_player(raw)        # issues/ 사본은 포스터+유튜브 링크 (루트 최신 호만 페이지 안 재생)
    dst = ROOT / "issues" / date
    if dst.exists():
        shutil.rmtree(dst)
    (ROOT / "assets").mkdir(exist_ok=True)
    for f in (work / "images").iterdir():
        if f.name in SHARED:
            if not (ROOT / "assets" / f.name).exists():
                shutil.copy2(f, ROOT / "assets" / f.name)
        elif f.suffix.lower() in (".mp4", ".mp3"):
            continue
        else:
            optimize(f, dst / "images" / f.name)
    (dst / "index.html").write_text(inject(rewrite(arch, date, no, False), "../../", False), encoding="utf-8")
    shutil.copy2(ROOT / "events.json", dst / "events.json")
    idx = ROOT / "issues.json"
    issues = [i for i in json.loads(idx.read_text(encoding="utf-8")) if i["date"] != date]
    issues.append({"date": date, "no": no})
    issues.sort(key=lambda x: x["date"], reverse=True)
    top = issues[0]
    top_raw = raw if top["date"] == date else None
    if top_raw is None:  # 최신 호가 아닌 호를 다시 올린 경우 루트는 건드리지 않는다
        print("주의: 최신 호가 아니므로 루트 index.html 은 그대로 둡니다.")
    else:
        (ROOT / "index.html").write_text(inject(rewrite(raw, date, no, True), "", True), encoding="utf-8")
    cap = LIMIT_MB * 1024 * 1024 * RATIO
    pub = lambda: size(ROOT / "issues") + size(ROOT / "assets")
    while pub() > cap and len(issues) > 1:
        old = issues.pop()
        print(f"용량 정리: {old['no']}호 {old['date']} 삭제")
        shutil.rmtree(ROOT / "issues" / old["date"], ignore_errors=True)
    idx.write_text(json.dumps(issues, ensure_ascii=False, indent=1), encoding="utf-8")
    stubs(issues)
    print(f"공유 링크: {BASE}{top['no']}/")
    print(f"발행 준비 완료: {no}호 {date} · 호 {len(issues)}개 · 게시 용량 {pub()/1e6:.1f}MB (기준 {cap/1e6:.0f}MB)")

if __name__ == "__main__":
    main()
