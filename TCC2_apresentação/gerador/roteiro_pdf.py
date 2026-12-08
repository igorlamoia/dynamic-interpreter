"""Gera o roteiro de fala em PDF a partir de ../roteiro_victor_tcc2.md.

Uso:
    uvx --with reportlab python roteiro_pdf.py <pasta_com_miniaturas> <saida.pdf>

As miniaturas são os PNG de cada slide (p-01.png, p-02.png, ...), gerados com:
    soffice --headless --convert-to pdf victor_tcc2.pptx && pdftoppm -png -r 80 victor_tcc2.pdf <pasta>/p
"""
import os
import re
import sys

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import (
    Image, KeepTogether, ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
)

AQUI = os.path.dirname(os.path.abspath(__file__))
MD = os.path.join(AQUI, "..", "roteiro_victor_tcc2.md")
THUMBS, OUT = sys.argv[1], sys.argv[2]

TEAL = colors.HexColor("#087E82")
NAVY = colors.HexColor("#153653")
CARD = colors.HexColor("#EAF4F4")
MUTED = colors.HexColor("#5F5F5F")
ALERTA = colors.HexColor("#A61C00")

st = {
    "titulo": ParagraphStyle("titulo", fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=NAVY, spaceAfter=4),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=14, textColor=MUTED, spaceAfter=10),
    "corpo": ParagraphStyle("corpo", fontName="Helvetica", fontSize=10.5, leading=14.5, spaceAfter=5),
    "secao": ParagraphStyle("secao", fontName="Helvetica-Bold", fontSize=13.5, leading=17, textColor=colors.white),
    "slide": ParagraphStyle("slide", fontName="Helvetica-Bold", fontSize=11.5, leading=14.5, textColor=NAVY),
    "tempo": ParagraphStyle("tempo", fontName="Helvetica-Bold", fontSize=10, leading=14.5, textColor=TEAL, alignment=TA_RIGHT),
    "fala": ParagraphStyle("fala", fontName="Helvetica", fontSize=10.5, leading=14.5, spaceAfter=5),
    "aviso": ParagraphStyle("aviso", fontName="Helvetica-Oblique", fontSize=10, leading=13.5, textColor=ALERTA, spaceBefore=2),
}


def inline(t):
    """Markdown em linha -> marcação do ReportLab."""
    t = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"\*(.+?)\*", r'<i><font color="#5F5F5F">\1</font></i>', t)
    t = re.sub(r"`(.+?)`", r'<font face="Courier">\1</font>', t)
    return t


def bloco(linhas, estilo):
    """Converte linhas (parágrafos e itens '- ') em flowables."""
    out, itens, par = [], [], []
    numerada = [False]

    def fecha_par():
        if par:
            out.append(Paragraph(inline(" ".join(par)), estilo))
            par.clear()

    def fecha_lista():
        if itens:
            if numerada[0]:
                out.append(ListFlowable([ListItem(Paragraph(inline(i), estilo), leftIndent=16) for i in itens],
                                        bulletType="1", bulletFormat="%s.", leftIndent=16, bulletFontSize=10.5))
            else:
                out.append(ListFlowable([ListItem(Paragraph(inline(i), estilo), leftIndent=12) for i in itens],
                                        bulletType="bullet", start="•", leftIndent=12, bulletFontSize=9))
            itens.clear()

    for l in linhas:
        if not l.strip():
            fecha_par(); fecha_lista(); continue
        m = re.match(r"^\s*(?:- |\d+\. )(.*)", l)
        if m:
            fecha_par()
            numerada[0] = bool(re.match(r"^\s*\d+\. ", l))
            itens.append(m.group(1))
        else:
            fecha_lista(); par.append(l.strip())
    fecha_par(); fecha_lista()
    return out


md = open(MD, encoding="utf-8").read().splitlines()
story = []

# Cabeçalho: tudo antes do primeiro '---'.
i = 0
intro = []
while md[i].strip() != "---":
    intro.append(md[i]); i += 1
