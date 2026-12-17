"""Writes the app icons, splash screens and notification icon of the iOS and Android projects
from the source images in this folder. Run from the repository root: python3 assets/generate.py

Every target image keeps the size the Capacitor templates gave it; only the pixels change.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'assets'
RES = ROOT / 'android/app/src/main/res'
XCASSETS = ROOT / 'ios/App/App/Assets.xcassets'
BACKGROUND = '#E4553F'

icon = Image.open(ASSETS / 'icon-only.png').convert('RGB')
foreground = Image.open(ASSETS / 'icon-foreground.png').convert('RGBA')
splashes = {
    'light': Image.open(ASSETS / 'splash.png').convert('RGB'),
    'dark': Image.open(ASSETS / 'splash-dark.png').convert('RGB'),
}


def cover(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    """Scale to fill `size` and crop the middle, like an aspect-fill image view."""
    scale = max(size[0] / image.width, size[1] / image.height)
    scaled = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
    left, top = (scaled.width - size[0]) // 2, (scaled.height - size[1]) // 2
    return scaled.crop((left, top, left + size[0], top + size[1]))


def save(image: Image.Image, path: Path):
    image.save(path, optimize=True)
    print(path.relative_to(ROOT), image.size)


# iOS: one 1024 px icon without transparency, and the launch image in light and dark.
save(icon, XCASSETS / 'AppIcon.appiconset/AppIcon-512@2x.png')
splash_set = XCASSETS / 'Splash.imageset'
images = []
for appearance, image in splashes.items():
    for scale in ('1x', '2x', '3x'):
        name = f'splash-2732x2732-{appearance}-{scale}.png'
        save(image, splash_set / name)
        entry = {'idiom': 'universal', 'filename': name, 'scale': scale}
        if appearance == 'dark':
            entry['appearances'] = [{'appearance': 'luminosity', 'value': 'dark'}]
        images.append(entry)
for old in ('splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'):
    (splash_set / old).unlink(missing_ok=True)
(splash_set / 'Contents.json').write_text(json.dumps({'images': images, 'info': {'version': 1, 'author': 'xcode'}}, indent=2) + '\n')

# Android: legacy square and round icons, the adaptive icon's foreground and background,
# and the splash images of every density and orientation (Android 12+ shows the icon instead).
for path in sorted(RES.glob('mipmap-*/ic_launcher*.png')):
    size = Image.open(path).size
    if path.name == 'ic_launcher_foreground.png':
        save(foreground.resize(size, Image.LANCZOS), path)
    elif path.name == 'ic_launcher_round.png':
        round_icon = icon.resize(size, Image.LANCZOS).convert('RGBA')
        mask = Image.new('L', (size[0] * 4, size[1] * 4), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, mask.width - 1, mask.height - 1), fill=255)
        round_icon.putalpha(mask.resize(size, Image.LANCZOS))
        save(round_icon, path)
    else:
        save(icon.resize(size, Image.LANCZOS), path)
(RES / 'values/ic_launcher_background.xml').write_text(
    f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{BACKGROUND}</color>\n</resources>\n')
for path in sorted(RES.glob('drawable*/splash.png')):
    if 'night' in path.parent.name:
        continue  # written below, from the light image's folder
    size = Image.open(path).size
    save(cover(splashes['light'], size), path)
    # Android's qualifier order puts night mode after the orientation and before the density.
    parts = path.parent.name.split('-')
    parts.insert(len(parts) - 1 if parts[-1].endswith('dpi') else len(parts), 'night')
    night = path.parent.parent / '-'.join(parts) / 'splash.png'
    night.parent.mkdir(exist_ok=True)
    save(cover(splashes['dark'], size), night)

# Android notification icon: Murmi's head as a white silhouette (the system tints it), with the
# dark eyes, nose and mouth cut out so the face stays recognisable at 24 dp.
from PIL import ImageChops, ImageFilter
alpha = foreground.getchannel('A').point(lambda a: 255 if a > 128 else 0)
inside = alpha.filter(ImageFilter.MinFilter(41))
dark = foreground.convert('L').point(lambda v: 255 if v < 95 else 0)
holes = ImageChops.multiply(inside, dark).filter(ImageFilter.MaxFilter(9))
cut = ImageChops.subtract(alpha, holes)
box = cut.getbbox()
silhouette = cut.crop(box)
for density, px in {'mdpi': 24, 'hdpi': 36, 'xhdpi': 48, 'xxhdpi': 72, 'xxxhdpi': 96}.items():
    inner = round(px * 22 / 24)
    scale = inner / max(silhouette.size)
    shape = silhouette.resize((max(1, round(silhouette.width * scale)), max(1, round(silhouette.height * scale))), Image.LANCZOS)
    out = Image.new('RGBA', (px, px), (255, 255, 255, 0))
    white = Image.new('RGBA', shape.size, (255, 255, 255, 255))
    white.putalpha(shape.point(lambda a: 255 if a > 128 else 0))
    out.paste(white, ((px - shape.width) // 2, (px - shape.height) // 2), white)
    folder = RES / f'drawable-{density}'
    folder.mkdir(exist_ok=True)
    save(out, folder / 'ic_stat_hoi.png')
