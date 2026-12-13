// v7 time bookmarks (時間註記), modelled on 撿角日語 (nh-study v3.42+):
// { items: { [key]: { ...data, t: stamped-at, u: updated-at } }, tomb: { [key]: deleted-at } } in its own localStorage key.
const KEY = "ha3d.marks";
const L = (en, zh, id, ja, fr) => ({ en, "zh-TW": zh, id, ja, fr });
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; return { items: o.items && typeof o.items === "object" ? o.items : {}, tomb: o.tomb && typeof o.tomb === "object" ? o.tomb : {} }; }
  catch (e) { return { items: {}, tomb: {} }; }
}
export const BM = load();
let onChange = null;
export function bmOnChange(fn) { onChange = fn; }
function save(quiet) { try { localStorage.setItem(KEY, JSON.stringify(BM)); } catch (e) {} if (!quiet && onChange) onChange(); }
/** replace the whole store with a merged copy from the cloud (no change event) */
export function bmReplace(st) { BM.items = st.items || {}; BM.tomb = st.tomb || {}; save(true); }
const nextTs = (old) => { let now = Date.now(); if (old && now <= (old.u || 0)) now = (old.u || 0) + 1; return now; };
export function bmSet(key, data) { const old = BM.items[key], now = nextTs(old); BM.items[key] = { ...data, t: now, u: now }; delete BM.tomb[key]; save(); return !!old; }
export function bmDel(key) { const now = nextTs(BM.items[key]); delete BM.items[key]; BM.tomb[key] = now; save(); }
export function bmClear() { const now = Date.now(); for (const k of Object.keys(BM.items)) BM.tomb[k] = now; BM.items = {}; save(); }
export const bmNewest = () => Object.keys(BM.items).sort((a, b) => (BM.items[b].t || 0) - (BM.items[a].t || 0));
/** MM/DD HH:MM:SS in Asia/Taipei (same clock as 撿角日語). */
export function bmTime(ts) {
  if (!ts) return "";
  const z = (n) => String(n).padStart(2, "0");
  try {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Taipei", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date(ts));
    const g = (t) => (p.find((x) => x.type === t) || {}).value || "";
    if (g("month") && g("hour")) return z(+g("month")) + "/" + z(+g("day")) + " " + z(+g("hour") % 24) + ":" + z(+g("minute")) + ":" + z(+g("second"));
  } catch (e) {}
  const d = new Date(ts); return z(d.getMonth() + 1) + "/" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds());
}
export const BMT = {
  bmTitle: L("Time bookmarks", "時間註記", "Penanda waktu", "タイム記録", "Repères horaires"),
  bmLatestHere: L("Latest time bookmark is here", "最新的時間註記在這裡", "Penanda waktu terbaru ada di sini", "最新のタイム記録はここ", "Dernier repère horaire ici"),
  bmTotal: L("{n} total", "共 {n} 個", "total {n}", "全{n}件", "{n} au total"),
  bmContinue: L("Continue from latest", "從最新的繼續", "Lanjutkan dari terbaru", "最新から続ける", "Reprendre au dernier"),
  bmViewAll: L("View all bookmarks", "看全部註記", "Lihat semua penanda", "すべての記録を見る", "Voir tous les repères"),
  bmAll: L("All time bookmarks", "全部時間註記", "Semua penanda waktu", "すべてのタイム記録", "Tous les repères horaires"),
  bmEmpty: L("No time bookmarks yet", "尚未建立任何時間註記", "Belum ada penanda waktu", "まだタイム記録はありません", "Aucun repère horaire pour l’instant"),
  bmEmptyHint: L("Tap 🏷 on an explanation, a word card or a simulation to record the date and time.", "在解說、單字卡或生理模擬上按 🏷，就會記下日期時間。", "Ketuk 🏷 pada penjelasan, kartu kata, atau simulasi untuk mencatat tanggal dan waktu.", "解説・単語カード・シミュレーションで 🏷 を押すと日時を記録します。", "Touchez 🏷 sur une explication, une carte de mot ou une simulation pour noter la date et l’heure."),
  bmClearAll: L("Clear all", "清除全部", "Hapus semua", "すべて削除", "Tout effacer"),
  bmConfirmClear: L("Clear all bookmarks?", "確定要清除全部？", "Hapus semua penanda?", "すべて削除しますか？", "Tout effacer ?"),
  bmYes: L("Yes, clear", "確定清除", "Ya, hapus", "削除する", "Oui, effacer"),
  bmCancel: L("Cancel", "取消", "Batal", "キャンセル", "Annuler"),
  bmUpdate: L("Update time", "更新時間", "Perbarui waktu", "時間を更新", "Mettre à jour l’heure"),
  bmDelete: L("Delete", "刪除", "Hapus", "削除", "Supprimer"),
  bmAdd: L("Add a time bookmark (records the current date & time)", "加上時間註記（記下現在的日期時間）", "Tambah penanda waktu (catat tanggal & waktu sekarang)", "タイム記録を追加（今の日時を記録）", "Ajouter un repère horaire (date et heure actuelles)"),
  bmMarked: L("Bookmarked", "已註記", "Ditandai", "記録済み", "Marqué"),
  bmEdit: L("Bookmarked — tap to update the time or delete", "已註記（按一下可更新時間或刪除）", "Ditandai — ketuk untuk memperbarui waktu atau menghapus", "記録済み（押すと時間の更新・削除）", "Marqué — touchez pour mettre à jour ou supprimer"),
  bmAdded: L("🏷 Bookmark added", "🏷 已加上時間註記", "🏷 Penanda ditambahkan", "🏷 記録しました", "🏷 Repère ajouté"),
  bmUpdated: L("🏷 Time updated", "🏷 時間已更新", "🏷 Waktu diperbarui", "🏷 時間を更新しました", "🏷 Heure mise à jour"),
  bmDeleted: L("🏷 Bookmark deleted", "🏷 已刪除這個註記", "🏷 Penanda dihapus", "🏷 記録を削除しました", "🏷 Repère supprimé"),
  bmCleared: L("🏷 All bookmarks cleared", "🏷 已清除全部註記", "🏷 Semua penanda dihapus", "🏷 すべて削除しました", "🏷 Tous les repères effacés"),
  bmRemove: L("Delete this bookmark", "刪除這個註記", "Hapus penanda ini", "この記録を削除", "Supprimer ce repère"),
  bmClose: L("Close", "關閉", "Tutup", "閉じる", "Fermer"),
};
