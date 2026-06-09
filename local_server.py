from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import sys


ROOT = Path(__file__).resolve().parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
HOST = sys.argv[2] if len(sys.argv) > 2 else "127.0.0.1"
LOG = ROOT / ".local_server.log"
PID = ROOT / ".local_server.pid"


class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        with LOG.open("a", encoding="utf-8") as fp:
            fp.write("%s - %s\n" % (self.address_string(), format % args))


def main():
    os.chdir(ROOT)
    PID.write_text(str(os.getpid()), encoding="utf-8")
    with LOG.open("a", encoding="utf-8") as fp:
        fp.write(f"Serving {ROOT} at http://{HOST}:{PORT}/index.html\n")
    server = ThreadingHTTPServer((HOST, PORT), QuietHandler)
    server.serve_forever()


if __name__ == "__main__":
    main()
