"""Original artwork for Session TOC. All UI shown here is an illustrative mockup."""
from pathlib import Path
from math import sin, cos, pi
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets"
OUT.mkdir(exist_ok=True)
F = Path(r"C:\Windows\Fonts")

def font(size, bold=False, latin=False):
    name = ("segoeuib.ttf" if bold else "segoeui.ttf") if latin else ("msyhbd.ttc" if bold else "msyh.ttc")
    return ImageFont.truetype(str(F / name), size)

def gradient(w, h, c1, c2, dx=1, dy=.45):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    t = np.clip((x / w * dx + y / h * dy) / (dx + dy), 0, 1)[..., None]
    arr = (np.array(c1, dtype=np.float32) * (1 - t) + np.array(c2, dtype=np.float32) * t).astype("uint8")
    return Image.fromarray(arr, "RGB").convert("RGBA")

def glow(img, cx, cy, radius, color, blur):
    layer = Image.new("RGBA", img.size)
    d = ImageDraw.Draw(layer)
    d.ellipse((cx-radius, cy-radius, cx+radius, cy+radius), fill=color)
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    img.alpha_composite(layer)

def shadow_layer(img, box, radius, blur=26, color=(3, 12, 35, 110), offset=(0, 18)):
    layer = Image.new("RGBA", img.size)
    d = ImageDraw.Draw(layer)
    b = (box[0]+offset[0], box[1]+offset[1], box[2]+offset[0], box[3]+offset[1])
    d.rounded_rectangle(b, radius=radius, fill=color)
    img.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))

