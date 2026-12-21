"""Paint a First put or In the wild picture for a card, in the house style.

Usage:  OPENAI_API_KEY=... python3 tools/make-illustration.py <name> "<what the scene shows>"
Writes assets/illustrations/<name>.webp (768 x 512). Needs Pillow (pip install pillow).
Describe a scene, not a copy of a real photograph, and leave people out.
"""
import base64, io, json, os, sys, urllib.request
from PIL import Image

STYLE = ("Soft painterly illustration, gouache and watercolour texture, gentle brush strokes, muted palette of deep navy, "
         "warm cream and sand, with one small accent of signal orange. Calm, editorial, not cartoon, no text, no lettering, "
         "no logos, no people.")

name, scene = sys.argv[1], sys.argv[2]
body = json.dumps({"model": "gpt-image-2", "prompt": scene.rstrip(".") + ". " + STYLE, "size": "1536x1024", "n": 1}).encode()
req = urllib.request.Request("https://api.openai.com/v1/images/generations", data=body, headers={
    "Content-Type": "application/json", "Authorization": "Bearer " + os.environ.get("OPENAI_API_KEY", "")})
with urllib.request.urlopen(req, timeout=300) as r:
    data = json.load(r)["data"][0]["b64_json"]
img = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGB").resize((768, 512), Image.LANCZOS)
out = os.path.join(os.path.dirname(__file__), "..", "assets", "illustrations", name + ".webp")
os.makedirs(os.path.dirname(out), exist_ok=True)
img.save(out, quality=80)
print("wrote", os.path.normpath(out))
