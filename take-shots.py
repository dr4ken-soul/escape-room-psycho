#!/usr/bin/env python3
"""Take game screenshots using Playwright for make.fun dossier."""
import os, sys, time
from pathlib import Path

shots_dir = Path(__file__).parent / "screenshots"
shots_dir.mkdir(exist_ok=True)

shot_map = {
    "1-start.jpg": "start",
    "2-play.jpg": "play",
    "3-end.jpg": "end",
}

from playwright.sync_api import sync_playwright

BASE = "http://localhost:8080"

def take_shot(name, state_label, wait=1.5):
    out = shots_dir / name
    if out.exists():
        print(f"  {name}: already exists, skipping")
        return

    executable = "/home/ssm-user/.hermes/tools/chromium-1248/chrome-linux64/chrome"
    browser = p.chromium.launch(
        executable_path=executable,
        args=["--no-sandbox", "--disable-gpu", "--disable-software-rasterizer"],
    )
    page = browser.new_page(viewport={"width": 1280, "height": 720})
    page.goto(BASE, timeout=15000)
    time.sleep(wait)

    if state_label != "start":
        if state_label == "play":
            js = """
            (() => {
              const S = window._getGameState && window._getGameState();
              if (!S) return;
              S.flags.lanternLit = true;
              S.flags.uvRevealActive = true;
              S.flags.lanternSolved = true;
              S.flags.keypadSolved = true;
              S.flags.uvCornerVisible = true;
              S.message = 'Keypad unlocked!';
              S.messageTimer = 6;
            })();
            """
            page.evaluate(js)
        elif state_label == "end":
            js = """
            (() => {
              const S = window._getGameState && window._getGameState();
              if (!S) return;
              S.flags.keypadSolved = true;
              S.flags.safeSolved = true;
              S.flags.exitSolved = true;
              S.flags.doorOpen = true;
              S.doorAnim = 1;
              S.message = 'Door opened!';
              S.messageTimer = 6;
            })();
            """
            page.evaluate(js)
        time.sleep(0.5)

    # hide the canvas cursor
    page.evaluate("document.getElementById('game').style.cursor='none'")
    page.screenshot(path=str(out), type="jpeg", quality=92)
    browser.close()
    size = out.stat().st_size
    print(f"  {name}: {size} bytes ({1280}x{720})")

with sync_playwright() as p:
    for name, label in shot_map.items():
        print(f"Taking: {name} (state={label})")
        take_shot(name, label)
    print("Done.")
