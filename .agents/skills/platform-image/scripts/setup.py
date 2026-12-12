import re
import tkinter as tk
from tkinter import messagebox
import win32cred as wc

TARGET = "Codex/platform-image/Personal"
root = tk.Tk()
root.title("platform-image.txt｜安全文字編輯器（儲存至 Windows 認證管理員）")
root.attributes("-topmost", True)
tk.Label(root, text="請貼上 Personal → Default project 的專案金鑰。\n只存入此帳號的 Windows 認證管理員。請勿貼到對話中。", padx=22, pady=12).pack()
entry = tk.Text(root, width=76, height=5, wrap="char", undo=False)
entry.pack(padx=20)
entry.focus_set()

def save():
    key = entry.get("1.0", "end").strip()
    if not re.fullmatch(r"sk-proj-[A-Za-z0-9_-]{30,}", key):
        messagebox.showerror("格式不符", "請使用 sk-proj- 開頭的專案金鑰。", parent=root)
        return
    try:
        wc.CredWrite(dict(Type=wc.CRED_TYPE_GENERIC, TargetName=TARGET,
                          UserName="Personal", CredentialBlob=key,
                          Persist=wc.CRED_PERSIST_LOCAL_MACHINE), 0)
    except Exception:
        messagebox.showerror("儲存失敗", "請確認 Windows 認證管理員可用。", parent=root)
        return
    entry.delete("1.0", tk.END)
    print("Saved to Windows Credential Manager", flush=True)
    root.destroy()

root.bind("<Control-s>", lambda event: save())
tk.Button(root, text="儲存或更新專用金鑰（Ctrl+S）", command=save).pack(pady=14)
root.mainloop()
