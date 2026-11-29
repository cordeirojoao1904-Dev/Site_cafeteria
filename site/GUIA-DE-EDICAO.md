# Guia de edição · Site Verde Vivo Café

Este guia ensina a alterar o site sozinho, sem precisar entender de programação. Quase tudo se resolve em **um único arquivo**: `js/config.js`.

---

## 0. Antes de começar

**O que você precisa**
- Um editor de texto. O Bloco de Notas funciona, mas o **Visual Studio Code** (gratuito, code.visualstudio.com) é melhor, porque colore o código e ajuda a achar erros.
- Um navegador (Chrome, Edge, Firefox).

**Como ver o site no seu computador**
1. Abra a pasta do projeto.
2. Dê dois cliques em `index.html`. O site abre no navegador.
3. Depois de editar e **salvar** um arquivo (Ctrl+S), volte ao navegador e aperte **F5** para atualizar.

**Faça backup.** Antes de editar, copie a pasta inteira e cole em outro lugar. Se algo der errado, basta voltar à cópia.

---

## 1. Mapa do projeto: o que cada arquivo faz

```
site/
├── index.html          Estrutura da página (raramente você edita)
├── css/
│   └── style.css       Cores, fontes e aparência (edite para mudar o visual)
├── js/
│   ├── config.js       ★ TEXTOS, PREÇOS, HORÁRIOS, CONTATOS, REDES, FOTOS
│   └── app.js          Faz o site funcionar (não precisa editar)
├── images/             Coloque aqui as suas fotos
└── GUIA-DE-EDICAO.md   Este guia
```

**Resumo:**

| Quero mudar... | Arquivo |
|---|---|
| Textos, preços, horários, telefone, endereço, redes, nomes de fotos | `js/config.js` |
| Cores e fontes | `css/style.css` (no topo) |
| Nomes dos botões do menu superior | `index.html` |
| Criar uma seção nova | `index.html` + `css/style.css` |
| Adicionar fotos | pasta `images/` + `js/config.js` |

---

## 2. As 4 regras de ouro ao editar o `config.js`

1. **Mude só o que está entre aspas.** Em `titulo: "Galeria"`, só a palavra `Galeria` pode mudar.
2. **Não apague** aspas, vírgulas no fim das linhas, chaves `{ }` nem colchetes `[ ]`.
3. **Aspas dentro do texto:** escreva `\"`. Exemplo: `"Chamado de \"Verde\" pelos clientes"`.
4. **A última linha de uma lista não leva vírgula**, e todas as outras levam. Se esquecer uma vírgula, o site fica em branco.

**Avisos amarelos:** tudo que estiver entre `[colchetes]` dentro de um texto aparece destacado em amarelo no site. É um lembrete de que falta preencher. Quando você troca pelo texto real, o amarelo some sozinho.

**Se o site ficar em branco** depois de editar: você provavelmente apagou uma aspas ou vírgula. Veja a seção 5 deste guia.

---

## 3. Tutoriais passo a passo

### Tarefa 1 · Trocar as imagens por fotos reais

O site já vem com **19 fotos do Instagram do restaurante** na pasta `images/` (veja o inventário na seção 7). Para trocar qualquer uma por uma foto melhor:

**Passo 1. Prepare a foto nova.**
- Formato: `.jpg` (ou `.webp`).
- Nome: minúsculas, sem acento, sem espaço. Use `-` no lugar do espaço. Certo: `prato-feijoada.jpg`. Errado: `Prato Feijoada (1).JPG`.
- Tamanho: reduza para no máximo **1600 px de largura** e menos de **500 KB**. Fotos pesadas deixam o site lento no celular. Sites gratuitos como squoosh.app fazem isso.

**Passo 2. Copie a foto para a pasta `images/`.** Para **substituir** uma foto existente sem mexer em código, basta dar à nova foto **exatamente o mesmo nome** da antiga (por exemplo `hero.jpg`) e sobrescrever o arquivo.

**Passo 3. Se usou um nome novo,** abra `js/config.js`, vá até `imagens:` e troque o caminho:

```js
hero: "images/hero.jpg",                 // ← troque pelo nome da sua foto
descricaoHero: "Descreva o que aparece na foto",
```

**Passo 4. Salve e aperte F5.**

**Onde cada foto aparece**

