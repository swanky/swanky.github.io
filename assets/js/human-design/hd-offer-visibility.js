// hd-offer-visibility.js — 判斷結果頁報告區「真的被看到」（純函式；hd-ui.js 的 IntersectionObserver 使用，可在 node 測試）。
//
// 規則：可見高度達「區塊高度 35%」或「視窗高度 40%」其一就算看到。
// 手機上區塊常比一個螢幕還高（展開示意後更長），只看比例會永遠達不到，所以另設視窗高度的條件。
// 觀察器只在跨過門檻時回報，門檻每 0.05 一格，確保可見高度一越過條件，很快就有一次回報。

export const OFFER_THRESHOLDS = Array.from({ length: 21 }, (_, i) => Math.round(i * 5) / 100);

// entry：IntersectionObserverEntry 形狀 { isIntersecting, intersectionRect, boundingClientRect, rootBounds }
// fallbackViewportHeight：rootBounds 取不到時用的視窗高度（window.innerHeight）
export function isOfferSeen(entry, fallbackViewportHeight = 0) {
  if (!entry || !entry.isIntersecting) return false;
  const seen = entry.intersectionRect.height;
  const boxH = entry.boundingClientRect.height;
  const viewH = entry.rootBounds ? entry.rootBounds.height : fallbackViewportHeight;
  if (!(seen > 0)) return false;
  return seen >= Math.min(boxH * 0.35, viewH * 0.4);
}
