"""Read visible billing information in a new tab. Never access cookies or API keys."""
from datetime import datetime
import os
from pathlib import Path
import re
import sys

BASE = "https://platform.openai.com/settings/organization/billing/"
MONEY = re.compile(r"(?:US)?\$[\d,]+\.\d\d")


def report(page):
    page.goto(BASE + "overview", wait_until="domcontentloaded")
    page.get_by_text(re.compile(r"^(API credit balance|API 額度餘額)$")).first.wait_for(timeout=20000)
    page.get_by_text(MONEY).first.wait_for(timeout=15000)
    lines = page.locator("body").inner_text().splitlines()
    if "Personal" not in lines:
        sys.exit("無法確認 Personal 組織，請先在平台確認目前組織。")
    amount = next((line for line in lines if MONEY.fullmatch(line.strip())), None)
    if not amount:
        sys.exit("未辨識出帳務總額，請核對 " + BASE + "overview")
    print(datetime.now().astimezone().isoformat(timespec="minutes"), "Personal", amount)
    for line in lines:
        if re.search(r"auto.reload|auto.recharge|自動儲值|下次到期|next expi", line, re.I):
            print(line[:240])
    page.goto(BASE + "credit-grants", wait_until="domcontentloaded")
    rows = page.locator("tr").filter(has_text=MONEY)
    rows.first.wait_for(timeout=20000)
    print("取得日期  狀態  剩餘額度／原額度  到期日")
    for row in rows.all_inner_texts():
        print("  ".join(row.split("\t")))
    print("以上為目前頁面顯示的紀錄。", BASE + "credit-grants")


def main():
    from playwright.sync_api import sync_playwright
    file = Path(os.environ["LOCALAPPDATA"]) / "Google/Chrome/User Data/DevToolsActivePort"
    port, path = file.read_text().splitlines()[:2]
    if not port.isdigit() or not re.fullmatch(r"/devtools/browser/[\da-fA-F-]+", path):
        sys.exit("請確認 Chrome 本機連線設定。")
    with sync_playwright() as pw:
        browser = pw.chromium.connect_over_cdp(f"ws://127.0.0.1:{port}{path}",
                                               timeout=90000, no_defaults=True)
        page = browser.contexts[0].new_page()
        try:
            report(page)
        finally:
            page.close()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        sys.exit(f"未取得完整資料（{type(exc).__name__}）。請確認 Chrome 已登入並允許本機連線，或查看 {BASE}credit-grants")
