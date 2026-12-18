# Projeto - Tudum

## Séries, Cinema e Entretenimento

**Instituição:** IFRN – Campus Caicó  
**Disciplina:** Autoria Web

O Tudum é um site temático inspirado na plataforma Netflix, desenvolvido com o objetivo de apresentar conteúdos relacionados a séries, entretenimento e curiosidades do universo cinematográfico. A proposta foi criar uma página com identidade visual própria, organização intuitiva e recursos interativos que permitissem ao usuário explorar os conteúdos.

O desenvolvimento permitiu colocar em prática os conhecimentos trabalhados na disciplina, utilizando HTML para estruturar as páginas, CSS para definir a aparência e JavaScript para adicionar funcionalidades e interações.

## Integrantes - Grupo Hobbits

- Maria Leticia Ribeiro da Silva
- Miguel Medeiros Silva
- Mara Lívia Soares da Silva
- Layla Beatriz Santos

**Período de desenvolvimento:** 03/12/26 á 18/12/26.

## Páginas

O site possui quatro páginas principais:

- **Início - `index.html`** = apresenta o site com seus conteúdos em destaque, reunindo diferentes cartões de séries de diferentes gêneros.
- **Galeria - `galeria.html`** = reúne cartões de séries em duas seções, sendo elas: Meus Favoritos e Continuar Assistindo. Além da área de avaliações, onde estão localizadas as interações em JavaScript.
- **Sobre - `sobre.html`** = apresenta informações sobre a proposta e a criação do projeto.
- **Curiosidades - `curiosidades.html`** = apresenta informações interessantes sobre cinema, séries e entretenimento, trazendo curiosidades, fatos históricos e significados.

## Organização de Arquivos

A organização dos arquivos foi feita da seguinte maneira:

- `index.html`, `galeria.html`, `sobre.html` e `curiosidades.html` – arquivos responsáveis pela estrutura das páginas.
- `style.css` – arquivo com os estilos utilizados na apresentação e organização dos elementos.
- `script.js` – arquivo responsável pelas funcionalidades em JavaScript.
- `imagens/` – pasta que reúne as todas as imagens utilizadas no site.

A estrutura principal do projeto é:
```
Tudum/
├── index.html
├── galeria.html
├── sobre.html
├── curiosidades.html
├── style.css
├── script.js
├── README.md
├── explicacoes.md
└── imagens/
```

## Utilização dos recursos de CSS

Durante o desenvolvimento, foram utilizados Flexbox, float/clear e posicionamento relativo/absoluto para organizar os elementos e melhorar a apresentação do site.

### Flexbox

O Flexbox foi utilizado para organizar elementos em linhas e colunas, facilitando o alinhamento e a distribuição dos conteúdos.

No arquivo `style.css`, aparece em seletores como:

- _`nav ul`_ - organização dos itens do menu de navegação.
- _`.cartoes`_ - distribuição dos cartões de conteúdo.
- _`.cartao`_ - organização dos elementos internos dos cartões.
- _``.secoes``_ e _``.colunas``_ - organização de diferentes áreas do conteúdo.

---

### Float e clear

Na página `sobre.html`, foi utilizado o recurso **"float"** para posicionar uma imagem ao lado do texto, permitindo que o conteúdo ocupasse o espaço disponível ao redor dela.

No CSS, foram utilizados:

- _``.imagem-float``_ - aplica _"float: left"_, posicionando a imagem à esquerda.
- _``.limpar``_ - aplica _"clear: both"_, evitando que os elementos seguintes continuem acompanhando o posicionamento flutuante.

---

### Posicionamento relativo e absoluto

Nas páginas ``index.html`` e ``galeria.html``, o posicionamento foi utilizado para colocar etiquetas de novidade sobre os cartões de algumas séries.

No CSS, foi utilizado:

- _``#destaque``_ - utiliza _"position: relative"_ para estabelecer a referência de posicionamento nos cartões com esse id.
- _``.etiqueta-novidade``_ - utiliza _"position: absolute"_ para posicionar a etiqueta dentro do cartão.

Assim, a etiqueta aparece sobre a imagem do próprio cartão, sem alterar o posicionamento dos demais conteúdos da página.

## Descrição das interações — JavaScript

As interações foram desenvolvidas na página ``galeria.html`` e no **menu lateral** do site, utilizando o arquivo ``script.js``. As funcionalidades manipulam elementos em tempo real utilizando `document.querySelector()` para seleção e `addEventListener()` para captura de eventos do usuário:

- **Página `galeria.html`**: Personaliza os três cartões de avaliação (`#card-avaliacao-1`, `#card-avaliacao-2` e `#card-avaliacao-3`) e seus textos internos (`.nota-avaliacao` e `.feedback`).
- **Menu Lateral**: Permite alternar dinamicamente a cor do ícone SVG da marca (`.logo svg`).

### Mapeamento de Eventos e Funções

---

