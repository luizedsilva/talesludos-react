"""Monta os sprites de reação do personagem (alegre e triste) usados pelo motor do jogo.

As imagens em originais/ trazem 8 quadros lado a lado, mas sem grade regular: a distância entre
os quadros e a posição do boneco variam. Este script recorta cada quadro, alinha todos pela sombra
no chão (centro horizontal e linha de base) e grava uma tira com 8 células do mesmo tamanho em
public/game/media/, pronta para animar com background-position e steps(8).

Uso, na raiz do repositório:  python3 scripts/sprites/montar.py
Requer Pillow (pip install pillow).
"""
from pathlib import Path

from PIL import Image

AQUI = Path(__file__).resolve().parent
DESTINO = AQUI.parent.parent / 'public' / 'game' / 'media'
QUADROS = 8
RUIDO = 8          # alfa abaixo disto é sujeira da imagem e vira transparente
ALTURA_FINAL = 256  # altura da célula no sprite final (px)
MARGEM = 6         # folga em volta do conteúdo (px, na escala original)


def colunas_com_conteudo(alfa, limite):
    w, h = alfa.size
    px = alfa.load()
    return [any(px[x, y] > limite for y in range(h)) for x in range(w)]


def trechos(colunas):
    """Faixas contínuas de colunas com conteúdo: [(início, fim), ...]."""
    faixas, inicio = [], None
    for x, tem in enumerate(colunas + [False]):
        if tem and inicio is None:
            inicio = x
        elif not tem and inicio is not None:
            faixas.append((inicio, x))
            inicio = None
    return faixas


def recortar_quadros(img):
    alfa = img.getchannel('A')
    # O boneco (alfa alto) separa bem os quadros; os cortes ficam no meio dos espaços vazios.
    faixas = trechos(colunas_com_conteudo(alfa, 10))
    faixas = sorted(sorted(faixas, key=lambda f: f[1] - f[0], reverse=True)[:QUADROS])
    if len(faixas) != QUADROS:
        raise SystemExit(f'esperava {QUADROS} quadros, achei {len(faixas)}')
    cortes = [0] + [(faixas[i][1] + faixas[i + 1][0]) // 2 for i in range(QUADROS - 1)] + [img.width]
    return [img.crop((cortes[k], 0, cortes[k + 1], img.height)) for k in range(QUADROS)]


def limpar(quadro):
    r, g, b, a = quadro.split()
    a = a.point(lambda v: 0 if v < RUIDO else v)
    return Image.merge('RGBA', (r, g, b, a))


def ancora(quadro):
    """Centro da sombra no chão (x) e a linha de base (y): o ponto que fica fixo entre os quadros."""
    a = quadro.getchannel('A')
    caixa = a.getbbox()
    base = caixa[3]
    # sombra: pixels semitransparentes nas últimas linhas do quadro
    faixa = a.crop((0, base - 8, a.width, base))
    px = faixa.load()
    xs = [x for x in range(faixa.width) for y in range(faixa.height) if 0 < px[x, y] < 200]
    if not xs:
        xs = [caixa[0], caixa[2]]
    return (min(xs) + max(xs)) / 2, base


def medir(nome):
    img = Image.open(AQUI / 'originais' / f'{nome}.png').convert('RGBA')
    quadros = [limpar(q) for q in recortar_quadros(img)]
    ancoras = [ancora(q) for q in quadros]
    caixas = [q.getchannel('A').getbbox() for q in quadros]
    # célula: cabe o quadro mais largo para cada lado da âncora e o mais alto acima da base
    esq = max(ax - c[0] for (ax, _), c in zip(ancoras, caixas)) + MARGEM
    dir_ = max(c[2] - ax for (ax, _), c in zip(ancoras, caixas)) + MARGEM
    meia = int(max(esq, dir_) + 0.5)  # simétrica: a âncora fica no centro da célula
    acima = int(max(base - c[1] for (_, base), c in zip(ancoras, caixas)) + MARGEM)
    return quadros, ancoras, meia, acima


def montar(nome, quadros, ancoras, meia, acima):
    larg, alt = 2 * meia, acima + MARGEM
    tira = Image.new('RGBA', (larg * QUADROS, alt), (0, 0, 0, 0))
    for k, (q, (ax, base)) in enumerate(zip(quadros, ancoras)):
        tira.alpha_composite(q, (int(round(k * larg + meia - ax)), int(round(acima - base))))

    escala = ALTURA_FINAL / alt
    celula = round(larg * escala)
    final = tira.resize((celula * QUADROS, ALTURA_FINAL), Image.LANCZOS)
    final.save(DESTINO / f'{nome}.png', optimize=True)
    print(f'{nome}.png: {QUADROS} quadros de {celula} x {ALTURA_FINAL} px '
          f'(sombra a {round(acima * escala)} px do topo)')


if __name__ == '__main__':
    # As duas tiras usam a mesma altura acima do chão: assim o boneco tem o mesmo tamanho
    # e pisa na mesma linha nas duas reações (o CSS usa a mesma altura para as duas).
    medidas = {nome: medir(nome) for nome in ('alegre', 'triste')}
    acima = max(m[3] for m in medidas.values())
    for nome, (quadros, ancoras, meia, _) in medidas.items():
        montar(nome, quadros, ancoras, meia, acima)
