# AquaPet

## Universidade de Santiago

Departamento de Ciências da Saúde, Ambiente e Tecnologias

- Curso: Licenciatura em Engenharia Informática
- Unidade Curricular: Linguagem e Tecnologias Web
- Docente: Adelcides Monteiro Semedo
- Discente: Paulo Jorge Araújo Costa
- Número de estudante: 7517
- Ano letivo: 2026/2027
- Trabalho: Marco 2
- Tema: CSS, design responsivo e JavaScript

---

# 1. Descrição do Projeto

O presente projeto consiste no desenvolvimento do website
AquaPet, dedicado à apresentação de animais, produtos
e equipamentos relacionados com os seus cuidados.

Nesta segunda etapa são apresentadas as melhorias
introduzidas no front-end do projeto iniciado no Marco 1,
mantendo os produtos, preços, contactos, horários,
imagens e guias de cuidados dos animais.

O Marco 2 centra-se na aplicação de HTML5, CSS3 e
JavaScript, com especial atenção à organização dos estilos,
ao design responsivo, à acessibilidade, ao simulador
de orçamento e à validação dos formulários.

O website possui finalidade académica e demonstrativa.
Não utiliza PHP, bases de dados, pagamentos ou serviços
de processamento de formulários no servidor.

---

# 2. Objetivos do Projeto

## 2.1. Objetivo Geral

Melhorar o website AquaPet desenvolvido no Marco 1,
tornando-o organizado, responsivo, funcional e acessível,
em conformidade com o enunciado do Marco 2.

## 2.2. Objetivos Específicos

- Preservar as informações, imagens e produtos originais.
- Organizar as folhas de estilo externas.
- Aplicar seletores, classes e o modelo de caixa CSS.
- Utilizar Flexbox e CSS Grid.
- Adaptar as páginas a computadores, tablets e telemóveis.
- Melhorar o contraste, o foco e a navegação por teclado.
- Integrar um simulador de orçamento em JavaScript.
- Utilizar funções, arrays, objetos, eventos e o DOM.
- Validar os dados dos formulários no navegador.
- Realizar testes automáticos e verificações manuais.
- Documentar as melhorias e utilizar Git e GitHub.

---

# 3. Páginas do Website

O projeto encontra-se organizado em quatro páginas
principais e quatro páginas complementares de produtos.

| Página            | Ficheiro       | Descrição                                          |
| ----------------- | -------------- | -------------------------------------------------- |
| Início            | index.html     | Apresentação, imagem, telefone e redes sociais     |
| Sobre             | sobre.html     | Público-alvo, missão, visão, valores e localização |
| Produtos          | produtos.html  | Catálogo, preços e simulador de orçamento          |
| Contactos         | contactos.html | Contactos, horários e formulário demonstrativo     |
| Tartaruga         | mesa1.html     | Informações e guia de cuidados                     |
| Oranda            | mesa2.html     | Informações e guia de cuidados                     |
| Palhaço Shubunkim | mesa3.html     | Informações e guia de cuidados                     |
| Danio-Zebra       | mesa4.html     | Informações e guia de cuidados                     |

## 3.1. Página Inicial

A página inicial apresenta a AquaPet e os seus objetivos.

Principais elementos:

- Cabeçalho com navegação principal e menu móvel.
- Texto de apresentação.
- Imagem principal da loja.
- Ligação telefónica e redes sociais.
- Rodapé.

Nesta etapa, o conteúdo principal é organizado
através de CSS Flexbox e a imagem adapta-se
à largura disponível.

## 3.2. Página Sobre

A página Sobre mantém as informações originais
da AquaPet e apresenta cinco blocos informativos:

1. Quem somos.
2. Público-alvo.
3. Missão, visão e valores.
4. Localização.
5. Como utilizar o site.

Os blocos utilizam CSS Grid para se ajustarem
ao espaço disponível.

## 3.3. Página Produtos

A página Produtos apresenta os quatro animais,
os respetivos preços e as ligações para as páginas
individuais de informações e cuidados.

Nesta etapa foi acrescentado o simulador de orçamento,
que permite selecionar um produto, indicar a quantidade,
visualizar as linhas de compra e calcular o valor a pagar.

## 3.4. Página Contactos

A página Contactos mantém os dados de contacto,
a localização indicada no projeto e o horário
de funcionamento.

