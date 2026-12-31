# 雲端用：核對 App Store Connect 上的截圖、宣傳影片跟 repo 一樣。缺的補傳、不對的換掉、順序排好。**不會送審。**
# 2026-12-31 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 起因：Apple 伺服器回 500 時，「App Store 上架資料」會漏傳一兩張，整批重傳要半小時、又可能再漏。
# 用法：python3 ci_shots.py 3.5 check   只列出哪裡不一樣，什麼都不改
#       python3 ci_shots.py 3.5 fix     補好、排好；最後還有不一樣就失敗（後面的步驟不會跑）
# 需要環境變數：ASC_KEY_ID、ASC_ISSUER_ID、ASC_KEY_P8
import os, sys, json, time, glob, hashlib, urllib.request, urllib.error

BUNDLE = 'tw.starlight.adventure'
API = 'https://api.appstoreconnect.apple.com'
KIND = {'APP_IPHONE_67': 'iphone', 'APP_IPAD_PRO_3GEN_129': 'ipad'}
COVER = '00:00:02:05'   # 影片封面用哪一格（時:分:秒:格）。上傳時就指定沒有用，Apple 處理完會改回第 5 秒，要處理完再設一次
EDIT = ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY')
md5 = lambda f: hashlib.md5(open(f, 'rb').read()).hexdigest()