| Campo no config.js | Onde aparece | Formato ideal |
|---|---|---|
| `imagens.hero` | Moldura em arco da primeira tela | Vertical (4:5), 1000×1250 |
| `imagens.sobre` | Ao lado do texto de apresentação | Vertical (4:5), 800×1000 |
| `imagens.galeria` | Galeria principal | Qualquer formato |
| `imagens.instagram` | Galeria secundária (seção Instagram) | Quadrada, 600×600 |
| `cardapio[...].foto` | Foto ao lado de cada categoria do cardápio | Horizontal (5:4), 800×640 |
| `imagens.heroFundo` | Fundo da primeira tela em tela cheia (opcional) | Horizontal, 1920×1080 |
| `imagens.fundoExperiencia` | Fundo da faixa verde "A experiência" (opcional) | Horizontal, 1920×900 |

**Galeria: adicionar, remover e enquadrar**
- Para adicionar: copie uma linha `{ arquivo: ..., descricao: ..., posicao: ... }`, cole abaixo e edite. Para remover: apague a linha.
- A grade fica completa com **7 fotos** (a 1ª aparece grande, a 4ª alta e a 5ª larga). Com outro número, pode sobrar um espaço vazio no fim.
- `posicao` escolhe qual parte da foto aparece quando ela é cortada para caber: `"center"` (meio), `"top"` (topo), `"bottom"` (base) ou `"center 30%"` (um pouco acima do meio). Se um rosto ou prato ficou cortado, ajuste esse valor.
- `descricao` é lida por leitores de tela e ajuda no Google. Descreva o que realmente aparece.

**Fotos do cardápio:** cada categoria tem `foto` e `descricaoFoto`. Para não mostrar foto numa categoria, deixe `foto: ""`.

**Se a foto não aparecer:** confira o nome, a extensão (`.jpg` não é `.jpeg`) e maiúsculas/minúsculas.

---

### Tarefa 2 · Alterar títulos, subtítulos e textos

Tudo fica em `js/config.js`, dentro de `textos:`.

**Exemplo.** Mudar o subtítulo da primeira tela:

```js
// ANTES
subtitulo: "Café da manhã e almoço à beira da BR-232, em Moreno-PE.",

// DEPOIS
subtitulo: "Seu texto novo aqui.",
```

**Onde está cada texto**

| O que aparece no site | Caminho no config.js |
|---|---|
| Título grande da primeira tela | `textos.hero.tituloInicio` e `tituloDestaque` |
| Frase abaixo do título | `textos.hero.subtitulo` |
| Texto dos botões da primeira tela | `textos.hero.botaoCardapio`, `botaoLocalizacao` |
| Seção de apresentação | `textos.sobre.titulo`, `subtitulo`, `texto` |
| Os 3 blocos "Ambiente / Cozinha / Atendimento" | `textos.experiencia.itens` |
| Título e frase da galeria | `textos.galeria` |
| Título, frase e aviso do cardápio | `textos.cardapio` |
| Café da manhã e almoço (título e descrição) | `refeicoes.cafeDaManha` e `refeicoes.almoco` |

**Parágrafos longos:** escreva tudo em uma linha dentro das aspas. Para pular linha dentro de um texto não há atalho simples; prefira dividir em dois campos.

**Para mudar os nomes do menu superior** (Sobre, Cardápio...), abra `index.html` e procure por `<ul class="menu">`. Troque só a palavra entre `>` e `</a>`:

```html
<li><a href="#cardapio">Cardápio</a></li>   ← mude "Cardápio"
```

Não mude o que está dentro de `href="..."`, pois é o endereço da seção.

---

### Tarefa 3 · Modificar preços e descrições do cardápio

No `config.js`, procure por `cardapio:`. Cada item tem esta forma:

```js
{ nome: "[Nome do item 1]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
```

**Exemplo de como preencher** (os valores abaixo são **apenas de exemplo**; use os do restaurante):

```js
{ nome: "Nome do prato", descricao: "Ingredientes e como é servido", preco: "R$ 00,00" },
```

- `nome`: nome do prato.
- `descricao`: frase curta. Se não quiser descrição, deixe `descricao: ""`.
- `preco`: é um texto livre. Escreva `"R$ 25,00"`, `"25,00"` ou `"a partir de R$ 12,00"`.

Para mudar o preço depois, altere só o conteúdo de `preco`.

A foto de cada categoria fica em `foto:` logo abaixo do nome da categoria. **As fotos do cardápio são apenas ilustrativas** e não identificam pratos específicos; troque-as por fotos dos pratos reais quando tiver.

---

### Tarefa 4 · Adicionar ou remover produtos (e categorias)