O formulário permite testar a validação dos seguintes
campos:

- Nome completo.
- Email.
- Assunto.
- Mensagem.

O formulário possui finalidade demonstrativa.
Não existe envio efetivo de mensagens nem
armazenamento de dados.

## 3.5. Páginas Individuais dos Produtos

Os quatro guias de cuidados originais foram mantidos.
As melhorias consistem na uniformização da navegação,
dos estilos, das imagens fluidas e da apresentação
do conteúdo em diferentes resoluções.

---

# 4. Estrutura de Ficheiros

```text
AquaPet/
│
├── index.html
├── sobre.html
├── produtos.html
├── contactos.html
├── mesa1.html
├── mesa2.html
├── mesa3.html
├── mesa4.html
├── README.md
├── link.txt
│
├── js/
│   └── script.js
│
├── src/
│   ├── Imagem/
│   │   └── Imagens e recursos originais
│   └── styles/
│       ├── styles.css
│       ├── marco.css
│       ├── header.css
│       ├── home.css
│       ├── produto.css
│       ├── contacto.css
│       └── footer.css
│
├── tests/
│   ├── test_orcamento.cjs
│   └── test_contacto.cjs
│
├── evidencias/
│   └── testes_automaticos.txt
│
└── .vscode/
    └── settings.json
```

## 4.1. Organização dos Ficheiros CSS

| Ficheiro     | Finalidade                                               |
| ------------ | -------------------------------------------------------- |
| styles.css   | Importações, variáveis, tipografia e regras gerais       |
| marco.css    | Estilos comuns, Grid da página Sobre e tabelas           |
| header.css   | Cabeçalho, navegação e menu responsivo                   |
| home.css     | Apresentação e disposição da página inicial              |
| produto.css  | Produtos, guias e simulador de orçamento                 |
| contacto.css | Contactos, horários, formulário e mensagens de validação |
| footer.css   | Organização responsiva do rodapé                         |

## 4.2. Organização dos Ficheiros JavaScript e Testes

| Ficheiro                          | Finalidade                                           |
| --------------------------------- | ---------------------------------------------------- |
| js/script.js                      | Menu móvel, efeitos opcionais, orçamento e validação |
| tests/test_orcamento.cjs          | Testes automáticos do simulador                      |
| tests/test_contacto.cjs           | Testes automáticos dos contactos                     |
| evidencias/testes_automaticos.txt | Resultados dos testes automáticos                    |

Na versão final, o script encontra-se em
`js/script.js`, conforme o enunciado.

As oito páginas utilizam a ligação:

```html
<script src="js/script.js" defer></script>
```

---

# 5. Tecnologias Utilizadas

| Tecnologia    | Aplicação no Projeto                    |
| ------------- | --------------------------------------- |
| HTML5         | Estrutura e conteúdo das páginas        |
| CSS3          | Estilização e identidade visual         |
| Flexbox       | Organização de elementos numa dimensão  |
| CSS Grid      | Organização dos blocos e formulários    |
| Media Queries | Adaptação a diferentes resoluções       |
| JavaScript    | Eventos, funções, arrays, objetos e DOM |
| Font Awesome  | Ícones da interface                     |
| Google Fonts  | Fonte Playfair Display                  |
| ScrollReveal  | Efeitos opcionais                       |
| Node.js       | Execução de testes automáticos          |
| Git           | Controlo de versões                     |
| GitHub        | Repositório do projeto                  |
| Markdown      | Documentação do projeto                 |
| VS Code       | Ambiente de desenvolvimento             |

---

# 6. Identidade Visual

A identidade visual mantém a combinação de azul
e verde-claro do projeto, com superfícies brancas
e cores de texto ajustadas para melhorar a leitura.

## 6.1. Paleta de Cores

| Variável CSS           | Cor     | Finalidade                              |
| ---------------------- | ------- | --------------------------------------- |
| --cor-primaria         | #225b78 | Ligações, botões e elementos principais |
| --cor-secundaria       | #4682b4 | Destaques complementares                |
| --cor-fundo            | #e9f5f1 | Fundo das páginas                       |
| --cor-texto            | #172e2c | Texto principal                         |
| --cor-texto-secundario | #465d59 | Texto complementar                      |
| --cor-branca           | #ffffff | Superfícies e texto sobre botões        |
| --cor-tabela           | #d1e9e3 | Cabeçalhos e destaques de tabelas       |
| --cor-hover            | #173f54 | Estado interativo de elementos          |
| --cor-ativo            | #24116d | Destaque ativo e foco visível           |

