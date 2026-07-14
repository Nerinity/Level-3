# Regenerates app-icon-1024.png. Needs a local Oswald TTF (not included — the
# app itself only ships the woff2, which Pillow can't read). Grab one from
# https://github.com/google/fonts/raw/main/ofl/oswald/Oswald%5Bwght%5D.ttf
# and point the ImageFont.truetype() calls below at it, then re-run:
#   npx tauri icon assets-source/app-icon-1024.png
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SIZE = 1024
img = Image.new("RGB", (SIZE, SIZE), (8, 9, 11))
draw = ImageDraw.Draw(img)

# Subtle radial-ish vignette via concentric rectangles is overkill; do a soft
# gradient from graphite center to near-black edge using an ellipse blur.
glow = Image.new("L", (SIZE, SIZE), 0)
gdraw = ImageDraw.Draw(glow)
gdraw.ellipse([SIZE * 0.1, SIZE * 0.18, SIZE * 0.9, SIZE * 0.85], fill=60)
glow = glow.filter(ImageFilter.GaussianBlur(180))
graphite = Image.new("RGB", (SIZE, SIZE), (26, 29, 34))
img = Image.composite(graphite, img, glow)
draw = ImageDraw.Draw(img)

# Hairline border frame, inset
inset = 56
draw.rectangle(
    [inset, inset, SIZE - inset, SIZE - inset],
    outline=(120, 126, 135, 255),
    width=4,
)

# Small protocol-style label above the title
font_small = ImageFont.truetype("/tmp/Oswald.ttf", 46)
label = "L E V E L"
bbox2 = draw.textbbox((0, 0), label, font=font_small)
lw, lh = bbox2[2] - bbox2[0], bbox2[3] - bbox2[1]
label_y = SIZE * 0.30
draw.text(((SIZE - lw) / 2 - bbox2[0], label_y), label, font=font_small, fill=(140, 146, 156, 255))

# Title "III"
font_big = ImageFont.truetype("/tmp/Oswald.ttf", 380)
text = "III"
bbox = draw.textbbox((0, 0), text, font=font_big)
tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
tx = (SIZE - tw) / 2 - bbox[0]
ty = label_y + lh + 70 - bbox[1]

# soft cyan glow behind text
glow_layer = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
gdraw2 = ImageDraw.Draw(glow_layer)
gdraw2.text((tx, ty), text, font=font_big, fill=(127, 184, 196, 140))
glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(22))
img = img.convert("RGBA")
img = Image.alpha_composite(img, glow_layer)
draw = ImageDraw.Draw(img)

draw.text((tx, ty), text, font=font_big, fill=(242, 243, 245, 255))

img.convert("RGB").save("/tmp/level3-icon-1024.png")
print("done")
