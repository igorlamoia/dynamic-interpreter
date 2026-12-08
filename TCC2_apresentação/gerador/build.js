// Gera victor_tcc2.pptx no estilo visual da apresentação do Igor.
// Uso: node build.js <saida.pptx>
const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
const OUT = process.argv[2] || "victor_tcc2_igor.pptx";
const IMG = (f) => path.join(__dirname, f);

const C = {
  teal: "087E82", navy: "153653", grey: "536779", body: "203040",
  card: "EAF4F4", track: "DDE5EB", cell: "F1F5F8", white: "FFFFFF",
  teal2: "5FA9AB", teal3: "CFE6E7",
};
const F = "Arial";
// Cores de texto da apresentação anterior do Victor
const K = { title: "000000", body: "000000", accent: "004571", muted: "5F5F5F", pos: "38761D", neg: "A61C00" };
const TOTAL = 29;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625
pres.author = "Victor de Souza Vilela da Silva";
pres.title = "Interpretador Dinâmico para Ensino de Programação";
pres.theme = { headFontFace: F, bodyFontFace: F };

pres.defineSlideMaster({
  title: "IGOR",
  background: { color: C.white },
  objects: [
    { rect: { x: 0.465, y: 0.315, w: 0.075, h: 0.255, fill: { color: C.teal }, line: { color: C.teal, width: 0 } } },
    { rect: { x: 0.51, y: 5.235, w: 8.288, h: 0.052, fill: { color: C.track }, line: { color: C.track, width: 0 } } },
    { placeholder: { options: { name: "label", type: "body", x: 0.63, y: 0.315, w: 8.85, h: 0.263, fontFace: F, fontSize: 10, bold: true, color: K.accent, align: "left", valign: "middle", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.51, y: 0.682, w: 9.0, h: 0.5, fontFace: F, fontSize: 22, bold: true, color: K.title, align: "left", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "fonte", type: "body", x: 0.51, y: 4.95, w: 8.3, h: 0.203, fontFace: F, fontSize: 8, color: K.muted, align: "left", valign: "middle", margin: 0 }, text: "" } },
  ],
});

const shadow = () => ({ type: "outer", blur: 3, offset: 1.8, angle: 90, color: "000000", opacity: 0.35 });
const T = (o) => Object.assign({ fontFace: F, isTextBox: true, margin: 0 }, o);

// Notas do apresentador: tiradas do roteiro (### Slide N: ... (tempo)) para ficarem sincronizadas.
const NOTES = (() => {
  const md = fs.readFileSync(path.join(__dirname, "..", "roteiro_victor_tcc2.md"), "utf8");
  const out = {};
  let cur = null;
  for (const line of md.split("\n")) {
    const m = line.match(/^### Slide (\d+): .*\((\d+ ?(?:min)?(?: \d+)? ?s?)\)/);
    if (m) { cur = +m[1]; out[cur] = [`Tempo sugerido: ${m[2]}.`]; continue; }
    if (/^#{1,3} /.test(line)) { cur = null; continue; }
    if (cur && line.startsWith(">")) {
      const t = line.slice(1).trim().replace(/\*\*/g, "").replace(/^- /, "");
      if (t) out[cur].push(t);
    }
  }
  return out;
})();

let COUNT = 0;
function frame(_n, label, title, fonte, section) {
  const n = ++COUNT;
  const s = pres.addSlide({ masterName: "IGOR", sectionTitle: section });
  s.addText(label, { placeholder: "label" });
  s.addText(title, { placeholder: "title" });
  if (fonte) s.addText(fonte, { placeholder: "fonte" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.51, y: 5.235, w: 8.288 * n / TOTAL, h: 0.052, fill: { color: C.teal }, line: { color: C.teal, width: 0 }, objectName: "progresso" });
  s.addText(`${String(n).padStart(2, "0")}/${TOTAL}`, T({ x: 8.888, y: 5.122, w: 0.6, h: 0.247, fontSize: 10, bold: true, color: K.muted, align: "right", valign: "middle", objectName: "pagina" }));
  if (NOTES[n]) s.addNotes(NOTES[n].join("\n"));
  else console.warn("sem notas no roteiro para o slide", n);
  return s;
}

// Cartão no estilo do Igor: fundo claro, sombra e barra lateral teal.
function card(s, x, y, w, h, opt = {}) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: opt.fill || C.card }, line: { color: opt.fill || C.card, width: 0 }, shadow: shadow() });
  if (opt.accent !== false) s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.041, h, fill: { color: opt.accentColor || C.teal }, line: { color: opt.accentColor || C.teal, width: 0 } });
  let ty = y + 0.12;
  if (opt.title) {
    s.addText(opt.title, T({ x: x + 0.165, y: ty, w: w - 0.3, h: 0.32, fontSize: opt.titleSize || 14, bold: true, color: K.body, valign: "top" }));
    ty += opt.titleGap || 0.42;
  }
  return { x: x + 0.165, y: ty, w: w - 0.3, h: y + h - ty - 0.1 };
}

const bullets = (items, o = {}) =>
  items.map((it, i) => {
    const runs = Array.isArray(it) ? it : [{ text: it }];
    return runs.map((r, j) => ({
      text: r.text,
      options: Object.assign(
        { bold: !!r.bold, color: r.color || o.color || K.body, fontFace: r.mono ? "Courier New" : F },
        j === 0 ? { bullet: o.bullet === false ? false : { indent: 11 }, paraSpaceAfter: o.gap ?? 5 } : {},
        j === runs.length - 1 && i < items.length - 1 ? { breakLine: true } : {}
      ),
    }));
  }).flat();

function stat(s, x, y, w, h, big, label, sub) {
  card(s, x, y, w, h);
  s.addText(big, T({ x: x + 0.165, y: y + 0.1, w: w - 0.3, h: 0.55, fontSize: 28, bold: true, color: K.body, valign: "middle" }));
  s.addText(label, T({ x: x + 0.165, y: y + 0.66, w: w - 0.3, h: h - (sub ? 0.95 : 0.75), fontSize: 10.5, bold: true, color: K.body, valign: "top" }));
  if (sub) s.addText(sub, T({ x: x + 0.165, y: y + h - 0.3, w: w - 0.3, h: 0.22, fontSize: 8.5, color: K.body, valign: "middle" }));
}

const arrow = (s, x1, y1, x2, y2, color = C.grey) =>
  s.addShape(pres.shapes.LINE, { x: x1, y: y1, w: x2 - x1, h: y2 - y1, flipV: y2 < y1, line: { color, width: 1.25, endArrowType: "triangle" } });

function image(s, file, x, y, w, h, alt) {
  s.addImage({ path: IMG(file), x, y, w, h, altText: alt });
}