| Controle | Seletor / ID | Evento | Função | Alvo | Propriedades Alteradas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Seletor de fundo** | `#fundo-avaliacao` | `change` | `mudarFundoCard()` | `#card-avaliacao-1` a `3` | `backgroundColor` |
| **Botão de destaque** | `#btn-destacar` | `click` | `destacarCard()` | Cartões, `.nota-avaliacao` e `.feedback` | `color` e `fontWeight` |
| **Botão de restauração** | `#btn-restaurar` | `click` | `restaurarCard()` | Cartões, textos internos e `#fundo-avaliacao` | `backgroundColor`, `color`, `fontSize`, `fontWeight` e `value` |
| **Ícone da logo** | `.logo svg` | `click` | *Função anônima* | `.logo svg` | `color` |

---

A função _``mudarCor()``_ utiliza o valor escolhido no seletor para modificar o fundo do cartão. A função _``destacar()``_ altera a cor do texto e aumenta o tamanho da fonte. A função _``restaurar()``_ recupera os estilos iniciais e retorna o seletor à opção original. Já a alternância de cor da logo ocorre ao clicar no ícone _`.logo svg`_, onde uma função anônima verifica a cor atual e alterna ciclicamente entre quatro tonalidades:
1. **Laranja:** `#d97706`
2. **Azul:** `#1d4ed8`
3. **Roxo:** `#6d28d9`
4. **Vermelho (padrão):** `#ce3d3d`

## Divisão das tarefas

Inicialmente, As atividades foram divididas entre os integrantes, considerando as principais áreas de desenvolvimento:

- **Maria Letícia**: responsável pela maior parte da estruturação das páginas em HTML e pela estilização em CSS.
- **Miguel Medeiros**: auxiliou na construção e organização dos elementos em HTML e CSS.
- **Mara Lívia**: responsável pela maior parte da programação em JavaScript e pelo desenvolvimento das funcionalidades interativas.
- **Layla Beatriz**: auxiliou na programação em JavaScript e na implementação das interações.

Apesar da divisão, houve mudanças de tarefas e o desenvolvimento contou com a colaboração dos integrantes em diferentes etapas, incluindo ajustes, verificações e testes.

## Testes, dificuldades e conclusões

Foram realizados testes para verificar o funcionamento das páginas, a navegação, a apresentação dos conteúdos e as interações.

| Teste realizado | Resultado |
| :--- | :--- |
| Abertura e atualização das páginas | Aprovado |
| Navegação pelo menu | Aprovado |
| Carregamento das imagens | Aprovado |
| Alteração da cor de fundo pelo seletor | Aprovado |
| Destaque da cor e do tamanho do texto | Aprovado |
| Restauração dos estilos iniciais | Aprovado |
| Funcionamento dos controles após a restauração | Aprovado |
| Alteração somente do cartão selecionado | Aprovado |
| Navegação por teclado e indicação de foco | Aprovado |
| Verificação de erros no JavaScript | Aprovado |

---

Também foram realizados testes de responsividade em duas larguras de janela:
- **Primeira largura**: ``375px`` (Mobile).
- **Segunda largura**: ``1366px`` (Desktop).

Os testes permitiram verificar a organização dos conteúdos em diferentes tamanhos de tela. Durante o desenvolvimento, foram necessários ajustes no alinhamento, no posicionamento dos elementos e no funcionamento dos controles. Na parte de JavaScript, um dos pontos que exigiu atenção foi fazer com que cada controle modificasse todos os cartões de avaliação. Após as alterações, os testes realizados apresentaram os resultados esperados, sem problemas pendentes nas funcionalidades verificadas.

## Inteligência Artificial

Durante o desenvolvimento, foram utilizadas ferramentas de inteligência artificial, como **ChatGPT** e **Gemini**, para auxiliar na compreensão de conceitos, esclarecer dúvidas sobre HTML, CSS e JavaScript e sugerir soluções para dificuldades encontradas.

O apoio dessas ferramentas foi utilizado principalmente na resolução de dúvidas sobre organização dos elementos, posicionamento, eventos e alterações de estilo. As sugestões foram analisadas pelo grupo, que revisou e adaptou os códigos às necessidades do projeto, além de realizar testes para verificar o funcionamento das implementações.

## Créditos e Referências

- [Netflix](https://www.netflix.com/) - inspiração para a temática e identidade visual do site.
- [MDN Web Docs](https://developer.mozilla.org/) - consulta sobre HTML, CSS e JavaScript.
- [W3Schools](https://www.w3schools.com/) - consulta de exemplos e explicações de desenvolvimento web.
- [Google Fonts](https://fonts.google.com/) - fontes utilizadas no projeto.
- [Lucide](https://lucide.dev/) - biblioteca de ícones.
- [Icons8](https://icons8.com/) — recursos gráficos e referências visuais.
- [Pinterest](https://www.pinterest.com/) — referências visuais e inspirações para a apresentação dos conteúdos.
- [ChatGPT](https://chatgpt.com/) - ferramenta de apoio por inteligência artificial.
- [Gemini](https://gemini.google.com/) - ferramenta de apoio por inteligência artificial.

---

_&copy; Projeto de Autoria Web - Tudum por Hobbits - 2026_