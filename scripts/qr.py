#!/usr/bin/env python3
"""Regenerates public/brand/qr-groupe.svg, the code that opens the group page.

Run it if the site address changes:  python3 scripts/qr.py [https://site]
Needs the "qrcode" Python package.
"""
import pathlib
import sys

import qrcode
import qrcode.image.svg

root = pathlib.Path(__file__).resolve().parent.parent
site = sys.argv[1] if len(sys.argv) > 1 else "https://yerima-naari.vercel.app"
url = f"{site.rstrip('/')}/groupe"

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=1)
qr.add_data(url)
qr.make(fit=True)
out = root / "public/brand/qr-groupe.svg"
qr.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(str(out))
out.write_text(out.read_text(encoding="utf-8").replace("#000000", "#072c38"), encoding="utf-8")
print(f"{out.relative_to(root)} -> {url}")
