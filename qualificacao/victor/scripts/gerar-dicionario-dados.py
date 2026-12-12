"""Gera a documentação do esquema a partir dos modelos, sem conectar ao banco.

Executar da raiz do repositório:
    backend/.venv/bin/python qualificacao/victor/scripts/gerar-dicionario-dados.py
"""
from itertools import permutations
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'backend'))

from sqlalchemy.dialects import postgresql
import app.models  # noqa: F401: registra as onze tabelas em Base.metadata.
from app.db.base import Base

VOLUME = ROOT / 'qualificacao/victor'


def escape(value):
    return str(value).replace('\\', r'\textbackslash{}').replace('_', r'\_\allowbreak{}').replace('%', r'\%').replace('&', r'\&').replace('#', r'\#')


def code(value):
    return r'\texttt{' + escape(value) + '}'


def tipo(column):
    """Tipo no dialeto PostgreSQL; texto sem tamanho declarado aparece como tal."""
    compiled = code(column.type.compile(dialect=postgresql.dialect()))
    if compiled == code('VARCHAR') and getattr(column.type, 'length', None) is None:
        return compiled + ' (sem limite)'
    return compiled


tables = sorted(Base.metadata.tables.values(), key=lambda table: table.name)


def chaves(table, column):
    """Chaves, referências e índices de um atributo, na ordem em que aparecem na tabela."""
    keys = []
    if column.primary_key:
        keys.append('PK' + (' composta' if len(table.primary_key.columns) > 1 else ''))
    if column.unique:
        keys.append('UQ')
    for constraint in table.constraints:
        if type(constraint).__name__ == 'UniqueConstraint' and len(constraint.columns) > 1 and column.name in constraint.columns:
            keys.append('UQ conjunta (' + ', '.join(code(c.name) for c in constraint.columns) + ')')
    for fk in sorted(column.foreign_keys, key=lambda item: item.target_fullname):
        text = 'FK: ' + code(fk.target_fullname)
        if fk.ondelete:
            text += '; exclusão: ' + code(fk.ondelete)
        keys.append(text)
    for index in sorted(table.indexes, key=lambda i: i.name):
        cols = [c.name for c in index.columns]
        if cols[0] == column.name:
            keys.append('Índice' + (' (com ' + ', '.join(code(c) for c in cols[1:]) + ')' if len(cols) > 1 else ''))
    return '; '.join(keys) or '--'


def tipo_completo(column):
    values = getattr(column.type, 'enums', None)
    if values:
        return r'\texttt{ENUM}: ' + ', '.join(code(v) for v in values)
    return tipo(column)


