# يولّد أيقونات التطبيق (ميزان العدالة) بأحجام PWA + مصادر capacitor-assets
from PIL import Image, ImageDraw
import os
os.makedirs('build/icons', exist_ok=True)
AMB1, AMB2, W = (245, 158, 11), (180, 83, 9), (255, 255, 255)
def scales(d, S, ox=0, oy=0, col=W):
    u = S / 1024; P = lambda x, y: (ox + x * u, oy + y * u); lw = max(2, int(26 * u))
    d.line([P(512, 250), P(512, 790)], col, lw)                      # العمود
    d.rounded_rectangle([*P(330, 790), *P(694, 840)], int(20 * u), col)  # القاعدة
    d.line([P(240, 330), P(784, 330)], col, lw)                      # العارضة
    d.ellipse([*P(480, 205), *P(544, 269)], fill=col)
    for cx in (270, 754):                                            # الكفتان
        d.line([P(cx, 330), P(cx - 110, 560)], col, int(lw * .6)); d.line([P(cx, 330), P(cx + 110, 560)], col, int(lw * .6))
        d.pieslice([*P(cx - 150, 440), *P(cx + 150, 680)], 0, 180, fill=col)
def bg(S):
    im = Image.new('RGB', (S, S)); px = im.load()
    for y in range(S):
        for x in range(S):
            t = (x + y) / (2 * S); px[x, y] = tuple(int(AMB1[i] + (AMB2[i] - AMB1[i]) * t) for i in range(3))
    return im
def icon(S, pad=0.0, rounded=True):
    im = bg(S).convert('RGBA'); d = ImageDraw.Draw(im); k = 1 - 2 * pad
    scales(d, int(S * k), S * pad, S * pad)
    if rounded:
        m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, S, S], int(S * .22), fill=255); im.putalpha(m)
    return im
icon(1024).save('build/icon.png'); icon(1024).save('build/icon-only.png')
icon(1024, 0, False).save('build/icon-background.png')
fg = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); scales(ImageDraw.Draw(fg), int(1024 * .62), 1024 * .19, 1024 * .19); fg.save('build/icon-foreground.png')
bg(1024).crop((0, 0, 1024, 1024)).save('build/icon-background.png')
for s in (192, 512): icon(s).save(f'build/icons/icon-{s}.png')
icon(512, 0.14, False).save('build/icons/icon-maskable-512.png')
for name, col in (('splash', (255, 251, 235)), ('splash-dark', (30, 27, 20))):
    sp = Image.new('RGB', (2732, 2732), col); sp.paste(icon(900), (916, 916), icon(900)); sp.save(f'build/{name}.png')
print('icons ok')
