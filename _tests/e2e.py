"""Run from the repo root. Set SITE_URL to check a deployed Pages build."""
import os
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from shutil import copy
from playwright.sync_api import sync_playwright, expect


def check_lichess(page, color):
    fen = page.locator("#board svg").get_attribute("data-fen")
    analysis = page.locator("#analysis")
    play = page.locator("#play")
    for link in (analysis, play):
        expect(link).to_be_visible()
        expect(link).to_have_attribute("target", "_blank")
    expect(analysis).to_have_attribute("href", f"https://lichess.org/analysis/{fen.replace(' ', '_')}?color={color}")
    url = urlsplit(play.get_attribute("href"))
    assert (url.scheme, url.netloc, url.path, url.fragment) == ("https", "lichess.org", "/", "ai")
    assert parse_qs(url.query) == {
        "fen": [fen], "color": [color], "minutesPerSide": ["10"], "increment": ["2"]
    }


def check(page, url):
    page.goto(url)
    draw = page.locator("#draw")
    expect(draw).to_have_text("WYLOSUJ KARTĘ")
    draw.click()
    expect(page.locator("#counter")).to_have_text("51 / 52 kart")
    page.locator("#reset").click()
    expect(page.locator("#counter")).to_have_text("52 / 52 kart")
    page.locator("summary").click()
    expect(page.locator("#list button")).to_have_count(52)
    page.locator("#filter").fill("3♦")
    page.locator("#list button").click()
    expect(page.locator("h1")).to_have_text("Obrona Pirca")
    expect(page.locator(".choice")).to_have_count(4)
    board = page.locator("#board svg")
    expect(board).to_be_visible()
    expect(board.locator("use")).to_have_count(32)
    expect(board.locator(".candidate")).to_have_count(4)
    check_lichess(page, "white")
    plan = page.locator("#plan")
    expect(plan).to_be_hidden()
    page.locator('[data-pick="f2"]').click()
    expect(page.locator(".choice.active")).to_contain_text("Atak austriacki")
    expect(page.locator("#board .pick")).to_have_count(0)
    expect(page.locator("#chosen")).to_have_text("Wybrano: 4.f4")
    expect(board.locator('[data-square="f4"]')).to_have_attribute("data-piece", "wp")
    expect(board.locator(".played")).to_have_attribute("data-arrow", "f2f4")
    expect(board.locator(".reply")).to_have_attribute("data-arrow", "c7c5")
    expect(board.locator(".idea")).to_have_count(2)
    check_lichess(page, "white")
    page.locator("#flip").click()
    expect(board.locator('[data-square="f4"]')).to_have_attribute("x", "96")
    check_lichess(page, "black")
    page.locator("#toggle").click()
    expect(board.locator(".arrow")).to_have_count(0)
    expect(plan).to_be_visible()
    expect(plan).to_contain_text("Pion f4")
    page.get_by_text("Wariant klasyczny").click()
    expect(page.locator("#chosen")).to_have_text("Wybrano: 4.Sf3")
    expect(page.locator(".choice.active")).to_have_count(1)
    expect(board.locator(".played")).to_have_attribute("data-arrow", "g1f3")
    expect(board.locator('[data-square="f2"]')).to_have_attribute("data-piece", "wp")
    expect(plan).to_contain_text("Skoczek wzmacnia d4")
    expect(plan).not_to_contain_text("Pion f4")
    page.locator("#backToMoves").click()
    check_lichess(page, "black")
    expect(plan).to_be_hidden()
    expect(page.locator(".choice.active")).to_have_count(0)
    page.locator('[data-pick="f3"]').click()
    expect(page.locator("#chosen")).to_have_text("Wybrano: 4.Sf3")
    for card, square, second, count, played in [
        ("Q♥", "d4", "e3", 3, "d4e3"),
        ("5♠", "d4", "f3", 2, "f3d4"),
    ]:
        page.locator("summary").click()
        page.locator("#filter").fill(card)
        page.locator("#list button").click()
        page.locator(f'[data-pick="{square}"]').click()
        expect(page.locator(".choice.suggested")).to_have_count(count)
        expect(page.locator(".related")).to_have_count(count)
        expect(plan).to_be_hidden()
        page.locator(f'[data-pick="{second}"]').click()
        expect(board.locator(".played")).to_have_attribute("data-arrow", played)
        expect(page.locator(".choice.active")).to_have_count(1)
        expect(plan).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    draw.click()
    expect(plan).to_be_hidden()


def recovery(page, url):
    pattern = "**/debiuty.json"
    page.route(pattern, lambda route: route.fulfill(status=200, body="{}"))
    page.goto(url)
    retry = page.get_by_role("button", name="Spróbuj ponownie")
    expect(retry).to_be_visible()
    page.unroute(pattern)
    retry.click()
    expect(page.locator("#catalog")).to_be_visible()
    page.locator("#draw").click()
    expect(page.locator("#counter")).to_have_text("51 / 52 kart")


with tempfile.TemporaryDirectory() as root, sync_playwright() as pw:
    url = os.getenv("SITE_URL")
    if not url:
        site = Path(root) / "talia-debiutow"
        site.mkdir()
        (site / "vendor").mkdir()
        for filename in ["board.js", "vendor/chess.js", "index.html", "script.js", "style.css", "debiuty.json"]:
            copy(filename, site / filename)
        handler = partial(SimpleHTTPRequestHandler, directory=root)
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/talia-debiutow/"

    browser = pw.chromium.launch()
    errors = []
    for width in [360, 1280]:
        page = browser.new_page(viewport={"width": width, "height": 800})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.set_default_timeout(10000)
        check(page, url)
        if not os.getenv("SITE_URL"):
            recovery(page, url)
        page.close()
    browser.close()
    assert not errors, errors
