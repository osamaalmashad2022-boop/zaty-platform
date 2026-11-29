import os
from typing import Optional
from PIL import Image, ImageDraw, ImageFont

def draw_overlay(base: Image.Image, draw_fn) -> Image.Image:
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    draw_fn(odraw)
    return Image.alpha_composite(base, overlay)

def draw_filled_face(base: Image.Image, poly_pts, fill_color, outline_color, detail_fn=None) -> Image.Image:
    """Composite a solid face first so translucent details and outlines blend over it cleanly."""
    base = draw_overlay(base, lambda odraw: odraw.polygon(poly_pts, fill=fill_color))
    if detail_fn is not None:
        base = draw_overlay(base, detail_fn)
    if outline_color is not None:
        base = draw_overlay(base, lambda odraw: odraw.polygon(poly_pts, outline=outline_color))
    return base

def load_font(size: int, font_path: Optional[str] = None) -> ImageFont.FreeTypeFont:
    candidate_paths = [
        font_path,
        os.environ.get("ARABIC_FONT_PATH"),
        os.environ.get("ZATY_ARABIC_FONT"),
        "C:/Windows/Fonts/tahoma.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf",
        "/System/Library/Fonts/GeezaPro.ttc",
    ]
    checked = []
    for p in candidate_paths:
        if p:
            checked.append(p)
            if os.path.exists(p):
                try:
                    return ImageFont.truetype(p, size)
                except OSError:
                    continue
    raise FileNotFoundError(
        f"No scalable font found for requested size {size}. Checked: {checked}. "
        "Pass font_path or set ARABIC_FONT_PATH / ZATY_ARABIC_FONT."
    )

