#!/usr/bin/env python3
"""FrameTalk prototype verification.

Requirements:
  - Python 3.10+ with playwright (pip install -r requirements-dev.txt)
  - Google Chrome by default (channel="chrome"), or set BROWSER_CHANNEL=chromium
    after `python -m playwright install chromium` to use Playwright's browser
  - Optional: axe-core (set AXE_PATH=/path/to/axe.min.js, or install via npm so
    node_modules/axe-core/axe.min.js is found automatically) for accessibility checks

Run:
  python3 tests/verify.py

The prototype itself has no dependencies; this file is only an optional check.
"""
from __future__ import annotations

import json
import os
import pathlib
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = ""
AXE_CANDIDATES = [
    os.environ.get("AXE_PATH"),
    str(ROOT / "node_modules" / "axe-core" / "axe.min.js"),
    "/tmp/axe/node_modules/axe-core/axe.min.js",
]
AXE = next((path for path in AXE_CANDIDATES if path and os.path.exists(path)), "")
BROWSER_CHANNEL = os.environ.get("BROWSER_CHANNEL", "chrome")
WIDTH, HEIGHT = 1440, 900

passed = []
failed = []


def check(name: str, condition: bool, detail: str = "") -> None:
    if condition:
        passed.append(name)
        print(f"PASS  {name}")
    else:
        failed.append((name, detail))
        print(f"FAIL  {name}  {detail}")


def jclick(page, selector: str) -> None:
    page.locator(selector).first.evaluate("el => el.click()")


def scan_axe(page, label: str) -> None:
    if not AXE:
        print("SKIP  axe-core not found (set AXE_PATH, or npm install axe-core) for " + label)
        return
    page.add_script_tag(path=AXE)
    result = page.evaluate(
        """async () => {
          const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } });
          return r.violations.map(v => ({id: v.id, impact: v.impact, nodes: v.nodes.length}));
        }"""
    )
    check(f"axe: {label}", len(result) == 0, json.dumps(result, ensure_ascii=False))


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main() -> int:
    global URL
    handler = lambda *args, **kwargs: QuietHandler(*args, directory=str(ROOT), **kwargs)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    URL = f"http://127.0.0.1:{port}/index.html"
    try:
        return run_checks()
    finally:
        server.shutdown()
        server.server_close()


