#!/usr/bin/env python3
"""Convert one or more JPG/PNG images to optimized WebP format.

Usage:
    python3 scripts/convert_to_webp.py path/to/photo.jpg
    python3 scripts/convert_to_webp.py path/to/photo.jpg -o assets/profile.webp --max-width 800 --quality 84
"""

from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image, ImageOps


def convert_image(src: Path, dest: Path, max_width: int | None, quality: int) -> tuple[int, int, tuple[int, int]]:
    if not src.exists():
        raise FileNotFoundError(f"Source image not found: {src}")

    original_bytes = src.stat().st_size
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img)
        if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
            img = img.convert("RGBA")
        else:
            img = img.convert("RGB")

        if max_width and img.width > max_width:
            ratio = max_width / img.width
            new_size = (max_width, max(1, round(img.height * ratio)))
            img = img.resize(new_size, Image.Resampling.LANCZOS)

        dest.parent.mkdir(parents=True, exist_ok=True)
        img.save(dest, format="WEBP", quality=quality, method=6)
        size = img.size

    new_bytes = dest.stat().st_size
    return original_bytes, new_bytes, size


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert photos to optimized WebP.")
    parser.add_argument("input", type=Path, help="Input image path (.jpg, .jpeg, .png)")
    parser.add_argument("-o", "--output", type=Path, help="Output .webp path (default: assets/<name>.webp)")
    parser.add_argument("--max-width", type=int, default=1200, help="Resize if wider than this (default: 1200)")
    parser.add_argument("--quality", type=int, default=82, help="WebP quality 1-100 (default: 82)")
    args = parser.parse_args()

    dest = args.output or (Path("assets") / f"{args.input.stem}.webp")
    orig, new, (w, h) = convert_image(args.input, dest, args.max_width, args.quality)
    savings = ((orig - new) / orig * 100) if orig else 0.0
    print(f"{args.input.name} -> {dest} ({w}x{h}) | {orig/1024:.1f} KB -> {new/1024:.1f} KB ({savings:.1f}% smaller)")


if __name__ == "__main__":
    main()