def rr(draw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(tuple(int(v) for v in box), radius=radius, fill=fill, outline=outline, width=width)

def mark(draw, x, y, size, fg, bg, radius=None):
    """The project mark: sidebar list on a rounded blue tile."""
    rr(draw, (x, y, x+size, y+size), radius or max(8, int(size*.29)), bg)
    p = size / 48
    # a small page with a list rail
    rr(draw, (x+11*p, y+10*p, x+37*p, y+38*p), int(5*p), None, fg, max(2, round(2.6*p)))
    draw.line((x+19*p, y+17*p, x+19*p, y+31*p), fill=fg, width=max(2, round(2.4*p)))
    for yy, ww in ((18, 6), (24, 6), (30, 3)):
        sx = x+24*p
        draw.ellipse((sx-1.8*p, y+yy*p-1.8*p, sx+1.8*p, y+yy*p+1.8*p), fill=fg)
        draw.line((sx+3.5*p, y+yy*p, sx+(3.5+ww)*p, y+yy*p), fill=fg, width=max(2, round(2.2*p)))

def icon():
    s = 720
    img = gradient(s, s, (57, 111, 255), (20, 45, 171), dx=.8, dy=1)
    # soft highlight at upper-left
    glow(img, 110, 70, 200, (123, 223, 255, 80), 120)
    # subtle inner top highlight
    d = ImageDraw.Draw(img)
    rr(d, (28, 28, 692, 692), 166, None, (255, 255, 255, 36), 8)
    mark(d, 139, 139, 442, (255, 255, 255), None, radius=112)
    # mark() draws icon shifted properly; use resize for crisp small raster
    return img.resize((180, 180), Image.Resampling.LANCZOS).convert("RGB")

def panel(img, x, y, w=490):
    """Illustrative right-sidebar panel. Content is invented demo copy."""
    h = 744
    d = ImageDraw.Draw(img)
    shadow_layer(img, (x, y, x+w, y+h), 30, blur=36, color=(0, 8, 28, 170), offset=(0, 28))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x, y, x+w, y+h), radius=30, fill=(19, 34, 59, 248), outline=(53, 79, 122, 255), width=2)
    # header
    mark(d, x+30, y+28, 44, (255, 255, 255), (65, 111, 245), 14)
    d.text((x+88, y+24), "会话目录", font=font(30, True), fill=(247, 250, 255))
    d.text((x+88, y+70), "按轮次速览会话，支持搜索、排序与定位", font=font(15), fill=(139, 160, 192))
    # search
    rr(d, (x+30, y+115, x+w-30, y+163), 15, (25, 43, 70), (51, 78, 116), 1)
    sx, sy = x+50, y+139
    d.ellipse((sx-7, sy-7, sx+7, sy+7), outline=(132, 154, 190), width=2)
    d.line((sx+6, sy+6, sx+12, sy+12), fill=(132, 154, 190), width=2)
    d.text((x+72, y+126), "搜索问题、回答或轮次…", font=font(16), fill=(123, 145, 179))
    # meta row
    d.ellipse((x+37, y+190, x+44, y+197), fill=(83, 133, 246))
    d.text((x+53, y+183), "共 6 轮", font=font(14), fill=(155, 174, 204))
    right = "最新优先 ↓"
    tw = d.textlength(right, font=font(14))
    chip_w = tw + 20
    chip_x = x+w-30-chip_w
    rr(d, (chip_x, y+178, chip_x+chip_w, y+202), 9, (24, 42, 69), (43, 64, 96), 1)
    d.text((chip_x+10, y+182), right, font=font(14), fill=(140, 169, 228))
    cards = [
        ("6", "帮我把这次的界面再打磨一下", "圆角编号徽标、轻分隔卡片，细节更清楚。"),
        ("5", "如何把长对话整理成可跳转的目录？", "把每轮投影成提纲卡片，点击即可定位。"),
        ("4", "帮我检查这次发布的清单", "构建、测试与仓库文件都已核对。"),
        ("3", "这段代码为什么启动这么慢？", "先测冷启动各阶段，再判断瓶颈。"),
        ("2", "把这段实现思路讲得更清楚些", "从数据来源、界面和交互三部分说明。"),
        ("1", "先聊聊这个插件想解决什么", "长对话里，找到想回去的那一轮。"),
    ]
    top = y+225
    ch, gap = 70, 5
    for i, (num, question, answer) in enumerate(cards):
        yy = top + i*(ch+gap)
        if i == 0:
            bg, border = (32, 60, 112), (86, 132, 255)
            badge_bg, badge_line, badge_ink = (48, 78, 143), (92, 138, 238), (169, 200, 255)
        else:
            bg, border = (24, 42, 69), (44, 67, 101)
            badge_bg, badge_line, badge_ink = (31, 52, 82), (52, 76, 111), (165, 184, 211)
        rr(d, (x+30, yy, x+w-30, yy+ch), 16, bg, border, 1)
        if i == 0:
            rr(d, (x+32, yy+12, x+35, yy+ch-12), 2, (86, 132, 255))
        # turn badge
        bx, by = x+46, yy+8
        rr(d, (bx, by, bx+35, by+29), 10, badge_bg, badge_line, 1)
        d.text((bx+17.5, by+14.5), num, font=font(13, True, True), fill=badge_ink, anchor="mm")
        d.text((x+94, yy+8), question, font=font(17, True), fill=(243, 247, 255))
        d.text((x+94, yy+40), answer, font=font(14), fill=(156, 177, 211))
    # footer
    fy = y+h-48
    rr(d, (x+30, y+h-64, x+w-30, y+h-14), 14, (20, 38, 64), (38, 59, 91), 1)
    hint = "点击任意条目，跳转到对话中的原始位置"
    tw = d.textlength(hint, font=font(14))
    d.text((x+(w-tw)/2, fy), hint, font=font(14), fill=(134, 154, 187))
    return (x, y, x+w, y+h)

