#!/usr/bin/env bash
# 等 GitHub Pages 把這個 commit（或比它新的 commit）真的部署上線。indexnow.yml 用；本機也能試：
#   GITHUB_REPOSITORY=swanky/swanky.github.io GITHUB_SHA=$(git rev-parse HEAD) bash tools/wait-pages.sh 1
# 看 deployments 的結果，不看 pages/builds/latest：兩次推送只差幾分鐘時，前一次部署會被取消，
# 那個欄位兩次都寫 errored，後一次其實有上線（2026-12-25，前後 231 頁因此沒有通知到搜尋引擎）。
set -u
tries=${1:-60}
api() { gh api "repos/${GITHUB_REPOSITORY}/$1" --jq "$2" 2>/dev/null; }
for i in $(seq 1 "$tries"); do
  if [ "$i" -gt 1 ]; then sleep 20; fi
  seen=
  while read -r id sha; do
    [ -n "${sha:-}" ] || continue
    # 上線的可能是 checkout 之後才推的 commit，本機沒有它就判斷不了先後，先抓回來（2026-11-03 連續合併兩個 PR 時發生）
    git cat-file -e "${sha}^{commit}" 2>/dev/null || git fetch -q origin master || true
    state=$(api "deployments/${id}/statuses?per_page=1" '.[0].state'); seen="$seen ${sha:0:8}=${state:-?}"
    if [ "$state" = success ] && git merge-base --is-ancestor "$GITHUB_SHA" "$sha" 2>/dev/null; then echo "已上線：$sha"; exit 0; fi
  done < <(api 'deployments?environment=github-pages&per_page=3' '.[] | "\(.id) \(.sha)"')
  echo "等待中（${seen:- 讀不到部署紀錄}）"
done
echo "::warning::問了 ${tries} 次都沒等到這個 commit 上線，這次不送出。"
exit 1
