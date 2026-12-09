"""Local preview server for Behind the Feed.

Usage:  python3 serve.py          -> http://127.0.0.1:8123
        python3 serve.py 9000     -> another port

Same as `python3 -m http.server`, but tells the browser not to cache,
so CSS/JS edits show up on a normal reload.
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8123
ROOT = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHandler) as httpd:
        print(f"Behind the Feed: http://127.0.0.1:{PORT}  (Ctrl+C to stop)")
        httpd.serve_forever()