As variáveis encontram-se no seletor `:root`
do ficheiro `styles.css`.

## 6.2. Tipografia

O projeto utiliza a fonte Playfair Display,
disponibilizada através do Google Fonts.
Georgia e serif funcionam como alternativas
quando a fonte externa não está disponível.

Os títulos, parágrafos, menus, botões e tabelas
utilizam tamanhos e pesos coerentes com a respetiva
função na página.

---

# 7. Funcionalidades Implementadas

## 7.1. Navegação Principal e Menu Móvel

As páginas possuem um menu comum, indicação da página
atual e navegação por teclado.

Em ecrãs mais estreitos, o menu horizontal é
substituído por um botão que permite abrir ou fechar
a navegação móvel. O JavaScript atualiza o atributo
`aria-expanded` e permite fechar o menu com Escape.

## 7.2. Catálogo de Produtos

O catálogo JavaScript contém quatro objetos,
cada um com código, nome e preço numérico em CVE.

| Código | Produto           | Preço unitário (CVE) |
| ------ | ----------------- | -------------------: |
| T      | Tartaruga         | 150                  |
| O      | Oranda            | 1000                 |
| S      | Palhaço Shubunkim | 650                  |
| D      | Danio-Zebra       | 350                  |

## 7.3. Simulador de Orçamento

O simulador encontra-se em `produtos.html#orcamento`.

O utilizador pode:

- Selecionar um produto do catálogo.
- Introduzir uma quantidade.
- Adicionar uma compra sem recarregar a página.
- Consultar as compras em linhas distintas.
- Consultar subtotais, total bruto, desconto e valor a pagar.
- Limpar o orçamento.

A lista de compras é atualizada dinamicamente
através do DOM.

### Regras de Negócio

1. O produto tem de pertencer ao catálogo JavaScript, que contém quatro objetos.
2. A quantidade de cada linha tem de ser um número inteiro entre 1 e 20, inclusive.
3. Cada compra adiciona um objeto independente ao array de compras. Artigos repetidos aparecem em linhas distintas.
4. Subtotal = preço unitário × quantidade.
5. Total bruto = soma dos subtotais.
6. Desconto = 10% do total bruto quando este é igual ou superior a 1000 CVE; zero nos restantes casos.
7. Valor a pagar = total bruto − desconto, apresentado com duas casas decimais em CVE.
8. Uma entrada inválida não altera as compras existentes.
9. O orçamento permanece em memória enquanto a página estiver aberta; não constitui uma encomenda, não calcula eventual taxa de envio e não realiza pagamentos.

Exemplo: 2 tartarugas + 1 Shubunkim + 1 Danio-Zebra = 300 + 650 + 350 = 1300 CVE. Desconto = 130 CVE. Valor a pagar = 1170 CVE.

## 7.4. Validação do Orçamento

Antes de alterar o array de compras, o JavaScript
verifica a existência do produto e se a quantidade
é inteira, entre 1 e 20.

Os dados inválidos são rejeitados. As mensagens
são associadas aos campos e o foco é colocado
no primeiro campo inválido, preservando o
orçamento existente.

## 7.5. Formulário de Contacto

| Campo         | Regra de validação                                           |
| ------------- | ------------------------------------------------------------ |
| Nome completo | Obrigatório; máximo de 100 caracteres                        |
| Email         | Obrigatório; formato básico válido; máximo de 150 caracteres |
| Assunto       | Obrigatório; opção existente na lista                        |
| Mensagem      | Obrigatória; máximo de 1000 caracteres                       |

Os campos de texto vazios ou compostos apenas
por espaços são rejeitados.

A validação de email verifica o formato básico,
não a existência da caixa de correio.

O formulário permanece desativado até o JavaScript
estar preparado. Os dados digitados são preservados
e a confirmação é apenas demonstrativa. Não são
enviadas nem armazenadas mensagens.

Não introduzir dados pessoais reais.

---

# 8. Marco 2 – CSS, Design Responsivo e JavaScript