rows = [r"""% Gerado por scripts/gerar-dicionario-dados.py. Não editar manualmente.
\chapter[APÊNDICE D -- DICIONÁRIO DE DADOS]{\parbox{0.9\textwidth}{\centering APÊNDICE D \textendash{} DICIONÁRIO DE DADOS}}
\label{ap:dicionario-dados}

Este apêndice documenta, na Tabela~\ref{tab:dicionario-dados}, as onze tabelas do banco de dados da plataforma, a partir das classes de modelo do SQLAlchemy, sem consultar um banco em execução. Os tipos são apresentados para o dialeto PostgreSQL; nos tipos enumerados, a coluna Tipo lista os valores aceitos. Na coluna Chaves e índices, PK identifica a chave primária, FK a chave estrangeira e UQ a restrição de unicidade, e Índice marca o atributo que inicia um índice declarado. A coluna Nulo informa se o atributo admite valor nulo. Uma FK sem ação de exclusão explicitada não equivale a uma cascata de exclusão no banco. Todos os atributos de texto foram declarados como \texttt{VARCHAR} sem tamanho máximo, indicados como \texttt{VARCHAR (sem limite)}. No PostgreSQL, esse tipo aceita cadeias de qualquer comprimento, até o limite de 1~GB por valor.

O relacionamento ORM de submissão com publicação utiliza os identificadores de lista e turma, mas não declara uma FK composta correspondente. A tabela técnica \texttt{alembic\_version}, mantida pelo Alembic, não integra o conjunto de entidades de domínio.

\begingroup\footnotesize
\setlength{\tabcolsep}{3pt}\renewcommand{\arraystretch}{1.15}
\begin{longtable}{|>{\raggedright\arraybackslash}p{2.75cm}|>{\raggedright\arraybackslash}p{3.0cm}|>{\raggedright\arraybackslash}p{3.3cm}|c|>{\raggedright\arraybackslash}p{4.6cm}|}
\caption{Dicionário de dados das tabelas da plataforma.}\label{tab:dicionario-dados}\\
\hline
\textbf{Tabela} & \textbf{Atributo} & \textbf{Tipo} & \textbf{Nulo} & \textbf{Chaves e índices} \\ \hline
\endfirsthead
\hline
\textbf{Tabela} & \textbf{Atributo} & \textbf{Tipo} & \textbf{Nulo} & \textbf{Chaves e índices} \\ \hline
\endhead
\multicolumn{5}{r}{\textit{continua na próxima página}} \\
\endfoot
\endlastfoot"""]
for table in tables:
    cols = list(table.columns)
    checks = [c for c in sorted(table.constraints, key=lambda c: str(c.name)) if type(c).__name__ == 'CheckConstraint']
    for i, column in enumerate(cols):
        name = code(table.name) if i == 0 else ''
        last = i == len(cols) - 1 and not checks
        rows.append(' & '.join([name, code(column.name), tipo_completo(column), 'Sim' if column.nullable else 'Não', chaves(table, column)])
                    + r' \\ ' + (r'\hline' if last else r'\cline{2-5}'))
    for j, check in enumerate(checks):
        rows.append(r' & \multicolumn{4}{>{\raggedright\arraybackslash}p{11.9cm}|}{Restrição ' + code(check.name) + ': ' + code(check.sqltext) + r'} \\ ' + (r'\hline' if j == len(checks) - 1 else r'\cline{2-5}'))
rows += [r'\end{longtable}', r'\vspace{-0.8\baselineskip}', r'\begin{center}\footnotesize Fonte: Elaborado pelo autor a partir das classes de modelo do SQLAlchemy.\end{center}', r'\endgroup']
(VOLUME/'texto/dicionario-dados.tex').write_text('\n'.join(rows).rstrip()+'\n')

# Modelo lógico em notação de pé de galinha: cada tabela mostra todos os seus atributos,
# e cada linha liga a coluna FK à tabela referenciada. Cada referência tem uma pista
# própria, sem trechos compartilhados com outras linhas.
from itertools import product

W, ROW, GAP, GW = 6.8, 0.5, 0.8, 2.6
columns_x = [0.0, W + GW, 2 * (W + GW)]
layout = [
    ['exercise_list_items', 'exercises', 'test_cases', 'languages'],
    ['class_exercise_lists', 'submissions', 'exercise_lists', 'users'],
    ['classes', 'class_members', 'organizations'],
]
assert {name for column in layout for name in column} == {table.name for table in tables}, 'Atualize o layout para as novas tabelas.'
gutters = {0: (-GW, 0.0), 1: (W, columns_x[1]), 2: (columns_x[1] + W, columns_x[2]), 3: (columns_x[2] + W, columns_x[2] + W + GW)}


def plain(value):
    return r'\texttt{' + str(value).replace('_', r'\_') + '}'


def key_label(column):
    keys = (['PK'] if column.primary_key else []) + (['FK'] if column.foreign_keys else []) + (['UQ'] if column.unique else [])
    return ', '.join(keys)


def tipo_curto(column):
    if getattr(column.type, 'enums', None):
        return 'ENUM'
    compiled = str(column.type.compile(dialect=postgresql.dialect()))
    return {'TIMESTAMP WITH TIME ZONE': 'TIMESTAMPTZ', 'TIMESTAMP WITHOUT TIME ZONE': 'TIMESTAMP'}.get(compiled, compiled)


