# Explicações Individuais — Projeto Tudum

## Grupo - Hobbits
- Maria Leticia Ribeiro da Silva
- Miguel Medeiros Silva
- Mara Lívia Soares da Silva
- Layla Beatriz Santos

## 1. Integrante - Leticia Ribeiro

### Minha contribuição

Fiquei responsável pela maior parte da estruturação das páginas do site Tudum em HTML e pela estilização em CSS. Trabalhei na construção das quatro páginas principais, organizando os menus, textos, imagens, cartões e demais elementos. Também participei da criação da identidade visual, definindo a paleta de cores, as fontes, os espaçamentos e a aparência dos componentes.

Além disso, trabalhei na organização dos conteúdos e na aplicação dos recursos de CSS solicitados na atividade, procurando manter um padrão visual entre as páginas. Também participei dos ajustes de responsividade e da implementação de elementos como a imagem posicionada ao lado do texto na página Sobre e as etiquetas de novidade nos cartões de séries.

---

### Arquivo e trecho/seletor

- `galeria.html`, `sobre.html` e `curiosidades.html` - estrutura e organização dos conteúdos das páginas.
- `style.css` - estilização geral, paleta de cores, fontes e espaçamentos.
- `.cartoes` e `.cartao` - organização e apresentação dos cartões.
- `.secoes` e `.colunas` - distribuição dos conteúdos.
- `.imagem-float` e `.limpar` - posicionamento da imagem e organização do conteúdo ao redor dela.
- `#destaque` e `.etiqueta-novidade` - posicionamento das etiquetas sobre os cartões.

---

### Decisão de HTML ou CSS e seu efeito

No HTML, utilizei tags como _`header`_, _`nav`_, _`main`_, _`section`_ e _`footer`_ para dividir o conteúdo em partes bem definidas. Também foram utilizadas listas e links para organizar os menus e facilitar a navegação entre as páginas.

No CSS, utilizei Flexbox para organizar os elementos em linhas e colunas, facilitando o alinhamento e a distribuição dos conteúdos. Também trabalhei com o posicionamento relativo e absoluto para colocar as etiquetas de novidade sobre os cartões, sem alterar a disposição dos outros elementos. Na página Sobre, o _`float: left`_ foi utilizado para posicionar uma imagem à esquerda do texto, enquanto o _`clear: both`_ evita que os elementos seguintes continuem acompanhando o posicionamento flutuante.

---

### Interação que consigo explicar

Consigo explicar o funcionamento do menu de navegação, que utiliza âncoras (_`a`_) para direcionar o usuário entre as páginas. Também posso explicar os efeitos visuais aplicados aos itens: quando o usuário passa o cursor sobre uma opção, sua aparência muda; já a página atual recebe a classe _`ativo`_, que destaca sua posição no menu.

Também consigo explicar como os elementos do HTML são organizados e recebem os estilos definidos no CSS, principalmente nos cartões e nas diferentes seções do site.

---

### Teste ou problema investigado

Um dos principais pontos investigados foi a organização do site em diferentes tamanhos de tela. Foram verificadas a disposição do cabeçalho, do menu, dos cartões e das imagens, além da navegação entre as páginas e do carregamento dos conteúdos.

Também foi observado se as etiquetas de novidade permaneciam posicionadas corretamente sobre as imagens e se o uso de _`float`_ não prejudicava a organização do texto.

---

### O que foi observado e o que foi corrigido

Durante os testes, foram observados pontos relacionados ao alinhamento, aos espaçamentos e distribuição dos elementos. Foram realizados ajustes no CSS para melhorar a organização visual e manter a identidade do site em todas as páginas.

Também foram utilizadas regras de responsividade com _`@media (max-width: 800px)`_, permitindo adaptar a disposição dos elementos para telas menores. Com isso, o cabeçalho passa a ocupar a parte superior, o menu fica na horizontal e os cartões se ajustam na largura disponível.

---

## 2. Integrante - Miguel Medeiros

### Minha contribuição

Participei da construção do site Tudum, contribuindo principalmente com a organização visual, a escolha das cores e o desenvolvimento do design. Também trabalhei na programação do arquivo _`index.html`_ e em parte do _`style.css`_, especialmente nas regras de estilo relacionadas as páginas inicial e galeria. Minha contribuição buscou deixar o site visualmente organizado, agradável e coerente com a proposta do projeto.

Como utilizamos o último projeto (Littera) como base, minha maior contribuição na estilização foi a mudança em todas as cores de todas as páginas e também na revisão e correção sobre as regras de responsividade implementadas.