## 8.1. CSS Externo e Modelo de Caixa – Ponto 2.1

Os estilos comuns encontram-se no ficheiro
`src/styles/styles.css`, que importa as restantes
folhas de estilo.

A configuração:

```css
*, *::before, *::after {
    box-sizing: border-box;
}
```

permite incluir a borda e o espaçamento interno
no cálculo das dimensões dos elementos.

Estado: implementado no código.

## 8.2. Flexbox – Cabeçalho, Página Inicial e Rodapé

O cabeçalho, a apresentação inicial e o rodapé
utilizam Flexbox.

Exemplo da organização da página inicial
(trecho de home.css):

```css
#home {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: clamp(24px, 4vw, 48px);
}
```

As regras responsivas reorganizam os elementos
quando o espaço disponível diminui.

Ficheiros principais:

- header.css
- home.css
- contacto.css
- footer.css

Estado: implementado no código.

## 8.3. CSS Grid – Blocos Informativos e Formulários

Na página Sobre, a grelha é configurada
através de CSS Grid (trecho de marco.css):

```css
.grelha-sobre {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 20px;
}
```

O simulador e a página Contactos também utilizam
Grid para distribuir os campos e os blocos
de informação.

Estado: implementado no código.

## 8.4. Viewport e Imagens Fluidas

As páginas utilizam a meta viewport
e uma regra global para as imagens:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

```css
img {
    display: block;
    max-width: 100%;
    height: auto;
}
```

Estas regras ajudam a adaptar o conteúdo às
dimensões do dispositivo.

## 8.5. Media Queries e Tabelas Responsivas

Foram definidas media queries para adaptar
a navegação, as grelhas, o rodapé e os formulários
às larguras de ecrã.

Entre os pontos de adaptação encontram-se:

- 1170px: apresentação do menu móvel.
- 900px: reorganização da página inicial e formulários.
- 768px: adaptações da página Contactos e rodapé.
- 600px: organização de grelhas e botões em ecrãs estreitos.

As tabelas utilizam contentores com deslocação
horizontal própria (trecho de marco.css):

```css
.tabela-rolagem {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    overflow-x: auto;
}
```

A deslocação deve ficar confinada à tabela,
sem aumentar desnecessariamente a largura da página.

Estado: implementado; confirmar apresentação
no navegador real.

## 8.6. Efeitos e Transições

Existem transições discretas nas ligações, nos botões
e nos cartões.

A preferência de movimento reduzido é considerada
através da media query:

```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        scroll-behavior: auto !important;
        animation: none !important;
        transition: none !important;
    }
}
```

Estado: implementado no código.

## 8.7. JavaScript, DOM e Eventos – Ponto 2.2

O ficheiro script.js concentra a lógica do
simulador, da navegação e dos formulários.

O catálogo é representado por um array de objetos:

```javascript
const catalogo = [
    { codigo: "T", nome: "Tartaruga", preco: 150 },
    { codigo: "O", nome: "Oranda", preco: 1000 },
    { codigo: "S", nome: "Palhaço Shubunkim", preco: 650 },
    { codigo: "D", nome: "Danio-Zebra", preco: 350 }
];
```

A submissão dos formulários é controlada por
eventos JavaScript. A instrução
`evento.preventDefault()` impede o recarregamento,
e a lista é reconstruída a partir do array de compras.

Estado: implementado e testado com Node.js.

## 8.8. Validação de Dados – Ponto 2.3

A validação do simulador e dos contactos utiliza
funções que verificam as regras de negócio antes
de aceitar os valores introduzidos.

Foram implementadas:

- Mensagens individuais de erro.
- Indicação de campo inválido através de aria-invalid.
- Colocação do foco no primeiro campo inválido.
- Limpeza das mensagens depois da correção.
- Preservação das compras perante entradas inválidas.

Estado: implementado e testado com DOM simulado.

## 8.9. Documentação das Melhorias – Ponto 2.4

O README documenta as melhorias do Marco 2,
a localização do simulador, as regras de negócio,
os resultados dos testes e a declaração de IA.

---

# 9. Acessibilidade

O projeto considera princípios básicos
de acessibilidade Web através de:

- Elementos HTML semânticos.
- Texto alternativo nas imagens.
- Etiquetas associadas aos campos dos formulários.
- Ligação para saltar para o conteúdo principal.
- Atributos aria-label, aria-current e aria-controls.
- Comunicação do estado do menu com aria-expanded.
- Indicação visual de foco.
- Mensagens de formulário associadas por aria-describedby.
- Mensagens dinâmicas com aria-live.
- Preferência de movimento reduzido.

Estas medidas não representam, por si só,
uma certificação de conformidade integral com as WCAG.

---

# 10. Execução Local do Projeto

O projeto é constituído por páginas estáticas.

Os ficheiros principais e os testes podem ser
executados localmente.

## 10.1. Windows PowerShell

Abrir um terminal na raiz do projeto e executar:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

## 10.2. Ubuntu

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Aceder aos seguintes endereços:

- Início: http://127.0.0.1:8000/index.html
- Sobre: http://127.0.0.1:8000/sobre.html
- Produtos: http://127.0.0.1:8000/produtos.html
- Simulador: http://127.0.0.1:8000/produtos.html#orcamento
- Contactos: http://127.0.0.1:8000/contactos.html

Para terminar o servidor, utilizar Ctrl + C.

## 10.3. Recursos Externos

Os seguintes recursos originais podem necessitar
de ligação à Internet:

- Google Fonts.
- Font Awesome.
- ScrollReveal.
- Ligações para redes sociais.

---

# 11. Controlo de Versões com Git

O Marco 2 deve ser entregue no mesmo repositório
GitHub do Marco 1, preservando o histórico.

## 11.1. Verificar o Estado, Branch e Repositório Remoto

```bash
git status
git branch --show-current
git remote -v
git log --oneline -5
```

## 11.2. Verificar e Adicionar as Alterações

```bash
git diff
git add -- index.html sobre.html produtos.html contactos.html
git add -- mesa1.html mesa2.html mesa3.html mesa4.html
git add -- js src tests evidencias README.md
git diff --cached --stat
git status
```

## 11.3. Criar o Commit do Marco 2

```bash
git commit -m "LTW_MARCO_II"
```

## 11.4. Criar a Tag da Entrega

Verificar primeiro se a tag já existe:

```bash
git tag -l marco-2
git ls-remote --tags origin refs/tags/marco-2
```

Caso ainda não exista:

```bash
git tag -a marco-2 -m "Entrega do Marco 2 - AquaPet"
```

## 11.5. Atualizar o GitHub

Confirmar o ramo atual e o repositório remoto
antes de executar:

```bash
git push origin HEAD
git push origin marco-2
```

O link a apresentar no Moodle deverá corresponder
ao repositório original do AquaPet, com a referência
ao commit LTW_MARCO_II ou à tag marco-2.

---

# 12. Testes e Evidências

## 12.1. Testes Automáticos

Com Node.js instalado, executar os comandos
a partir da raiz do projeto:

```bash
node --check js/script.js
node tests/test_orcamento.cjs
node tests/test_contacto.cjs
```

Os testes executam o script real num DOM simulado,
sem bibliotecas adicionais.

A evidência textual encontra-se em
`evidencias/testes_automaticos.txt`.

## 12.2. Tabela dos Resultados