by_name = {table.name: table for table in tables}
column_of = {name: i for i, names in enumerate(layout) for name in names}
edges = []
for table in tables:
    for column in table.columns:
        for fk in sorted(column.foreign_keys, key=lambda f: f.target_fullname):
            edges.append({'src': table.name, 'col': column.name, 'dst': fk.column.table.name, 'pk': fk.column.name,
                          'optional': column.nullable})
for edge in edges:
    a, b = column_of[edge['src']], column_of[edge['dst']]
    assert abs(a - b) <= 1, 'Referência entre colunas não vizinhas: ' + edge['src'] + ' -> ' + edge['dst']
    edge['options'] = (a, a + 1) if a == b else (max(a, b),)
fk_count = len(edges)


refs_to = {}
for edge in edges:
    refs_to.setdefault((edge['dst'], edge['pk']), []).append(edge)


def row_height(table, column):
    """A linha da PK referenciada cresce para receber cada referência em uma altura própria."""
    n = len(refs_to.get((table, column.name), []))
    return max(ROW, 0.24 * (n + 1))


def build_boxes(gaps):
    boxes, row_y, row_top = {}, {}, {}
    for index, names in enumerate(layout):
        top = 0.0
        for name, extra in zip(names, gaps[index]):
            table, x = by_name[name], columns_x[index]
            top -= extra
            y = top - ROW
            for column in table.columns:
                h = row_height(name, column)
                row_top[(name, column.name)] = (y, h)
                row_y[(name, column.name)] = y - h / 2
                y -= h
            boxes[name] = (x, top, x + W, y)
            top = y - GAP
    return boxes, (row_y, row_top)


def side_x(boxes, table, gutter):
    x1, _, x2, _ = boxes[table]
    return x2 if gutters[gutter][0] >= x2 else x1


def route(boxes, rows, combo, orders):
    """Pontos de cada referência. Todas chegam na linha da PK de destino, cada uma em
    uma altura própria dessa linha, para que duas linhas nunca se sobreponham."""
    row_y, row_top = rows
    segs, lanes = [], {}
    for gutter in gutters:
        members = [e for e, g in zip(edges, combo) if g == gutter]
        start, end = gutters[gutter]
        step = (end - start) / (len(members) + 1)
        for rank, idx in enumerate(orders.get(gutter, [])):
            lanes[id(members[idx])] = (start + step * (rank + 1), gutter)
    for key, members in refs_to.items():
        top, h = row_top[key]
        # Distribui as chegadas pela linha da PK, das origens mais altas para as mais baixas.
        ordered = sorted(members, key=lambda e: -row_y[(e['src'], e['col'])])
        for j, e in enumerate(ordered):
            e['arrive'] = top - h * (j + 1) / (len(members) + 1)
    for e in edges:
        lane, gutter = lanes[id(e)]
        sx, dx = side_x(boxes, e['src'], gutter), side_x(boxes, e['dst'], gutter)
        y1, y2 = row_y[(e['src'], e['col'])], e['arrive']
        e['points'] = [(sx, y1), (lane, y1), (lane, y2), (dx, y2)]
        segs += [(id(e), a, b) for a, b in zip(e['points'], e['points'][1:]) if a != b]
    return segs