// ================================================================ ABERTURA
pres.addSection({ title: "Abertura" });
// ---- Capa
{
  const s = frame(0, "DEFESA DE TCC II • ENGENHARIA DE COMPUTAÇÃO", "Interpretador Dinâmico para Ensino de Programação", "UFCI-MG • Campus Leopoldina • Dezembro de 2026", "Abertura");
  s.addText("Implementação de análise léxica e sintática, geração e interpretação de código intermediário em ambiente web", T({ x: 0.54, y: 1.5, w: 8.775, h: 0.9, fontSize: 19, color: K.body, valign: "top" }));
  s.addShape(pres.shapes.RECTANGLE, { x: 0.54, y: 2.812, w: 0.9, h: 0.052, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
  s.addText("Victor de Souza Vilela da Silva", T({ x: 0.54, y: 3.098, w: 8.775, h: 0.412, fontSize: 22, bold: true, color: K.body }));
  s.addText([
    { text: "Orientador: Luís Augusto Mattos Mendes", options: { breakLine: true } },
    { text: "Coorientador: Eduardo Gabriel Reis Miranda" },
  ], T({ x: 0.54, y: 3.66, w: 8.775, h: 0.6, fontSize: 14, color: K.body, valign: "top", lineSpacingMultiple: 1.15 }));
}

// ---- Divisão (diagrama)
{
  const s = frame(0, "INTRODUÇÃO • ATRIBUIÇÕES", "Divisão de responsabilidades", "", "Abertura");
  const box = (x, y, w, h, text, fill, color) => {
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill === C.card ? C.teal : fill, width: fill === C.card ? 1.25 : 0 }, shadow: shadow() });
    s.addText(text, T({ x, y, w, h, fontSize: 15, bold: true, color, align: "center", valign: "middle" }));
  };
  box(0.6, 2.1, 2.6, 1.15, "Interface Web\nIDE", C.teal, C.white);
  box(3.7, 2.1, 2.6, 1.15, "Núcleo do\nInterpretador", C.card, K.body);
  box(6.8, 2.1, 2.6, 1.15, "API FastAPI\nBanco", C.navy, C.white);
  s.addShape(pres.shapes.LINE, { x: 3.24, y: 2.675, w: 0.42, h: 0, line: { color: C.grey, width: 1.5, beginArrowType: "triangle" } });
  s.addShape(pres.shapes.LINE, { x: 6.34, y: 2.675, w: 0.42, h: 0, line: { color: C.grey, width: 1.5, endArrowType: "triangle" } });
  const leg = [[C.card, "Igor e Victor"], [C.navy, "Victor"], [C.teal, "Igor"]];
  leg.forEach(([c, t], i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6 + i * 1.75, y: 4.0, w: 0.2, h: 0.2, fill: { color: c }, line: { color: c === C.card ? C.teal : c, width: 1 } });
    s.addText(t, T({ x: 0.88 + i * 1.75, y: 3.97, w: 1.4, h: 0.26, fontSize: 11, bold: true, color: K.body, valign: "middle" }));
  });
}

// ---- Divisão (tabela)
{
  const s = frame(0, "INTRODUÇÃO • ATRIBUIÇÕES", "Divisão de responsabilidades", "", "Abertura");
  const hd = (t, c) => ({ text: t, options: { bold: true, color: C.white, fill: { color: c }, fontSize: 11 } });
  const rows = [
    ["Revisão bibliográfica", "IDE Web e experiência do usuário", "Núcleo do interpretador"],
    ["Definição da arquitetura do sistema", "Monaco Editor e personalização da linguagem", "Análise léxica e sintática"],
    ["Desenvolvimento do interpretador", "Integração IDE–interpretador", "Geração e execução de código intermediário"],
    ["Integração da plataforma", "Visualização didática de tokens e execução", "Back-end, persistência e APIs"],
    ["Testes e validação", "Usabilidade e engajamento dos estudantes", "Validação técnica do interpretador"],
  ].map((r) => r.map((t) => ({ text: t, options: { color: K.body, fill: { color: C.cell }, fontSize: 11 } })));
  s.addTable([[hd("Atividades da dupla", C.navy), hd("Igor Lamoia", C.teal), hd("Victor Souza", C.navy)], ...rows], {
    x: 0.51, y: 1.45, w: 8.98, colW: [2.99, 2.99, 3.0], rowH: [0.36, 0.56, 0.56, 0.56, 0.56, 0.56],
    fontFace: F, valign: "middle", margin: [3, 6, 3, 6], border: { type: "solid", pt: 2, color: C.white },
  });
}

// ---- Sumário
{
  const s = frame(0, "ROTEIRO", "Sumário", "", "Abertura");
  const items = ["Introdução", "Referencial Teórico", "Trabalhos Relacionados", "Solução Proposta", "Metodologia", "Modelagem", "Desenvolvimento da Solução", "Planejamento e Realização dos Testes", "Considerações Finais"];
  items.forEach((t, i) => {
    const col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5;
    const x = 0.51 + col * 4.55, y = 1.55 + row * 0.56;
    s.addText(String(i + 1).padStart(2, "0"), T({ x, y, w: 0.45, h: 0.32, fontSize: 14, bold: true, color: K.body, valign: "middle" }));
    s.addText(t, T({ x: x + 0.5, y, w: 3.9, h: 0.32, fontSize: 14, color: K.body, valign: "middle" }));
  });
}

// ================================================================ CONTEXTO
pres.addSection({ title: "Contexto" });
// ---- Introdução: pergunta de pesquisa ocupa a caixa (orientador)
{
  const s = frame(0, "01 • INTRODUÇÃO", "Introdução", "Fonte: Souza, Batista e Barbosa (2016); Stefik e Siebert (2013).", "Contexto");
  s.addText(bullets([
    "No primeiro contato com a programação, o estudante lida ao mesmo tempo com o algoritmo e com as convenções de escrita da linguagem (Souza; Batista; Barbosa, 2016)",
    "Um erro em palavra reservada, delimitador ou terminador impede a tradução antes de o algoritmo ser executado",
    "Escolhas de sintaxe afetam o desempenho de iniciantes (Stefik; Siebert, 2013)",
    "Portugol Studio (vocabulário fixo em português) e Scratch (blocos) já reduzem essa exposição",
  ], { gap: 9 }), T({ x: 0.51, y: 1.42, w: 4.3, h: 3.4, fontSize: 13, valign: "top" }));
  const c = card(s, 5.1, 1.38, 4.39, 3.45, { title: "Pergunta de pesquisa", titleSize: 15, titleGap: 0.45 });
  s.addText("Em que medida a personalização da sintaxe da linguagem pelo próprio estudante contribui para reduzir a barreira de aprendizagem enfrentada no primeiro contato com a programação?",
    T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 20, bold: true, color: K.body, valign: "middle", lineSpacingMultiple: 1.05 }));
}