| Teste                                               | Resultado esperado                                          | Resultado observado                                                            | Estado   |
| --------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------ | :------: |
| Catálogo                                            | Quatro produtos, orçamento a zero                           | Quatro opções e totais a zero                                                  | Aprovado |
| 2 tartarugas                                        | 300 CVE, sem desconto                                       | 300 CVE, sem desconto                                                          | Aprovado |
| Compra repetida                                     | Duas linhas distintas                                       | Duas linhas distintas                                                          | Aprovado |
| Total de 950 CVE                                    | Sem desconto                                                | 950 CVE a pagar                                                                | Aprovado |
| Total de 1000 CVE                                   | Desconto de 100 CVE                                         | 900 CVE a pagar                                                                | Aprovado |
| Total de 1050 CVE                                   | Desconto de 105 CVE                                         | 945 CVE a pagar                                                                | Aprovado |
| Compra de 1300 CVE                                  | Desconto de 130 CVE                                         | 1170 CVE a pagar                                                               | Aprovado |
| Limites da função 999/1000/1001 CVE                 | Descontos de 0/100/100,10 CVE                               | Valores iguais aos esperados                                                   | Aprovado |
| Código inválido ou vazio                            | Rejeitar e preservar compras                                | Compras preservadas e foco correto                                             | Aprovado |
| Quantidade 0, negativa, decimal, vazia, texto ou 21 | Rejeitar                                                    | Entradas rejeitadas e totais preservados                                       | Aprovado |
| Quantidades 1 e 20                                  | Aceitar                                                     | Ambas aceites                                                                  | Aprovado |
| Correção e limpeza do orçamento                     | Erros removidos e totais a zero após limpeza                | Comportamento esperado                                                         | Aprovado |
| Contacto vazio                                      | Quatro erros, foco no nome                                  | Quatro erros e foco no nome                                                    | Aprovado |
| Nome, assunto ou mensagem inválidos                 | Rejeitar e preservar valores                                | Valores preservados                                                            | Aprovado |
| E-mail incorreto                                    | Mensagem de erro                                            | E-mails de teste inválidos rejeitados                                          | Aprovado |
| Corrigir campos de contacto                         | Remover apenas erros corrigidos                             | Mensagens e estado atualizados                                                 | Aprovado |
| Contacto válido                                     | Confirmação sem envio e sem perder dados                    | Sucesso e valores preservados                                                  | Aprovado |
| Outras páginas sem formulários                      | Não inicializar formulários inexistentes                    | Sem exceções no DOM simulado                                                   | Aprovado |
| Sintaxe JavaScript                                  | Sem erro de sintaxe                                         | Verificação concluída                                                          | Aprovado |
| Referências locais e acessibilidade estrutural      | Caminhos existentes, IDs únicos e referências associadas    | Oito HTML e sete CSS verificados; nenhuma referência local inválida encontrada | Aprovado |
| Carregamento HTTP local                             | Todos os 68 ficheiros respondem com HTTP 200                | 68/68, conteúdo idêntico                                                       | Aprovado |
| Navegação no navegador real                         | Todas as páginas e menu funcionais                          | Ainda por confirmar no computador do estudante                                 | Pendente |
| Design responsivo 375/768/1280 px                   | Sem deslocação horizontal indesejada da página              | Ainda por confirmar visualmente                                                | Pendente |
| Validação oficial HTML/CSS                          | Validar todos os ficheiros de acordo com as ferramentas W3C | Não executada nesta revisão                                                    | Pendente |

Resultado da execução automática:

- Simulador de orçamento: 20/20.
- Formulário de contactos: 26/26.
- Total: 46/46 testes aprovados.

Os valores 999 e 1001 CVE são testes diretos da
função de cálculo, pois não são atingíveis com
os múltiplos de preços do catálogo atual.

Os resultados automatizados não substituem
as verificações manuais ou a validação W3C.

## 12.3. Verificação Responsiva e Validação Oficial

A apresentação deverá ser verificada no navegador,
incluindo as larguras de 375px, 768px e 1280px,
o menu móvel, o foco por teclado e as imagens.

Ferramentas de validação:

- HTML: https://validator.w3.org/nu/
- CSS: https://jigsaw.w3.org/css-validator/

Como o projeto é servido localmente, a validação
externa pode ser feita através do carregamento
dos ficheiros.

## 12.4. Checklist da Entrega

Marcações transcritas do README2 fornecido pelo estudante:

- [x] Códigos HTML, CSS e JavaScript organizados.
- [x] Catálogo, regras de negócio e validação implementados.
- [x] Testes automáticos executados.
- [x] Testar visualmente a navegação, imagens, foco por teclado e menu móvel.
- [x] Testar larguras 375, 768 e 1280 px.
- [x] Validar HTML e CSS no W3C, guardar resultados e corrigir eventuais erros.
- [x] Confirmar direitos de utilização das imagens e restantes recursos originais.
- [x] Completar a declaração de IA, confirmar compreensão e autoria do trabalho.
- [x] Atualizar o mesmo repositório GitHub, com commit `LTW_MARCO_II` e tag `marco-2`.
- [x] Submeter o link e a referência da versão no Moodle.

Nota: as marcações acima foram mantidas como declarações
do estudante. A tabela de resultados fornecida ainda
identifica a navegação no navegador real, a validação
responsiva e a validação oficial HTML/CSS como pendentes.
Confirmar e documentar esses resultados antes da entrega.
Esta revisão de formatação não executou novos testes
nem confirmou a publicação no GitHub ou no Moodle.

