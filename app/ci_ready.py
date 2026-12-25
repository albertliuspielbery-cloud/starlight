# 雲端用：送審前的準備。幫版本選好最新的建置，並列出還缺什麼。**不會送審**，送審由 Albert 自己在 App Store Connect 按。
# 2026-12-26 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 用法：python3 ci_ready.py 3.3 2026-12-25T15:20:00Z     （第二個參數：建置要在這個時間以後上傳的才選，避免選到舊的）
# 需要環境變數：ASC_KEY_ID、ASC_ISSUER_ID、ASC_KEY_P8。repo 是公開的，記錄裡不要印聯絡人資料。
import os, sys, json, time, urllib.request, urllib.error, urllib.parse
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
app = [a for a in call('GET', f'/v1/apps?filter[bundleId]={BUNDLE}')['data'] if a['attributes']['bundleId'] == BUNDLE][0]['id']
vs = call('GET', f'/v1/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=10')['data']
out += ['版本：' + '、'.join(f'{v["attributes"]["versionString"]}（{v["attributes"].get("appStoreState")}）' for v in vs[:4])]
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
if v['attributes'].get('appStoreState') not in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY'):
    out.append(f'{VER} 的狀態是 {v["attributes"].get("appStoreState")}，沒有改建置')
else:
    call('PATCH', f'/v1/appStoreVersions/{v["id"]}/relationships/build', {'data': {'type': 'builds', 'id': b['id']}})
    now = call('GET', f'/v1/appStoreVersions/{v["id"]}/build')['data']
    out.append(f'已選建置 {now["attributes"]["version"]}（上傳 {now["attributes"]["uploadedDate"]}，加密申報 {now["attributes"].get("usesNonExemptEncryption")}）')
out.append(f'通過後的發佈方式：{v["attributes"].get("releaseType")}')
for l in call('GET', f'/v1/appStoreVersions/{v["id"]}/appStoreVersionLocalizations')['data']:
    a = l['attributes']
    sets = call('GET', f'/v1/appStoreVersionLocalizations/{l["id"]}/appScreenshotSets?include=appScreenshots&limit=20', soft=True) or {}
    pv = call('GET', f'/v1/appStoreVersionLocalizations/{l["id"]}/appPreviewSets?include=appPreviews&limit=20', soft=True) or {}
    pic = [x for x in sets.get('included', []) if x['type'] == 'appScreenshots']
    mov = [x for x in pv.get('included', []) if x['type'] == 'appPreviews']
    done = lambda L: sum(((x['attributes'].get('assetDeliveryState') or {}).get('state')) == 'COMPLETE' for x in L)
    out.append(f'{a["locale"]}：說明 {len(a.get("description") or "")} 字、更新說明 {len(a.get("whatsNew") or "")} 字、關鍵字 {"有" if a.get("keywords") else "沒有"}、截圖 {done(pic)}/{len(pic)}、影片 {done(mov)}/{len(mov)}')
iap = [x for x in call('GET', f'/v1/apps/{app}/inAppPurchasesV2?limit=200')['data'] if x['attributes']['productId'] == BUNDLE + '.full']
if iap:
    ls = call('GET', f'/v2/inAppPurchases/{iap[0]["id"]}/inAppPurchaseLocalizations')['data']
    out.append(f'完整版商品：{iap[0]["attributes"].get("state")}；' + '；'.join(f'{x["attributes"]["locale"]}「{x["attributes"]["name"]}｜{x["attributes"]["description"]}」{x["attributes"].get("state")}' for x in ls))
infos = call('GET', f'/v1/apps/{app}/appInfos', soft=True) or {}
for i in infos.get('data', []):
    st = i['attributes'].get('state') or i['attributes'].get('appStoreState')
    if st in ('READY_FOR_DISTRIBUTION', 'READY_FOR_SALE'):
        continue
    d = call('GET', f'/v1/appInfos/{i["id"]}/ageRatingDeclaration', soft=True)
    if d and d.get('data'):
        n = [k for k, x in d['data']['attributes'].items() if x is None]
        out.append(f'年齡分級（{st}）還沒回答：' + ('、'.join(n) if n else '沒有'))
print('\n'.join(out))
print('::notice title=送審前檢查::' + '%0A'.join(x.replace('%', '%25') for x in out))
