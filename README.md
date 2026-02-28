# Amali Estética Avançada — Website Demo

Demo frontend completo para a rede de clínicas Amali Estética Avançada, desenvolvido com Next.js 14+ App Router.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** CSS Modules + CSS custom properties (design tokens)
- **Ícones:** Lucide React
- **Imagens:** next/image com placeholders Unsplash

## Identidade Visual

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#8E1F2D` | Bordô — cor principal |
| `--color-rose-gold` | `#C49A6C` | Rose-gold — detalhe premium |
| `--color-off-white` | `#F8F6F4` | Fundo de seções |

Fontes: **Cormorant Garamond** (display/títulos) + **Inter** (corpo)

## Estrutura de Páginas

```
/                          → Home (9 seções)
/procedimentos             → Grid de todos os procedimentos
/procedimentos/botox
/procedimentos/preenchimento-labial
/procedimentos/bioestimulador
/procedimentos/harmonizacao-facial
/procedimentos/rinomodelacao
/procedimentos/lipoenzimatica
/unidades                  → 5 unidades com Google Maps
/antes-e-depois            → Slider before/after interativo
/sobre                     → História, valores, equipe
/blog                      → Grid de artigos
/blog/botox-mitos-verdades
/blog/bioestimulador-colageno
/blog/harmonizacao-facial-guia
/contato                   → Formulário + sidebar de unidades
/politica-de-privacidade
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## Deploy (Vercel)

1. Faça push do repositório para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Clique em **Deploy** — configuração automática detectada

## Unidades

| Unidade | Endereço |
|---|---|
| Guarulhos | Av. Salgado Filho, 1913, sala 4 |
| Artur Alvim | Rua Dr. Campos Moura, 162, sala 4 |
| Barra Funda | Rua Dr. Alfredo De Castro, 200, conj 1707 |
| Praça da Árvore | Av. Jabaquara, 891, sala 11 |
| Santana | Rua Duarte Azevedo, 431, sala 41 |

WhatsApp: **(11) 93330-2691**  
Horário: Segunda a Sexta 9h–19h | Sábado 9h–14h

---

Desenvolvido por **Global Landing** · Demo para Amali Estética Avançada