def crossings_of(segs):
    total = 0
    for i, (k1, a1, b1) in enumerate(segs):
        for k2, a2, b2 in segs[i + 1:]:
            if k1 == k2:
                continue
            h1, h2 = a1[1] == b1[1], a2[1] == b2[1]
            if h1 != h2:
                (ha, hb), (va, vb) = ((a1, b1), (a2, b2)) if h1 else ((a2, b2), (a1, b1))
                if min(ha[0], hb[0]) <= va[0] <= max(ha[0], hb[0]) and min(va[1], vb[1]) <= ha[1] <= max(va[1], vb[1]):
                    total += 1
            elif h1 and abs(a1[1] - a2[1]) < 1e-6 and max(min(a1[0], b1[0]), min(a2[0], b2[0])) < min(max(a1[0], b1[0]), max(a2[0], b2[0])):
                total += 100
            elif not h1 and abs(a1[0] - a2[0]) < 1e-6 and max(min(a1[1], b1[1]), min(a2[1], b2[1])) < min(max(a1[1], b1[1]), max(a2[1], b2[1])):
                total += 100
    return total


def score_of(boxes, row_y, combo, orders):
    segs = route(boxes, row_y, combo, orders)
    return (crossings_of(segs), sum(abs(b[0] - a[0]) + abs(b[1] - a[1]) for _, a, b in segs))


def best_orders(boxes, row_y, combo):
    """Ordena as pistas de cada corredor pela altura média da referência e refina por trocas."""
    orders = {}
    for gutter in gutters:
        members = [e for e, g in zip(edges, combo) if g == gutter]
        mid = lambda e: (row_y[0][(e['src'], e['col'])] + row_y[0][(e['dst'], e['pk'])]) / 2
        orders[gutter] = sorted(range(len(members)), key=lambda i: mid(members[i]))
    best = score_of(boxes, row_y, combo, orders)
    improved = True
    while improved:
        improved = False
        for gutter, order in orders.items():
            for i in range(len(order)):
                for j in range(i + 1, len(order)):
                    trial = dict(orders)
                    o = list(order); o[i], o[j] = o[j], o[i]
                    trial[gutter] = o
                    sc = score_of(boxes, row_y, combo, trial)
                    if sc < best:
                        best, orders, order, improved = sc, trial, o, True
    return best, orders


gap_choices = [0.0, 0.5, 1.0, 2.0]
gaps = [[0.0] * len(names) for names in layout]
combo = [edge['options'][0] for edge in edges]
boxes, row_y = build_boxes(gaps)
best = best_orders(boxes, row_y, combo) + (combo, [list(g) for g in gaps])
for _ in range(3):
    for i, edge in enumerate(edges):
        for option in edge['options']:
            c = best[2][:i] + [option] + best[2][i + 1:]
            b, r = build_boxes(best[3])
            trial = best_orders(b, r, c) + (c, best[3])
            if trial[0] < best[0]:
                best = trial
    for ci, names in enumerate(layout):
        for ti in range(len(names)):
            for g in gap_choices:
                gs = [list(x) for x in best[3]]
                gs[ci][ti] = g
                b, r = build_boxes(gs)
                trial = best_orders(b, r, best[2]) + (best[2], gs)
                if trial[0] < best[0]:
                    best = trial
(crossings, _), orders, combo, gaps = best
boxes, rows = build_boxes(gaps)
route(boxes, rows, combo, orders)
assert crossings < 100, 'Há linhas sobrepostas na figura.'


def fmt(point):
    return f'({point[0]:.2f},{point[1]:.2f})'