def cover():
    W, H = 1600, 900
    img = gradient(W, H, (9, 18, 36), (13, 34, 65), dx=1, dy=.64)
    # atmospheric light
    glow(img, 1320, 100, 300, (41, 111, 255, 95), 180)
    glow(img, 1140, 790, 270, (34, 211, 194, 44), 190)
    glow(img, 700, 150, 300, (99, 133, 255, 30), 210)
    # pinpoint stars / dot grid
    star = Image.new("RGBA", img.size)
    sd = ImageDraw.Draw(star)
    for ix in range(8):
        for iy in range(7):
            xx, yy = 92 + ix*23, 104 + iy*23
            r = 1.25
            sd.ellipse((xx-r, yy-r, xx+r, yy+r), fill=(153, 181, 239, 68))
    img.alpha_composite(star)
    d = ImageDraw.Draw(img)
    mark(d, 114, 76, 40, (255, 255, 255), (60, 108, 245), 11)
    d.text((168, 81), "SESSION TOC", font=font(21, True, True), fill=(205, 219, 242))
    d.text((364, 84), "/  OPEN SOURCE PLUGIN", font=font(16, False, True), fill=(128, 153, 195))
    # headline
    d.text((112, 204), "把长对话，", font=font(91, True), fill=(247, 250, 255))
    d.text((112, 322), "变成可导航的目录", font=font(91, True), fill=(137, 182, 255))
    # fine accent underline ends in dot
    d.rounded_rectangle((118, 464, 236, 469), radius=2, fill=(73, 143, 255))
    d.ellipse((246, 461, 256, 471), fill=(95, 224, 207))
    d.text((114, 508), "为 DeepSeek Harness 打造的会话目录侧边栏插件", font=font(29, True), fill=(226, 235, 250))
    d.text((114, 564), "搜索、倒序、点击回到原文，一眼找到想找的那一轮。", font=font(25), fill=(155, 176, 210))
    # feature pills
    pills = ["轮次全景", "即时搜索", "双向排序", "原处定位"]
    xx = 114
    for i, text in enumerate(pills):
        f = font(20, True)
        tw = d.textlength(text, font=f)
        pw = int(tw) + 52
        rr(d, (xx, 660, xx+pw, 711), 25, (23, 44, 77, 230), (58, 89, 137), 1)
        d.ellipse((xx+17, 681, xx+25, 689), fill=(103, 211, 224) if i % 2 else (119, 166, 255))
        d.text((xx+35, 672), text, font=f, fill=(203, 220, 246))
        xx += pw + 14
    # footer
    d.line((114, 789, 855, 789), fill=(42, 63, 98), width=1)
    d.text((114, 812), "LAIANDI  /  SESSION TOC", font=font(17, True, True), fill=(131, 155, 196))
    d.text((114, 845), "github.com/LAIANDI/dsh-session-toc", font=font(18, False, True), fill=(111, 139, 186))
    # illustration on the right
    panel(img, 1004, 79)
    return img.convert("RGB")

def preview():
    W, H = 1200, 900
    img = gradient(W, H, (12, 27, 52), (20, 51, 92), dx=.75, dy=1)
    glow(img, 1000, 80, 240, (57, 127, 255, 85), 170)
    glow(img, 160, 800, 260, (33, 180, 190, 48), 190)
    d = ImageDraw.Draw(img)
    # Standalone panel, with an editorial side caption instead of a chat transcript.
    d.text((89, 135), "01", font=font(18, True, True), fill=(103, 183, 255))
    d.line((131, 148, 192, 148), fill=(74, 117, 177), width=2)
    d.text((90, 173), "一眼看到", font=font(51, True), fill=(246, 250, 255))
    d.text((90, 241), "整段对话", font=font(51, True), fill=(139, 185, 255))
    d.text((94, 335), "不是滚动条的缩略图，", font=font(24), fill=(173, 191, 220))
    d.text((94, 374), "而是一份可以操作的提纲。", font=font(24), fill=(173, 191, 220))
    for i, (head, sub) in enumerate([("全文轮次", "问题和最终回答"), ("即时匹配", "问题、回答、轮次号"), ("回到原处", "定位并短暂高亮")]):
        yy = 474 + i*92
        d.ellipse((98, yy+6, 110, yy+18), fill=(96, 215, 206))
        d.text((128, yy), head, font=font(24, True), fill=(234, 242, 255))
        d.text((128, yy+37), sub, font=font(18), fill=(137, 163, 202))
    panel(img, 628, 72)
    # caption for the stand-alone illustration
    d.text((630, 844), "界面示意图 · 演示数据", font=font(17), fill=(125, 153, 194))
    return img.convert("RGB")