// ---- Objetivos: mesmo tamanho de fonte no geral e nos específicos (orientador)
{
  const s = frame(0, "01 • INTRODUÇÃO", "Objetivos", "", "Contexto");
  card(s, 0.51, 1.36, 8.98, 1.12);
  s.addText([
    { text: "Objetivo geral: ", options: { bold: true, color: K.body } },
    { text: "projetar e desenvolver um interpretador dinâmico integrado a uma IDE web que permita ao usuário personalizar a sintaxe e o vocabulário da linguagem, para facilitar o ensino-aprendizagem de algoritmos para iniciantes", options: { color: K.body } },
  ], T({ x: 0.71, y: 1.4, w: 8.65, h: 1.04, fontSize: 14, valign: "middle" }));
  const obj = [
    "Especificar a gramática e os elementos que o usuário pode redefinir",
    "Projetar as análises léxica, sintática e semântica com vocabulário configurável",
    "Implementar esses módulos em um interpretador executado no navegador",
    "Integrar o núcleo à interface web, definindo os contratos entre os módulos",
    "Disponibilizar o núcleo na web e verificá-lo com testes automatizados",
    "Definir o protocolo de avaliação da solução",
  ];
  s.addText("Objetivos específicos", T({ x: 0.51, y: 2.62, w: 8.98, h: 0.28, fontSize: 14, bold: true, color: K.body, valign: "middle" }));
  obj.forEach((t, i) => {
    const col = i < 3 ? 0 : 1, row = i % 3;
    const x = 0.51 + col * 4.55, y = 3.0 + row * 0.62;
    s.addText(String(i + 1).padStart(2, "0"), T({ x, y, w: 0.42, h: 0.5, fontSize: 14, bold: true, color: K.body, valign: "top" }));
    s.addText(t, T({ x: x + 0.45, y, w: 3.98, h: 0.58, fontSize: 14, color: K.body, valign: "top" }));
  });
}

// ---- Referencial: três frentes, como no capítulo 2 do volume
{
  const s = frame(0, "02 • REFERENCIAL TEÓRICO", "Referencial teórico: três frentes", "", "Contexto");
  const cols = [
    ["Compiladores", ["Fases de análise e síntese", "Análise léxica e reconhecimento de tokens", "Análise sintática por descida recursiva", "Análise semântica e tipos", "Código intermediário de três endereços e interpretação"], "Aho, Sethi e Ullman (1995); Cooper e Torczon (2012); Price e Toscani (2001); Nystrom (2021)"],
    ["Engenharia de Software", ["Desenvolvimento iterativo e incremental (XP)", "Testes automatizados, TDD e pirâmide de testes", "Arquitetura Limpa e separação de responsabilidades", "Clean Code", "FastAPI"], "Wildt et al. (2015); Aniche (2012); Martin (2009, 2019)"],
    ["Softwares Educativos", ["Plataformas educativas como apoio ao ensino e à aprendizagem", "Propósito pedagógico por trás da tecnologia", "Personalização do aprendizado ao ritmo do aluno"], "Benedetti (2025); Mind Makers (2025)"],
  ];
  cols.forEach(([t, items, ref], i) => {
    const x = 0.51 + i * 3.063;
    const c = card(s, x, 1.38, 2.855, 3.45, { title: t });
    s.addText(bullets(items, { gap: 4 }), T({ x: c.x, y: c.y, w: c.w, h: 2.2, fontSize: 11.5, valign: "top" }));
    s.addText(ref, T({ x: c.x, y: 4.1, w: c.w, h: 0.62, fontSize: 9, color: K.body, valign: "bottom" }));
  });
}

// ---- Referencial: o que cada nível de teste valida (orientador)
{
  const s = frame(0, "02 • REFERENCIAL TEÓRICO", "Testes de software: o que cada nível valida", "Fonte: Aniche (2012); Silveira et al. (2012); Martin (2019).", "Contexto");
  const lv = [
    ["Unidade", "Uma parte pequena do código, isolada (classe ou função).", "Neste trabalho: cada scanner do analisador léxico e os tokens (Vitest)."],
    ["Integração", "A comunicação entre componentes e com a infraestrutura, como o banco de dados.", "Neste trabalho: as fases do núcleo juntas, aceitando ou rejeitando programas inteiros; rotas do back-end com banco de teste (pytest)."],
    ["Ponta a ponta", "O sistema inteiro pela interface, simulando o uso real. É o nível mais lento e custoso.", "Neste trabalho: fluxos da interface (no volume do Igor)."],
  ];
  lv.forEach(([t, what, here], i) => {
    const x = 0.51 + i * 3.063;
    const c = card(s, x, 1.38, 2.855, 2.9, { title: t, titleSize: 15 });
    s.addText([
      { text: "Valida: ", options: { bold: true, color: K.body } },
      { text: what, options: { color: K.body, breakLine: true } },
      { text: " ", options: { fontSize: 6, breakLine: true } },
      { text: here, options: { color: K.body } },
    ], T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 12, valign: "top" }));
  });
  s.addText("Pirâmide de testes: muitos testes de unidade na base, menos testes de integração e poucos de ponta a ponta no topo.",
    T({ x: 0.51, y: 4.42, w: 8.98, h: 0.4, fontSize: 12, bold: true, color: K.body, valign: "middle" }));
}

// ---- Trabalhos relacionados
{
  const s = frame(0, "03 • TRABALHOS RELACIONADOS", "Trabalhos relacionados", "", "Contexto");
  const hd = (t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.navy } } });
  const data = [
    ["Portugol Studio / Webstudio", "Palavras-chave em português; depurador e inspetor de variáveis", "Não"],
    ["Quorum", "Sintaxe definida por evidência empírica; acessibilidade", "Não"],
    ["Beecrowd", "Juiz online com acervo graduado de exercícios", "Não"],
    ["Laila", "Ensino de compiladores: o aluno escreve analisadores com FLEX e Bison no navegador", "Sim, como objeto de estudo (o aluno escreve a gramática)"],
    ["chibicc", "Ensino de compiladores: compilador C incremental, estudado pelo código-fonte", "Não"],
  ].map((r) => r.map((t, j) => ({ text: t, options: { color: K.body, bold: j === 0, fill: { color: C.cell } } })));
  const last = ["Plataforma proposta", "IDE web; tokens e código intermediário visíveis; correção automática", "Sim: palavras-chave, delimitadores, operadores, booleanos e terminador"]
    .map((t) => ({ text: t, options: { color: K.body, bold: true, fill: { color: C.card } } }));
  s.addTable([[hd("Ferramenta"), hd("Foco"), hd("Personalização da sintaxe pelo estudante")], ...data, last], {
    x: 0.51, y: 1.38, w: 8.98, colW: [2.0, 3.84, 3.14], rowH: [0.34, 0.46, 0.46, 0.46, 0.52, 0.52, 0.55],
    fontFace: F, fontSize: 10.5, valign: "middle", margin: [3, 6, 3, 6], border: { type: "solid", pt: 2, color: C.white },
  });
}

