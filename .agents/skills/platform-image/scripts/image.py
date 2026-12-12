"""Windows launcher for the bundled Images CLI. No browser or project .env."""
import argparse
import os
from pathlib import Path
import subprocess
import sys

MODEL = "gpt-image-2.6-sunburst"
CLI = Path.home() / ".codex/skills/.system/imagegen/scripts/image_gen.py"


def credential():
    import win32cred as wc
    try:
        record = wc.CredRead("Codex/platform-image/Personal", wc.CRED_TYPE_GENERIC)
        return record["CredentialBlob"].decode("utf-16-le")
    except Exception:
        sys.exit("無法取得金鑰。請在本機執行 setup.py。")


def verify(model):
    from openai import OpenAI, APIStatusError
    try:
        with OpenAI(api_key=credential(), base_url="https://api.openai.com/v1",
                    max_retries=0, timeout=20) as client:
            result = client.models.retrieve(model)
            if result.id != model:
                sys.exit("模型回覆不符。")
    except APIStatusError as error:
        sys.exit(f"模型查詢 HTTP {error.status_code}，請檢查金鑰、Models 讀取權限和模型名稱。")
    except Exception:
        sys.exit("模型查詢失敗，請確認網路。")
    print(f"已通過模型查詢 {model}。尚未測試生圖權限或扣款。")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["verify", "generate", "edit"])
    parser.add_argument("--model", default=MODEL, choices=[MODEL])
    parser.add_argument("--prompt")
    parser.add_argument("--image", action="append", type=Path)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--size", default="auto")
    parser.add_argument("--quality", choices=["high"], default="high")
    parser.add_argument("--spend", action="store_true", help="Submit one paid image request")
    args = parser.parse_args()
    for name in list(os.environ):
        if name.startswith("OPENAI_"):
            del os.environ[name]
    if args.action == "verify":
        return verify(args.model)
    if not CLI.is_file():
        parser.error("找不到本機 Codex imagegen CLI。")
    if not args.prompt or not args.out or args.out.suffix.lower() != ".png":
        parser.error("請提供 --prompt 和 --out 新檔名.png")
    if args.out.exists() or args.out.is_symlink():
        parser.error("輸出檔已存在，請指定新檔名。")
    if bool(args.image) != (args.action == "edit"):
        parser.error("改圖必須指定 --image，純文字生圖請省略。")
    cmd = [sys.executable, "-I", "-X", "utf8", "-B", str(CLI), args.action,
           "--model", args.model, "--prompt", args.prompt, "--no-augment",
           "--size", args.size, "--quality", args.quality, "--out", str(args.out)]
    for image in args.image or []:
        if not image.is_file() or image.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
            parser.error("參考圖需為本機 PNG、JPEG 或 WebP。")
        cmd.extend(["--image", str(image)])
    preview = subprocess.run(cmd + ["--dry-run"])
    if preview.returncode or not args.spend:
        return preview.returncode
    env = {"OPENAI_API_KEY": credential(), "OPENAI_BASE_URL": "https://api.openai.com/v1"}
    for name in ("SystemRoot", "TEMP", "TMP", "USERPROFILE", "LOCALAPPDATA", "APPDATA"):
        if name in os.environ:
            env[name] = os.environ[name]
    # SDK exceptions may include part of a credential. Never forward raw diagnostics.
    run = subprocess.run(cmd, env=env, capture_output=True)
    if run.returncode or not args.out.is_file():
        import re
        code = re.search(rb"Error code: (\d{3})", run.stderr)
        status = code[1].decode() if code else "未知"
        sys.exit(f"未確認存檔成功（HTTP {status}）。先查用量與輸出檔，勿直接重送。")
    print(f"已儲存 {args.out.resolve()}（{args.out.stat().st_size} bytes）")


if __name__ == "__main__":
    sys.exit(main())