def render_og_png(font_path: str = None):
    width, height = 1200, 630
    img = Image.new("RGBA", (width, height), (3, 38, 31, 255))
    draw = ImageDraw.Draw(img)

    # 1. Background vertical subtle gradient
    for y in range(height):
        ratio = y / height
        r = int(3 + (8 - 3) * ratio)
        g = int(38 + (26 - 38) * ratio)
        b = int(31 + (23 - 31) * ratio)
        draw.line([(0, y), (width, y)], fill=(r, g, b, 255))

    # Ambient radial green glow in center via alpha overlay
    cx, cy = 600, 315
    def draw_glow(odraw):
        for r in range(450, 0, -10):
            alpha = int(30 * (1 - r / 450))
            odraw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(0, 210, 178, alpha))
    img = draw_overlay(img, draw_glow)

    # 2. Central Glassmorphism Card
    card_x0, card_y0 = 250, 55
    card_x1, card_y1 = 950, 575
    def draw_card(odraw):
        odraw.rounded_rectangle([card_x0, card_y0, card_x1, card_y1], radius=28, fill=(6, 47, 39, 230), outline=(0, 229, 192, 100), width=2)
    img = draw_overlay(img, draw_card)

    # 3. Draw Isometric Prism Emblem in center
    ecx, ecy = 600, 185
    r = 65

    # Prism vertices
    top = (ecx, ecy - r)
    top_r = (ecx + int(r * 0.866), ecy - int(r * 0.5))
    bot_r = (ecx + int(r * 0.866), ecy + int(r * 0.5))
    bot = (ecx, ecy + r)
    bot_l = (ecx - int(r * 0.866), ecy + int(r * 0.5))
    top_l = (ecx - int(r * 0.866), ecy - int(r * 0.5))
    center = (ecx, ecy)

    # Ambient halo behind prism
    def draw_halo(odraw):
        odraw.ellipse([ecx - 85, ecy - 85, ecx + 85, ecy + 85], fill=(0, 210, 178, 35))
    img = draw_overlay(img, draw_halo)

    # Re-obtain draw after compositing
    draw = ImageDraw.Draw(img)

    # Left Face (Deep Code Navy / Emerald)
    def draw_left_details(odraw):
        odraw.line([(ecx - 36, ecy + 5), (ecx - 22, ecy + 16), (ecx - 36, ecy + 27)], fill=(0, 229, 192, 255), width=4)
    img = draw_filled_face(img, [center, bot, bot_l, top_l], (0, 77, 63, 255), (0, 229, 192, 150), draw_left_details)

    # Right Face (Royal Emerald)
    def draw_right_details(odraw):
        odraw.line([(ecx + 18, ecy + 5), (ecx + 40, ecy - 8)], fill=(255, 255, 255, 70), width=2)
        odraw.line([(ecx + 18, ecy + 22), (ecx + 40, ecy + 9)], fill=(255, 255, 255, 70), width=2)
        odraw.line([(ecx + 18, ecy + 39), (ecx + 40, ecy + 26)], fill=(255, 255, 255, 70), width=2)
    img = draw_filled_face(img, [center, top_r, bot_r, bot], (0, 110, 90, 255), (0, 229, 192, 150), draw_right_details)

    # Top Face (Electric Mint to Cyan)
    def draw_top_details(odraw):
        odraw.line([top, center], fill=(255, 255, 255, 140), width=2)
        odraw.line([bot_l, center], fill=(255, 255, 255, 140), width=2)
        odraw.line([top_r, center], fill=(255, 255, 255, 140), width=2)
        odraw.line([center, bot], fill=(255, 255, 255, 140), width=2)
    img = draw_filled_face(img, [top, top_r, center, top_l], (0, 210, 178, 255), (255, 255, 255, 200), draw_top_details)

    # Floating AI Spark ✦ at (ecx, top_y - 8)
    sx, sy = ecx, top[1] - 8
    def draw_spark_glow(odraw):
        odraw.ellipse([sx - 24, sy - 24, sx + 24, sy + 24], fill=(255, 122, 89, 70))
    img = draw_overlay(img, draw_spark_glow)

    draw = ImageDraw.Draw(img)
    star_r = 18
    star_inner = 4
    pts = [
        (sx, sy - star_r),
        (sx + star_inner, sy - star_inner),
        (sx + star_r, sy),
        (sx + star_inner, sy + star_inner),
        (sx, sy + star_r),
        (sx - star_inner, sy + star_inner),
        (sx - star_r, sy),
        (sx - star_inner, sy - star_inner)
    ]
    draw.polygon(pts, fill=(255, 209, 59, 255))
    draw.ellipse([sx - 4, sy - 4, sx + 4, sy + 4], fill=(255, 255, 255, 255))

    # 4. Text typography
    font_large = load_font(52, font_path)
    font_mid = load_font(24, font_path)
    font_small = load_font(17, font_path)
    font_badge = load_font(15, font_path)

    # Title: ذاتي · Zaty
    title_text = "ذاتي · Zaty"
    bbox = draw.textbbox((0, 0), title_text, font=font_large)
    tw = bbox[2] - bbox[0]
    draw.text((600 - tw // 2, 290), title_text, fill=(255, 255, 255, 255), font=font_large)

    # Subtitle 1: منصة التعلّم الذاتي التفاعلي
    sub1 = "منصة التعلّم الذاتي التفاعلي"
    bbox = draw.textbbox((0, 0), sub1, font=font_mid)
    tw = bbox[2] - bbox[0]
    draw.text((600 - tw // 2, 365), sub1, fill=(52, 245, 215, 255), font=font_mid)

    # Subtitle 2: الشهادة الإعدادية · بايثون، ذكاء اصطناعي وأمن سيبراني
    sub2 = "الشهادة الإعدادية · بايثون، ذكاء اصطناعي وأمن سيبراني"
    bbox = draw.textbbox((0, 0), sub2, font=font_small)
    tw = bbox[2] - bbox[0]
    draw.text((600 - tw // 2, 412), sub2, fill=(209, 234, 229, 255), font=font_small)

    # 5. Three Badges
    badges = [
        ("بدون إنترنت", 330),
        ("تشغيل بايثون", 520),
        ("مجاني بالكامل", 710)
    ]
    def draw_badges(odraw):
        for btext, bx in badges:
            bw, bh = 160, 42
            by = 465
            odraw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=10, fill=(14, 66, 56, 255), outline=(0, 210, 178, 200), width=1)
    img = draw_overlay(img, draw_badges)

    draw = ImageDraw.Draw(img)
    for btext, bx in badges:
        bw, bh = 160, 42
        by = 465
        bbox = draw.textbbox((0, 0), btext, font=font_badge)
        btw = bbox[2] - bbox[0]
        draw.text((bx + (bw - btw) // 2, by + 10), btext, fill=(0, 229, 192, 255), font=font_badge)

    # Convert to RGB & Save
    rgb_img = img.convert("RGB")
    rgb_img.save("public/og-image.png", "PNG", optimize=True)
    print("public/og-image.png generated successfully with PIL!")

    # 6. Also generate public/brand/zaty-icon-512.png (512x512 squircle)
    icon_img = Image.new("RGBA", (512, 512), (0, 0, 0, 0))

    # Squircle background
    def draw_icon_bg(odraw):
        odraw.rounded_rectangle([0, 0, 512, 512], radius=116, fill=(0, 110, 90, 255), outline=(0, 229, 192, 180), width=4)
    icon_img = draw_overlay(icon_img, draw_icon_bg)

    # Inner gradient feel (highlight loop)
    def draw_icon_glow(odraw):
        for ir in range(220, 0, -10):
            ialpha = int(25 * (1 - ir / 220))
            odraw.ellipse([256 - ir, 256 - ir, 256 + ir, 256 + ir], fill=(0, 229, 192, ialpha))
    icon_img = draw_overlay(icon_img, draw_icon_glow)

    # Prism in center of 512
    icx, icy = 256, 270
    ir = 110
    itop = (icx, icy - ir)
    itop_r = (icx + int(ir * 0.866), icy - int(ir * 0.5))
    ibot_r = (icx + int(ir * 0.866), icy + int(ir * 0.5))
    ibot = (icx, icy + ir)
    ibot_l = (icx - int(ir * 0.866), icy + int(ir * 0.5))
    itop_l = (icx - int(ir * 0.866), icy - int(ir * 0.5))
    icenter = (icx, icy)

    def draw_icon_left_details(odraw):
        odraw.line([(icx - 60, icy + 8), (icx - 36, icy + 26), (icx - 60, icy + 44)], fill=(0, 229, 192, 255), width=6)

    def draw_icon_right_details(odraw):
        odraw.line([(icx + 30, icy + 10), (icx + 65, icy - 10)], fill=(255, 255, 255, 80), width=3)
        odraw.line([(icx + 30, icy + 38), (icx + 65, icy + 18)], fill=(255, 255, 255, 80), width=3)

    def draw_icon_top_details(odraw):
        odraw.line([itop, icenter], fill=(255, 255, 255, 180), width=3)
        odraw.line([ibot_l, icenter], fill=(255, 255, 255, 180), width=3)
        odraw.line([itop_r, icenter], fill=(255, 255, 255, 180), width=3)
        odraw.line([icenter, ibot], fill=(255, 255, 255, 180), width=3)

    icon_img = draw_filled_face(icon_img, [icenter, ibot, ibot_l, itop_l], (0, 77, 63, 255), (0, 229, 192, 160), draw_icon_left_details)
    icon_img = draw_filled_face(icon_img, [icenter, itop_r, ibot_r, ibot], (0, 110, 90, 255), (0, 229, 192, 160), draw_icon_right_details)
    icon_img = draw_filled_face(icon_img, [itop, itop_r, icenter, itop_l], (0, 210, 178, 255), (255, 255, 255, 220), draw_icon_top_details)

    # Floating AI Spark
    isx, isy = icx, itop[1] - 14
    def draw_icon_spark(odraw):
        odraw.ellipse([isx - 36, isy - 36, isx + 36, isy + 36], fill=(255, 122, 89, 80))
    icon_img = draw_overlay(icon_img, draw_icon_spark)

    idraw = ImageDraw.Draw(icon_img)
    istar_r = 28
    istar_inner = 6
    ipts = [
        (isx, isy - istar_r),
        (isx + istar_inner, isy - istar_inner),
        (isx + istar_r, isy),
        (isx + istar_inner, isy + istar_inner),
        (isx, isy + istar_r),
        (isx - istar_inner, isy + istar_inner),
        (isx - istar_r, isy),
        (isx - istar_inner, isy - istar_inner)
    ]
    idraw.polygon(ipts, fill=(255, 209, 59, 255))
    idraw.ellipse([isx - 6, isy - 6, isx + 6, isy + 6], fill=(255, 255, 255, 255))

    icon_img.save("public/brand/zaty-icon-512.png", "PNG", optimize=True)
    print("public/brand/zaty-icon-512.png generated successfully with PIL!")

if __name__ == "__main__":
    render_og_png()