// ---- Solução proposta
{
  const s = frame(0, "04 • SOLUÇÃO PROPOSTA", "Solução proposta", "", "Contexto");
  s.addText(bullets([
    [{ text: "Plataforma educacional: ", bold: true }, { text: "IDE web e núcleo de tradução e execução em TypeScript" }],
    [{ text: "Dinâmico: ", bold: true }, { text: "a configuração da linguagem é recebida a cada nova análise, sem recompilar a aplicação" }],
    [{ text: "O usuário redefine ", bold: true }, { text: "palavras-chave, operadores em forma de palavra, literais booleanos, delimitadores de bloco e terminador" }],
    [{ text: "Escopo da linguagem: ", bold: true }, { text: "subconjunto imperativo com as construções de uma disciplina introdutória de programação; sem registros, orientação a objetos nem múltiplos arquivos" }],
    [{ text: "Limite: ", bold: true }, { text: "não se criam produções gramaticais nem se altera a semântica das operações" }],
  ], { gap: 6 }), T({ x: 0.51, y: 1.38, w: 4.75, h: 3.45, fontSize: 12, valign: "top" }));
  const code = (y, h, label, txt) => {
    s.addText(label, T({ x: 5.55, y, w: 3.94, h: 0.25, fontSize: 11, bold: true, color: K.body, valign: "middle" }));
    s.addShape(pres.shapes.RECTANGLE, { x: 5.55, y: y + 0.28, w: 3.94, h, fill: { color: C.cell }, line: { color: C.track, width: 1 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 5.55, y: y + 0.28, w: 0.041, h, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
    s.addText(txt, T({ x: 5.7, y: y + 0.32, w: 3.75, h: h - 0.08, fontFace: "Courier New", fontSize: 9, color: K.body, valign: "top" }));
  };
  code(1.34, 1.42, "Configuração padrão", 'int main() {\n  int n;\n  scan(int, n);\n  if (n % 2 == 0) {\n    print("PAR");\n  } else {\n    print("IMPAR");\n  }\n}');
  code(3.08, 1.62, "Configuração personalizada", 'numero_inteiro main() inicio\n  numero_inteiro n;\n  leia(numero_inteiro, n);\n  se (n % 2 igual 0) inicio\n    escreva("PAR");\n  fim senao inicio\n    escreva("IMPAR");\n  fim\nfim');
}

// ---- Metodologia: seis etapas, executadas de forma incremental (orientador)
{
  const s = frame(0, "05 • METODOLOGIA", "Metodologia", "Fonte: classificação segundo Prodanov e Freitas (2013); etapas adaptadas de Soares et al. (2025).", "Contexto");
  const c = card(s, 0.51, 1.38, 3.85, 1.95, { title: "Classificação da pesquisa", titleGap: 0.36 });
  s.addText(bullets([
    [{ text: "Natureza: ", bold: true }, { text: "aplicada" }],
    [{ text: "Abordagem: ", bold: true }, { text: "qualitativa e quantitativa" }],
    [{ text: "Objetivos: ", bold: true }, { text: "exploratória e descritiva" }],
    [{ text: "Procedimentos: ", bold: true }, { text: "pesquisa bibliográfica, questionários e desenvolvimento do software" }],
  ], { gap: 3 }), T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 11, valign: "top" }));
  const d = card(s, 0.51, 3.47, 3.85, 1.36, { title: "Método de Engenharia", titleGap: 0.34 });
  s.addText([
    { text: "Definido em ", options: { color: K.body } },
    { text: "seis etapas executadas de forma incremental", options: { bold: true, color: K.body } },
    { text: ": os erros dos testes (etapa 4) viram correções (etapa 5) e um novo incremento (etapa 3).", options: { color: K.body } },
  ], T({ x: d.x, y: d.y, w: d.w, h: d.h, fontSize: 11, valign: "top" }));
  image(s, "image15.png", 4.62, 1.38, 4.87, 3.44, "Etapas do Método de Engenharia: seis etapas com novo ciclo de desenvolvimento");
}

// ================================================================ MODELAGEM
pres.addSection({ title: "Modelagem" });
// ---- Casos de uso: dois diagramas UML em TikZ (casos_uso_1.tex e casos_uso_2.tex), no estilo da figura do volume.
// Divididos em duas vistas para caber legíveis; cada ator se associa a cada caso de uso, sem linhas sobre elipses.
function ucSlide(title, file, pw, ph, alt) {
  const s = frame(0, "06 • MODELAGEM", title, "Fonte: Elaborado pelo autor. O modelo foi dividido em dois diagramas para a projeção; diagrama único no volume.", "Modelagem");
  const h = 3.62, w = Math.min(8.98, h * pw / ph);
  image(s, file, 0.51 + (8.98 - w) / 2, 1.27, w, w * ph / pw, alt);
}
ucSlide("Diagrama de Casos de Uso: acesso e IDE", "casos_uso_1.png", 3488, 1590,
  "Diagrama de casos de uso: Visitante e Usuário autenticado associados aos sete casos de uso da IDE; Visitante também se cadastra e se autentica; Usuário autenticado também gerencia o perfil e compartilha linguagens");
ucSlide("Diagrama de Casos de Uso: turmas e exercícios", "casos_uso_2.png", 3237, 1586,
  "Diagrama de casos de uso: Aluno e Professor como especializações do Usuário autenticado; Aluno ingressa em turma, consulta listas, submete soluções e consulta veredito; Professor gerencia turmas, membros, exercícios, listas e avalia submissões");

// ---- Requisitos (orientador: quais são os RF e RNF?)
{
  const s = frame(0, "06 • MODELAGEM", "Requisitos funcionais e não funcionais", "Fonte: Elaborado pelo autor. Em negrito, os requisitos que dependem diretamente do núcleo de tradução e execução.", "Modelagem");
  const rf = [
    ["RF01", "Cadastro e autenticação (aluno e professor)"], ["RF02", "Consulta e edição do perfil"],
    ["RF03", "Assistente guiado para criar linguagem"], ["RF04", "Redefinição dos elementos da linguagem"],
    ["RF05", "Validação preventiva da configuração"], ["RF06", "Pré-visualização em tempo real"],
    ["RF07", "Persistência local e remota das linguagens"], ["RF08", "Catálogo comunitário de linguagens"],
    ["RF09", "Editor com realce e sugestão automática"], ["RF10", "Sistema de arquivos virtual"],
    ["RF11", "Execução com terminal integrado", 1], ["RF12", "Tabela de tokens e código intermediário", 1],
    ["RF13", "Execução passo a passo", 1], ["RF14", "Relato de erros no vocabulário ativo", 1],
    ["RF15", "Turmas: professor cria, aluno ingressa"], ["RF16", "Exercícios com casos de teste"],
    ["RF17", "Linguagem vinculada a exercício ou lista"], ["RF18", "Listas publicadas para a turma"],
    ["RF19", "Correção automática das submissões", 1], ["RF20", "Acompanhamento e nota das submissões"],
  ];
  const rnf = [
    ["RNF01", "Acessibilidade (WAI-ARIA)"], ["RNF02", "Responsividade"],
    ["RNF03", "Internacionalização (4 idiomas)"], ["RNF04", "Autonomia de execução do núcleo", 1],
    ["RNF05", "Latência: execução sem ir ao servidor", 1], ["RNF06", "Consistência visual (temas)"],
    ["RNF07", "Testabilidade (testes e CI)", 1], ["RNF08", "Segregação de acesso por papel"],
  ];
  const line = ([id, t, hot]) => [
    { text: id + "  ", options: { bold: true, color: K.body, fontFace: F } },
    { text: t, options: { bold: !!hot, color: K.body, breakLine: true } },
  ];
  s.addText("Funcionais", T({ x: 0.51, y: 1.32, w: 6.0, h: 0.26, fontSize: 12, bold: true, color: K.body }));
  s.addText(rf.slice(0, 10).flatMap(line), T({ x: 0.51, y: 1.62, w: 3.05, h: 3.25, fontSize: 9.5, valign: "top", paraSpaceAfter: 2.2 }));
  s.addText(rf.slice(10).flatMap(line), T({ x: 3.62, y: 1.62, w: 3.05, h: 3.25, fontSize: 9.5, valign: "top", paraSpaceAfter: 2.2 }));
  card(s, 6.85, 1.3, 2.64, 3.55, { accentColor: C.navy });
  s.addText("Não funcionais", T({ x: 7.02, y: 1.38, w: 2.4, h: 0.26, fontSize: 12, bold: true, color: K.body }));
  s.addText(rnf.flatMap(line), T({ x: 7.02, y: 1.7, w: 2.4, h: 3.1, fontSize: 9.5, valign: "top", paraSpaceAfter: 3 }));
}

// ---- Arquitetura (diagrama nativo, legível)
{
  const s = frame(0, "06 • MODELAGEM", "Arquitetura", "Fonte: Elaborado pelo autor. Monorepo: packages/compiler, packages/ide e backend.", "Modelagem");
  const boxes = [
    ["Navegador", "IDE e núcleo TypeScript", "Editor + configuração\nLexer → TokenIterator + Emitter → Interpreter\nTerminal e depuração", C.teal],
    ["Servidor Next.js", "Avaliação de exercícios", "POST /api/submissions/validate\nReutiliza o núcleo\nExecuta os casos de teste com entrada simulada", C.teal],
    ["FastAPI + SQLAlchemy", "Serviço de back-end", "Autenticação, usuários, organizações, linguagens, turmas, exercícios, listas e submissões", C.navy],
    ["PostgreSQL", "Persistência", "Onze tabelas de domínio", C.navy],
  ];
  const w = 2.05, gap = 0.26, y = 1.45, h = 2.35;
  boxes.forEach(([t, sub, body, col], i) => {
    const x = 0.51 + i * (w + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.card }, line: { color: C.card, width: 0 }, shadow: shadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.62, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText([{ text: t, options: { bold: true, fontSize: 12.5, breakLine: true } }, { text: sub, options: { fontSize: 9.5 } }],
      T({ x: x + 0.08, y, w: w - 0.16, h: 0.62, color: C.white, align: "center", valign: "middle" }));
    s.addText(body, T({ x: x + 0.1, y: y + 0.72, w: w - 0.2, h: h - 0.8, fontSize: 10, color: K.body, valign: "top", align: "center" }));
    if (i < boxes.length - 1) arrow(s, x + w + 0.02, y + 1.2, x + w + gap - 0.02, y + 1.2, C.grey);
  });
  const lab = [["HTTP: código, configuração e exercício;\nresposta: vereditos", 0], ["HTTP: casos de teste e\nregistro da submissão", 1], ["SQL", 2]];
  lab.forEach(([t, i]) => s.addText(t, T({ x: 0.51 + (i + 1) * (w + gap) - gap - 0.55, y: 3.88, w: gap + 1.1, h: 0.42, fontSize: 8, color: K.body, align: "center", valign: "top" })));
  // navegador -> FastAPI direto (gestão de recursos)
  const x0 = 0.51 + w / 2, x2 = 0.51 + 2 * (w + gap) + w / 2;
  s.addShape(pres.shapes.LINE, { x: x0, y: y + h, w: 0, h: 0.62, line: { color: C.grey, width: 1.25 } });
  s.addShape(pres.shapes.LINE, { x: x0, y: y + h + 0.62, w: x2 - x0, h: 0, line: { color: C.grey, width: 1.25 } });
  s.addShape(pres.shapes.LINE, { x: x2, y: y + h, w: 0, h: 0.62, flipV: true, line: { color: C.grey, width: 1.25, beginArrowType: "triangle" } });
  s.addText("HTTP: gestão de recursos (navegador → FastAPI)", T({ x: x0 + 0.6, y: y + h + 0.64, w: 3.4, h: 0.2, fontSize: 8, color: K.body, align: "center" }));
}

// ---- Banco de dados (tabelas agrupadas, legível no lugar da figura)
{
  const s = frame(0, "06 • MODELAGEM", "Banco de dados: onze tabelas de domínio", "Fonte: Elaborado pelo autor, a partir do dicionário de dados (Apêndice D). SQLAlchemy assíncrono; migrações com Alembic.", "Modelagem");
  const grp = [
    ["Acesso", ["users", "organizations"], "usuários com papel (aluno ou professor) e organizações"],
    ["Linguagens", ["languages"], "configuração personalizada; pode ser compartilhada"],
    ["Turmas", ["classes", "class_members", "class_exercise_lists"], "membros e listas publicadas com prazo"],
    ["Exercícios", ["exercises", "test_cases", "exercise_lists", "exercise_list_items"], "enunciados, casos de teste e listas"],
    ["Submissões", ["submissions"], "código, linguagem usada e resultado de cada caso de teste"],
  ];
  const w = 1.68, gap = 0.145;
  grp.forEach(([t, tabs, desc], i) => {
    const x = 0.51 + i * (w + gap);
    const c = card(s, x, 1.38, w, 2.75, { title: t, titleSize: 13, titleGap: 0.4 });
    s.addText(tabs.map((n, j) => ({ text: n, options: { breakLine: j < tabs.length - 1 } })),
      T({ x: c.x, y: c.y, w: c.w + 0.1, h: 1.2, fontFace: "Courier New", fontSize: 8, bold: true, color: K.body, valign: "top", paraSpaceAfter: 3 }));
    s.addText(desc, T({ x: c.x, y: 3.1, w: c.w, h: 0.95, fontSize: 9.5, color: K.body, valign: "top" }));
  });
  s.addText("As respostas da API filtram campos: usuários sem senha e histórico resumido sem o código enviado.",
    T({ x: 0.51, y: 4.3, w: 8.98, h: 0.42, fontSize: 11.5, color: K.body, valign: "middle" }));
}

// ================================================================ DESENVOLVIMENTO
pres.addSection({ title: "Desenvolvimento" });
// ---- Núcleo
{
  const s = frame(0, "07 • DESENVOLVIMENTO DA SOLUÇÃO", "Núcleo de tradução e execução", "", "Desenvolvimento");
  card(s, 0.51, 1.34, 8.98, 0.58);
  s.addText([
    { text: "Antes da análise: ", options: { bold: true, color: K.body } },
    { text: "a configuração é validada (forma de identificador, sem duplicatas, sem colisão com palavras reservadas e delimitadores)", options: { color: K.body } },
  ], T({ x: 0.71, y: 1.38, w: 8.65, h: 0.5, fontSize: 11.5, valign: "middle" }));
  const fases = [
    ["Análise léxica", "Uma fábrica escolhe o scanner especializado de cada trecho e aplica o vocabulário configurado"],
    ["Análise sintática", "Descida recursiva: uma função por produção da gramática"],
    ["Análise semântica", "Declarações, tipos, atribuições e retornos incompatíveis"],
    ["Código intermediário", "Emitter gera instruções de três endereços, temporários e rótulos"],
    ["Interpretação", "Tabela de símbolos, PRINT e SCAN, limite de 100.000 passos"],
  ];
  const w = 1.6, gap = 0.245;
  fases.forEach(([t, d], i) => {
    const x = 0.51 + i * (w + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.12, w, h: 2.0, fill: { color: C.card }, line: { color: C.card, width: 0 }, shadow: shadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.12, w, h: 0.5, fill: { color: C.navy }, line: { color: C.navy, width: 0 } });
    s.addText(t, T({ x: x + 0.05, y: 2.12, w: w - 0.1, h: 0.5, fontSize: 11.5, bold: true, color: C.white, align: "center", valign: "middle" }));
    s.addText(d, T({ x: x + 0.1, y: 2.7, w: w - 0.2, h: 1.35, fontSize: 10.5, color: K.body, valign: "top" }));
    if (i < fases.length - 1) arrow(s, x + w + 0.03, 2.37, x + w + gap - 0.03, 2.37, C.teal);
  });
  s.addText("Tokens de um vocabulário personalizado têm o mesmo tipo dos tokens canônicos: as fases seguintes não mudam.",
    T({ x: 0.51, y: 4.3, w: 8.98, h: 0.45, fontSize: 12, bold: true, color: K.body, valign: "middle" }));
}

