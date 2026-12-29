import UIKit
import WebKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = StarBridgeViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

// 跟 Capacitor 原本的畫面一樣，只多裝一個給網頁用的「iCloud 自動備份」接口
class StarBridgeViewController: CAPBridgeViewController {
    private let cloud = CloudBackup()

    // 網頁還沒載入、webView 已經建好的時候會呼叫
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        if let web: WKWebView = webView {
            cloud.attach(to: web)
        }
    }
}

// ===== iCloud 自動備份（3.4）=====
// 什麼時候存、接回哪一份，都由網頁決定（mods/n36d7_icloud.js）；這裡只負責壓縮、存、讀、刪，不會自己動到遊戲的存檔。
// 用的是 iCloud 的「鍵值儲存」（總共 1 MB），資料在家長自己的 iCloud，我們看不到。
//   sl1.<編號>            說明（JSON 文字：時間、裝置、每位小朋友玩到哪裡）
//   sl1.<編號>.<小朋友>   壓縮過的進度
// 網頁這樣呼叫：window.webkit.messageHandlers.slCloud.postMessage({ op: "list" })，會回傳一個 Promise
@MainActor
final class CloudBackup: NSObject, WKScriptMessageHandlerWithReply {
    private let store = NSUbiquitousKeyValueStore.default
    private let prefix = "sl1."
    private weak var web: WKWebView?