## 12.3. Evidências dos Testes Manuais

Foram realizados testes manuais no navegador Google Chrome,
utilizando o servidor local Live Server, através do endereço:

http://127.0.0.1:5500

Os testes permitiram verificar a apresentação das páginas,
o funcionamento do simulador de orçamento, a validação
dos formulários e a organização visual dos conteúdos.

As capturas de ecrã encontram-se na pasta `evidencias/`.

| N.º | Teste realizado               | Evidência                                                          | Estado   |
|----:|-------------------------------|--------------------------------------------------------------------|:--------:|
| 01  | Página inicial                | [Imagem](evidencias/01_pagina_inicial.png)                         | Aprovado |
| 02  | Catálogo de produtos          | [Imagem](evidencias/02_catalogo_produtos.png)                      | Aprovado |
| 03  | Simulador de orçamento        | [Imagem](evidencias/03_simulador_orcamento.png)                    | Aprovado |
| 04  | Página de contactos           | [Imagem](evidencias/04_pagina_contactos.png)                       | Aprovado |
| 05  | Formulário e horário          | [Imagem](evidencias/05_formulario_horario.png)                     | Aprovado |
| 06  | Campos obrigatórios vazios    | [Imagem](evidencias/06_validacao_campos_vazios.png)                | Aprovado |
| 07  | E-mail inválido               | [Imagem](evidencias/07_validacao_email_invalido.png)               | Aprovado |
| 08  | Correção do e-mail            | [Imagem](evidencias/08_correcao_email.png)                         | Aprovado |
| 09  | Guia de cuidados              | [Imagem](evidencias/09_guia_cuidados_tartaruga.png)                | Aprovado |
| 10  | Página Sobre Nós              | [Imagem](evidencias/10_pagina_sobre.png)                           | Aprovado |

### Resultado do Teste Manual do Simulador

| Produto   | Quantidade | Preço unitário | Subtotal     |
|-----------|-----------:|---------------:|-------------:|
| Tartaruga |          3 |     150,00 CVE |   450,00 CVE |
| Oranda    |          3 |   1.000,00 CVE | 3.000,00 CVE |

| Descrição     | Resultado esperado | Resultado observado | Estado   |
|---------------|-------------------:|--------------------:|:--------:|
| Total bruto   |       3.450,00 CVE |        3.450,00 CVE | Aprovado |
| Desconto 10%  |         345,00 CVE |          345,00 CVE | Aprovado |
| Valor a pagar |       3.105,00 CVE |        3.105,00 CVE | Aprovado |

Os resultados observados correspondem aos valores esperados,
confirmando o funcionamento do cálculo do orçamento e da
aplicação automática do desconto.

---
# 13. Declaração de Utilização de Inteligência Artificial

Durante o desenvolvimento deste projeto foi utilizada
a ferramenta ChatGPT, desenvolvida pela OpenAI,
como apoio académico e técnico.

A ferramenta foi utilizada para:

- Revisão do código HTML, CSS e JavaScript.
- Organização do design responsivo.
- Criação do simulador de orçamento.
- Validação dos formulários.

Relativamente ao projeto inicial, foram aceites
algumas das formatações propostas e alguns tópicos
corrigidos, conforme a declaração do README original.

Consigo explicar todo o código que entreguei: SIM


---
# 14. Fontes e Referências

## Documentação Académica

- Universidade de Santiago.
- Unidade Curricular de Linguagem e Tecnologias Web.
- Marco 2 – Enunciado CSS, design responsivo e JavaScript.
- Fichas de Exercícios 4 e 5, relativas a CSS e JavaScript.
- https://www.youtube.com/watch?v=8V3mw1w6h0U&t=266s
- https://fontawesome.com/search?q=animais&ic=free-collection
- https://fonts.google.com/specimen/Playfair+Display
- https://www.homehost.com.br/blog/tutoriais/tabela-de-cores-html/
- https://cdnjs.com/libraries/jquery

## Recursos Técnicos

- HTML5, CSS3 e JavaScript.
- W3C HTML Checker e CSS Validation Service.
- Google Fonts – Playfair Display.
- Font Awesome.
- ScrollReveal.


---
© 2026 AquaPet – Projeto académico.