arrow = lambda name, code: r'\pgfdeclarearrow{name=' + name + r',setup code={\pgfarrowssettipend{0pt}\pgfarrowssetlineend{0pt}\pgfarrowssetbackend{-13pt}\pgfarrowshullpoint{0pt}{3.5pt}\pgfarrowshullpoint{-13pt}{-3.5pt}},drawing code={\pgfsetdash{}{0pt}' + code + '}}%'
bar = lambda x: rf'\pgfpathmoveto{{\pgfpoint{{{x}pt}}{{3.5pt}}}}\pgfpathlineto{{\pgfpoint{{{x}pt}}{{-3.5pt}}}}\pgfusepathqstroke'
crow = r'\pgfpathmoveto{\pgfpoint{0pt}{3.5pt}}\pgfpathlineto{\pgfpoint{-7pt}{0pt}}\pgfpathlineto{\pgfpoint{0pt}{-3.5pt}}\pgfusepathqstroke'
ring = lambda x: rf'\pgfpathcircle{{\pgfpoint{{{x}pt}}{{0pt}}}}{{2.4pt}}\pgfsetfillcolor{{white}}\pgfusepathqfillstroke'
fig = [r'% Gerado por scripts/gerar-dicionario-dados.py. Não editar manualmente.',
       # O símbolo junto à tabela indica a cardinalidade máxima; o mais afastado, a mínima.
       arrow('CF one', bar(-4) + bar(-8)),
       arrow('CF one0', bar(-4) + ring(-9.5)),
       arrow('CF many0', crow + ring(-10.5)),
       arrow('CF many1', crow + bar(-10)),
       r'\resizebox{\linewidth}{!}{%',
       r'\begin{tikzpicture}[font=\footnotesize,'
       r'cell/.style={draw=black!70,anchor=north west,minimum width=' + f'{W}' + r'cm,text width=' + f'{W - 0.28:.2f}' + r'cm,minimum height=' + f'{ROW}' + r'cm,inner xsep=0.14cm,inner ysep=0pt,align=left,fill=white},'
       r'head/.style={cell,fill=black!12,align=center},'
       r'rel/.style={semithick,draw=black!80,line join=round,preaction={draw=white,line width=2.6pt,-}}]']
for edge in edges:
    tip = 'CF one0' if edge['optional'] else 'CF one'
    fig.append(r'\draw[rel,{CF many0}-{' + tip + '}] ' + ' -- '.join(fmt(p) for p in edge['points']) + ';')
row_y, row_top = rows
for table in tables:
    x, top, _, bottom = boxes[table.name]
    fig.append(rf'\node[head] at ({x:.2f},{top:.2f}) {{{plain(table.name)}}};')
    for column in table.columns:
        y, h = row_top[(table.name, column.name)]
        label = r'\makebox[1.3cm][l]{\textsf{\scriptsize ' + key_label(column) + '}}' + plain(column.name) + r'\hfill\textsf{\scriptsize ' + tipo_curto(column) + '}'
        fig.append(rf'\node[cell,minimum height={h:.2f}cm] at ({x:.2f},{y:.2f}) {{{label}}};')
    fig.append(rf'\draw[semithick] ({x:.2f},{top:.2f}) rectangle ({x + W:.2f},{bottom:.2f});')
legend_y = min(box[3] for box in boxes.values()) - 0.9
lx = columns_x[0] - GW
fig += [
    rf'\node[anchor=west,font=\footnotesize\bfseries] at ({lx:.2f},{legend_y:.2f}) {{Cardinalidade (mínima, máxima):}};',
    rf'\draw[rel,-{{CF one}}] ({lx + 5.6:.2f},{legend_y:.2f}) -- ++(1.1,0) node[right,black] {{um e somente um (1,1)}};',
    rf'\draw[rel,-{{CF one0}}] ({lx + 11.2:.2f},{legend_y:.2f}) -- ++(1.1,0) node[right,black] {{zero ou um (0,1)}};',
    rf'\draw[rel,-{{CF many0}}] ({lx + 5.6:.2f},{legend_y - 0.7:.2f}) -- ++(1.1,0) node[right,black] {{zero ou muitos (0,N)}};',
    rf'\draw[rel,-{{CF many1}}] ({lx + 11.2:.2f},{legend_y - 0.7:.2f}) -- ++(1.1,0) node[right,black] {{um ou muitos (1,N)}};',
    r'\end{tikzpicture}}',
]
(VOLUME/'Figuras/esquema-banco-atual.tex').write_text('\n'.join(fig)+'\n')
print(f'{len(tables)} tabelas, {sum(len(t.columns) for t in tables)} atributos, {fk_count} chaves estrangeiras documentadas; {crossings} cruzamentos na figura.')
