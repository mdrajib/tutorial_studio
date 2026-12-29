"""Live view of record.js --phone / --hidden's hidden display, with the keyboard passed through during a pause.

The 1080x1920 take is taller than most screens, so Chrome runs on a display of its own and the owner
types secrets here. Keys go straight to that display with XTEST: nothing is stored, printed or logged,
and nothing is passed on outside a pause. Enter is held back so it can't submit a form early.
  viewer.py <display> <ffmpeg> <WxH>     stdin: "pause <message>" | "resume"; closes at end of input
"""
import ctypes
import subprocess
import sys
import threading

SHIFT = 0xFFE1
KEYS = {0xFF08, 0xFF09, 0xFF51, 0xFF53, 0xFFFF}  # Backspace, Tab, Left, Right, Delete


class Keys:
    def __init__(self, display):
        self.x = ctypes.CDLL("libX11.so.6")
        self.t = ctypes.CDLL("libXtst.so.6")
        self.x.XOpenDisplay.restype = ctypes.c_void_p
        self.x.XKeysymToKeycode.argtypes = [ctypes.c_void_p, ctypes.c_ulong]
        self.x.XKeycodeToKeysym.argtypes = [ctypes.c_void_p, ctypes.c_ubyte, ctypes.c_int]
        self.x.XKeycodeToKeysym.restype = ctypes.c_ulong
        self.x.XFlush.argtypes = [ctypes.c_void_p]
        self.t.XTestFakeKeyEvent.argtypes = [ctypes.c_void_p, ctypes.c_uint, ctypes.c_int, ctypes.c_ulong]
        self.d = self.x.XOpenDisplay(display.encode())
        if not self.d:
            raise SystemExit(f"cannot open display {display}")

    def send(self, sym):
        if not (0x20 <= sym <= 0x7E or sym in KEYS):
            return False
        code = self.x.XKeysymToKeycode(self.d, sym)
        if not code:
            return False
        shift = self.x.XKeysymToKeycode(self.d, SHIFT) if self.x.XKeycodeToKeysym(self.d, code, 0) != sym else 0
        for c, down in [(shift, 1), (code, 1), (code, 0), (shift, 0)]:
            if c:
                self.t.XTestFakeKeyEvent(self.d, c, down, 0)
        self.x.XFlush(self.d)
        return True


def main(display, ffmpeg, size):
    W, H = (450, 800) if size == "1080x1920" else (960, 540)
    import gi
    gi.require_version("Gtk", "4.0")
    gi.require_version("Gdk", "4.0")
    from gi.repository import Gdk, GLib, Gtk

    keys = Keys(display)
    state = {"paused": False}
    app = Gtk.Application()
    grab = subprocess.Popen([ffmpeg, "-v", "error", "-f", "x11grab", "-framerate", "10", "-draw_mouse", "0", "-video_size", size,
                             "-i", display, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)

    def activate(app):
        win = Gtk.ApplicationWindow(application=app, title="Phone recording" if W < H else "Wide recording", resizable=False)
        box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL)
        note = Gtk.Label(wrap=True, max_width_chars=44, margin_top=10, margin_bottom=10, margin_start=10, margin_end=10)
        view = Gtk.Picture()
        view.set_size_request(W, H)
        box.append(note)
        box.append(view)
        win.set_child(box)

        def say(text, bold=False):
            text = GLib.markup_escape_text(text)
            note.set_markup(f"<b>{text}</b>" if bold else text)

        say("Recording. Nothing to type yet.")
        ctl = Gtk.EventControllerKey(propagation_phase=Gtk.PropagationPhase.CAPTURE)
        ctl.connect("key-pressed", lambda _c, sym, _code, _mods: (state["paused"] and keys.send(sym)) or True)
        win.add_controller(ctl)

        def show(data):
            view.set_paintable(Gdk.MemoryTexture.new(W, H, Gdk.MemoryFormat.R8G8B8, GLib.Bytes.new(data), W * 3))

        def frames():
            while len(data := grab.stdout.read(W * H * 3)) == W * H * 3:
                GLib.idle_add(show, data)

        def command(line):
            state["paused"] = line.startswith("pause ")
            if state["paused"]:
                say(line[6:], True)
                win.present()
            else:
                say("Recording. Nothing to type.")

        def commands():
            for line in sys.stdin:
                GLib.idle_add(command, line.strip())
            GLib.idle_add(app.quit)

        threading.Thread(target=frames, daemon=True).start()
        threading.Thread(target=commands, daemon=True).start()
        win.present()

    app.connect("activate", activate)
    try:
        app.run([])
    finally:
        grab.kill()


if __name__ == "__main__":
    main(*sys.argv[1:4])
