#!/usr/bin/env python3
"""Regenerates public/brand/qr-whatsapp.svg from WHATSAPP_GROUP_URL (lib/contact.ts).

Run it whenever the group link changes:  python3 scripts/qr.py
Needs the "qrcode" Python package.
"""
import pathlib
import re

import qrcode
import qrcode.image.svg

root = pathlib.Path(__file__).resolve().parent.parent
url = re.search(r'WHATSAPP_GROUP_URL = "([^"]+)"', (root / "lib/contact.ts").read_text(encoding="utf-8")).group(1)

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=1)
qr.add_data(url)
qr.make(fit=True)
out = root / "public/brand/qr-whatsapp.svg"
qr.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(str(out))
out.write_text(out.read_text(encoding="utf-8").replace("#000000", "#072c38"), encoding="utf-8")
print(f"{out.relative_to(root)} -> {url}")
