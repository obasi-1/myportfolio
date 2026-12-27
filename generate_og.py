import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

# Render at 2x resolution for crisp anti-aliased edges, then downsample to 1200x630
SCALE = 2
W, H = 1200 * SCALE, 630 * SCALE

# Colors matching your dark theme & reference share card
BG_COLOR = (11, 14, 20)        # #0b0e14
BLUE_ACCENT = (91, 155, 255)   # #5b9bff
BLUE_BORDER = (68, 126, 232)   # #447ee8 (understated crisp blue)
WHITE = (255, 255, 255)
MUTED = (207, 214, 226)        # #cfd6e2 (brighter for mobile readability)

PUBLIC_DIR = Path("frontend/public")
cutout_path = PUBLIC_DIR / "profile-cutout.png"
portrait_path = cutout_path if cutout_path.exists() else PUBLIC_DIR / "profile.jpg"
output_path = PUBLIC_DIR / "og-image.png"


def load_font(candidates, size):
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_tracked_text(draw, xy, text, font, fill, tracking=0.0):
    x, y = xy
    for i, ch in enumerate(text):
        offset_x = draw.textlength(text[:i], font=font) + i * tracking if i > 0 else 0
        draw.text((x + offset_x, y), ch, font=font, fill=fill)


# Uses Inter / Plus Jakarta Sans automatically if dropped in your project root
BOLD_FONTS = [
    "Inter-Bold.ttf",
    "Inter_24pt-Bold.ttf",
    "PlusJakartaSans-Bold.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]
REG_FONTS = [
    "Inter-Regular.ttf",
    "Inter_24pt-Regular.ttf",
    "PlusJakartaSans-Regular.ttf",
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]

font_name = load_font(BOLD_FONTS, 23 * SCALE)
font_hero = load_font(BOLD_FONTS, 56 * SCALE)
font_body = load_font(REG_FONTS, 22 * SCALE)
font_url = load_font(BOLD_FONTS, 19 * SCALE)


def make_scallop_mask(size, cx, cy, ring_r, lobe_r, center_r):
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((cx - center_r, cy - center_r, cx + center_r, cy + center_r), fill=255)
    for i in range(8):
        angle = math.radians(i * 45)
        lx = cx + ring_r * math.cos(angle)
        ly = cy + ring_r * math.sin(angle)
        draw.ellipse((lx - lobe_r, ly - lobe_r, lx + lobe_r, ly + lobe_r), fill=255)
    return mask


canvas = Image.new("RGBA", (W, H), (*BG_COLOR, 255))

# Subtle ambient glow (dialed back to stay clean and minimal)
cx, cy = 918 * SCALE, 315 * SCALE
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow)
gr = 225 * SCALE
glow_draw.ellipse((cx - gr, cy - gr, cx + gr, cy + gr), fill=(37, 99, 235, 22))
glow = glow.filter(ImageFilter.GaussianBlur(radius=36 * SCALE))
canvas = Image.alpha_composite(canvas, glow)

# Slightly smaller 8-lobe scallop with thinner border & balanced edge padding
s = 2.26 * SCALE
ring_r = 52.44 * s
lobe_r = 40.0 * s
center_r = 56.0 * s
border_w = 2.4 * SCALE

outer_mask = make_scallop_mask((W, H), cx, cy, ring_r, lobe_r + border_w, center_r)
inner_mask = make_scallop_mask((W, H), cx, cy, ring_r, lobe_r, center_r)

# 1. Outer thin blue scallop border
border_layer = Image.new("RGBA", (W, H), (*BLUE_BORDER, 255))
canvas.paste(border_layer, (0, 0), outer_mask)

# 2. Inner dark studio backdrop (visible behind a transparent profile-cutout.png)
backdrop = Image.new("RGBA", (W, H), (11, 16, 26, 255))
inner_glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ig_draw = ImageDraw.Draw(inner_glow)
ir = 140 * SCALE
ig_draw.ellipse((cx - ir, cy - 30 * SCALE - ir, cx + ir, cy - 30 * SCALE + ir), fill=(26, 48, 82, 130))
inner_glow = inner_glow.filter(ImageFilter.GaussianBlur(radius=34 * SCALE))
backdrop = Image.alpha_composite(backdrop, inner_glow)

# 3. Tighter portrait crop filling the scallop nicely, then clip
box_r = int(ring_r + lobe_r)
box_size = box_r * 2
portrait = Image.open(portrait_path).convert("RGBA")
pw, ph = portrait.size
crop_size = int(min(pw, ph) * 0.66)
crop_left = (pw - crop_size) // 2
crop_top = min(max(0, int(ph * 0.06)), ph - crop_size)
portrait = portrait.crop((crop_left, crop_top, crop_left + crop_size, crop_top + crop_size))
portrait = portrait.resize((box_size, box_size), Image.Resampling.LANCZOS)

portrait_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
portrait_layer.paste(portrait, (cx - box_r, cy - box_r), portrait)
backdrop = Image.alpha_composite(backdrop, portrait_layer)

# Subtle dark vignette along the bottom edge inside the scallop
vignette = Image.new("RGBA", (W, H), (0, 0, 0, 0))
v_draw = ImageDraw.Draw(vignette)
v_start = cy + int(box_r * 0.48)
v_end = cy + box_r
for y in range(v_start, v_end):
    t = (y - v_start) / max(1, (v_end - v_start))
    alpha = int((t ** 1.6) * 115)
    v_draw.line((cx - box_r, y, cx + box_r, y), fill=(*BG_COLOR, alpha))
backdrop = Image.alpha_composite(backdrop, vignette)

canvas.paste(backdrop, (0, 0), inner_mask)

# 4. Left-side typography (tighter display tracking & crisp hierarchy)
draw = ImageDraw.Draw(canvas)
x = 76 * SCALE

draw_tracked_text(draw, (x, 88 * SCALE), "Obasi-sam Otei", font_name, WHITE, tracking=-0.4 * SCALE)
draw_tracked_text(draw, (x, 158 * SCALE), "Backend engineer.", font_hero, WHITE, tracking=-1.6 * SCALE)
draw_tracked_text(draw, (x, 224 * SCALE), "Built to hold up", font_hero, BLUE_ACCENT, tracking=-1.6 * SCALE)
draw_tracked_text(draw, (x, 290 * SCALE), "under pressure.", font_hero, BLUE_ACCENT, tracking=-1.6 * SCALE)

rule_y = 378 * SCALE
draw.rounded_rectangle(
    (x, rule_y, x + 60 * SCALE, rule_y + 4 * SCALE),
    radius=2 * SCALE,
    fill=BLUE_BORDER,
)

draw_tracked_text(draw, (x, 410 * SCALE), "Python, Django, and PostgreSQL—owned", font_body, MUTED, tracking=-0.25 * SCALE)
draw_tracked_text(draw, (x, 442 * SCALE), "from schema to deployment.", font_body, MUTED, tracking=-0.25 * SCALE)
draw_tracked_text(draw, (x, 510 * SCALE), "oteiobasisam.me", font_url, BLUE_ACCENT, tracking=-0.2 * SCALE)

final_img = canvas.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
final_img.save(output_path, "PNG", optimize=True)
print(f"Saved {output_path} using {portrait_path} ({output_path.stat().st_size // 1024} KB)")