def call(method, path, body=None):
    import jwt
    url = path if path.startswith('http') else API + path
    for k in range(7):
        now = int(time.time())
        tk = jwt.encode({'iss': os.environ['ASC_ISSUER_ID'], 'iat': now, 'exp': now + 900, 'aud': 'appstoreconnect-v1'},
                        os.environ['ASC_KEY_P8'], algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
        req = urllib.request.Request(url, method=method, data=json.dumps(body).encode() if body is not None else None,
                                     headers={'Authorization': 'Bearer ' + tk, 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                t = r.read()
                return json.loads(t) if t else {}
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')
            if method == 'DELETE' and e.code == 404:
                return {}
            if (e.code >= 500 or e.code == 429) and k < 6:   # Apple 忙線，等一下再試
                print(f'  Apple 回 {e.code}，{5 + k * 5} 秒後重試'); time.sleep(5 + k * 5); continue
            print(f'::error::App Store Connect API {method} {url.split("?")[0].replace(API, "")} {e.code}: {msg[:700]}')
            raise SystemExit(1)
        except (urllib.error.URLError, TimeoutError) as e:
            if k < 6:
                print('  連線中斷，重試', type(e).__name__); time.sleep(5 + k * 5); continue
            raise


def pages(path):
    out = []
    while path:
        r = call('GET', path); out += r.get('data', []); path = (r.get('links') or {}).get('next')
    return out


mine = {}   # 這次自己傳上去的：id → 檔案指紋（Apple 的清單要過一會才看得到指紋，2026-12-31 因此重傳了三次）


def shots(sid, want):
    """這一組截圖，照商店上的順序：[(id, 檔案指紋, 狀態)]。Apple 還沒給指紋時，用檔名和大小認。"""
    size = {(os.path.basename(f), os.path.getsize(f)): m for f, m in want}
    mark = lambda i, a: mine.get(i) or a.get('sourceFileChecksum') or size.get((a.get('fileName'), a.get('fileSize')))
    d = {x['id']: x['attributes'] for x in pages(f'/v1/appScreenshotSets/{sid}/appScreenshots?limit=50')}
    ids = [x['id'] for x in pages(f'/v1/appScreenshotSets/{sid}/relationships/appScreenshots?limit=50')]
    ids = [i for i in ids if i in d] + [i for i in d if i not in ids]
    return [(i, mark(i, d[i]), (d[i].get('assetDeliveryState') or {}).get('state')) for i in ids]


def put(op, b):
    for k in range(5):
        try:
            req = urllib.request.Request(op['url'], method=op['method'], data=b[op['offset']:op['offset'] + op['length']],
                                         headers={h['name']: h['value'] for h in op['requestHeaders']})
            urllib.request.urlopen(req, timeout=120).read(); return
        except Exception as e:
            if k == 4:
                raise
            print('  傳檔中斷，重試', type(e).__name__); time.sleep(5 + k * 5)


def upload(sid, f):
    b = open(f, 'rb').read()
    r = call('POST', '/v1/appScreenshots', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(f), 'fileSize': len(b)},
             'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': sid}}}}})['data']
    for op in r['attributes']['uploadOperations']:
        put(op, b)
    call('PATCH', f'/v1/appScreenshots/{r["id"]}', {'data': {'type': 'appScreenshots', 'id': r['id'],
         'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(b).hexdigest()}}})
    mine[r['id']] = hashlib.md5(b).hexdigest()
    return r['id']


def diff(cur, want):
    """跟 repo 哪裡不一樣，回傳一句話；一樣就回空的"""
    got = [m for _, m, _ in cur]
    if got == [m for _, m in want]:
        bad = [i + 1 for i, (_, _, s) in enumerate(cur) if s == 'FAILED']
        if bad:
            return '第 ' + '、'.join(map(str, bad)) + ' 張 Apple 處理失敗'
        bad = [i + 1 for i, (_, _, s) in enumerate(cur) if s != 'COMPLETE']
        return ('第 ' + '、'.join(map(str, bad)) + ' 張 Apple 還在處理') if bad else ''
    miss = [i + 1 for i, (_, m) in enumerate(want) if m not in got]
    extra = sum(m not in [w for _, w in want] for m in got) + len(got) - len(set(got))
    s = []
    if miss: s.append('缺第 ' + '、'.join(map(str, miss)) + ' 張')
    if extra: s.append(f'多 {extra} 張不是這一批的')
    return '，'.join(s) or '順序不對'


def fix(sid, cur, want):
    names, keep = [m for _, m in want], {}
    for i, m, s in cur:
        if m in names and m not in keep and s in ('COMPLETE', 'UPLOAD_COMPLETE'):
            keep[m] = i
        else:
            print('   刪掉', i, s); call('DELETE', f'/v1/appScreenshots/{i}')
    for f, m in want:
        if m not in keep:
            print('   補傳', f); keep[m] = upload(sid, f)
    ids = [keep[m] for m in names]
    if [i for i, _, _ in shots(sid, want)] != ids:
        call('PATCH', f'/v1/appScreenshotSets/{sid}/relationships/appScreenshots', {'data': [{'type': 'appScreenshots', 'id': i} for i in ids]})
        print('   順序排好')


def main(ver, mode):
    app = [a for a in call('GET', f'/v1/apps?filter[bundleId]={BUNDLE}')['data'] if a['attributes']['bundleId'] == BUNDLE][0]['id']
    v = call('GET', f'/v1/apps/{app}/appStoreVersions?filter[platform]=IOS&filter[versionString]={ver}&limit=5')['data']
    if not v:
        print(f'App Store Connect 上還沒有 {ver} 版，沒有截圖可以核對'); return 0
    v = v[0]; st = v['attributes'].get('appStoreState'); out = [f'{ver} 版（{st}）']
    if mode == 'fix' and st not in EDIT:
        print(f'{ver} 的狀態是 {st}，截圖不能改，只核對'); mode = 'check'
    bad = 0
    for l in pages(f'/v1/appStoreVersions/{v["id"]}/appStoreVersionLocalizations?limit=50'):
        L = l['attributes']['locale']
        have = {s['attributes']['screenshotDisplayType']: s['id'] for s in pages(f'/v1/appStoreVersionLocalizations/{l["id"]}/appScreenshotSets?limit=50')}
        for typ, kind in KIND.items():
            want = [(f, md5(f)) for f in sorted(glob.glob(f'appstore/screenshots/{L}/{kind}-*.png'))]
            if not want:
                continue
            sid = have.get(typ)
            if not sid and mode == 'fix':
                sid = call('POST', '/v1/appScreenshotSets', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': typ},
                           'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id']}}}}})['data']['id']
            cur = shots(sid, want) if sid else []; d = diff(cur, want); did = ''
            if d and mode == 'fix':
                did = d
                for k in range(3):
                    if '還在處理' not in d:
                        print(f'{L} {kind}：{d}，補好'); fix(sid, cur, want)
                    for _ in range(40):   # 等 Apple 處理完，最多 10 分鐘
                        cur = shots(sid, want); d = diff(cur, want)
                        if '還在處理' not in d:
                            break
                        time.sleep(15)
                    if not d:
                        break
            bad += bool(d)
            out.append(f'{"⚠ " if d else ""}{L} {kind}：{len(cur)}/{len(want)} 張' + (f'，{d}' if d else '，跟 repo 一樣') + (f'（原本{did}，已補好）' if did and not d else ''))
        f = 'appstore/preview/preview_' + ('zh' if L.startswith('zh') else 'en') + '.mp4'
        mv = [p for s in pages(f'/v1/appStoreVersionLocalizations/{l["id"]}/appPreviewSets?limit=50') for p in pages(f'/v1/appPreviewSets/{s["id"]}/appPreviews?limit=10')]
        good = lambda p: p.get('sourceFileChecksum') == md5(f) and (p.get('assetDeliveryState') or {}).get('state') == 'COMPLETE'
        at = mv[0]['attributes'] if mv else {}
        ok = len(mv) == 1 and good(at)
        if ok and at.get('previewFrameTimeCode') != COVER and mode == 'fix':
            call('PATCH', f'/v1/appPreviews/{mv[0]["id"]}', {'data': {'type': 'appPreviews', 'id': mv[0]['id'], 'attributes': {'previewFrameTimeCode': COVER}}})
            for _ in range(40):
                at = call('GET', f'/v1/appPreviews/{mv[0]["id"]}')['data']['attributes']
                if good(at) and at.get('previewFrameTimeCode') == COVER:
                    break
                time.sleep(15)
            ok = good(at)
        bad += not ok
        tc = at.get('previewFrameTimeCode')
        out.append(f'{"" if ok else "⚠ "}{L} 影片：{len(mv)} 支，' + ('跟 repo 一樣' if ok else '跟 repo 不一樣或還在處理') + f'，封面 {tc}' + ('' if tc == COVER else f'（想要的是 {COVER}）'))
    for i, m in mine.items():
        a = call('GET', f'/v1/appScreenshots/{i}')['data']['attributes']
        print('  自己傳的', a.get('fileName'), a.get('fileSize'), (a.get('assetDeliveryState') or {}).get('state'), '指紋', '對' if a.get('sourceFileChecksum') == m else a.get('sourceFileChecksum'))
    print('\n'.join(out)); print('::notice title=截圖和影片核對::' + '%0A'.join(out))
    return 1 if bad and mode == 'fix' else 0


if __name__ == '__main__':
    raise SystemExit(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'check'))
