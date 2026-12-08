# Gerador da apresentação (Victor, TCC II)

`build.js` gera `victor_tcc2.pptx` (27 slides, estilo do Igor, cores de fonte da apresentação original).
As notas do apresentador vêm de `../roteiro_victor_tcc2.md` (blocos `### Slide N: Título (tempo)` e falas em `>`),
então editar o roteiro e regerar mantém tudo sincronizado.

```bash
cd gerador
npm i pptxgenjs          # só na primeira vez
node build.js ../victor_tcc2.pptx && python3 post.py ../victor_tcc2.pptx
```

`post.py` corrige um bug do pptxgenjs que apaga marcadores em parágrafos com vários trechos.
Backups: `../victor_tcc2_tema_antigo.pptx` (tema original) e `../victor_tcc2_antes_orientador.pptx` (antes das correções do orientador).

## Diagramas de casos de uso (slides 12 e 13)

`casos_uso_1.tex` (acesso e ambiente de programação) e `casos_uso_2.tex` (turmas e exercícios) usam o preâmbulo
`casos_uso_estilo.tex`, com o mesmo estilo da figura do volume. O modelo foi dividido em dois diagramas para que cada
ator se associe a cada caso de uso, como pede a UML, sem ficar ilegível no projetor. Esta instalação do LaTeX não tem
a classe `standalone`, então a página é maior que a figura e a margem branca é recortada depois:

```bash
for f in casos_uso_1 casos_uso_2; do
  pdflatex $f.tex && pdftocairo -png -r 400 -singlefile $f.pdf hi_$f
  python3 -c "from PIL import Image, ImageOps; im=Image.open('hi_$f.png').convert('RGB'); b=ImageOps.invert(im).getbbox(); im.crop((b[0]-14,b[1]-14,b[2]+14,b[3]+14)).save('$f.png')"
done
```

Se o tamanho das imagens mudar, atualize as dimensões passadas a `ucSlide` em `build.js`.

## Roteiro em PDF

`roteiro_pdf.py` monta `../roteiro_victor_tcc2.pdf` a partir do `../roteiro_victor_tcc2.md`, com a miniatura de cada slide:

```bash
soffice --headless --convert-to pdf ../victor_tcc2.pptx --outdir /tmp/mini && pdftoppm -png -r 80 /tmp/mini/victor_tcc2.pdf /tmp/mini/p
uvx --with reportlab python roteiro_pdf.py /tmp/mini ../roteiro_victor_tcc2.pdf
```
