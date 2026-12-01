#!/usr/bin/env python3
"""Lint Ekko UI copy against the ekko-ux-writing rules (references/review-checklist.md).

Usage:
    python3 lint_copy.py copy-deck.csv          # columns: key,screen,component,vi,en,max_length,notes
    python3 lint_copy.py strings.txt            # one string per line; "Frame :: text" (Figma dump) also works
    python3 lint_copy.py deck.csv --min warn    # hide "review" findings

Exit code 1 if any error-level finding, else 0. Standard library only.
"""
import argparse
import csv
import re
import sys
import unicodedata

SEVERITY_ORDER = {"error": 0, "warn": 1, "review": 2}
VI_MARKS = re.compile(r"[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]", re.I)
ASCII_VI_WORDS = {
    "ban", "cua", "khong", "tien", "luong", "ung", "nhan", "thanh", "cong", "giao", "dich", "tai", "khoan",
    "mat", "khau", "vui", "long", "duoc", "nay", "voi", "cho", "nhap", "so", "dien", "thoai", "phi", "han", "muc",
}
NEGATION = re.compile(r"\b(không|chẳng|chưa bao giờ|không phải)\b", re.I)

RULES_VI = [
    ("EK01", "error", "Loan vocabulary: Ekko is earned-wage access, not a loan",
     re.compile(r"\b(khoản vay|cho vay|vay mượn|vay|dư nợ|khoản nợ|trả nợ|nợ|lãi suất|tiền lãi|lãi|tín dụng|giải ngân|trả góp|đáo hạn)\b", re.I)),
    ("EK03", "error", "Money format: use 1.000.000đ",
     re.compile(r"\d[\d.,]*\s*(VND|VNĐ|₫)(?![A-Za-zÀ-ỹ])|\d\s+đ(?![A-Za-zÀ-ỹ])|(?<![\d.,])\d{1,3}(,\d{3})+(?!\d)")),
    ("EK04", "error", "Brand name is written 'Ekko'", re.compile(r"\bEKKO\b")),
    ("EK05", "error", "Say 'mã OTP', not 'mật khẩu OTP'", re.compile(r"mật khẩu OTP", re.I)),
    ("EK06", "warn", "Non-canonical term: use 'ứng lương' / 'phí giao dịch'",
     re.compile(r"tạm ứng lương|rút lương|lương có thể rút|phí dịch vụ", re.I)),
    ("EK07", "warn", "Use 'bạn', not 'Quý khách'", re.compile(r"quý khách", re.I)),
    ("EK09", "warn", "More than one '!' in one string", re.compile(r"!.*!")),
    ("EK11", "warn", "Old tone-mark style: use hóa, xóa, khóa, hủy, lũy, tùy, thủy, hòa",
     re.compile(r"\b(hoá|xoá|khoá|huỷ|luỹ|tuỳ|thuỷ|hoà)\b", re.I)),
    ("EK12", "error", "Known misspelling",
     re.compile(r"\b(chính sác|tiết kiện|hạn ức|ảnh hướng|cập nhập)\b|(hay|và|&) đầu từ\b", re.I)),
    ("EK13", "warn", "Anglicism in Vietnamese UI",
     re.compile(r"\b(check|update|submit|confirm|cancel|loading)\b|\bOK\b")),
    ("EK14", "warn", "Spell out the abbreviation", re.compile(r"\b(SĐT|TK|HSD|MNV|NLĐ)\b")),
    ("EK23", "warn", "Date/time format: dd/mm/yyyy and 24-hour time",
     re.compile(r"\b\d{1,2}-\d{1,2}-\d{4}\b|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}(:\d{2})?\s?(am|pm)\b", re.I)),
]
RULES_EN = [
    ("EK02", "error", "Loan vocabulary (EN)",
     re.compile(r"\b(loans?|borrow\w*|lend\w*|debts?|interest|APR|credit|repay\w*|disburs\w*|overdue)\b", re.I)),
    ("EK04", "error", "Brand name is written 'Ekko'", re.compile(r"\bEKKO\b")),
]
EXCLAIM_NEG = re.compile(r"(thất bại|không|chưa|lỗi|sai|xử lý|xác thực|thiết lập|quên mật khẩu)[^.!?]*!", re.I)
COMPACT_MONEY = re.compile(r"\b\d+(tr|k)\b|\b\d+(,\d)?\s?tr\b")
HOTLINE = re.compile(r"(?<!tel:)\b0?28[\s.]?\d{4,5}[\s.]?\d{3,4}\b")


def is_vietnamese(text):
    if VI_MARKS.search(text):
        return True
    words = re.findall(r"[a-z]+", text.lower())
    return sum(w in ASCII_VI_WORDS for w in words) >= 2