// ---- Capturas: uma imagem por slide (orientador)
function shot(title, file, ratio, caption, alt) {
  const s = frame(0, "07 • DESENVOLVIMENTO DA SOLUÇÃO", title, "Fonte: captura de tela da plataforma (dynamicinterpreter.com.br).", "Desenvolvimento");
  const maxW = 8.98, maxH = 3.2;
  let w = maxW, h = w / ratio;
  if (h > maxH) { h = maxH; w = h * ratio; }
  const x = 0.51 + (maxW - w) / 2;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.32, w, h, fill: { color: C.navy }, line: { color: C.track, width: 1 }, shadow: shadow() });
  image(s, file, x, 1.32, w, h, alt);
  s.addText(caption, T({ x: 0.51, y: 1.32 + h + 0.1, w: maxW, h: 0.3, fontSize: 12, bold: true, color: K.body, align: "center", valign: "middle" }));
}
shot("Análise léxica na IDE", "image19.png", 1530 / 760, "Tokens com classe, linha, coluna e lexema, no vocabulário escolhido", "Análise léxica: tokens em sequência no vocabulário escolhido");
shot("Depuração passo a passo", "image20.png", 1900 / 900, "Instrução em execução destacada, pontos de parada e estado das variáveis", "Depuração passo a passo com estado das variáveis");
shot("Erro sintático", "image21.png", 1900 / 900, "Mensagem com linha, coluna e lexema encontrado", "Erro sintático com linha, coluna e lexema");
shot("Correção automática de exercícios", "image22.png", 2400 / 1350, "Casos de teste executados no servidor com a linguagem do aluno", "Resultado da submissão com casos de teste");

