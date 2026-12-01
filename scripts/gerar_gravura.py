"""Gera a paisagem da home a partir da gravura: tinta azul, papel creme e céu transparente.

Uso (na raiz do projeto):  python scripts/gerar_gravura.py
Requer Pillow, NumPy e SciPy.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "public" / "images" / "amp-card-benjamin.jpg"
DESTINO = RAIZ / "public" / "images" / "home-gravura.webp"

TINTA = np.array([11, 50, 122], dtype=np.float32)
PAPEL = np.array([243, 233, 208], dtype=np.float32)

cinza = np.asarray(Image.open(ORIGEM).convert("L"), dtype=np.float32)
altura, largura = cinza.shape

# 1. Nivela o papel, para manchas e transparência do verso não virarem tinta.
reduzida = ndimage.zoom(cinza, 0.25, order=1)
fundo = ndimage.gaussian_filter(ndimage.maximum_filter(reduzida, size=15), 8)
fundo = ndimage.zoom(fundo, (altura / fundo.shape[0], largura / fundo.shape[1]), order=1)
plano = np.clip(cinza / np.maximum(fundo, 1), 0, 1)
tinta = np.clip((0.80 - plano) / (0.80 - 0.28), 0, 1)

# Apaga pontinhos soltos e a faixa inferior, onde só há manchas do papel.
manchas, total = ndimage.label(tinta > 0.12)
tamanhos = ndimage.sum(np.ones_like(tinta), manchas, np.arange(1, total + 1))
tinta[np.isin(manchas, np.flatnonzero(tamanhos < 40) + 1)] = 0
tinta *= np.clip((altura * 0.975 - np.arange(altura)) / 30, 0, 1)[:, None]
tinta[:, int(largura * 0.945) :] = 0  # à direita disso só há manchas

# 2. Contorno superior: acompanha o desenho, com uma folga de papel em volta.
densidade = ndimage.uniform_filter((tinta > 0.6).astype(np.float32), size=15)
traco = densidade > 0.12
rotulos, n = ndimage.label(traco)
areas = ndimage.sum(traco, rotulos, np.arange(1, n + 1))
traco = np.isin(rotulos, np.flatnonzero(areas > 250) + 1)
traco[: int(altura * 0.05)] = False
traco[:, :180] = False  # manchas nas bordas do papel
traco[:, -180:] = False

x = np.arange(largura)
horizonte = altura * 0.60 + 26 * np.sin(x / 231 + 0.9) + 13 * np.sin(x / 87 + 1.7)
topo = np.where(traco.any(axis=0), traco.argmax(axis=0), altura).astype(np.float32)
topo = np.minimum(topo - 30, horizonte)
topo = ndimage.minimum_filter1d(topo, 91)
topo = ndimage.gaussian_filter1d(topo, 22)

# 3. Céu transparente acima do contorno, com borda levemente irregular.
gerador = np.random.default_rng(7)
ruido = ndimage.gaussian_filter1d(gerador.standard_normal(largura), 3) * 7
linhas = np.arange(altura)[:, None]
opacidade = np.clip((linhas - (topo + ruido)[None, :]) / 2.5, 0, 1)

# 4. Traços horizontais soltos logo abaixo do contorno, como céu gravado.
distancia = linhas - (topo + ruido)[None, :]
trama = ndimage.gaussian_filter(gerador.standard_normal(cinza.shape), (0.6, 14))
trama /= trama.std()
riscos = ((linhas % 9) < 3) & (trama > 0.35)
suave = np.clip(1 - distancia / 55, 0, 1) * (distancia > 0)
tinta = np.maximum(tinta, riscos * suave * 0.75)

cor = PAPEL + (TINTA - PAPEL) * tinta[..., None]
saida = np.dstack([cor, opacidade * 255]).clip(0, 255).astype(np.uint8)
primeira = max(int(np.argmax(opacidade.max(axis=1) > 0)) - 4, 0)
imagem = Image.fromarray(saida[primeira:], "RGBA")
imagem.save(DESTINO, "WEBP", quality=84, method=6, alpha_quality=100)
print(f"{DESTINO.name}: {imagem.width}x{imagem.height}, {DESTINO.stat().st_size // 1024} KB")
