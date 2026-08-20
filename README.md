# Site Luzbela Iluminação — Guia rápido

O site já está com as 10 fotos que você enviou aplicadas nos lugares certos.
Ele é dividido em 4 partes, sempre juntas na mesma pasta:

```
luzbela-site/
├── index.html      ← estrutura e conteúdo do site (textos, seções)
├── style.css        ← toda a aparência (cores, fontes, layout, animações)
├── script.js          ← todo o comportamento (menu, WhatsApp, filtros)
├── README.md            ← este guia
└── images/
    ├── lustre01.png … lustre10.png
```

Se algum desses arquivos for movido separadamente dos outros, o site perde
o estilo ou os botões param de funcionar — sempre mantenha tudo junto.

## Onde cada foto foi usada

| Arquivo         | Onde aparece no site                          |
|------------------|------------------------------------------------|
| `lustre08.png`   | Seção **Sobre nós** — foto do showroom          |
| `lustre01.png`   | Mostruário — Lustre Cristal Anel Duplo          |
| `lustre03.png`   | Mostruário — Lustre Imperial Dourado            |
| `lustre05.png`   | Mostruário — Pendente Cristal Cascata           |
| `lustre04.png`   | Mostruário — Pendente LED Assinatura            |
| `lustre06.png`   | Mostruário — Pendente Linear Ondulado           |
| `lustre02.png`   | Mostruário — Arandela Lanterna Preta            |
| `lustre10.png`   | Mostruário — Arandela Cristal Dourada           |
| `lustre09.png`   | Mostruário — Arandela Ondulada LED              |
| `lustre07.png`   | Mostruário — Arandela Redonda LED (categoria "Spots & Plafons") |

**Nota:** os nomes dos produtos (ex.: "Pendente Cristal Cascata") e as
descrições curtas foram criados por mim a partir do que aparece na foto —
ajuste como preferir, é só editar o texto dentro de cada `<h4>` e `<p>` na
seção `#mostruario` do `index.html`.

Não recebi nenhuma foto de **fita LED**, então removi temporariamente esse
botão de filtro (ele está comentado no código, logo acima da grade de
produtos). Quando tiver fotos dessa categoria, basta descomentar o botão e
adicionar um novo bloco de produto com `data-category="led"`.

## 1. Como adicionar mais fotos no futuro

Cada produto do mostruário é um bloco assim:

```html
<div class="showcase-item reveal" data-category="lustres">
  <div class="showcase-photo-wrap">
    <img class="showcase-photo" src="images/lustre01.png" alt="Lustre Cristal Anel Duplo">
  </div>
  <div class="showcase-cap">
    <span class="cat">Lustres</span>
    <h4>Lustre Cristal Anel Duplo</h4>
    <p>Dois anéis suspensos em cristal facetado</p>
  </div>
</div>
```

Para adicionar um produto novo:
1. Salve a foto dentro da pasta `images/`.
2. Copie um bloco `<div class="showcase-item">...</div>` inteiro (do
   início ao fim) e cole logo abaixo do último produto.
3. Troque o `src` da imagem, o `data-category` (`lustres`, `pendentes`,
   `arandelas`, `spots` ou `led`) e os textos de categoria/nome/descrição.

Categorias disponíveis nos filtros hoje: **Lustres, Pendentes, Arandelas,
Spots & Plafons**. Fotos com proporção parecida (quadradas ou próximas
disso) deixam a grade mais alinhada.

## 2. Como configurar o WhatsApp

No arquivo `script.js`, logo no início, procure por:

```js
const WHATSAPP_NUMBER = "5562994125853";
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Luzbela Iluminação...";
```

- `WHATSAPP_NUMBER`: 55 + DDD + número, sem espaços, traços ou parênteses.
- `WHATSAPP_MESSAGE`: mensagem que já vem pronta quando o cliente clica
  para falar com vocês.

Todos os botões "Falar no WhatsApp" do site usam essa mesma configuração
automaticamente.

## 3. Informações que você deve conferir antes de publicar

Alguns pontos foram preenchidos com dados públicos ou como exemplo, e vale
conferir antes de publicar (marcados com o comentário `CONFIG` no código):

- **Endereço completo** (seção Localização): confirme número da sala/loja.
- **Horário de funcionamento** (seção Localização): coloquei um horário
  comercial padrão como exemplo — ajuste para o horário real.
- **Formas de pagamento** (seção Pagamento): Pix, cartão de crédito,
  cartão de débito e dinheiro. Confirme se há parcelamento, bandeiras
  específicas ou outras formas e ajuste os textos dos cartões.
- **Telefone fixo**: `(62) 3295-0409` — confirme se ainda está ativo.

## 4. Como testar o site

Dê duplo clique no arquivo `index.html` — ele abre direto no navegador,
carregando automaticamente `style.css`, `script.js` e as fotos da pasta
`images/` que estão na mesma pasta.

## 5. Como publicar (deixar no ar)

- **Netlify / Vercel (grátis e simples):** crie uma conta, arraste a pasta
  `luzbela-site` inteira para o painel e pronto — ele gera um link público.
- **Hospedagem paga (Hostinger, GoDaddy etc.):** envie os arquivos via FTP
  ou pelo gerenciador de arquivos do painel, mantendo a mesma estrutura de
  pastas (index.html + style.css + script.js + images/).
- **Domínio próprio:** depois de publicar, você pode apontar um domínio
  como `www.luzbelailuminacao.com.br` para o site em qualquer um dos
  serviços acima.

## 6. Estrutura das seções (abas do menu)

| Seção          | O que mostra                                          |
|----------------|--------------------------------------------------------|
| Início         | Chamada principal + botões de ação                     |
| Sobre nós      | Texto institucional + foto do showroom                  |
| Mostruário     | Galeria de 9 produtos com filtro por categoria          |
| Localização    | Endereço, telefone, horário, Instagram e mapa           |
| Pagamento      | Formas de pagamento aceitas (sem preços)                |

## 7. Personalização de cores e fontes

As cores e fontes ficam centralizadas no topo do `style.css`, dentro de
`:root`:

```css
--black:   #0c0b0a;   /* preto */
--ivory:   #faf7f0;   /* branco/marfim */
--gold:    #c6a15b;   /* dourado */
```

Para ajustar o tom do dourado ou do branco, basta trocar esses valores —
o site inteiro usa essas variáveis, então a mudança se aplica em todo
lugar automaticamente.

---

Qualquer dúvida para editar, é só me chamar novamente com o arquivo em mãos. 💡
