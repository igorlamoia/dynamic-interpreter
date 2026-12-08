"""Remove <a:pPr> repetidos no meio do parágrafo (bug do pptxgenjs) e entradas de pasta do zip."""
import re, sys, zipfile, shutil
src = sys.argv[1]; tmp = src + ".tmp"
pat = re.compile(r'(</a:r>)<a:pPr\b[^>]*?(?:/>|>.*?</a:pPr>)', re.S)
n = 0
with zipfile.ZipFile(src) as zi, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zo:
    for it in zi.infolist():
        if it.filename.endswith("/"):
            continue
        data = zi.read(it.filename)
        if it.filename.startswith("ppt/slides/slide") and it.filename.endswith(".xml"):
            s = data.decode("utf-8"); s, k = pat.subn(r"\1", s); n += k; data = s.encode("utf-8")
        zo.writestr(it, data)
shutil.move(tmp, src); print("pPr removidos:", n)