// ================================================================ TESTES
pres.addSection({ title: "Testes" });
// ---- Planejamento: dois blocos com amostra (orientador), cor de fonte única
{
  const s = frame(0, "08 • PLANEJAMENTO E REALIZAÇÃO DOS TESTES", "Planejamento e realização dos testes", "", "Testes");
  const blk = (x, tag, title, what, rows, col) => {
    card(s, x, 1.34, 4.4, 3.5, { accentColor: col });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.34, w: 4.4, h: 0.62, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText([{ text: tag + "  ", options: { bold: true } }, { text: title, options: { bold: true } }], T({ x: x + 0.18, y: 1.34, w: 4.1, h: 0.62, fontSize: 14, color: C.white, valign: "middle" }));
    s.addText(what, T({ x: x + 0.18, y: 2.04, w: 4.08, h: 0.32, fontSize: 11, color: K.body, valign: "middle" }));
    rows.forEach(([name, sample, tool], i) => {
      const y = 2.45 + i * 0.78;
      s.addText([
        { text: name, options: { bold: true, breakLine: true } },
        { text: "Amostra: ", options: { bold: true, color: K.body } }, { text: sample, options: { breakLine: !!tool } },
        ...(tool ? [{ text: tool, options: { color: K.body } }] : []),
      ], T({ x: x + 0.18, y, w: 4.08, h: 0.74, fontSize: 11, color: K.body, valign: "top" }));
    });
  };
  blk(0.51, "Bloco A", "Testes automatizados", "Verificam o funcionamento técnico do núcleo e do back-end.", [
    ["Núcleo de tradução", "243 casos em 22 arquivos", "Vitest · unidade e integração"],
    ["Back-end", "188 casos em 17 arquivos", "pytest · rotas, contratos e acesso"],
    ["Integração contínua", "as duas suítes a cada envio", "GitHub Actions · deploy só com suítes aprovadas"],
  ], C.navy);
  blk(5.09, "Bloco B", "Testes com usuários", "Verificam usabilidade e percepção de uso.", [
    ["Teste de usabilidade", "8 especialistas", "1 a 9/11/2026 · SUS, UEQ-S, TAM e blocos próprios"],
    ["Comparação A/B", "18 estudantes do 1º ano do curso técnico em Informática", "3/11/2026 · versão padrão × versão em português"],
  ], C.teal);
}