**Adicionar um produto**
1. Ache a categoria (por exemplo `categoria: "Bebidas"`).
2. Copie **uma linha inteira** de item.
3. Cole logo abaixo.
4. Edite nome, descrição e preço.
5. Confira que **todas as linhas têm vírgula no fim, exceto a última** da lista.

```js
itens: [
  { nome: "Item A", descricao: "...", preco: "R$ 00,00" },   // tem vírgula
  { nome: "Item B", descricao: "...", preco: "R$ 00,00" }    // última: sem vírgula
]
```

**Remover um produto:** apague a linha inteira dele. Se apagar a última, tire a vírgula da nova última linha.

**Adicionar uma categoria nova** (ex.: "Lanches"): copie o bloco completo de uma categoria, de `{` até `}`, cole logo depois (com vírgula separando) e mude o `categoria:` e os itens. A nova aba aparece sozinha.

**Remover uma categoria:** apague o bloco inteiro dela.

---

### Tarefa 5 · Alterar telefone, WhatsApp, endereço e horários

Tudo em `js/config.js`.

**Contato e endereço** (bloco `contato:`)

```js
telefoneExibido: "(81) 99219-7598",   // escrito no site
telefoneNumero: "5581992197598",      // link de ligar: só números, com 55 + DDD
whatsappNumero: "5581992197598",      // botão verde flutuante
mensagemWhatsapp: "Olá! Vim pelo site do Verde Vivo Café.",
enderecoLinha1: "BR-232, Km 24",
enderecoLinha2: "Moreno, Pernambuco",
buscaNoMapa: "Verde Vivo Café, BR-232 Km 24, Moreno, PE",
```

⚠️ Ao mudar o número, mude os **três** campos (`telefoneExibido`, `telefoneNumero`, `whatsappNumero`). Nos números, **não use** espaço, parênteses, traço nem `+`.

**Horários** (bloco `refeicoes:`)

```js
horarios: [
  ["Segunda a sexta", "[A confirmar]"],
  ["Sábado",          "[A confirmar]"],
  ["Domingo",         "[A confirmar]"]
]
```

Troque `[A confirmar]` pelo horário real, escrito do jeito que quiser. Para adicionar uma linha (ex.: feriados), copie uma linha e cole abaixo. Para dias fechados, escreva `"Fechado"`.

**Mapa interativo (opcional)**
1. Abra o Google Maps no computador e procure o restaurante.
2. Clique em **Compartilhar → Incorporar um mapa → Copiar HTML**.
3. No texto copiado, pegue **somente** o endereço que está dentro de `src="..."` (começa com `https://www.google.com/maps/embed?...`).
4. Cole em `mapaIncorporado: "COLE_AQUI"`.

Sem isso, o site mostra um cartão simples e o botão "Abrir no Google Maps" continua funcionando.

---

### Tarefa 6 · Alterar links das redes sociais

No `config.js`, bloco `redes:`.

```js
redes: {
  instagram: { usuario: "@verdevivocafe", url: "https://instagram.com/verdevivocafe" },
  facebook:  { url: "" },
  tiktok:    { url: "" },
  youtube:   { url: "" }
}
```

- **Para mudar:** troque o link completo (com `https://`).
- **Para mostrar outra rede:** preencha o `url` dela (por exemplo `facebook: { url: "https://facebook.com/seu-perfil" }`). Ela aparece sozinha no rodapé.
- **Para esconder:** deixe `url: ""`.
- O Instagram é obrigatório, pois a seção do Instagram usa os dois campos.

---

### Tarefa 7 · Modificar cores, fontes e elementos visuais

**Cores.** Abra `css/style.css`. No topo há uma área comentada **"CORES E FONTES: edite aqui"**:

```css
--forest:#1f3a2b;   /* verde-escuro */
--olive:#6b7240;    /* verde-oliva */
--beige:#ece3d0;    /* bege */
--sand:#f6f1e6;     /* fundo geral */
```

Troque o código depois do `#` por outro. Para achar códigos, use um seletor de cores (pesquise "color picker" no Google) e copie o valor que começa com `#`. Mudando em um só lugar, o site inteiro acompanha.

**Fontes.** São duas: uma para títulos (`--serif`, hoje Fraunces) e outra para textos (`--sans`, hoje Figtree).
1. Escolha fontes em **fonts.google.com**.
2. Na página da fonte, clique em **Get embed code → Web → `<link>`** e copie a linha `<link href="https://fonts.googleapis.com/css2?family=...">`.
3. Em `index.html`, ache o comentário `<!-- FONTES -->` e **substitua a linha `<link href="https://fonts.googleapis.com/css2...`** pela nova.
4. Em `css/style.css`, troque o nome na variável, por exemplo:
   `--serif:"Playfair Display",Georgia,serif;`

