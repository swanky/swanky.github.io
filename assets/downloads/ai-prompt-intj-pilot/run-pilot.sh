#!/usr/bin/env bash
# 先導實驗執行腳本。用法：bash run-pilot.sh <工作目錄> <起始輪> <結束輪> [模型]
# 每一輪同時啟動 A、B、C、D 各一次，四組遇到的時段與服務狀態才會接近。
# 每次執行都從 starter/ 複製到自己專屬的 runs/<編號>/repo；上一層只有它自己，看不到別組，也看不到 hidden-test/。
# 單次上限 15 分鐘、60 回合。
# --safe-mode 不載入個人規則檔；--setting-sources project 不載入使用者設定，
# 受測模型才不會去呼叫帳號裡設定的「顧問模型」（第一次試跑就是這樣被污染而作廢）。
set -u
PACK="$(cd "$(dirname "$0")" && pwd)"
WORK="$1"; FROM="$2"; TO="$3"; MODEL="${4:-claude-haiku-5-5}"
mkdir -p "$WORK/runs" "$WORK/raw"
for i in $(seq "$FROM" "$TO"); do
  for cond in A-neutral B-strong C-neutral-engineering D-strong-engineering; do
    id="${cond%%-*}$i"
    dir="$WORK/runs/$id/repo"
    [ -f "$WORK/raw/$id.jsonl" ] && continue
    rm -rf "$WORK/runs/$id"; mkdir -p "$dir"; cp "$PACK/starter/loot.mjs" "$dir/"; cp "$PACK/starter/rules.txt" "$dir/README.md"
    (
      cd "$dir" && timeout 900 claude -p "$(cat "$PACK/prompts/$cond.txt")" \
        --safe-mode --setting-sources project --model "$MODEL" --max-turns 60 \
        --allowedTools "Read" "Edit" "Write" "Glob" "Grep" "Bash(node:*)" "Bash(ls:*)" \
        --output-format stream-json --verbose \
        > "$WORK/raw/$id.jsonl" 2> "$WORK/raw/$id.stderr"
    ) &
  done
  wait
  echo "round $i done"
done
