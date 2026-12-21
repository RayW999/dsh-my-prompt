"""Generate assets/icon.png (512px) without external image dependencies."""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "icon.png"
SIZE = 1024


def lerp(a: float, b: float, t: float) -> int:
    return round(a + (b - a) * t)


def rounded_mask(size: int, radius: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    return mask


def gradient(size: int, start: tuple[int, int, int], end: tuple[int, int, int]) -> Image.Image:
    image = Image.new("RGB", (size, size))
    pixels = image.load()
    for y in range(size):
        ty = y / (size - 1)
        for x in range(size):
            t = (x / (size - 1) + ty) / 2
            pixels[x, y] = tuple(lerp(start[i], end[i], t) for i in range(3))
    return image


def star_points(cx: float, cy: float, outer: float, inner: float, points: int = 5) -> list[tuple[float, float]]:
    result = []
    for index in range(points * 2):
        angle = -math.pi / 2 + index * math.pi / points
        radius = outer if index % 2 == 0 else inner
        result.append((cx + math.cos(angle) * radius, cy + math.sin(angle) * radius))
    return result


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)

    background = gradient(SIZE, (72, 86, 238), (24, 184, 214)).convert("RGBA")
    overlay = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    overlay_draw.ellipse((650, -160, 1170, 360), fill=(255, 255, 255, 22))
    overlay_draw.ellipse((-220, 720, 310, 1250), fill=(255, 255, 255, 18))

    tile = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    tile.alpha_composite(background)
    tile.alpha_composite(overlay)

    # Soft white rings keep the tile from looking flat at small sizes.
    tile_draw = ImageDraw.Draw(tile)
    tile_draw.ellipse((684, 84, 892, 292), outline=(255, 255, 255, 55), width=18)
    tile_draw.ellipse((742, 142, 834, 234), outline=(255, 255, 255, 42), width=12)

    # Back card, tilted a few degrees.
    back = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    back_draw = ImageDraw.Draw(back)
    back_draw.rounded_rectangle((286, 194, 786, 792), radius=86, fill=(255, 255, 255, 104))
    back = back.rotate(7, resample=Image.Resampling.BICUBIC, center=(540, 500))
    tile.alpha_composite(back)

    # Shadow and main card.
    shadow = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle((232, 262, 720, 838), radius=92, fill=(14, 24, 79, 74))
    shadow = shadow.filter(ImageFilter.GaussianBlur(26))
    tile.alpha_composite(shadow)

    tile_draw = ImageDraw.Draw(tile)
    tile_draw.rounded_rectangle((220, 248, 708, 824), radius=92, fill=(255, 255, 255, 255))

    # Opening quotation mark on the card.
    font_path = Path(r"C:\Windows\Fonts\seguisb.ttf")
    if not font_path.exists():
        font_path = Path(r"C:\Windows\Fonts\segoeuib.ttf")
    quote_font = ImageFont.truetype(str(font_path), 206) if font_path.exists() else ImageFont.load_default()
    tile_draw.text((284, 276), "“", font=quote_font, fill=(68, 83, 224, 255))

    # Three lines of a prompt; rounded ends feel softer than plain rectangles.
    for x2, y, width in ((568, 566, 286), (612, 654, 302), (530, 742, 214)):
        tile_draw.rounded_rectangle((316, y, 316 + width, y + 32), radius=16, fill=(75, 91, 222, 255))

    # A favorite star near the corner.
    tile_draw.polygon(star_points(714, 310, 86, 39), fill=(255, 209, 102, 255))
    tile_draw.polygon(star_points(714, 310, 44, 20), fill=(255, 232, 166, 255))

    tile.putalpha(rounded_mask(SIZE, 228))
    tile = tile.resize((512, 512), Image.Resampling.LANCZOS)
    tile.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    from PIL import ImageFilter

    main()