**Arredondamento, espaços e tamanhos.** Ficam em `style.css`. Para mudar o tamanho dos títulos, procure `h2{font-size:...}`. Mudanças aqui alteram o design, então altere uma coisa de cada vez e confira no navegador.

---

### Tarefa 8 · Alterar imagens de fundo e banners

- **Foto principal da primeira tela:** `imagens.hero` (moldura em arco ao lado do título). É a foto de maior impacto, então escolha a melhor.
- **Fundo da primeira tela em tela cheia (banner):** `imagens.heroFundo`. Vem vazio de propósito: as fotos atuais são pequenas e ficariam borradas esticadas na tela toda. Use só com uma foto grande (1920 px de largura). O campo `escurecimentoHero` (de `0` a `1`) escurece o fundo para o texto branco ficar legível.
- **Fundo da faixa verde "A experiência":** `imagens.fundoExperiencia` (opcional) e `escurecimentoExperiencia`.

```js
heroFundo: "images/banner.jpg",
escurecimentoHero: 0.5,
```

---

### Tarefa 9 · Adicionar uma nova seção ao site

Exemplo: uma seção "Eventos". Siga os 3 passos.

**Passo 1. Em `index.html`**, antes do comentário `<!-- Para criar uma NOVA SEÇÃO ... -->`, cole:

```html
<section id="eventos">
 <div class="wrap reveal">
  <h2>Título da seção</h2>
  <p class="lead">Texto de apresentação da seção.</p>
 </div>
</section>
```

- `id="eventos"`: nome interno, sem acento nem espaço.
- `class="wrap"`: mantém o conteúdo centralizado e alinhado com o resto do site.
- `class="reveal"`: faz a seção surgir suavemente ao rolar (opcional).
- `class="lead"`: parágrafo de destaque (opcional).

**Passo 2. Coloque a seção no menu.** Ainda em `index.html`, dentro de `<ul class="menu">`, adicione:

```html
<li><a href="#eventos">Eventos</a></li>
```

**Passo 3. Se quiser editar o texto pelo config.** Em `config.js`, dentro de `textos:`, crie:

```js
eventos: {
  titulo: "Título da seção",
  subtitulo: "Texto de apresentação."
},
```

E no HTML use `data-txt`:

```html
<h2 data-txt="textos.eventos.titulo"></h2>
<p class="lead" data-txt="textos.eventos.subtitulo"></p>
```

**Fundo diferente.** Para alternar o fundo, use as classes já existentes: `class="cardapio"` (fundo bege) ou `class="exp"` (fundo verde-escuro). Exemplo: `<section class="cardapio" id="eventos">`.

---

## 4. Publicar o site

O projeto é apenas uma pasta de arquivos. Suba **a pasta inteira (sem alterar a estrutura)** em um serviço de hospedagem de sites estáticos, como Netlify (arraste a pasta `site` para a página de deploy), Cloudflare Pages, GitHub Pages ou a hospedagem do seu domínio (envie para a pasta `public_html`). O arquivo `index.html` precisa ficar na raiz.

Depois de publicar, **teste no celular**: botão do WhatsApp, ligar, mapa, menu e cardápio.

---

## 5. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Site em branco ou sem nada do cardápio | Falta uma vírgula, aspas ou chave no `config.js` | Abra o `config.js` no VS Code: linhas com erro ficam sublinhadas em vermelho. Confira a vírgula da linha anterior |
| Pressionei F5 e nada mudou | Arquivo não foi salvo | Ctrl+S e F5 (ou Ctrl+F5) |
| Foto não aparece | Caminho ou nome errado | Confira maiúsculas, extensão e se a foto está em `images/` |
| Foto aparece cortada | O site recorta fotos para caber no quadro | Use fotos no formato sugerido (tabela da tarefa 1) |
| Texto branco ilegível sobre a foto | Foto muito clara | Aumente `escurecimentoHero` |
| WhatsApp abre número errado | Número com símbolos ou sem `55` | Só números: `55` + DDD + número |
| Acento aparece estranho (ã vira Ã£) | Arquivo salvo em codificação errada | Salve como **UTF-8** (no VS Code: barra inferior → "Salvar com codificação" → UTF-8) |
| Fonte nova não carrega | Link da fonte não foi trocado no `index.html` | Refaça os passos da tarefa 7 |

---

## 6. Lista final: o que ainda precisa ser preenchido antes de entregar o site

