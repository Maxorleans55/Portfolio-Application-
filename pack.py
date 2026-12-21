#!/usr/bin/env python3
"""把 images/ 里的图片打包成 images.js，让网页双击就能打开。

用法：在这个文件夹里运行
    python3 pack.py

为什么需要这一步：浏览器直接从本地文件（file://）打开网页时，
不允许 3D 画面读取本地图片。把图片转成文本嵌进 images.js 就能绕开这个限制。
只需要 Python 3，不用装任何东西。
"""
import base64
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "images")
OUT = os.path.join(HERE, "images.js")
TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}
WARN_KB = 600


def main():
    if not os.path.isdir(SRC):
        sys.exit("找不到 images/ 文件夹")
    files = sorted(f for f in os.listdir(SRC) if os.path.splitext(f)[1].lower() in TYPES)
    if not files:
        sys.exit("images/ 里没有 jpg / png / webp 图片")

    images, total = {}, 0
    for name in files:
        path = os.path.join(SRC, name)
        with open(path, "rb") as fh:
            data = fh.read()
        total += len(data)
        mime = TYPES[os.path.splitext(name)[1].lower()]
        images[name] = "data:%s;base64,%s" % (mime, base64.b64encode(data).decode("ascii"))
        kb = len(data) // 1024
        note = "  ← 偏大，建议压缩到 %d KB 以内" % WARN_KB if kb > WARN_KB else ""
        print("  %-32s %5d KB%s" % (name, kb, note))

    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("// 由 pack.py 生成，不要手改。换图请改 images/ 后重新运行 python3 pack.py\n")
        fh.write("window.IMAGES = ")
        json.dump(images, fh, ensure_ascii=False, indent=0)
        fh.write(";\n")

    print("已打包 %d 张图片，共 %.1f MB → images.js" % (len(files), total / 1048576))
    print("在 content.js 里用文件名引用，例如 image: '%s'" % files[0])


if __name__ == "__main__":
    main()
