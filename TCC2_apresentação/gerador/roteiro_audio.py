"""Gera o áudio do roteiro de fala com o VoiceStudio local (127.0.0.1:3900).

Uso:
    python3 roteiro_audio.py <pasta_temporaria> <saida.mp3>

Lê ../roteiro_victor_tcc2.md, sintetiza cada parágrafo de fala (linhas com '>'),
junta tudo com pausas e grava um MP3 com um capítulo por slide.
"""
import json
import os
import re
import subprocess
import sys
import time
import urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
MD = os.path.join(AQUI, "..", "roteiro_victor_tcc2.md")
TMP, OUT = sys.argv[1], sys.argv[2]
VOZ = "feec9f3b"  # Narrador Curiosidades
URL = "http://127.0.0.1:3900/v1/audio/speech"
PAUSA_PAR, PAUSA_SLIDE = 0.6, 1.5
os.makedirs(TMP, exist_ok=True)

# Ajustes de pronúncia: só a forma falada muda, o conteúdo é o do roteiro.
PRON = [("UEQ-S", "U E Q S"), ("A/B", "A B"), ("Next.js", "Next J S"), ("numero_inteiro", "número inteiro")]


def limpa(t):
    t = re.sub(r"\*\([^)]*\)\*\s*", "", t)  # marcações de cena, ex.: *(apontar)*
    t = t.replace("**", "").replace("*", "")
    t = re.sub(r"^\s*-\s+", "", t)
    for a, b in PRON:
        t = t.replace(a, b)
    return t.strip()


# Slides: (número, título, [parágrafos])
slides, cur, par = [], None, []
for l in open(MD, encoding="utf-8").read().splitlines():
    m = re.match(r"^### Slide (\d+): (.*?) \(", l)
    if m or l.startswith("## "):
        if cur and par:
            cur[2].append(" ".join(par)); par = []
        cur = None
        if m:
            cur = (int(m.group(1)), m.group(2), []); slides.append(cur)
        continue
    if cur is None:
        continue
    if l.startswith(">"):
        t = limpa(l[1:])
        if t:
            # cada item de lista vira um parágrafo próprio
            if re.match(r"^\s*-\s", l[1:]) and par:
                cur[2].append(" ".join(par)); par = []
            par.append(t)
        elif par:
            cur[2].append(" ".join(par)); par = []
    elif par:
        cur[2].append(" ".join(par)); par = []
if cur and par:
    cur[2].append(" ".join(par))


def tts(texto, destino):
    if os.path.exists(destino) and os.path.getsize(destino) > 1000:
        return
    body = json.dumps({"model": "omnivoice", "input": texto, "voice": VOZ, "response_format": "wav"}).encode()
    for tentativa in range(3):
        try:
            req = urllib.request.Request(URL, data=body, headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=600) as r:
                open(destino, "wb").write(r.read())
            return
        except Exception as e:  # noqa: BLE001
            print("  falhou:", e, "tentando de novo", flush=True)
            time.sleep(5)
    raise SystemExit(f"não consegui sintetizar: {texto[:60]}")


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())


def silencio(seg, f):
    if not os.path.exists(f):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(seg), "-c:a", "pcm_s16le", f], check=True)


sp, ss = os.path.join(TMP, "sil_par.wav"), os.path.join(TMP, "sil_slide.wav")
silencio(PAUSA_PAR, sp); silencio(PAUSA_SLIDE, ss)

lista, caps, t = [], [], 0.0
for num, titulo, pars in slides:
    inicio = t
    for i, p in enumerate(pars):
        f = os.path.join(TMP, f"s{num:02d}_{i:02d}.wav")
        print(f"slide {num} parte {i + 1}/{len(pars)}", flush=True)
        tts(p, f)
        # normaliza para 24 kHz mono, igual ao silêncio
        g = f.replace(".wav", "_n.wav")
        if not os.path.exists(g):
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f, "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", g], check=True)
        lista.append(g); t += dur(g)
        if i < len(pars) - 1:
            lista.append(sp); t += PAUSA_PAR
    lista.append(ss); t += PAUSA_SLIDE
    caps.append((inicio, t, f"Slide {num}: {titulo}"))

with open(os.path.join(TMP, "lista.txt"), "w") as fl:
    fl.writelines(f"file '{x}'\n" for x in lista)
with open(os.path.join(TMP, "meta.txt"), "w", encoding="utf-8") as fm:
    fm.write(";FFMETADATA1\ntitle=Roteiro de fala - defesa do TCC II\n")
    for a, b, nome in caps:
        fm.write(f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a * 1000)}\nEND={int(b * 1000)}\ntitle={nome}\n")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", os.path.join(TMP, "lista.txt"),
                "-i", os.path.join(TMP, "meta.txt"), "-map_metadata", "1", "-map_chapters", "1",
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "128k", OUT], check=True)

for a, _, nome in caps:
    print(f"{int(a // 60)}:{int(a % 60):02d}  {nome}")
print(f"TOTAL {int(t // 60)}:{int(t % 60):02d}  ->  {OUT}")