def run_checks() -> int:
    with sync_playwright() as p:
        launch_options = {"headless": True}
        if BROWSER_CHANNEL and BROWSER_CHANNEL != "chromium":
            launch_options["channel"] = BROWSER_CHANNEL
        browser = p.chromium.launch(**launch_options)
        page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT})
        errors = []
        page.on("console", lambda m: errors.append((m.type, m.text)) if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: errors.append(("pageerror", str(e))))

        page.goto(URL, wait_until="networkidle")
        page.wait_for_selector("#view-title")
        check("dashboard loads", page.locator(".project-card").count() == 3)
        scan_axe(page, "dashboard")

        # --- Step 1: validation + suggestion ---
        jclick(page, '[data-action="new-video"]')
        page.wait_for_selector("#topic")
        scan_axe(page, "step 1")
        jclick(page, '[data-action="step1-next"]')
        check("empty topic shows error summary", page.locator("#error-summary").is_visible())
        check("error summary receives focus", page.evaluate("document.activeElement && document.activeElement.id") == "error-summary")
        jclick(page, "[data-suggestion]")
        jclick(page, '[data-action="step1-next"]')
        page.wait_for_selector("#style-clean")
        check("step 2 loads", page.locator("#view-title").inner_text() == "选择视觉与声音")
        scan_axe(page, "step 2")

        # --- Step 2: choices + storyboard ---
        jclick(page, 'label[for="style-cinematic"]')
        jclick(page, 'label[for="voice-on"]')
        check("voice select disabled when voice off", page.locator("#voice").is_disabled())
        jclick(page, 'label[for="voice-on"]')
        jclick(page, '[data-action="generate-storyboard"]')
        page.wait_for_selector(".loading-panel")
        page.wait_for_selector(".scene-card", timeout=8000)
        check("storyboard has 3 scenes", page.locator(".scene-card").count() == 3)
        scan_axe(page, "storyboard")

        # --- Edit / regenerate / delete-all / regenerate ---
        jclick(page, '[data-action="edit-scene"]')
        page.locator('textarea[data-field="scene-prompt"]').fill("冰镇气泡水罐在阳光下打开，水珠飞溅，镜头缓慢推近。")
        jclick(page, '[data-action="save-scene"]')
        check("scene prompt saved", "冰镇气泡水罐" in page.locator(".scene-prompt").first.inner_text())
        jclick(page, '[data-action="regen-scene"]')
        page.wait_for_timeout(1200)
        check("scene regeneration completes", not page.locator('[data-action="regen-scene"]').first.is_disabled())
        while page.locator(".scene-card").count() > 0:
            jclick(page, '[data-action="delete-scene"]')
            page.wait_for_timeout(80)
        check("empty storyboard state", page.locator(".empty-state").count() == 1)
        jclick(page, '[data-action="generate-storyboard"]')
        page.wait_for_selector(".scene-card", timeout=8000)
        check("storyboard regenerates from empty", page.locator(".scene-card").count() == 3)

        # --- Generation ---
        jclick(page, '[data-action="generate-video"]')
        page.wait_for_selector(".gen-card")
        check("generation view opens", page.locator("#view-title").inner_text() == "正在生成视频")
        page.wait_for_selector("#gen-success-title", timeout=10000)
        check("generation succeeds", page.locator("#gen-success-title").is_visible())
        jclick(page, '[data-action="open-review"]')
        page.wait_for_selector(".review-layout")
        check("review opens", page.locator("#view-title").inner_text() == "夏日气泡水上新")
        scan_axe(page, "review")

        # --- Player / export ---
        jclick(page, '[data-action="toggle-play"]')
        page.wait_for_timeout(1100)
        check("player plays", page.locator("#player-play").get_attribute("aria-pressed") == "true")
        jclick(page, '[data-action="toggle-play"]')
        jclick(page, '[data-action="open-export"]')
        page.wait_for_selector("dialog[open]")
        scan_axe(page, "export dialog")
        jclick(page, 'input[name="export-res"][value="4k"]')
        check("4k is gated", page.locator("#export-4k-notice").is_visible() and page.locator('[data-modal-action="start-export"]').is_disabled())
        jclick(page, 'input[name="export-res"][value="1080p"]')
        jclick(page, '[data-modal-action="start-export"]')
        page.wait_for_selector(".modal-progress")
        page.wait_for_selector('#modal-title:has-text("导出完成")', timeout=5000)
        check("1080p export completes", page.locator("#modal-title").inner_text() == "导出完成")
        jclick(page, '[data-modal-action="done"]')

        # --- Feedback ---
        jclick(page, '[data-action="open-feedback"]')
        page.wait_for_selector("dialog[open]")
        jclick(page, '[data-modal-action="submit-feedback"]')
        check("feedback validates empty", page.locator("#feedback-error").is_visible())
        jclick(page, 'input[name="feedback-reason"][value="节奏"]')
        jclick(page, '[data-modal-action="submit-feedback"]')
        page.wait_for_selector(".toast.success")
        check("feedback submits", "感谢反馈" in page.locator(".toast").last.inner_text())

        # --- Demo empty state (fresh page; the main flow has a new project) ---
        empty_page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT})
        empty_page.goto(URL, wait_until="networkidle")
        empty_page.wait_for_selector("#view-title")
        jclick(empty_page, '[data-action="open-demo"]')
        empty_page.wait_for_selector("dialog[open]")
        scan_axe(empty_page, "demo dialog")
        empty_page.locator('input[data-demo-field="emptyProjects"]').evaluate(
            "el => { el.checked = true; el.dispatchEvent(new Event('change', {bubbles:true})); }"
        )
        jclick(empty_page, '[data-action="close-modal"]')
        empty_page.wait_for_selector(".empty-state")
        check("empty dashboard state", empty_page.locator(".empty-state").count() == 1)
        scan_axe(empty_page, "empty dashboard")
        empty_page.close()

        # --- Mobile smoke ---
        mobile = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        mobile.goto(URL, wait_until="networkidle")
        mobile.wait_for_selector("#view-title")
        check("mobile dashboard loads", mobile.locator(".mobile-nav").is_visible())
        scan_axe(mobile, "mobile dashboard")
        mobile.evaluate("document.querySelector('[data-action=\"new-video\"]').click()")
        mobile.wait_for_selector("#topic")
        check("mobile wizard loads", mobile.locator("#view-title").inner_text() == "你想做什么视频？")
        scan_axe(mobile, "mobile wizard")
        mobile.close()

        check("no browser console/page errors", len(errors) == 0, json.dumps(errors[:3], ensure_ascii=False))
        browser.close()

    print("\n--- summary ---")
    print(f"passed: {len(passed)}  failed: {len(failed)}")
    if failed:
        for name, detail in failed:
            print(f"FAILED: {name}  {detail}")
        return 1
    print("ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