def is_english(text):
    """Plain-text mode only: a line with no Vietnamese marks and 3+ English-looking words."""
    if is_vietnamese(text):
        return False
    return len(re.findall(r"[A-Za-z]{2,}", text)) >= 3


def lint_vi(text, component="", notes=""):
    out = []
    for rid, sev, msg, rx in RULES_VI:
        m = rx.search(text)
        if not m:
            continue
        if rid == "EK01" and NEGATION.search(text):
            sev, msg = "review", msg + " (negated: check it reads as a denial)"
        out.append((rid, sev, msg, m.group(0)))
    m = EXCLAIM_NEG.search(text)
    if m and "thành công" not in m.group(0).lower():
        out.append(("EK08", "warn", "No '!' on negative or neutral copy", m.group(0)))
    m = COMPACT_MONEY.search(text)
    if m and "chart" not in component.lower():
        out.append(("EK03", "warn", "Compact money (k/tr) only in charts", m.group(0)))
    for m in HOTLINE.finditer(text):
        if m.group(0) != "028 9999 9582":
            out.append(("EK10", "warn", "Hotline is written 028 9999 9582", m.group(0)))
    vp = re.findall(r"vui lòng", text, re.I)
    if len(vp) >= 2 or re.search(r"vui lòng .* để tiếp tục", text, re.I):
        out.append(("EK15", "review", "Bureaucratic 'vui lòng' chain", "vui lòng"))
    if not VI_MARKS.search(text) and len(text.split()) >= 4 and is_vietnamese(text) and "ascii_ok" not in notes:
        out.append(("EK17", "error", "Vietnamese without diacritics", text[:40]))
    if component.lower() in {"push", "sms", "notification"}:
        m = re.search(r"\d{9,}|mật khẩu|CCCD", text, re.I)
        if m:
            out.append(("EK19", "review", "Possible sensitive data in a notification/SMS", m.group(0)))
    return out


def lint_en(text):
    out = []
    for rid, sev, msg, rx in RULES_EN:
        m = rx.search(text)
        if m:
            if rid == "EK02" and re.search(r"\b(not|no|never)\b", text, re.I):
                sev, msg = "review", msg + " (negated)"
            out.append((rid, sev, msg, m.group(0)))
    return out


def rows_from(path):
    if path.lower().endswith(".csv"):
        with open(path, newline="", encoding="utf-8-sig") as f:
            for i, r in enumerate(csv.DictReader(f), start=2):
                yield (r.get("key") or f"row{i}", r.get("component", ""), r.get("vi", ""), r.get("en", ""),
                       r.get("max_length", ""), r.get("notes", ""))
    else:
        with open(path, encoding="utf-8") as f:
            for i, line in enumerate(f, start=1):
                line = line.strip()
                if not line or line.startswith("#"):
                    continue
                key, text = (line.split(" :: ", 1) if " :: " in line else (f"line{i}", line))
                if is_english(text):
                    yield (f"{key}@{i}", "", "", text, "", "")
                else:
                    yield (f"{key}@{i}", "", text, "", "", "")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("path")
    ap.add_argument("--min", choices=list(SEVERITY_ORDER), default="review", help="lowest severity to show")
    args = ap.parse_args()

    findings = []
    for key, comp, vi, en, max_len, notes in rows_from(args.path):
        vi = unicodedata.normalize("NFC", vi or "")
        if vi:
            findings += [(key, *f, vi) for f in lint_vi(vi, comp or "", notes or "")]
            if max_len.strip().isdigit() and len(vi) > int(max_len):
                findings.append((key, "EK16", "warn", f"Over length budget ({len(vi)}/{max_len})", "", vi))
        if en:
            findings += [(key, *f, en) for f in lint_en(en)]
            if max_len.strip().isdigit() and len(en) > int(max_len):
                findings.append((key, "EK16", "warn", f"EN over length budget ({len(en)}/{max_len})", "", en))

    limit = SEVERITY_ORDER[args.min]
    shown = [f for f in findings if SEVERITY_ORDER[f[2]] <= limit]
    shown.sort(key=lambda f: (SEVERITY_ORDER[f[2]], f[1], f[0]))
    for key, rid, sev, msg, hit, text in shown:
        print(f"{sev.upper():6} {rid}  {key}: {msg} [{hit}]  ← {text[:90]}")
    counts = {s: sum(f[2] == s for f in findings) for s in SEVERITY_ORDER}
    print(f"\n{counts['error']} error(s), {counts['warn']} warning(s), {counts['review']} to review")
    return 1 if counts["error"] else 0


if __name__ == "__main__":
    sys.exit(main())
