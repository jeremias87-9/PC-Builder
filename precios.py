"""PC Builder: servidor local y actualización del catálogo estático."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import sys
from time import monotonic
from urllib.parse import parse_qs, urlsplit
from urllib.request import Request, urlopen
import webbrowser

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "js" / "precios.js"
PREFIX = "const ofertas = "
offers = json.loads(DATA.read_text(encoding="utf-8").removeprefix(PREFIX).strip().removesuffix(";"))
cache = {}
argentina = timezone(timedelta(hours=-3))


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []
        self.ignored = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "template"):
            self.ignored += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style", "template") and self.ignored:
            self.ignored -= 1

    def handle_data(self, data):
        if not self.ignored and data.strip():
            self.text.append(data.strip())


def parse_price(html):
    parser = VisibleText()
    parser.feed(html)
    text = " ".join(" ".join(parser.text).split())
    if re.search(r"Ya no est[áa] a la venta", text, re.I) and "Último precio registrado" in text:
        return {"price": None, "status": "unavailable"}
    match = re.search(r"\bA la venta\s+Precio actual\s*\$\s*(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{2}))?(?![\d.,])", text, re.I)
    if not match:
        raise ValueError("La fuente no publicó una cotización reconocible.")
    price = int(match[1].replace(".", "")) + int(match[2] or 0) / 100
    if price <= 0:
        raise ValueError("Importe inválido.")
    return {"price": price, "status": "published"}


def refresh_one(source):
    previous = cache.get(source)
    if previous and monotonic() - previous[0] < 300:
        return previous[1]
    try:
        request = Request(source, headers={"User-Agent": "PC-Builder/1.0 (consulta de precios)", "Accept": "text/html"})
        with urlopen(request, timeout=8) as response:
            if urlsplit(source).path.rstrip("/") != urlsplit(response.geturl()).path.rstrip("/") or urlsplit(response.geturl()).hostname != "seguimientogamer.com.ar":
                raise ValueError("La fuente cambió de producto.")
            result = parse_price(response.read(2_000_000).decode("utf-8"))
        result.update(source=source, checked=datetime.now(argentina).date().isoformat())
        cache[source] = (monotonic(), result)
        return result
    except (OSError, ValueError) as exc:
        print(f"No se actualizó {source}: {exc}", file=sys.stderr)
        return None


def refresh(rows):
    sources = sorted({row["source"] for row in rows})
    with ThreadPoolExecutor(max_workers=3) as pool:
        updated = [result for result in pool.map(refresh_one, sources) if result]
    return {"updated": updated, "failed": len(sources) - len(updated)}


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parts = urlsplit(self.path)
        if parts.path == "/armador.html":
            html = (ROOT / "armador.html").read_text(encoding="utf-8")
            self.respond("text/html", html.replace("<html ", "<html data-live-prices ", 1))
        elif parts.path == "/api/precios":
            params = parse_qs(parts.query)
            group = params.get("group", [""])[0]
            store = params.get("store", [""])[0]
            rows = [r for r in offers if r["group"] == group and (not store or r["store"] == store)]
            if not rows:
                self.send_error(404)
                return
            self.respond("application/json", json.dumps(refresh(rows), ensure_ascii=False))
        else:
            super().do_GET()

    def respond(self, mime, content):
        data = content.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--guardar", action="store_true", help="actualizar los precios de la copia para publicar")
    args = cli.parse_args()
    if args.guardar:
        result = refresh(offers)
        updates = {row["source"]: row for row in result["updated"]}
        if not updates:
            sys.exit("No se pudo consultar ninguna publicación. Se conserva el catálogo anterior.")
        for row in offers:
            row.update(updates.get(row["source"], {}))
        temp = DATA.with_suffix(".tmp")
        temp.write_text(PREFIX + json.dumps(offers, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
        temp.replace(DATA)
        print(f"Consultas actualizadas: {len(updates)}. Sin respuesta: {result['failed']}.")
        return
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(ROOT))) as server:
        address = f"http://127.0.0.1:{server.server_port}/armador.html"
        print("PC Builder: " + address + "\nPara cerrarlo, presioná Ctrl+C.", flush=True)
        webbrowser.open(address)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
