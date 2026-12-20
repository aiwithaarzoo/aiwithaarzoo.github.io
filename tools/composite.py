# You (masked) over a new background, with the original clip's drifting smoke kept as a green-tinted screen layer.
# stdin: raw rgb24 frames WxH. argv: W H masks_dir background.jpg [single_frame_index]
import sys, os, numpy as np
from PIL import Image, ImageFilter
W, H, MD, BG = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4]
masks = sorted(f for f in os.listdir(MD) if f.endswith('.png'))
bg = np.asarray(Image.open(BG).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
ys = np.linspace(0, 1, H)[:, None]; xs = np.linspace(0, 1, W)[None, :]
def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)
# where smoke is allowed: fade out on the wet floor and in the top corners (studio lights)
smoke_zone = (1 - smooth(0.80, 0.92, ys)) * (1 - 0.8 * smooth(0.0, 0.14, 0.14 - ys) * np.maximum(smooth(0.8, 0.95, xs), smooth(0.2, 0.05, xs)))
MINT = np.array([0.55, 1.0, 0.75])
prev = None
n = W * H * 3
i = 0
out = sys.stdout.buffer
while True:
    b = sys.stdin.buffer.read(n)
    if len(b) < n: break
    src = np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.float32) / 255
    m = Image.open(os.path.join(MD, masks[min(i, len(masks) - 1)])).split()[-1].resize((W, H), Image.BICUBIC)
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
    if prev is not None: m = 0.65 * m + 0.35 * prev          # temporal smoothing against flicker
    prev = m
    a = smooth(0.30, 0.70, m)
    # drop the old stage floor that the mask picks up around the feet (shoes are dark, so they stay)
    mx, mn = src.max(2), src.min(2)
    lum0 = 0.2126 * src[..., 0] + 0.7152 * src[..., 1] + 0.0722 * src[..., 2]
    floor = smooth(0.28, 0.45, lum0) * (1 - smooth(0.25, 0.4, (mx - mn) / np.maximum(mx, 1e-3))) * smooth(0.84, 0.90, ys)
    a = a * (1 - floor)
    # remove leftover backdrop inside the outline (gaps between arms and waist):
    # estimate the local backdrop colour by normalised blur of the pixels outside the mask,
    # then drop mask pixels that match it and are neither black (outfit/hair) nor skin
    outside = 1 - smooth(0.05, 0.35, m)
    def nblur(x, r):
        return np.asarray(Image.fromarray(np.clip(x * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
    wsum = nblur(outside, 28) + 1e-3
    est = np.stack([nblur(src[..., c] * outside, 28) for c in range(3)], -1) / wsum[..., None]
    dist = np.sqrt(((src - est) ** 2).sum(-1))
    sat0 = (mx - mn) / np.maximum(mx, 1e-3)
    bglike = np.exp(-(dist / 0.075) ** 2)
    bglike *= smooth(0.07, 0.13, lum0)                                  # keep blacks
    bglike *= 1 - smooth(0.30, 0.42, sat0) * smooth(0.33, 0.45, lum0)   # keep skin
    # only below the shoulders, so hair is never touched (rows from this frame's outline height)
    rows = np.where(m.max(1) > 0.5)[0]
    if len(rows):
        y0, y1 = rows[0] / H, rows[-1] / H
        bglike *= smooth(y0 + 0.30 * (y1 - y0), y0 + 0.36 * (y1 - y0), ys)
    bglike = np.asarray(Image.fromarray((bglike * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255
    a = (a * (1 - bglike))[..., None]
    # smoke from the original background, tinted emerald, screened onto the new plate
    lum = (0.2126 * src[..., 0] + 0.7152 * src[..., 1] + 0.0722 * src[..., 2])
    smoke = np.clip((lum - 0.10) / 0.45, 0, 1) ** 1.2 * smoke_zone
    smoke_rgb = (smoke * 0.8)[..., None] * MINT
    plate = 1 - (1 - bg) * (1 - smoke_rgb)
    # green rim light on your edges (light from the emblem side)
    edge = np.clip(np.asarray(Image.fromarray((a[..., 0] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255 - a[..., 0] * 0.0, 0, 1)
    rim = np.clip(a[..., 0] - np.asarray(Image.fromarray((a[..., 0] * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5))).astype(np.float32) / 255, 0, 1)
    rim = np.asarray(Image.fromarray((rim * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32) / 255
    fg = src * np.array([0.96, 1.0, 0.97]) * 0.97 + (rim * 0.35)[..., None] * np.array([0.25, 0.9, 0.55])
    res = fg * a + plate * (1 - a)
    out.write((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes())
    i += 1
