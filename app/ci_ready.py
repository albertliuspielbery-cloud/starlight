# 雲端用：送審前的準備。幫版本選好最新的建置、把 appstore/metadata 的文字更新上去（不碰截圖、影片）、核對截圖是不是 repo 那批，並列出還缺什麼。**不會送審**，送審由 Albert 自己在 App Store Connect 按。
# 2026-12-26 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 用法：python3 ci_ready.py 3.3 2026-12-25T15:20:00Z     （第二個參數：建置要在這個時間以後上傳的才選，避免選到舊的）
# 需要環境變數：ASC_KEY_ID、ASC_ISSUER_ID、ASC_KEY_P8。repo 是公開的，記錄裡不要印聯絡人資料。
import os, sys, json, time, hashlib, glob, urllib.request, urllib.error, urllib.parse
from datetime import datetime
import jwt

BUNDLE = 'tw.starlight.adventure'
VER, AFTER = sys.argv[1], sys.argv[2]
API = 'https://api.appstoreconnect.apple.com'
ts = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00'))


def call(method, path, body=None, soft=False):
    now = int(time.time())
    tk = jwt.encode({'iss': os.environ['ASC_ISSUER_ID'], 'iat': now, 'exp': now + 900, 'aud': 'appstoreconnect-v1'},
                    os.environ['ASC_KEY_P8'], algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Authorization': 'Bearer ' + tk, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as r:
            t = r.read()
            return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        msg = e.read().decode(errors='replace')
        if soft:
            print('查不到', path.split('?')[0], e.code, msg[:300])
            return None
        print(f'::error::App Store Connect API {method} {path.split("?")[0]} {e.code}: {msg[:700]}')
        raise SystemExit(1)


out = []
MD = 'appstore/metadata'
rd = lambda p: open(p, encoding='utf-8').read().strip() if os.path.exists(p) else None
try:   # 商店上現在的版本（公開資料）
    q = json.loads(urllib.request.urlopen('https://itunes.apple.com/lookup?id=6820335492&country=tw&t=' + str(int(time.time())), timeout=20).read())['results'][0]
    out.append(f'台灣商店現在是 {q["version"]}（{q["currentVersionReleaseDate"]} 上架）')
except Exception as e:
    out.append('查不到商店上的版本 ' + type(e).__name__)
app = [a for a in call('GET', f'/v1/apps?filter[bundleId]={BUNDLE}')['data'] if a['attributes']['bundleId'] == BUNDLE][0]['id']
vs = call('GET', f'/v1/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=10')['data']
# 商品現況：每個商品的狀態、幾個地區買得到（只讀，不改）。只有 full 應該買得到，舊的 9 個 2026-12-03 已停售。
for x in (call('GET', f'/v1/apps/{app}/inAppPurchasesV2?limit=200', soft=True) or {'data': []})['data']:
    av = call('GET', f'/v2/inAppPurchases/{x["id"]}/inAppPurchaseAvailability', soft=True)
    n = '?'
    if av and av.get('data'):
        t = call('GET', f'/v1/inAppPurchaseAvailabilities/{av["data"]["id"]}/availableTerritories?limit=200', soft=True)
        n = (t.get('meta', {}).get('paging', {}).get('total') or len(t['data'])) if t else '?'
    c = x['attributes']['productId'].split('.')[-1]
    out.append(f'商品 {c}「{x["attributes"]["name"]}」：{x["attributes"].get("state")}，買得到的地區 {n} 個' + ('　※舊商品，應該停售' if c != 'full' and n not in (0, '?') else ''))
out += ['版本：' + '、'.join(f'{v["attributes"]["versionString"]}（{v["attributes"].get("appStoreState")}）' for v in vs[:4])]
if len(sys.argv) > 3 and sys.argv[3] == 'check':   # 只看狀態，什麼都不改
    for x in vs[:3]:
        b = call('GET', f'/v1/appStoreVersions/{x["id"]}/build')
        out.append(f'{x["attributes"]["versionString"]}：{x["attributes"].get("appStoreState")}，建置 {(b.get("data") or {}).get("attributes", {}).get("version")}')
    # 最近上傳的建置：Apple 處理好了沒、TestFlight 內部測試能不能裝
    q = call('GET', f'/v1/builds?filter[app]={app}&sort=-uploadedDate&limit=3&include=buildBetaDetail,preReleaseVersion', soft=True) or {'data': []}
    inc = {(i['type'], i['id']): i.get('attributes', {}) for i in q.get('included', [])}
    for x in q['data']:
        rel = lambda k: inc.get((lambda d: (d.get('type'), d.get('id')))((x['relationships'].get(k, {}).get('data') or {})), {})
        a = x['attributes']
        out.append(f'建置 {rel("preReleaseVersion").get("version")}（{a["version"]}）：{a["processingState"]}，TestFlight 內部 {rel("buildBetaDetail").get("internalBuildState")}，上傳 {a["uploadedDate"]}')
    # 上傳紀錄：還沒變成建置以前（處理中、被退）只有這裡看得到
    q = call('GET', f'/v1/apps/{app}/buildUploads?limit=50', soft=True) or {'data': []}
    L = sorted(q['data'], key=lambda x: str(x['attributes'].get('uploadedDate') or x['attributes'].get('createdDate')), reverse=True)
    for x in L[:3]:
        a = x['attributes']; z = a.get('state') or {}
        out.append(f'上傳紀錄 {a.get("cfBundleShortVersionString")}（{a.get("cfBundleVersion")}）：{z.get("state")}，{a.get("uploadedDate") or a.get("createdDate")}，錯誤 {json.dumps(z.get("errors") or [], ensure_ascii=False)[:900]}，提醒 {json.dumps(z.get("warnings") or [], ensure_ascii=False)[:600]}')
    for r in call('GET', f'/v1/reviewSubmissions?filter[app]={app}&filter[platform]=IOS&limit=10')['data']:
        s = r['attributes']
        if s.get('state') != 'COMPLETE':
            n = call('GET', f'/v1/reviewSubmissions/{r["id"]}/items?limit=20')['data']
            out.append(f'審查單：{s.get("state")}，{len(n)} 項（{"、".join(str(i["attributes"].get("state")) for i in n)}），送出時間 {s.get("submittedDate")}')
    print('\n'.join(out))
    raise SystemExit(0)
v = [x for x in vs if x['attributes']['versionString'] == VER]
if not v:
    print(f'::error::App Store Connect 上還沒有 {VER} 版，先跑「App Store 上架資料」'); raise SystemExit(1)
v = v[0]
bs = call('GET', f'/v1/builds?filter[app]={app}&filter[preReleaseVersion.version]={VER}&sort=-uploadedDate&limit=10')['data']
for b in bs:
    a = b['attributes']
    print('建置', a['version'], a['uploadedDate'], a['processingState'], '過期' if a.get('expired') else '')
ok = [b for b in bs if b['attributes']['processingState'] == 'VALID' and not b['attributes'].get('expired') and ts(b['attributes']['uploadedDate']) >= ts(AFTER)]
if not ok:
    print('::error::Apple 還在處理最新的建置，或還沒上傳好，過一會再跑一次'); raise SystemExit(1)
b = ok[0]
EDIT = ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY')
if v['attributes'].get('appStoreState') not in EDIT:
    out.append(f'{VER} 的狀態是 {v["attributes"].get("appStoreState")}，沒有改建置')
else:
    call('PATCH', f'/v1/appStoreVersions/{v["id"]}/relationships/build', {'data': {'type': 'builds', 'id': b['id']}})
    now = call('GET', f'/v1/appStoreVersions/{v["id"]}/build')['data']
    out.append(f'已選建置 {now["attributes"]["version"]}（上傳 {now["attributes"]["uploadedDate"]}，加密申報 {now["attributes"].get("usesNonExemptEncryption")}）')
out.append(f'通過後的發佈方式：{v["attributes"].get("releaseType")}')
for l in call('GET', f'/v1/appStoreVersions/{v["id"]}/appStoreVersionLocalizations')['data']:
    a = l['attributes']
    if v['attributes'].get('appStoreState') in EDIT:
        want = {k: rd(f'{MD}/{a["locale"]}/{f}.txt') for k, f in (('description', 'description'), ('whatsNew', 'release_notes'), ('keywords', 'keywords'), ('promotionalText', 'promotional_text'))}
        ch = {k: x for k, x in want.items() if x and x != (a.get(k) or '').strip()}
        if ch:
            a = call('PATCH', f'/v1/appStoreVersionLocalizations/{l["id"]}', {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id'], 'attributes': ch}})['data']['attributes']
            out.append(f'{a["locale"]} 更新了 ' + '、'.join(ch))
        bad = [k for k, x in want.items() if x and x != (a.get(k) or '').strip()]
        if bad:
            out.append(f'⚠ {a["locale"]} 跟 repo 不一樣：' + '、'.join(bad))
    sets = call('GET', f'/v1/appStoreVersionLocalizations/{l["id"]}/appScreenshotSets?include=appScreenshots&limit=20&limit[appScreenshots]=20', soft=True) or {}
    pv = call('GET', f'/v1/appStoreVersionLocalizations/{l["id"]}/appPreviewSets?include=appPreviews&limit=20', soft=True) or {}
    pic = [x for x in sets.get('included', []) if x['type'] == 'appScreenshots']
    mov = [x for x in pv.get('included', []) if x['type'] == 'appPreviews']
    # 截圖內容和順序要跟 repo 一樣
    byid = {x['id']: x for x in pic}
    for st in sets.get('data', []):
        ids = [x['id'] for x in (st['relationships']['appScreenshots'].get('data') or [])]
        kind = 'ipad' if 'IPAD' in st['attributes']['screenshotDisplayType'] else 'iphone'
        fs = sorted(glob.glob(f'appstore/screenshots/{a["locale"]}/{kind}-*.png'))
        loc = [hashlib.md5(open(f, 'rb').read()).hexdigest() for f in fs]
        size = {(os.path.basename(f), os.path.getsize(f)): m for f, m in zip(fs, loc)}   # 剛傳上去的，Apple 可能還沒給指紋，用檔名和大小認
        got = [(lambda z: z.get('sourceFileChecksum') or size.get((z.get('fileName'), z.get('fileSize'))))(byid[i]['attributes']) if i in byid else None for i in ids]
        if got != loc:
            out.append(f'⚠ {a["locale"]} {kind} 截圖跟 repo 不一樣：' + ' '.join('對' if i < len(loc) and g == loc[i] else (f'應在第 {loc.index(g) + 1}' if g in loc else '舊的') for i, g in enumerate(got)))
    done = lambda L: sum(((x['attributes'].get('assetDeliveryState') or {}).get('state')) == 'COMPLETE' for x in L)
    out.append(f'{a["locale"]}：說明 {len(a.get("description") or "")} 字、更新說明 {len(a.get("whatsNew") or "")} 字、關鍵字 {"有" if a.get("keywords") else "沒有"}、截圖 {done(pic)}/{len(pic)}、影片 {done(mov)}/{len(mov)}')
nt = rd(f'{MD}/review_information/notes.txt')
rv = call('GET', f'/v1/appStoreVersions/{v["id"]}/appStoreReviewDetail', soft=True)   # 含聯絡人，不要印
if rv and rv.get('data') and v['attributes'].get('appStoreState') in EDIT:
    if (rv['data']['attributes'].get('notes') or '').strip() != nt:
        rv = call('PATCH', f'/v1/appStoreReviewDetails/{rv["data"]["id"]}', {'data': {'type': 'appStoreReviewDetails', 'id': rv['data']['id'], 'attributes': {'notes': nt}}})
        out.append('審核備註更新了')
    out.append('審核備註跟 repo 一樣' if (rv['data']['attributes'].get('notes') or '').strip() == nt else '⚠ 審核備註跟 repo 不一樣')
iap = [x for x in call('GET', f'/v1/apps/{app}/inAppPurchasesV2?limit=200')['data'] if x['attributes']['productId'] == BUNDLE + '.full']
if iap:
    ls = call('GET', f'/v2/inAppPurchases/{iap[0]["id"]}/inAppPurchaseLocalizations')['data']
    out.append(f'完整版商品：{iap[0]["attributes"].get("state")}；' + '；'.join(f'{x["attributes"]["locale"]}「{x["attributes"]["name"]}｜{x["attributes"]["description"]}」{x["attributes"].get("state")}' for x in ls))
iv = None
if iap:
    for x in call('GET', f'/v2/inAppPurchases/{iap[0]["id"]}/versions?limit=50')['data']:
        if x['attributes'].get('state') in ('PREPARE_FOR_SUBMISSION', 'READY_FOR_REVIEW'):
            iv = x
            z = call('GET', f'/v1/inAppPurchaseVersions/{x["id"]}/localizations')['data']
            out.append(f'完整版商品草稿（{x["attributes"]["state"]}）：' + '；'.join(f'{y["attributes"]["locale"]}「{y["attributes"]["name"]}｜{y["attributes"]["description"]}」' for y in z))
infos = call('GET', f'/v1/apps/{app}/appInfos', soft=True) or {}
for i in infos.get('data', []):
    st = i['attributes'].get('state') or i['attributes'].get('appStoreState')
    if st in ('READY_FOR_DISTRIBUTION', 'READY_FOR_SALE'):
        continue
    d = call('GET', f'/v1/appInfos/{i["id"]}/ageRatingDeclaration', soft=True)
    if d and d.get('data'):
        n = [k for k, x in d['data']['attributes'].items() if x is None]
        out.append(f'年齡分級（{st}）還沒回答：' + ('、'.join(n) if n else '沒有'))

# 都對的話，把 App 版本和商品草稿放進「審查草稿」（等於網頁上按「加入審查」）。**不會按送出**，最後一步由 Albert 按。
def soft(method, path, body=None):
    try:
        return call(method, path, body), ''
    except SystemExit:
        return None, '失敗，原因在上面的紀錄'


if len(sys.argv) > 3 and sys.argv[3] == 'draft':
    if any('⚠' in x for x in out):
        out.append('有不一樣的地方，先不加入審查草稿')
    else:
        rs = call('GET', f'/v1/reviewSubmissions?filter[app]={app}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5')['data']
        r = rs[0] if rs else call('POST', '/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'},
                                  'relationships': {'app': {'data': {'type': 'apps', 'id': app}}}}})['data']
        for kind, typ, obj in ((f'App {VER}', 'appStoreVersion', v), ('完整版商品', 'inAppPurchaseVersion', iv)):
            if not obj:
                out.append(f'審查草稿：{kind} 沒有要送的'); continue
            _, e = soft('POST', '/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {
                'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': r['id']}},
                typ: {'data': {'type': typ + 's', 'id': obj['id']}}}}})
            out.append(f'審查草稿：{kind} ' + (e or '已加入'))
        n = call('GET', f'/v1/reviewSubmissions/{r["id"]}/items?limit=20')['data']
        s = call('GET', f'/v1/reviewSubmissions/{r["id"]}')['data']['attributes']
        out.append(f'審查草稿有 {len(n)} 項，狀態 {s.get("state")}，送出時間 {s.get("submittedDate")}（還沒送出就是空的）')
print('\n'.join(out))
print('::notice title=送審前檢查::' + '%0A'.join(x.replace('%', '%25') for x in out))
