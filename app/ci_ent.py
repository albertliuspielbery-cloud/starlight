# 雲端打包用：確認「iCloud 自動備份」的權限有跟著 App 走（檢查只印結果，不印團隊編號）
#   python3 ci_ent.py need  App/App.entitlements             這一版要不要 iCloud（要＝離開碼 0）
#   python3 ci_ent.py make  App/App.entitlements 輸出.plist  把 $(TeamIdentifierPrefix) 這些換成真的值（臨時簽名要用）
#   python3 ci_ent.py check 簽好的.plist                     簽好的 App 裡，iCloud 權限是不是跟這個 App 一樣；不對就離開碼 1
# make、check 需要環境變數 APPLE_TEAM_ID
import os, plistlib, sys

BUNDLE = 'tw.starlight.adventure'
KEY = 'com.apple.developer.ubiquity-kvstore-identifier'


def load(path):
    try:
        raw = open(path, 'rb').read()
    except OSError:
        return {}
    i = raw.find(b'<?xml')
    if i < 0:
        i = raw.find(b'<plist')
    if i < 0:
        return {}
    try:
        d = plistlib.loads(raw[i:raw.rfind(b'</plist>') + 8])
    except Exception:
        return {}
    return d if isinstance(d, dict) else {}


def need(path):
    return KEY in load(path)


def fill(v, team):
    if isinstance(v, str):
        for a, b in (('$(TeamIdentifierPrefix)', team + '.'), ('$(AppIdentifierPrefix)', team + '.'),
                     ('$(CFBundleIdentifier)', BUNDLE), ('$(PRODUCT_BUNDLE_IDENTIFIER)', BUNDLE)):
            v = v.replace(a, b)
        if '$(' in v:
            raise SystemExit('::error::App.entitlements 裡有看不懂的變數，先停下來')
        return v
    if isinstance(v, list):
        return [fill(x, team) for x in v]
    if isinstance(v, dict):
        return {k: fill(x, team) for k, x in v.items()}
    return v


def main():
    cmd = sys.argv[1]
    if cmd == 'need':
        raise SystemExit(0 if need(sys.argv[2]) else 1)
    team = os.environ.get('APPLE_TEAM_ID', '').strip()
    if not team:
        raise SystemExit('::error::沒有 APPLE_TEAM_ID，先停下來')
    if cmd == 'make':
        with open(sys.argv[3], 'wb') as f:
            plistlib.dump(fill(load(sys.argv[2]), team), f)
        return
    got = load(sys.argv[2]).get(KEY)
    if got == f'{team}.{BUNDLE}':
        print('OK：簽好的 App 裡有 iCloud 自動備份的權限')
        return
    print('::error::簽好的 App 裡' + ('沒有 iCloud 自動備份的權限' if got is None else '的 iCloud 權限跟這個 App 對不起來') + '，先停下來，沒有上傳')
    raise SystemExit(1)


if __name__ == '__main__':
    main()
