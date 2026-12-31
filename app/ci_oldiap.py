# 雲端用：把 9 個舊商品停售（販售地區全部拿掉）。**完整版 full 絕對不動**；買過的人照樣能恢復購買。
# 2026-12-31 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 起因：這 9 個 2026-12-03 已停售，12/26 送 3.3 時被 ci_iap.py 重新設了地區；Albert 12/31 09:51 同意再停售。
# 用法：python3 ci_oldiap.py stop      （沒有 stop 就只看，不改）
import sys, time
from ci_shots import call, pages, BUNDLE

OLD = ['stage2', 'stage3', 'stage4', 'stage5', 'stage6', 'stage7', 'stage8', 's2to6', 's5to8']
KEEP = 'full'


def lands(iid):
    """幾個地區買得到"""
    a = call('GET', f'/v2/inAppPurchases/{iid}/inAppPurchaseAvailability').get('data')
    return len(pages(f'/v1/inAppPurchaseAvailabilities/{a["id"]}/availableTerritories?limit=200')) if a else 0


def main(mode):
    assert KEEP not in OLD and len(OLD) == 9
    app = [a for a in call('GET', f'/v1/apps?filter[bundleId]={BUNDLE}')['data'] if a['attributes']['bundleId'] == BUNDLE][0]['id']
    have = {x['attributes']['productId']: x['id'] for x in pages(f'/v1/apps/{app}/inAppPurchasesV2?limit=200')}
    ids = {c: have[f'{BUNDLE}.{c}'] for c in OLD}; full = have[f'{BUNDLE}.{KEEP}']
    assert full not in ids.values()
    before = lands(full); print(f'完整版：{before} 個地區買得到（不動）')
    for c, i in ids.items():
        n = lands(i); print(f'{c}：{n} 個地區買得到')
        if n and mode == 'stop':
            call('POST', '/v1/inAppPurchaseAvailabilities', {'data': {'type': 'inAppPurchaseAvailabilities', 'attributes': {'availableInNewTerritories': False},
                 'relationships': {'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': i}}, 'availableTerritories': {'data': []}}}})
    left = {}
    for k in range(9):   # Apple 的查詢會慢一點，最多等 2 分鐘
        left = {c: lands(i) for c, i in ids.items()}
        if mode != 'stop' or not any(left.values()):
            break
        time.sleep(15)
    st = {x['id']: x['attributes'].get('state') for x in pages(f'/v1/apps/{app}/inAppPurchasesV2?limit=200')}
    after = lands(full)
    out = [f'{c}：{left[c]} 個地區，{st.get(i)}' for c, i in ids.items()] + [f'完整版：{after} 個地區，{st.get(full)}']
    print('---- 現在 ----'); print('\n'.join(out)); print('::notice title=舊商品停售::' + '%0A'.join(out))
    if after != before:
        print('::error::完整版的地區數變了，馬上檢查'); return 1
    if mode == 'stop' and any(left.values()):
        print('::error::還有舊商品沒停售'); return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main(sys.argv[1] if len(sys.argv) > 1 else 'check'))