---

### Arquivo e trecho/seletor

- `index.html` e parte de `galeria.html`- estrutura do cabeçalho, logotipo, menu de navegação, seção de boas-vindas, campo de busca e organização dos cartões de séries.
- `style.css` - paleta de cores, estilos gerais da página, cabeçalho (_`header`_), navegação (_`nav`_), conteúdo principal (_`main`_), campo de busca (_`.busca`_) e cartões (_`.cartoes`_ e _`.cartao`_).

---

### Decisão de HTML ou CSS e seu efeito

No HTML, utilizei elementos como _`header_`, _`nav`_, _`main`_, _`section`_ e _`footer`_ para organizar o conteúdo em partes bem definidas. Também utilizei listas (_`ul`_ e _`li`_) para estruturar os cartões das séries.

No CSS, participei da definição de uma identidade visual baseada em tons escuros, vermelho e branco. Utilizei Flexbox para organizar o menu, o conteúdo e os cartões. Essa escolha ajudou a manter os elementos alinhados e distribuiu melhor o espaço da página, além de facilitar a adaptação para telas menores.

---

### Interação que consigo explicar

Assim como Leticia, consigo explicar o funcionamento do menu de navegação, que utiliza links (_`a`_) para direcionar o usuário entre as páginas do site. Também posso explicar os efeitos visuais do menu: quando o usuário passa o cursor sobre um item, sua cor de fundo muda; já a página atual recebe a classe _`ativo`_, que destaca visualmente sua opção no menu.

---

### Teste ou problema investigado

Um dos pontos considerados foi a organização do site em diferentes tamanhos de tela. Para isso, foram utilizadas regras de responsividade com _`@media (max-width: 800px)_`, permitindo modificar a disposição do cabeçalho, do menu e dos cartões quando a tela fica menor.

Também foram observados o alinhamento dos elementos, a apresentação do campo de busca e a organização dos cartões na página inicial.

---

### O que foi observado e o que foi corrigido

Foi estabelecida uma organização visual para a página inicial, com menu lateral em telas maiores, cartões organizados em fileiras e uma paleta de cores consistente. Para telas menores, foram previstas alterações na disposição dos elementos: o cabeçalho passa a ocupar a parte superior, o menu fica na horizontal e os cartões passam a ocupar toda a largura disponível.

Essas adaptações contribuem para melhorar a visualização e a organização do site em diferentes dispositivos, mantendo os conteúdos acessíveis e bem distribuídos.

---

## 3. Integrante - Mara Soares

### Minha contribuição

Fiquei responsável pela maior parte do desenvolvimento em JavaScript, principalmente pelas funcionalidades interativas da página Galeria. Trabalhei na criação dos controles da área de avaliações, permitindo que o usuário modificasse a aparência dos três cartões por meio de um seletor de cores e dois botões.

Também participei da organização do código, da criação das funções responsáveis por cada ação e da ligação entre os elementos do HTML e os eventos. Durante a implementação, procurei garantir que as alterações fossem aplicadas aos cartões de avaliação, sem modificar o restante da página.

---

### Arquivo e trecho/seletor

- `galeria.html` - estrutura dos três cartões de avaliação e dos controles.
- `script.js` - funções responsáveis pelas interações.
- `#card-avaliacao-1`, `#card-avaliacao-2` e `#card-avaliacao-3` - cartões que recebem as alterações.
- `#fundo-avaliacao` - identificador do seletor de cor.
- `#btn-destacar` - identificador do botão de destaque.
- `#btn-restaurar` - identificador do botão de restauração.
- `.nota-avaliacao` e `.feedback` - elementos de texto que recebem as alterações de destaque.

---

### Decisão de HTML ou CSS e seu efeito

No HTML, foram utilizados identificadores (_`id`_) nos controles e nos cartões para facilitar sua localização pelo JavaScript. Também foram utilizadas classes (_`class`_) para identificar os textos internos que recebem as alterações de estilo.

No JavaScript, utilizei _`document.querySelector()`_ para selecionar os elementos e _`addEventListener()`_ para identificar as ações do usuário. As funções foram separadas de acordo com cada funcionalidade, facilitando a organização do código e permitindo modificar os três cartões de avaliação.

---

### Interação que consigo explicar

Consigo explicar as três funcionalidades implementadas:

- **Seletor de fundo:** utiliza o evento _`change`_ para acionar a função _`mudarFundoCard()`_, que altera a propriedade _`backgroundColor`_ dos três cartões conforme a opção escolhida.
- **Botão de destaque:** utiliza o evento _`click`_ para acionar _`destacarCard()`_, modificando as propriedades _`color`_ e _`fontWeight`_ dos cartões e dos textos internos.
- **Botão de restauração:** utiliza o evento _`click`_ para acionar _`restaurarCard()`_, recuperando os estilos iniciais dos cartões e textos, além de retornar o seletor à opção original.

---

### Teste ou problema investigado

Verifiquei se o seletor alterava corretamente o fundo dos três cartões, se o botão de destaque modificava os textos e se o botão de restauração recuperava todos os estilos iniciais.

Também foi testado se as alterações continuavam funcionando após a restauração e se os controles modificavam somente os cartões de avaliação, sem interferir nos demais elementos da página.

---

### O que foi observado e o que foi corrigido

Durante os testes, foi necessário verificar se todas as alterações atingiam os três cartões e se a restauração recuperava também as propriedades dos textos e o valor inicial do seletor.

Após os ajustes, as funcionalidades apresentaram o comportamento esperado: o seletor modifica o fundo, o botão de destaque altera a aparência dos textos e o botão de restauração recupera os valores iniciais.

---

## 4. Integrante - Layla Santos

### Minha contribuição

Auxiliei principalmente no desenvolvimento das funcionalidades em JavaScript, colaborando com a implementação das interações, a organização dos códigos e a verificação do funcionamento dos controles. Também participei da programação do menu lateral, especialmente da interação que permite alterar a cor do ícone da logo ao clicar nele.

Minha participação envolveu o apoio na utilização dos eventos, na seleção dos elementos do HTML e na aplicação das propriedades de estilo. Além disso, colaborei nos testes para verificar se as funcionalidades apresentavam os resultados esperados.

---

### Arquivo e trecho/seletor

- `script.js` - código responsável pelas funcionalidades interativas.
- `galeria.html` - elementos utilizados nos controles da área de avaliações.
- `.logo svg` - ícone da marca localizado no menu lateral.

---

### Decisão de HTML ou CSS e seu efeito

Na parte de JavaScript, foram utilizados eventos para identificar as ações realizadas pelo usuário e propriedades de estilo para modificar os elementos. No caso do ícone da logo, foi utilizada uma função anônima associada ao evento _`click`_, permitindo alternar sua cor sem precisar criar um botão separado.

Essa escolha tornou o ícone interativo e acrescentou uma funcionalidade visual ao menu lateral, mantendo a interação independente dos outros elementos.

---

### Interação que consigo explicar

Consigo explicar a interação do ícone da logo (_`.logo svg`_). Ao clicar nele, uma função verifica a cor atual e altera para a próxima tonalidade, seguindo uma sequência de quatro cores:

1. Laranja: `#d97706`.
2. Azul: `#1d4ed8`.
3. Roxo: `#6d28d9`.
4. Vermelho: `#ce3d3d`.

Depois da última cor, a sequência retorna ao vermelho padrão. Também consigo explicar o funcionamento dos eventos _`change`_ e _`click`_ utilizados nos controles da página Galeria.

---

### Teste ou problema investigado

Verifiquei se o ícone respondia aos cliques e se as cores eram alternadas corretamente. Também auxiliei nos testes dos controles da página Galeria, observando a alteração do fundo, o destaque dos textos e a restauração dos estilos.

---

### O que foi observado e o que foi corrigido

Foi observado se a alternância de cores acontecia na sequência correta e se o ícone retornava ao vermelho padrão após passar pelas outras tonalidades. Houve problemas na mudança exata das cores colocadas com o _`#`_, então foi pesquisado as cores em rgb (_Exemplo: `rgb(29, 78, 216)`_) e implementadas ao código para não ter erros.

Após as verificações e os ajustes realizados, as funcionalidades apresentaram os resultados esperados, sem interferir nos demais elementos do site.

---

## => Participação coletiva <=

Apesar da divisão das tarefas, o desenvolvimento do Tudum contou com a colaboração dos quatro integrantes. Durante o projeto, foram realizados ajustes na estrutura das páginas, na identidade visual, na programação das interações e na organização dos arquivos de diferentes membros.

Os integrantes também participaram das verificações e dos testes finais, contribuindo para que as páginas, a navegação e as funcionalidades apresentassem os resultados esperados.

---

_&copy; Projeto de Autoria Web - Tudum por Hobbits - 2026_