#!/usr/bin/env python3
"""Render Hebrew one-page guide cover thumbnails.

Requires Rubik variable at /tmp/Rubik-VariableFont_wght.ttf and headless Chrome.
"""

from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[1]
FONT = Path("/tmp/Rubik-VariableFont_wght.ttf")
TEMPLATE = (ROOT / "cover-he.html").read_text(encoding="utf-8")
LOGO = (ROOT / "logo-cropped.svg").read_text(encoding="utf-8")
WORK = Path("/tmp/pdf-covers")

LAWYERS = "לעו״ד"
ACCOUNTANTS = "לרו״ח"

OUTPUTS = {
    LAWYERS: REPO / "public/downloads/ai-for-israeli-lawyers-cover-he.webp",
    ACCOUNTANTS: REPO / "public/downloads/ai-for-israeli-accountants-cover-he.webp",
}


def html_for(audience: str) -> str:
    html = TEMPLATE.replace("@@LOGO@@", LOGO)
    if audience != LAWYERS:
        html = html.replace(f">{LAWYERS}<", f">{audience}<", 1)
    return html


def to_webp(png: Path, webp: Path) -> None:
    image = Image.open(png).convert("RGB").resize((420, 594), Image.LANCZOS)
    image.save(webp, "WEBP", quality=90, method=6)


def main() -> None:
    if not FONT.is_file():
        raise SystemExit(f"missing font: {FONT}")
    WORK.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path="/usr/bin/google-chrome-stable",
            args=[
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--allow-file-access-from-files",
                "--font-render-hinting=none",
            ],
        )
        page = browser.new_page(
            viewport={"width": 420, "height": 594},
            device_scale_factor=3,
        )
        for audience, webp in OUTPUTS.items():
            slug = "lawyers" if audience == LAWYERS else "accountants"
            html_path = WORK / f"{slug}.html"
            png_path = WORK / f"{slug}.png"
            html_path.write_text(html_for(audience), encoding="utf-8")
            page.goto(html_path.as_uri(), wait_until="load")
            page.evaluate("() => document.fonts.ready")
            page.wait_for_timeout(500)
            fonts = page.evaluate(
                "() => [...document.fonts].map(f => f.family + ' ' + f.status + ' ' + f.weight)"
            )
            boxes = page.evaluate(
                """() => [...document.querySelectorAll('.lg,.t1,.t2,.t3,.lab,.site,.aud2,.ai')].map(el => {
                  const r = el.getBoundingClientRect();
                  return {t: el.className, text: (el.textContent || '').slice(0, 40), x: r.x, y: r.y, right: r.right, bottom: r.bottom, w: r.width, h: r.height, sw: el.scrollWidth, cw: el.clientWidth};
                })"""
            )
            print(slug, "fonts", fonts)
            print(slug, "boxes", boxes)
            page.screenshot(path=str(png_path), type="png")
            to_webp(png_path, webp)
            print("wrote", webp, "png", Image.open(png_path).size)
        browser.close()


if __name__ == "__main__":
    main()