Marque cada item ao concluir. Tudo isso está no `js/config.js`, exceto onde indicado.

### Textos
- [ ] `textos.sobre.texto` (história e proposta do restaurante)
- [ ] `textos.experiencia.subtitulo`
- [ ] `textos.experiencia.itens` (3 textos: Ambiente, Cozinha, Atendimento)
- [ ] `textos.galeria.subtitulo`
- [ ] `textos.cardapio.subtitulo`
- [ ] `refeicoes.cafeDaManha.descricao`
- [ ] `refeicoes.almoco.descricao`
- [ ] Revisar com o cliente os textos já escritos como sugestão: `textos.hero.subtitulo`, `textos.sobre.titulo`, `textos.sobre.subtitulo`, `textos.cardapio.aviso`

### Horários
- [ ] Café da manhã: segunda a sexta, sábado, domingo (e feriados, se houver)
- [ ] Almoço: segunda a sexta, sábado, domingo (e feriados, se houver)

### Cardápio
- [ ] Definir as categorias reais (hoje: Café da manhã, Almoço, Bebidas, Sobremesas são só uma estrutura inicial)
- [ ] Nome, descrição e preço de **todos** os itens (hoje todos estão como "[Nome do item N]" e "R$ --,--")
- [ ] Confirmar se o aviso "Preços e itens sujeitos a alteração..." está correto

### Fotos (pasta `images/` + `imagens:`)
- [ ] Já aplicadas a partir do Instagram (19 fotos). Substituir pelas fotos originais em alta resolução, que ficam muito mais nítidas, principalmente `hero`, `sobre` e a primeira da galeria
- [ ] Confirmar com o proprietário o uso das fotos em que aparecem pessoas (`galeria-05` equipe, `galeria-06` cliente) e remover a que ele preferir
- [ ] Trocar as fotos do cardápio por fotos dos pratos reais, quando tiver
- [ ] Conferir se a fachada (`galeria-07`) pode ser substituída por uma foto com o letreiro completo (na atual aparece "e Vivo Café", cortado)
- [ ] Fotos opcionais: `heroFundo` e `fundoExperiencia`

### Contato e redes
- [ ] Confirmar telefone, WhatsApp e endereço (já preenchidos com os dados informados)
- [ ] `contato.mapaIncorporado`: link do mapa interativo (opcional)
- [ ] Confirmar com o cliente que o link do Instagram está correto
- [ ] Facebook, TikTok, YouTube: preencher só se existirem

### Antes de publicar
- [ ] Procurar no site por qualquer texto amarelo `[entre colchetes]`: nenhum deve sobrar
- [ ] Testar no celular: botão do WhatsApp, ligar, mapa, menu e cardápio
- [ ] Definir hospedagem e domínio

---

## 7. Inventário das fotos (de onde veio cada uma)

As fotos vieram de capturas de tela do Instagram @verdevivocafe, recortadas, ampliadas 2× e comprimidas (total aproximado de 1,3 MB). **Não foi usada nenhuma foto externa.**

| Arquivo | Onde aparece |
|---|---|
| `hero.jpg` | Primeira tela (salão com luminárias e buffet) |
| `sobre-salao.jpg` | Seção de apresentação (salão com mesas e janelas) |
| `galeria-01.jpg` a `galeria-07.jpg` | Galeria principal |
| `cardapio-cafe-da-manha.jpg`, `cardapio-almoco.jpg`, `cardapio-bebidas.jpg`, `cardapio-sobremesas.jpg` | Fotos das abas do cardápio |
| `instagram-01.jpg` a `instagram-06.jpg` | Galeria secundária (seção Instagram), com artes e posts que têm texto |

**Imagens do Instagram que ficaram de fora de propósito**
- Artes com **preços, horários, datas ou promoções** (por exemplo, cardápio do Dia dos Pais, "Funcionamento", café da manhã e almoço colonial, comunicados). Esses valores mudam com o tempo e **são diferentes entre si**; publicá-los no site criaria informação conflitante. Use-os como referência para preencher o cardápio e os horários, **confirmando com o proprietário**.
- Artes de datas comemorativas (São João, Finados, 7 de Setembro, Dia dos Professores, Dia das Crianças, "3 anos de casa").
- Captura de post de outra rede (meme do cachorro), foto de casamento e foto de um cliente com o atendente, por envolverem terceiros.

**Limite de qualidade:** como são capturas de tela (cada foto tem cerca de 270 px de largura), as imagens grandes aparecem um pouco suaves em telas grandes. Com as fotos originais o resultado melhora muito.