def flow():
    W, H = 1600, 780
    img = gradient(W, H, (245, 248, 253), (235, 242, 252), dx=1, dy=.4)
    glow(img, 112, 142, 180, (116, 159, 255, 46), 120)
    glow(img, 1500, 720, 220, (92, 218, 206, 42), 140)
    d = ImageDraw.Draw(img)
    d.text((90, 74), "一次点击，", font=font(55, True), fill=(16, 35, 64))
    # draw colored tail on same baseline
    tx = 90 + int(d.textlength("一次点击，", font=font(55, True)))
    d.text((tx, 74), "发生了什么？", font=font(55, True), fill=(61, 104, 230))
    d.text((94, 158), "从目录卡片到原文：四个步骤，最后一步一定会核对落点。", font=font(25), fill=(87, 106, 137))
    steps = [
        ("01", "读取轮次", ["从宿主 turnOutline", "取问题和回答预览"], (67, 112, 239), (232, 239, 255)),
        ("02", "按需载入", ["目标尚未挂载时", "请求更早的历史页"], (103, 70, 219), (239, 234, 255)),
        ("03", "准备定位", ["发出阅读意图信号", "中断平滑贴底动画"], (21, 151, 150), (226, 247, 246)),
        ("04", "核对落点", ["滚到原文并短暂描边", "失败时明确告知用户"], (39, 117, 200), (228, 243, 255)),
    ]
    cw, gap = 327, 29
    top = 259
    # connector rail behind cards
    d.line((90, 329, 1490, 329), fill=(189, 207, 236), width=4)
    for i, (num, title, lines, color, pale) in enumerate(steps):
        x0 = 90 + i*(cw+gap)
        # shadow
        shadow_layer(img, (x0, top, x0+cw, top+330), 27, blur=24, color=(41, 74, 126, 34), offset=(0, 13))
        d = ImageDraw.Draw(img)
        d.rounded_rectangle((x0, top, x0+cw, top+330), radius=27, fill=(255, 255, 255), outline=(222, 232, 246), width=2)
        # top icon circle, overlapping rail
        cx, cy = x0+69, top+70
        d.ellipse((cx-36, cy-36, cx+36, cy+36), fill=pale)
        d.ellipse((cx-11, cy-11, cx+11, cy+11), fill=color)
        d.text((x0+35, top+132), num, font=font(18, True, True), fill=color)
        d.text((x0+35, top+169), title, font=font(35, True), fill=(20, 40, 71))
        for j, line in enumerate(lines):
            d.text((x0+35, top+238+j*32), line, font=font(22), fill=(90, 110, 142))
        # arrow connector in gap
        if i < len(steps)-1:
            ax, ay = x0+cw+gap/2, 329
            # cover the line with background then draw a little chevron
            d.ellipse((ax-17, ay-17, ax+17, ay+17), fill=(243, 248, 254), outline=(186, 207, 238), width=2)
            d.line((ax-4, ay-6, ax+3, ay, ax-4, ay+6), fill=(88, 123, 182), width=3, joint="curve")
    # bottom compatibility note
    rr(d, (90, 642, 1510, 712), 17, (231, 238, 249), (216, 227, 243), 1)
    d.ellipse((115, 669, 131, 685), fill=(70, 110, 206))
    d.text((118, 665), "i", font=font(14, True, True), fill=(255, 255, 255))
    d.text((146, 663), "定位依赖当前桌面版的会话绑定与 DOM 标记；升级 DSH 后，请重新验证跳转。", font=font(22), fill=(72, 94, 127))
    return img.convert("RGB")

if __name__ == "__main__":
    icon().save(OUT / "icon-180.png", optimize=True)
    cover().save(OUT / "cover.png", optimize=True)
    preview().save(OUT / "preview.png", optimize=True)
    flow().save(OUT / "jump-flow.png", optimize=True)
    for name in ("icon-180.png", "cover.png", "preview.png", "jump-flow.png"):
        im = Image.open(OUT / name)
        print(name, im.size, (OUT / name).stat().st_size)