story.append(Paragraph(inline(intro[0].lstrip("# ")), st["titulo"]))
story.append(Paragraph(inline(intro[2]), st["sub"]))
caixa = bloco(intro[3:], st["corpo"])
t = Table([[caixa]], colWidths=[17 * cm])
t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), CARD), ("LINEBEFORE", (0, 0), (0, -1), 3, TEAL),
                       ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                       ("TOPPADDING", (0, 0), (-1, -1), 8), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
story += [t, Spacer(1, 10)]

# Corpo: seções (##) e slides (###).
cur = None  # (num, titulo, tempo, relogio, linhas)
extra_secao = []


def fecha_slide():
    global cur
    if not cur:
        return
    num, titulo, tempo, relogio, linhas = cur
    fala = [l[1:].lstrip() if l.startswith(">") else None for l in linhas]
    falas = [f for f in fala if f is not None]
    avisos = [l.strip() for l in linhas if l.strip() and not l.startswith(">")]
    texto = bloco(falas, st["fala"]) + [Paragraph(inline(a), st["aviso"]) for a in avisos]
    thumb = os.path.join(THUMBS, f"p-{num:02d}.png")
    img = Image(thumb, width=5.2 * cm, height=5.2 * cm * 9 / 16) if os.path.exists(thumb) else Spacer(1, 1)
    head = Table([[Paragraph(f"Slide {num} · {inline(titulo)}", st["slide"]),
                   Paragraph(f"{tempo}  |  até {relogio}", st["tempo"])]], colWidths=[12.2 * cm, 4.8 * cm])
    head.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, 0), 0.8, TEAL), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                              ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
    corpo = Table([[img, texto]], colWidths=[5.6 * cm, 11.4 * cm])
    corpo.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                               ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 6)]))
    story.append(KeepTogether([head, corpo, Spacer(1, 12)]))
    cur = None


def secao(txt):
    t = Table([[Paragraph(inline(txt), st["secao"])]], colWidths=[17 * cm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), NAVY), ("LEFTPADDING", (0, 0), (-1, -1), 8),
                           ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
    return t


final = []
for l in md[i:]:
    if l.strip() == "---":
        continue
    m = re.match(r"^### Slide (\d+): (.*?) \(([^)]*)\) \[([^\]]*)\]", l)
    if m:
        fecha_slide()
        cur = (int(m.group(1)), m.group(2), m.group(3), m.group(4), [])
        continue
    m = re.match(r"^## (.*)", l)
    if m:
        fecha_slide()
        if m.group(1).startswith("Se o tempo apertar"):
            final.append(m.group(1)); cur = None; continue
        story.append(KeepTogether([secao(m.group(1)), Spacer(1, 8)]))
        continue
    if final:
        final.append(l)
    elif cur:
        cur[4].append(l)
fecha_slide()

if final:
    caixa = bloco(final[1:], st["corpo"])
    t = Table([[caixa]], colWidths=[17 * cm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), CARD), ("LINEBEFORE", (0, 0), (0, -1), 3, ALERTA),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                           ("TOPPADDING", (0, 0), (-1, -1), 8), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    story.append(KeepTogether([secao(final[0]), Spacer(1, 8), t]))


def rodape(c, doc):
    c.saveState()
    c.setFont("Helvetica", 8.5)
    c.setFillColor(MUTED)
    c.drawString(2 * cm, 1.2 * cm, "Roteiro de fala · Defesa do TCC II · Victor de Souza Vilela da Silva")
    c.drawRightString(19 * cm, 1.2 * cm, f"página {doc.page}")
    c.restoreState()


doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm, topMargin=1.8 * cm, bottomMargin=1.8 * cm,
                        title="Roteiro de fala: defesa do TCC II (Victor)", author="Victor de Souza Vilela da Silva")
doc.build(story, onFirstPage=rodape, onLaterPages=rodape)
print("ok", OUT)