// ---- Especialistas: o que cada indicador avalia
{
  const s = frame(0, "08 • BLOCO B: TESTE DE USABILIDADE", "Teste com especialistas: o que foi avaliado", "Fonte: Brooke (1996); Sauro (2012); Schrepp, Hinderks e Thomaschewski (2017); itens de qualidade técnica elaborados pelo autor.", "Testes");
  card(s, 0.51, 1.3, 8.98, 0.8, { accentColor: C.navy });
  s.addText([
    { text: "Especialistas: ", options: { bold: true } },
    { text: "8 professores e profissionais que atuam ou já atuaram com programação, como docentes ou desenvolvedores. Responderam a um formulário on-line entre 1 e 9/11/2026, avaliando a ferramenta para um aluno em primeiro contato com programação." },
  ], T({ x: 0.7, y: 1.34, w: 8.65, h: 0.72, fontSize: 11, color: K.body, valign: "middle" }));
  const ind = [
    ["SUS", "System Usability Scale", "Facilidade de uso percebida da plataforma", "10 afirmações de concordância (1 a 5), convertidas em escore de 0 a 100. Referência: 68."],
    ["UEQ-S", "User Experience Questionnaire, versão curta", "Impressão geral sobre o produto: qualidade prática e prazer de uso", "8 pares de adjetivos opostos (ex.: ineficiente × eficiente), de −3 a +3."],
    ["Resposta rápida e estável", "Bloco de qualidade técnica", "Desempenho percebido do núcleo durante o uso", "Concordância de 1 a 5, com opção \u201cnão sei\u201d."],
    ["Código intermediário = execução", "Bloco de qualidade técnica", "Se o código intermediário exibido é o mesmo que o interpretador executa (premissa central do trabalho)", "Concordância de 1 a 5, com opção \u201cnão sei\u201d."],
  ];
  ind.forEach(([t, src, what, how], i) => {
    const x = 0.51 + i * 2.29;
    const c = card(s, x, 2.24, 2.11, 2.6, { title: t, titleSize: 13, titleGap: t.length > 20 ? 0.56 : 0.36 });
    s.addText([
      { text: src, options: { italic: true, breakLine: true } },
      { text: " ", options: { fontSize: 5, breakLine: true } },
      { text: "Avalia: ", options: { bold: true } }, { text: what, options: { breakLine: true } },
      { text: " ", options: { fontSize: 5, breakLine: true } },
      { text: "Como: ", options: { bold: true } }, { text: how },
    ], T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 10, color: K.body, valign: "top" }));
  });
}

// ---- Especialistas: resultados, cada número com a leitura do que ele mostra
// cartão de resultado: número, rótulo e "Leitura"
function resultCard(s, x, y, w, h, big, label, read) {
  card(s, x, y, w, h);
  s.addText(big, T({ x: x + 0.165, y: y + 0.08, w: w - 0.3, h: 0.5, fontSize: 26, bold: true, color: K.body, valign: "middle" }));
  s.addText(label, T({ x: x + 0.165, y: y + 0.58, w: w - 0.3, h: 0.4, fontSize: 10.5, bold: true, color: K.body, valign: "top" }));
  s.addShape(pres.shapes.LINE, { x: x + 0.165, y: y + 1.0, w: w - 0.33, h: 0, line: { color: C.teal2, width: 0.75 } });
  s.addText([{ text: "Leitura: ", options: { bold: true } }, { text: read }],
    T({ x: x + 0.165, y: y + 1.06, w: w - 0.3, h: h - 1.12, fontSize: 9.5, color: K.body, valign: "top" }));
}
{
  const s = frame(0, "08 • RESULTADOS • BLOCO B: TESTE DE USABILIDADE", "Teste com especialistas: resultados",
    "Referências: Sauro e Lewis (2012) e Bangor, Kortum e Miller (2009) para o SUS; Schrepp (2023) para o UEQ-S. 8 respondentes; opinião declarada.", "Testes");
  const st = [
    ["75,6", "escore SUS médio (0 a 100)", "acima da média de referência (68) e da faixa aceitável (acima de 70)."],
    ["1,83", "UEQ-S, valor geral (−3 a +3)", "acima de +0,8, avaliação positiva na parte prática (1,78) e no prazer de uso (1,88)."],
    ["4,88", "resposta rápida e estável (1 a 5)", "a execução no navegador, sem ir ao servidor, foi percebida como rápida (RNF05)."],
    ["4,83", "código intermediário corresponde à execução", "não contradiz a premissa central; só 4 declararam ter visto o código intermediário."],
  ];
  st.forEach(([a, b, c], i) => resultCard(s, 0.51 + i * 2.29, 1.3, 2.11, 2.0, a, b, c));
  const fav = card(s, 0.51, 3.45, 4.4, 1.38, { title: "A favor", titleSize: 12.5, titleGap: 0.32 });
  s.addText(bullets(["Mensagens de erro claras: 4,71", "Validação prévia da configuração: 4,67", "Elementos configuráveis adequados: 4,57"], { gap: 1 }), T({ x: fav.x, y: fav.y, w: fav.w, h: fav.h, fontSize: 11, valign: "top" }));
  const at = card(s, 5.09, 3.45, 4.4, 1.38, { title: "Pontos de atenção", titleSize: 12.5, titleGap: 0.32, accentColor: C.navy });
  s.addText(bullets(["Intenção de adotar em disciplina introdutória: 3,00", "Especialistas divididos sobre a migração para linguagens de mercado", "Pedido: mensagens que sugiram a correção"], { gap: 1 }), T({ x: at.x, y: at.y, w: at.w, h: at.h, fontSize: 11, valign: "top" }));
}

// ---- Estudantes: o que os números mostram e o que não mostram
{
  const s = frame(0, "08 • RESULTADOS • BLOCO B: COMPARAÇÃO A/B", "Comparação A/B com estudantes", "18 estudantes do 1º ano do curso técnico em Informática, 3/11/2026; preferência declarada, sem tarefa medida.", "Testes");
  const st = [["18", "estudantes do 1º ano do curso técnico em Informática"], ["15 de 18", "concordam que ver os tokens ajuda a entender como o computador lê o código"], ["11 de 18", "acharam mais fácil de entender a versão do programa em português"]];
  st.forEach(([a, b], i) => stat(s, 0.51 + i * 3.063, 1.3, 2.855, 1.38, a, b));
  const ok = card(s, 0.51, 2.85, 4.4, 1.98, { title: "O que mostram", titleSize: 13, titleGap: 0.36 });
  s.addText(bullets([
    "O público-alvo vê valor nos tokens, a fase que distingue este núcleo das ferramentas existentes",
    "Preferência pela escrita em português, na mesma direção do Portugol Studio",
    "Aceitação: 15 de 18 gostariam de usar a plataforma nas aulas",
  ], { gap: 3 }), T({ x: ok.x, y: ok.y, w: ok.w, h: ok.h, fontSize: 11, valign: "top" }));
  const no = card(s, 5.09, 2.85, 4.4, 1.98, { title: "O que não mostram", titleSize: 13, titleGap: 0.36, accentColor: C.navy });
  s.addText(bullets([
    "Que escolher o próprio vocabulário ajuda: a versão em português foi definida pelos autores",
    "Redução da barreira ou aprendizagem: não houve tarefa medida",
    "Efeito em iniciantes: quase todos já programavam, e o único iniciante achou as duas versões difíceis",
  ], { gap: 3 }), T({ x: no.x, y: no.y, w: no.w, h: no.h, fontSize: 11, valign: "top" }));
}

