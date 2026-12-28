"""One request to the OpenAI Images API. Preview by default, no implicit retries."""
import argparse
import base64
from hashlib import sha256
from io import BytesIO
import json
import os
from pathlib import Path
import re
import sys

MODEL = "gpt-image-2.6-sunburst"
API = "https://api.openai.com/v1"


def credential():
    import win32cred as wc
    try:
        record = wc.CredRead("Codex/platform-image/Personal", wc.CRED_TYPE_GENERIC)
        return record["CredentialBlob"].decode("utf-16-le")
    except Exception:
        sys.exit("無法取得金鑰。請在本機執行 setup.py。")


def client_for(timeout):
    from openai import OpenAI
    return OpenAI(api_key=credential(), base_url=API, max_retries=0, timeout=timeout)


def verify(model):
    from openai import APIStatusError
    try:
        with client_for(20) as client:
            result = client.models.retrieve(model)
            if result.id != model:
                sys.exit("模型回覆不符。")
    except APIStatusError as error:
        sys.exit(f"模型查詢 HTTP {error.status_code}，請檢查金鑰、Models 讀取權限和模型名稱。")
    except Exception:
        sys.exit("模型查詢失敗，請確認網路。")
    print(f"已通過模型查詢 {model}。尚未測試生圖權限或扣款。")


def size_ok(size):
    if size == "auto":
        return True
    if not re.fullmatch(r"[1-9][0-9]{0,3}x[1-9][0-9]{0,3}", size):
        return False
    w, h = map(int, size.split("x"))
    return (w % 16 == h % 16 == 0 and max(w, h) <= min(3840, 3 * min(w, h))
            and 655360 <= w * h <= 8294400)


def inspect_image(data, formats):
    from PIL import Image
    with Image.open(BytesIO(data), formats=formats) as img:
        size = f"{img.width}x{img.height}"
        img.verify()
    return size


def submit(client, payload, files):
    if files:
        return client.images.edit(**payload, image=files)
    return client.images.generate(**payload)


def save_result(args, result):
    if not result.data or len(result.data) != 1:
        sys.exit("回覆張數不符，請核對用量，勿重送。")
    data = base64.b64decode(result.data[0].b64_json, validate=True)
    with args.out.open("xb") as file:
        file.write(data)
    size = inspect_image(data, ["PNG"])
    receipt = dict(model=result.model, quality=result.quality, size=size,
                   output_format=result.output_format, sha256=sha256(data).hexdigest(),
                   usage=result.usage.model_dump() if result.usage else None)
    line = json.dumps(receipt, ensure_ascii=False)
    if args.receipt:
        with args.receipt.open("x", encoding="utf-8") as file:
            file.write(line + "\n")
    print(line)
    print(f"已儲存 {args.out.resolve()}（{len(data)} bytes）")
    if ((args.size != "auto" and size != args.size)
            or result.quality not in (None, args.quality)
            or result.output_format not in (None, "png")
            or (result.model and result.model != args.model and
                not result.model.startswith(args.model + "-"))):
        sys.exit("已保留原圖，回覆規格與要求不符，請先核對，勿重送。")
    if args.receipt and not result.usage:
        sys.exit("已保留原圖，缺少用量，請先核對，勿重送。")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["verify", "generate", "edit"])
    parser.add_argument("--model", default=MODEL, choices=[MODEL])
    parser.add_argument("--prompt")
    parser.add_argument("--image", action="append", type=Path)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--receipt", type=Path, help="Private usage JSON, outside the public site")
    parser.add_argument("--size", default="auto")
    parser.add_argument("--quality", choices=["high", "xhigh", "max"], default="max")
    parser.add_argument("--spend", action="store_true", help="Submit one paid image request")
    args = parser.parse_args()
    for name in list(os.environ):
        if name.startswith("OPENAI_"):
            del os.environ[name]
    if args.action == "verify":
        return verify(args.model)
    if not (args.prompt or "").strip() or not args.out or args.out.suffix.lower() != ".png":
        parser.error("請提供 --prompt 和 --out 新檔名.png")
    if args.receipt and args.receipt.suffix.lower() != ".json":
        parser.error("用量檔請指定新檔名.json")
    if not size_ok(args.size):
        parser.error("請檢查尺寸、長寬比和總像素。")
    for file in (args.out, args.receipt):
        if file and (file.exists() or file.is_symlink()):
            parser.error("輸出檔已存在，請指定新檔名。")
    if bool(args.image) != (args.action == "edit") or len(args.image or []) > 16:
        parser.error("改圖請指定一至十六張 --image，純文字生圖請省略。")
    files = []
    for image in args.image or []:
        if (not image.is_file() or image.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp")
                or image.stat().st_size >= 50 * 1024 ** 2):
            parser.error("參考圖需為小於 50 MB 的本機 PNG、JPEG 或 WebP。")
        try:
            data = image.read_bytes()
            inspect_image(data, ["PNG", "JPEG", "WEBP"])
        except Exception:
            parser.error("參考圖無法解碼。")
        files.append((image.name, data))
    payload = dict(model=args.model, prompt=args.prompt, n=1, size=args.size,
                   quality=args.quality, complexity="high", output_format="png")
    print(json.dumps(dict(payload, image=[name for name, _ in files], out=str(args.out),
                          endpoint="/v1/images/" + ("edits" if files else "generations")),
                     ensure_ascii=False), flush=True)
    if not args.spend:
        return
    # Keep a marker on any ambiguous failure, including process termination.
    pending = args.out.with_suffix(".png.pending")
    try:
        for file in (args.out, args.receipt):
            if file:
                file.parent.mkdir(parents=True, exist_ok=True)
        with client_for(900) as client:
            with pending.open("x") as file:
                file.write(args.model + "\n")
            result = submit(client, payload, files)
            save_result(args, result)
            pending.unlink()
    except FileExistsError:
        sys.exit("已有進行中或待核對的請求或檔案，請查用量與輸出檔，勿重送。")
    except Exception as error:
        # SDK messages may contain credential fragments. Never forward raw diagnostics.
        code = getattr(error, "status_code", None)
        status = code if isinstance(code, int) else "未知"
        sys.exit(f"未確認存檔成功（HTTP {status}）。先查用量與輸出檔，勿直接重送。")


if __name__ == "__main__":
    sys.exit(main())