    func attach(to view: WKWebView) {
        web = view
        view.configuration.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "slCloud")

        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(storeChanged(_:)),
                           name: NSUbiquitousKeyValueStore.didChangeExternallyNotification, object: store)
        center.addObserver(self, selector: #selector(appPausing(_:)),
                           name: UIApplication.willResignActiveNotification, object: nil)
        _ = store.synchronize()
    }

    // iCloud 有新資料（0 別台存的、1 剛裝好第一次下載、2 超過容量、3 換了帳號）：告訴網頁，網頁自己決定要不要重新看一次清單
    @objc nonisolated private func storeChanged(_ note: Notification) {
        let number = note.userInfo?[NSUbiquitousKeyValueStoreChangeReasonKey] as? NSNumber
        let reason = number?.intValue ?? -1
        DispatchQueue.main.async { [weak self] in
            self?.tell("change:\(reason)")
        }
    }

    // 快要離開 App：讓網頁有機會存一次
    @objc nonisolated private func appPausing(_ note: Notification) {
        DispatchQueue.main.async { [weak self] in
            self?.tell("pause")
        }
    }

    private func tell(_ what: String) {
        web?.evaluateJavaScript("window.__slCloudEvent&&window.__slCloudEvent('\(what)')", completionHandler: nil)
    }

    // MARK: - 網頁叫的

    // 用 async 的寫法：新版 Xcode 改過 replyHandler 的宣告，這樣寫新舊版都對得上
    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) async -> (Any?, String?) {
        guard message.frameInfo.isMainFrame,
              let body = message.body as? [String: Any],
              let op = body["op"] as? String else {
            return (nil, "bad")
        }
        switch op {
        case "hello":
            return (hello(), nil)
        case "list":
            return (list(), nil)
        case "save":
            return (save(body), nil)
        case "load":
            return (load(body), nil)
        case "remove":
            return (remove(body), nil)
        default:
            return (nil, "op")
        }
    }

    // 這台裝置的狀況。sync 是 false＝這個版本沒有 iCloud 權限。
    // tag 只在這台裝置上比對「是不是整台搬到新手機了」，不會存到 iCloud，也不會送出去
    private func hello() -> [String: Any] {
        let device = UIDevice.current
        let name = device.userInterfaceIdiom == .pad ? "iPad" : "iPhone"
        let tag = device.identifierForVendor?.uuidString ?? ""
        let sync = store.synchronize()
        return ["ok": true, "v": 1, "sync": sync, "signed": signedIn(), "dev": name, "tag": tag]
    }

    // iCloud 裡有哪幾份：說明給文字，進度只給大小
    private func list() -> [String: Any] {
        let sync = store.synchronize()
        var items: [[String: Any]] = []
        for (key, value) in entries() {
            let text = value as? String ?? ""
            let item: [String: Any] = ["k": key, "n": size(of: value), "s": text]
            items.append(item)
        }
        return ["ok": true, "sync": sync, "signed": signedIn(), "items": items]
    }

    // 存這台裝置的那一份：先全部壓好、確定放得下，才動 iCloud
    private func save(_ body: [String: Any]) -> [String: Any] {
        guard let id = clean(body["id"]),
              let info = body["info"] as? String,
              let kids = body["kids"] as? [String: String],
              !kids.isEmpty else {
            return fail("args")
        }
        let limit = (body["limit"] as? NSNumber)?.intValue ?? 921600
        let keep = (body["keep"] as? NSNumber)?.intValue ?? 8
        let head = prefix + id

        // 1. 壓縮。有一個不行就整個不存，原本的不動
        var fresh: [String: Data] = [:]
        var mine = head.utf8.count + info.utf8.count
        for (kid, text) in kids {
            guard let name = clean(kid), let data = pack(text) else { return fail("pack") }
            let key = head + "." + name
            fresh[key] = data
            mine += key.utf8.count + data.count
        }
        if mine > limit {
            return ["ok": false, "err": "big", "bytes": mine]
        }

        // 2. 別台各佔多少
        let all = entries()
        var used: [String: Int] = [:]
        for (key, value) in all {
            let who = owner(of: key)
            if who == id { continue }
            used[who] = (used[who] ?? 0) + key.utf8.count + size(of: value)
        }

        // 3. 太多台、或是放不下：從最舊的別台開始刪；自己的不刪
        var times: [String: Double] = [:]
        for who in used.keys {
            times[who] = stamp(of: who, in: all)
        }
        let order = used.keys.sorted { (times[$0] ?? 0) < (times[$1] ?? 0) }
        var total = mine
        for bytes in used.values {
            total += bytes
        }
        var left = order.count
        var drop: [String] = []
        for who in order {
            if left + 1 <= keep && total <= limit { break }
            drop.append(who)
            total -= used[who] ?? 0
            left -= 1
        }
        for key in all.keys {
            let who = owner(of: key)
            let old = who == id && key != head && fresh[key] == nil   // 這台已經刪掉的小朋友
            if old || drop.contains(who) {
                store.removeObject(forKey: key)
            }
        }

        // 4. 先放進度，最後才放說明
        for (key, data) in fresh {
            store.set(data, forKey: key)
        }
        store.set(info, forKey: head)
        let sync = store.synchronize()
        return ["ok": true, "sync": sync, "bytes": total, "drop": drop]
    }

    // 讀一位小朋友的進度
    private func load(_ body: [String: Any]) -> [String: Any] {
        guard let id = clean(body["id"]), let kid = clean(body["kid"]) else { return fail("args") }
        guard let data = store.data(forKey: prefix + id + "." + kid) else { return fail("none") }
        guard let text = unpack(data) else { return fail("bad") }
        return ["ok": true, "text": text]
    }

    // 家長在清單按「刪掉這一份」
    private func remove(_ body: [String: Any]) -> [String: Any] {
        guard let id = clean(body["id"]) else { return fail("args") }
        for key in entries().keys where owner(of: key) == id {
            store.removeObject(forKey: key)
        }
        let sync = store.synchronize()
        return ["ok": true, "sync": sync]
    }

    // MARK: - 小工具

    private func fail(_ why: String) -> [String: Any] {
        return ["ok": false, "err": why]
    }

    // 有沒有登入 iCloud（沒有登入、關掉 iCloud 雲碟，或是查不到，都是 false；網頁不會只憑這個就說「沒有登入」）
    private func signedIn() -> Bool {
        return FileManager.default.ubiquityIdentityToken != nil
    }

    private func entries() -> [String: Any] {
        var found: [String: Any] = [:]
        for (key, value) in store.dictionaryRepresentation where key.hasPrefix(prefix) {
            found[key] = value
        }
        return found
    }

    // sl1.abc.c1 → abc
    private func owner(of key: String) -> String {
        let rest = key.dropFirst(prefix.count)
        if let dot = rest.firstIndex(of: ".") {
            return String(rest[..<dot])
        }
        return String(rest)
    }

    private func size(of value: Any) -> Int {
        if let data = value as? Data { return data.count }
        if let text = value as? String { return text.utf8.count }
        return 0
    }

    // 編號和小朋友代號只收英文字母和數字，最多 24 個字
    private func clean(_ value: Any?) -> String? {
        guard let text = value as? String else { return nil }
        let good = text.range(of: "\\A[A-Za-z0-9]{1,24}\\z", options: .regularExpression)
        return good == nil ? nil : text
    }

    // 說明裡寫的存檔時間；讀不懂的當作最舊
    private func stamp(of id: String, in all: [String: Any]) -> Double {
        guard let text = all[prefix + id] as? String,
              let object = try? JSONSerialization.jsonObject(with: Data(text.utf8), options: []),
              let info = object as? [String: Any],
              let time = info["t"] as? NSNumber else {
            return 0
        }
        return time.doubleValue
    }

    private func pack(_ text: String) -> Data? {
        let raw = Data(text.utf8) as NSData
        guard let small = try? raw.compressed(using: .zlib) else { return nil }
        return small as Data
    }

    private func unpack(_ data: Data) -> String? {
        let small = data as NSData
        guard let raw = try? small.decompressed(using: .zlib) else { return nil }
        return String(data: raw as Data, encoding: .utf8)
    }
}
