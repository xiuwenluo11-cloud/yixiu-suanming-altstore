from PIL import Image, ImageDraw, ImageFont
import os

OUT = "/workspace/yixiu-ui-kit/previews"
REF_HD_COMPASS = "/home/box/agent-data/agents/f2428f9f-3982-4843-9111-72812d8625b7/attachments/a3d8d72f55fd791eb947dd0fd32c02d1ebb104b88968d73411e9e800f8e0f790.png"
if not os.path.exists(REF_HD_COMPASS):
    REF_HD_COMPASS = "/workspace/yixiu-ui-kit/refs/compass-reference-user.jpg"

font_path = "/workspace/yixiu-ui-kit/fonts/NotoSerifSC-Variable.ttf"
font = ImageFont.truetype(font_path, 32)
TARGET_H = 1200
GAP = 32
HDR = 64

# Compare-01: 3-up (Reference HD Compass | A版 带立体铜边面板 | B版 无框木底金字)
im_ref = Image.open(REF_HD_COMPASS).convert("RGB")
rw0, rh0 = im_ref.size
im_ref = im_ref.crop((0, int(rh0 * 0.11), rw0, int(rh0 * 0.79)))
im_a = Image.open(f"{OUT}/01-luopan-A-panel.png").convert("RGB")
im_b = Image.open(f"{OUT}/01-luopan-B-noframe.png").convert("RGB")

def rsz(im):
    return im.resize((round(im.width * TARGET_H / im.height), TARGET_H), Image.LANCZOS)

im_ref, im_a, im_b = rsz(im_ref), rsz(im_a), rsz(im_b)
w_all = im_ref.width + im_a.width + im_b.width + GAP * 4
c1 = Image.new("RGB", (w_all, TARGET_H + HDR + GAP), (24, 16, 11))
d1 = ImageDraw.Draw(c1)
x = GAP
for im, lbl, col in [
    (im_ref, "参考原图 (罗盘)", (235, 206, 142)),
    (im_a, "A版 · 立体铜边面板", (240, 110, 80)),
    (im_b, "B版 · 无框木底金字", (240, 110, 80)),
]:
    c1.paste(im, (x, HDR))
    d1.text((x + im.width // 2, HDR // 2), lbl, fill=col, font=font, anchor="mm")
    x += im.width + GAP
c1.save(f"{OUT}/compare-01.png")
print("Saved compare-01.png", c1.size)

pairs = [
    ("compare-02.png", "/workspace/yixiu/yixiu-final-qiuqian.png", f"{OUT}/02-qiuqian.png", "参考稿 (求签)", "定稿预览 (02-qiuqian)"),
    ("compare-03.png", "/workspace/yixiu/yixiu-final-guanxiang-v3.png", f"{OUT}/03-guanxiang.png", "参考稿 (拍照观相)", "定稿预览 (03-guanxiang)"),
    ("compare-04.png", "/workspace/yixiu/yixiu-final-zhishiku-v2.png", f"{OUT}/04-zhishiku.png", "参考稿 (知识库)", "定稿预览 (04-zhishiku)"),
]
for out_name, ref_p, new_p, lbl_l, lbl_r in pairs:
    im_l = rsz(Image.open(ref_p).convert("RGB"))
    im_r = rsz(Image.open(new_p).convert("RGB"))
    canvas = Image.new("RGB", (im_l.width + im_r.width + GAP * 3, TARGET_H + HDR + GAP), (24, 16, 11))
    canvas.paste(im_l, (GAP, HDR))
    canvas.paste(im_r, (GAP * 2 + im_l.width, HDR))
    d = ImageDraw.Draw(canvas)
    d.text((GAP + im_l.width // 2, HDR // 2), lbl_l, fill=(235, 206, 142), font=font, anchor="mm")
    d.text((GAP * 2 + im_l.width + im_r.width // 2, HDR // 2), lbl_r, fill=(240, 110, 80), font=font, anchor="mm")
    canvas.save(os.path.join(OUT, out_name))
    print("Saved", out_name, canvas.size)

# 4-up overview (2004px wide)
imgs = [Image.open(f"{OUT}/{f}").convert("RGB") for f in ["01-luopan.png", "02-qiuqian.png", "03-guanxiang.png", "04-zhishiku.png"]]
labels = ["01 罗盘 (B版无框)", "02 求签", "03 拍照观相", "04 知识库"]
TW, TH, OGAP, OHDR = 466, 678, 28, 64
ov = Image.new("RGB", (TW * 4 + OGAP * 5, TH + OHDR + OGAP), (20, 13, 9))
od = ImageDraw.Draw(ov)
ov_font = ImageFont.truetype(font_path, 26)
for i, im in enumerate(imgs):
    x = OGAP + i * (TW + OGAP)
    ov.paste(im.resize((TW, TH), Image.LANCZOS), (x, OHDR))
    od.text((x + TW // 2, OHDR // 2), labels[i], fill=(241, 215, 154), font=ov_font, anchor="mm")
ov.save(f"{OUT}/00-overview.png")
print("Saved 00-overview.png", ov.size)
