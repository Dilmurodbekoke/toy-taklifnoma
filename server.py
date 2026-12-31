# -*- coding: utf-8 -*-
"""
To'y taklifnomasi sayti uchun ixtiyoriy server: qisqa havola va mehmonlarga ko'rinadigan rasm.
GitHub Pages'da server yo'q, u yerda sayt havolaga ma'lumot yozib ishlaydi (rasm havolaga kirmaydi).
Bu server bilan: rasm ham saqlanadi, havola qisqa bo'ladi: https://SAYT/t/ab12cd34

Ishga tushirish: python3 server.py --port 8090   (faqat Python 3.8+, hech narsa o'rnatilmaydi)
Fayllar bir papkada: server.py, index.html, app.js, art.js, style.css, qrcode.js
"""
import argparse, base64, json, os, re, secrets, sqlite3, threading, time, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(BASE, "rasmlar")
STATIC = {"/": "index.html", "/index.html": "index.html", "/app.js": "app.js", "/art.js": "art.js", "/style.css": "style.css", "/qrcode.js": "qrcode.js"}
CT = {"html": "text/html; charset=utf-8", "js": "application/javascript; charset=utf-8", "css": "text/css; charset=utf-8"}
lock = threading.Lock()
hits = {}


class H(BaseHTTPRequestHandler):
    db = None

    def log_message(self, *a):
        pass

    def send(self, code, body, ct="application/json; charset=utf-8", cache="no-cache"):
        self.send_response(code)
        self.send_header("Content-Type", ct)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def j(self, o):
        self.send(200, json.dumps(o, ensure_ascii=False).encode())

    def ip(self):
        return self.headers.get("X-Real-IP") or self.client_address[0]

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        p = u.path
        if re.match(r"^/t/[a-z0-9]{8}/?$", p):
            p = "/"
        elif p.startswith("/t/") and "/" + p.rsplit("/", 1)[1] in STATIC:
            p = "/" + p.rsplit("/", 1)[1]
        if p in STATIC:
            with open(os.path.join(BASE, STATIC[p]), "rb") as f:
                return self.send(200, f.read(), CT[STATIC[p].rsplit(".", 1)[1]])
        if p == "/api/ping":
            return self.j({"ok": True})
        if p == "/api/get":
            i = urllib.parse.parse_qs(u.query).get("id", [""])[0]
            with lock:
                r = self.db.execute("SELECT data, photo FROM inv WHERE id=?", (i,)).fetchone()
            if not r:
                return self.j({"ok": False})
            return self.j({"ok": True, "data": json.loads(r[0]), "photo": ("/rasmlar/" + r[1]) if r[1] else None})
        m = re.match(r"^/rasmlar/([a-z0-9]{16}\.jpg)$", p)
        if m and os.path.exists(os.path.join(IMG, m.group(1))):
            with open(os.path.join(IMG, m.group(1)), "rb") as f:
                return self.send(200, f.read(), "image/jpeg", "public, max-age=31536000")
        self.send(404, "Topilmadi".encode(), "text/plain; charset=utf-8")

    def do_POST(self):
        if urllib.parse.urlparse(self.path).path != "/api/save":
            return self.send(404, b"{}")
        n = int(self.headers.get("Content-Length") or 0)
        if n > 4 * 1024 * 1024:
            return self.j({"ok": False, "error": "Rasm juda katta."})
        t = time.time()
        arr = [x for x in hits.get(self.ip(), []) if x > t - 3600]
        if len(arr) >= 30:
            return self.j({"ok": False, "error": "Juda ko'p urinish. Keyinroq qayta urinib ko'ring."})
        hits[self.ip()] = arr + [t]
        try:
            q = json.loads(self.rfile.read(n) or b"{}")
            d = q.get("data") or {}
            if not isinstance(d, dict) or len(json.dumps(d)) > 6000:
                raise ValueError
        except Exception:
            return self.j({"ok": False, "error": "Ma'lumot noto'g'ri."})
        photo = ""
        ph = str(q.get("photo") or "")
        if ph:
            m = re.match(r"^data:image/jpeg;base64,([A-Za-z0-9+/=]+)$", ph)
            if not m:
                return self.j({"ok": False, "error": "Rasm JPG bo'lsin."})
            raw = base64.b64decode(m.group(1))
            if len(raw) > 3 * 1024 * 1024 or raw[:3] != b"\xff\xd8\xff":
                return self.j({"ok": False, "error": "Rasm noto'g'ri yoki juda katta."})
            os.makedirs(IMG, exist_ok=True)
            photo = secrets.token_hex(8) + ".jpg"
            with open(os.path.join(IMG, photo), "wb") as f:
                f.write(raw)
        key = str(q.get("key") or "")
        with lock:
            row = self.db.execute("SELECT id FROM inv WHERE key=?", (key,)).fetchone() if key else None
            if row:  # o'sha muallif o'zgartirsa, havola o'zgarmaydi
                i = row[0]
                self.db.execute("UPDATE inv SET data=?, photo=?, updated=? WHERE id=?", (json.dumps(d, ensure_ascii=False), photo, int(t), i))
            else:
                i = "".join(secrets.choice("abcdefghijkmnpqrstuvwxyz23456789") for _ in range(8))
                key = secrets.token_hex(16)
                self.db.execute("INSERT INTO inv VALUES(?,?,?,?,?,?)", (i, key, json.dumps(d, ensure_ascii=False), photo, int(t), int(t)))
            self.db.commit()
        self.j({"ok": True, "id": i, "key": key})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8090)
    a = ap.parse_args()
    db = sqlite3.connect(os.path.join(BASE, "taklifnomalar.db"), check_same_thread=False)
    db.execute("CREATE TABLE IF NOT EXISTS inv(id TEXT PRIMARY KEY, key TEXT, data TEXT, photo TEXT, created INTEGER, updated INTEGER)")
    H.db = db
    print("Ishlayapti: http://localhost:%d/" % a.port)
    ThreadingHTTPServer(("0.0.0.0", a.port), H).serve_forever()


if __name__ == "__main__":
    main()