// ---- Análise dos resultados: o que os dados sustentam diante dos objetivos e da pergunta de pesquisa
{
  const s = frame(0, "08 • ANÁLISE DOS RESULTADOS", "O que os resultados mostram", "Fonte: síntese do Capítulo 5 do volume (confronto com os objetivos e limites de interpretação).", "Testes");
  const cols = [
    ["Sustentado pelos dados", C.teal, [
      "O núcleo funciona como projetado: 243 + 188 testes aprovados, resposta rápida e estável (4,88) e nenhum erro de tradução relatado",
      "Usabilidade aceitável (SUS 75,6) e experiência positiva (UEQ-S 1,83)",
      "Elementos configuráveis adequados (4,57) e mensagens claras (4,71)",
    ]],
    ["Indício, ainda opinião", C.teal2, [
      "Os especialistas acham plausível que escolher as palavras-chave reduza a barreira sintática (3,88 de 5)",
      "Estudantes preferem o português (11 de 18) e valorizam ver os tokens (15 de 18)",
      "Base pequena: tokens e código intermediário foram pouco visitados pelos especialistas",
    ]],
    ["Contra ou em aberto", C.navy, [
      "Intenção de adotar em disciplina introdutória: 3,00",
      "Risco na migração para linguagens de mercado; 3 de 7 temem desvio do raciocínio algorítmico",
      "Nenhuma medida de aprendizagem",
    ]],
  ];
  cols.forEach(([t, col, items], i) => {
    const x = 0.51 + i * 3.063;
    const c = card(s, x, 1.3, 2.855, 2.62, { title: t, titleSize: 13, titleGap: 0.36, accentColor: col });
    s.addText(bullets(items, { gap: 4 }), T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 10.5, valign: "top" }));
  });
  card(s, 0.51, 4.08, 8.98, 0.75, { accentColor: C.navy });
  s.addText([
    { text: "Resposta à pergunta de pesquisa: ", options: { bold: true } },
    { text: "a solução funciona e foi bem aceita, mas o efeito da personalização sobre a barreira de aprendizagem ainda não foi medido. Isso exige um estudo com tarefas equivalentes nos dois vocabulários." },
  ], T({ x: 0.71, y: 4.1, w: 8.65, h: 0.71, fontSize: 11.5, color: K.body, valign: "middle" }));
}

// ================================================================ FECHAMENTO
pres.addSection({ title: "Fechamento" });
// ---- Considerações finais: fonte maior e mais espaço (orientador)
{
  const s = frame(0, "09 • CONSIDERAÇÕES FINAIS", "Considerações finais", "", "Fechamento");
  const ok = [
    "Gramática e elementos configuráveis especificados",
    "Análises léxica, sintática e semântica com vocabulário configurável",
    "Interpretador implementado e executado no navegador",
    "Núcleo integrado à IDE e ao back-end",
    "Publicado na web; 243 testes do núcleo e 188 do back-end aprovados",
    "Protocolo de avaliação aplicado (8 especialistas, 18 estudantes)",
  ];
  ok.forEach((t, i) => {
    const y = 1.34 + i * 0.58;
    s.addShape(pres.shapes.OVAL, { x: 0.51, y: y + 0.07, w: 0.34, h: 0.34, fill: { color: C.teal }, line: { color: C.teal, width: 0 } });
    s.addText("✓", T({ x: 0.51, y: y + 0.07, w: 0.34, h: 0.34, fontSize: 13, bold: true, color: C.white, align: "center", valign: "middle" }));
    s.addText(t, T({ x: 1.0, y, w: 5.05, h: 0.48, fontSize: 13.5, color: K.body, valign: "middle" }));
  });
  const c = card(s, 6.25, 1.34, 3.24, 3.45, { title: "Pergunta de pesquisa", titleSize: 15, titleGap: 0.45 });
  s.addText("Continua em aberto. O trabalho entrega o artefato que permite investigá-la e uma primeira avaliação de opinião, que não mede aprendizagem.",
    T({ x: c.x, y: c.y, w: c.w, h: c.h, fontSize: 15, bold: true, color: K.body, valign: "top" }));
}

// ---- Limitações e futuros
{
  const s = frame(0, "09 • CONSIDERAÇÕES FINAIS", "Limitações e trabalhos futuros", "", "Fechamento");
  const l = card(s, 0.51, 1.34, 4.4, 3.5, { title: "Limitações", titleColor: K.body, accentColor: C.navy });
  s.addText(bullets([
    "Não há medida de aprendizagem: os dados são opinião",
    "Amostras pequenas; coleta sem comitê de ética e, com menores, sem TCLE dos responsáveis",
    "Mensagens de erro usam a palavra canônica e não sugerem correção",
    "Linguagem sem registros, orientação a objetos e múltiplos arquivos",
    "Back-end: lacunas de autorização por objeto e listagens sem paginação",
  ], { gap: 5 }), T({ x: l.x, y: l.y, w: l.w, h: l.h, fontSize: 11.5, valign: "top" }));
  const f = card(s, 5.09, 1.34, 4.4, 3.5, { title: "Trabalhos futuros", titleColor: K.body });
  s.addText(bullets([
    "Estudo com tarefas equivalentes nos dois vocabulários (acertos, tempo, erros), aprovado pelo comitê de ética",
    "Mensagens no vocabulário do usuário, com sugestão de correção",
    "Registros, a construção ausente mais citada pelos especialistas",
    "Configurar também produções gramaticais",
    "Revisar permissões e paginação no back-end",
  ], { gap: 5 }), T({ x: f.x, y: f.y, w: f.w, h: f.h, fontSize: 11.5, valign: "top" }));
}

// ---- Obrigado e perguntas (um slide, como no Igor)
{
  const s = frame(0, "ENCERRAMENTO", "Obrigado pela atenção!", "Plataforma: dynamicinterpreter.com.br", "Fechamento");
  s.addText("Interpretador Dinâmico:\nnúcleo do interpretador e código intermediário", T({ x: 0.54, y: 1.55, w: 8.8, h: 0.9, fontSize: 18, bold: true, color: K.body, valign: "top" }));
  s.addText("dynamicinterpreter.com.br", T({ x: 0.54, y: 2.65, w: 8.8, h: 0.4, fontSize: 15, bold: true, color: K.body }));
  s.addText([
    { text: "Victor de Souza Vilela da Silva", options: { bold: true, breakLine: true } },
    { text: "Orientador: Luís Augusto Mattos Mendes", options: { breakLine: true } },
    { text: "Coorientador: Eduardo Gabriel Reis Miranda" },
  ], T({ x: 0.54, y: 3.2, w: 8.8, h: 0.9, fontSize: 13, color: K.body, valign: "top", lineSpacingMultiple: 1.15 }));
  s.addText("Perguntas?", T({ x: 0.54, y: 4.25, w: 8.8, h: 0.45, fontSize: 18, bold: true, color: K.body }));
}

if (COUNT !== TOTAL) throw new Error(`TOTAL=${TOTAL}, mas foram gerados ${COUNT} slides`);
pres.writeFile({ fileName: OUT }).then((f) => console.log("ok", f));
