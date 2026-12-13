<p align="center">
  <img src="./public/monograma.svg" width="90" alt="Flores de Cetim" />
</p>

<h1 align="center">Flores de Cetim</h1>

<p align="center">
  <em>Flores artesanais para sentimentos que permanecem.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7.4-BC52EE?style=for-the-badge&logo=astro&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white" />
  <img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.3.1-101C2B?style=flat-square" />
  <img src="https://img.shields.io/badge/status-Em%20desenvolvimento-D9B984?style=flat-square" />
  <img src="https://img.shields.io/badge/design-Responsivo-70233B?style=flat-square" />
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Projeto</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-como-executar">Instalação</a> •
  <a href="#-roadmap">Roadmap</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 🌹 Sobre o projeto

**Flores de Cetim** é uma aplicação web desenvolvida para um microempreendedor especializado na produção artesanal de flores e buquês de cetim, localizado em Vicente de Carvalho, Guarujá — SP.

O projeto nasceu da oportunidade de transformar um pequeno negócio familiar em uma experiência digital capaz de transmitir a delicadeza, a personalidade e o cuidado presentes em cada produto.

A aplicação reúne catálogo interativo, personalização de produtos, sugestões de presentes e integração com WhatsApp em uma interface responsiva.

> Projeto desenvolvido para um negócio real, atualmente em fase de validação comercial e refinamento visual.

---

## 🎯 O desafio

O atendimento do empreendimento acontece principalmente pelas redes sociais e pelo WhatsApp.

Durante o planejamento do projeto, foram identificadas oportunidades para melhorar a jornada do cliente.

- Facilitar a descoberta dos produtos.
- Organizar as opções de personalização.
- Apresentar referências de preços.
- Reduzir dúvidas recorrentes durante o atendimento.
- Fortalecer a identidade visual do empreendimento.
- Facilitar o primeiro contato com o artesão.

A solução foi desenvolver uma experiência em que o visitante pudesse explorar, personalizar e solicitar uma encomenda de maneira intuitiva.

---

## 💐 Catálogo

| Coleção Oceano | Coleção Amour | Coleção Primavera |
| :---: | :---: | :---: |
| ![Safira](./public/imagens/azul-e-branco.png) | ![Rubi](./public/imagens/bordo-com-folhagens.png) | ![Aurora](./public/imagens/rosa-e-turquesa.png) |
| **Safira** | **Rubi** | **Aurora** |
| Azul e branco | Bordô com folhagens | Rosa e turquesa |

As imagens utilizadas durante o desenvolvimento são provisórias e serão substituídas pelas fotografias originais dos produtos.

---

## ✨ Funcionalidades

### Experiência e navegação

- [x] Layout responsivo.
- [x] Menu hambúrguer.
- [x] Navegação por âncoras.
- [x] Hero interativo.
- [x] Navegação entre coleções.
- [x] Animações durante a rolagem.
- [x] Microinterações.
- [x] Transições entre produtos.
- [x] Compartilhamento individual de buquês.

### Catálogo por sentimentos

O visitante pode descobrir um produto a partir do sentimento que deseja transmitir.

| Sentimento | Produto sugerido |
| --- | --- |
| ❤️ Amor | Rubi |
| 🙏 Gratidão | Safira |
| ✨ Admiração | Safira |
| 🌷 Carinho | Rubi |
| 🤝 Amizade | Aurora |

Cada sugestão apresenta uma dedicatória que pode ser utilizada ou personalizada durante a montagem do pedido.

### Configurador de produtos

- [x] Seleção do modelo de referência.
- [x] Escolha da quantidade de rosas.
- [x] Seleção da cor principal.
- [x] Seleção da cor secundária.
- [x] Escolha da embalagem.
- [x] Inclusão de cartão.
- [x] Dedicatória personalizada.
- [x] Cálculo dinâmico de orçamento.
- [x] Geração automática da mensagem de encomenda.

### Integração e contato

- [x] Integração com WhatsApp.
- [x] Mensagens personalizadas por produto.
- [x] Botão flutuante contextual.
- [x] Integração com Instagram.
- [x] Compartilhamento nativo.
- [x] Cópia de links individuais.

### Acessibilidade

- [x] HTML semântico.
- [x] Navegação por teclado.
- [x] Indicadores de foco.
- [x] Descrições alternativas nas imagens.
- [x] Identificação de controles com atributos ARIA.
- [x] Suporte a `prefers-reduced-motion`.
- [x] Atualizações dinâmicas com `aria-live`.
- [x] Galeria com suporte a gestos.

---

## 🧭 Jornada do usuário

```mermaid
flowchart TD
    A[Visitante] --> B[Explorar coleções]
    A --> C[Escolher sentimento]

    B --> D[Selecionar buquê]
    C --> D

    D --> E{Personalizar?}

    E -->|Sim| F[Configurar produto]
    E -->|Não| I[Solicitar orçamento]

    F --> G[Escolher cores e quantidade]
    G --> H[Calcular estimativa]
    H --> I

    I --> J[Abrir WhatsApp]
    J --> K[Confirmar encomenda com o ateliê]
```

---

## 🎨 Design System

A identidade visual foi construída para transmitir elegância, sofisticação e a delicadeza do trabalho artesanal.

### Paleta de cores

| Cor | Hexadecimal | Aplicação |
| --- | --- | --- |
| ![#101C2B](https://placehold.co/24x24/101C2B/101C2B.png) Azul profundo | `#101C2B` | Fundo e identidade principal |
| ![#FAF5EA](https://placehold.co/24x24/FAF5EA/FAF5EA.png) Marfim | `#FAF5EA` | Superfícies e contraste |
| ![#D9B984](https://placehold.co/24x24/D9B984/D9B984.png) Latão | `#D9B984` | Detalhes e destaques |
| ![#70233B](https://placehold.co/24x24/70233B/70233B.png) Bordô | `#70233B` | Elementos de conversão |

### Tipografia

| Fonte | Aplicação |
| --- | --- |
| Cormorant Garamond | Títulos, identidade e elementos editoriais |
| DM Sans | Textos, navegação e elementos de interface |

### Direção de arte

- Composição editorial.
- Tipografia serifada de alto contraste.
- Fotografia como protagonista.
- Gradientes inspirados no brilho do cetim.
- Espaçamento generoso.
- Movimentos suaves.
- Hierarquia visual orientada à conversão.

---

## 🛠 Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| Astro | Componentização e geração de páginas estáticas |
| TypeScript | Tipagem, regras de negócio e catálogo |
| JavaScript | Interatividade no navegador |
| HTML5 | Estrutura semântica |
| CSS3 | Estilização, responsividade e animações |
| Fontsource | Hospedagem local das fontes |
| Git | Versionamento |
| GitHub | Gerenciamento do código-fonte |

### APIs utilizadas

- Intersection Observer API
- Web Share API
- Clipboard API
- URL API
- DOM API
- MatchMedia API
- HTML Dialog Element

---

## 🧠 Decisões técnicas

### Por que Astro?

O projeto possui uma grande quantidade de conteúdo visual e interações específicas.

O Astro permite gerar páginas estáticas e adicionar JavaScript nos pontos em que a experiência exige interatividade.

Essa abordagem favorece:

- Carregamento inicial eficiente.
- Componentização.
- SEO.
- Manutenção simplificada.
- Redução de dependências.
- Hospedagem estática.

### Catálogo orientado a dados

Os produtos foram centralizados em um arquivo TypeScript.

Essa estrutura permite alterar produtos, preços, cores, embalagens e sentimentos independentemente da apresentação visual.

```ts
{
  nome: "Safira",

  colecao: "Oceano",

  imagem: "/imagens/azul-e-branco.png",

  alt: "Rosas azul-royal de cetim com flores brancas.",

  principal: "Azul-royal",

  secundaria: "Branco",

  precos: {
    6: 6990,
    12: 11990,
    18: 16990,
    24: 21990,
  },
}
```

Os valores monetários são armazenados em centavos para evitar imprecisões em operações com números decimais.

### Compartilhamento de produtos

Cada modelo pode ser compartilhado por meio de parâmetros na URL.

```text
/?buque=Safira
/?buque=Rubi
/?buque=Aurora
```

Ao acessar um desses links, a aplicação identifica o produto e seleciona automaticamente a coleção e o modelo correspondente.

### Integração com WhatsApp

O configurador transforma as escolhas do usuário em uma mensagem estruturada.

Exemplo de uma solicitação:

```text
Olá! Gostaria de um orçamento para um buquê de cetim.

Referência: Safira (Oceano)
Rosas: 12
Cor principal: Azul-royal
Cor secundária: Branco
Embalagem: Preta
Cartão: Você me inspira todos os dias.

Simulação ilustrativa: R$ 124,90

Pode confirmar o valor e a disponibilidade?
```

O cliente pode revisar a mensagem antes do envio.

A confirmação comercial é realizada diretamente com o responsável pelo empreendimento.

---

## 📂 Estrutura do projeto

```text
flores-de-cetim/
│
├── public/
│   ├── imagens/
│   │   ├── azul-e-branco.png
│   │   ├── bordo-com-folhagens.png
│   │   └── rosa-e-turquesa.png
│   │
│   ├── favicon.ico
│   ├── favicon.svg
│   └── monograma.svg
│
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Galeria.astro
│   │   ├── BuqueCard.astro
│   │   ├── Montar.astro
│   │   ├── Sobre.astro
│   │   ├── WhatsAppFlutuante.astro
│   │   └── Footer.astro
│   │
│   ├── data/
│   │   ├── atelie.ts
│   │   └── catalogo.ts
│   │
│   └── pages/
│       └── index.astro
│
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Como executar

### Pré-requisitos

- Node.js 22.23.4 ou superior.
- npm.
- Git.

Recomenda-se utilizar Node.js 24.

### Clonar o repositório

```bash
git clone https://github.com/JLopes2024/flores-de-cetim.git
```

### Acessar o projeto

```bash
cd flores-de-cetim
```

### Instalar as dependências

```bash
npm install
```

### Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse o endereço exibido no terminal.

```text
http://localhost:4321
```

### Gerar a versão de produção

```bash
npm run build
```

### Visualizar a versão de produção

```bash
npm run preview
```

---

## ⚙️ Configurações

### Catálogo

Arquivo responsável pelos produtos e regras de personalização.

```text
src/data/catalogo.ts
```

Permite configurar:

- Produtos.
- Coleções.
- Preços.
- Quantidades.
- Cores.
- Embalagens.
- Sentimentos.
- Dedicatórias.

### Modo de simulação

Durante a fase de validação comercial, os valores são apresentados como simulações.

```ts
export const simulacao = true;
```

Após a aprovação dos preços pelo responsável pelo empreendimento, essa configuração poderá ser desativada.

### WhatsApp

O contato comercial está centralizado em:

```text
src/data/atelie.ts
```

O número deve possuir código do país, DDD e telefone.

### Conteúdo institucional

A seção Sobre possui uma configuração temporária para auxiliar na coleta de informações do empreendimento.

```ts
const mostrarPerguntas = true;
```

Essa configuração deverá ser desativada antes da divulgação comercial definitiva.

---

## 📊 Performance e qualidade

Resultados obtidos em uma auditoria local de desenvolvimento da versão 1.3, utilizando o Google Lighthouse em modo mobile sobre o build estático.

| Categoria | Pontuação |
| --- | :---: |
| 🟢 Performance | **92/100** |
| 🟢 Acessibilidade | **100/100** |
| 🟢 Boas práticas | **100/100** |
| 🟢 SEO | **100/100** |

Os resultados representam uma medição local da implementação-base e podem variar conforme dispositivo, conexão, hospedagem e imagens utilizadas.

### Estratégias adotadas

- Geração estática de páginas.
- Carregamento sob demanda de imagens.
- Priorização da imagem principal.
- Fontes locais.
- Componentização.
- Recursos nativos do navegador.
- Minimização de dependências.
- Suporte à redução de movimento.

---

## 📱 Responsividade

O desenvolvimento considera diferentes tamanhos de dispositivos.

| Dispositivo | Largura de referência |
| --- | ---: |
| Smartphone compacto | 320px |
| Smartphone | 390px |
| Tablet | 768px |
| Desktop | 1366px |

---

## 🗺 Roadmap

### V1.0 — Fundação

- [x] Estrutura inicial com Astro.
- [x] Landing page responsiva.
- [x] Apresentação dos produtos.
- [x] Integração com WhatsApp.

### V1.1 — Identidade visual

- [x] Logotipo personalizado.
- [x] Favicon.
- [x] Tipografia.
- [x] Refinamento da paleta.
- [x] Menu responsivo.
- [x] Galeria interativa.

### V1.2 — Experiência de personalização

- [x] Catálogo dinâmico.
- [x] Organização por coleções.
- [x] Navegação por sentimentos.
- [x] Configurador de produtos.
- [x] Orçamento dinâmico.
- [x] Dedicatórias personalizadas.

### V1.3 — Refinamento visual

- [x] Animações de entrada.
- [x] Microinterações.
- [x] Transições entre coleções.
- [x] Compartilhamento individual.
- [x] Refinamento do rodapé.
- [x] WhatsApp flutuante.
- [x] Auditoria Lighthouse.

### V1.3.1 — Versionamento

- [x] Atualização da versão do projeto.
- [x] Organização do versionamento.

### Próximas etapas

- [ ] Fotografias profissionais dos produtos.
- [ ] Validação dos preços comerciais.
- [ ] História real do empreendimento.
- [ ] Otimização das imagens em WebP ou AVIF.
- [ ] Metadados Open Graph.
- [ ] Dados estruturados para SEO local.
- [ ] Testes de usabilidade com clientes reais.
- [ ] Testes automatizados.
- [ ] Refinamento da experiência mobile.

---

## 📚 Aprendizados

Este projeto faz parte da minha jornada de desenvolvimento profissional em tecnologia.

Durante a construção da aplicação, foram exercitadas competências relacionadas a:

- Desenvolvimento de interfaces responsivas.
- Arquitetura de componentes.
- TypeScript aplicado a regras de negócio.
- Manipulação do DOM.
- Gerenciamento de estado com JavaScript.
- Design System.
- Experiência do usuário.
- Acessibilidade digital.
- Performance web.
- Integração com APIs nativas.
- Versionamento semântico.
- Levantamento de requisitos com um cliente real.

O projeto também representa uma oportunidade de aplicar tecnologia ao fortalecimento de pequenos negócios.

---

## 👨‍💻 Autor

### Jefferson Lopes da Silva

Educador e desenvolvedor front-end em transição de carreira, interessado em criar experiências digitais acessíveis, funcionais e orientadas às necessidades reais das pessoas.

<a href="https://github.com/JLopes2024">
  <img src="https://img.shields.io/badge/GitHub-JLopes2024-181717?style=for-the-badge&logo=github" alt="GitHub de Jefferson Lopes" />
</a>

---

## 📄 Direitos de uso

Projeto desenvolvido para fins de portfólio e aplicação comercial em um empreendimento real.

A identidade visual, as fotografias e os conteúdos comerciais pertencem aos seus respectivos titulares.

---

<p align="center">
  <img src="./public/monograma.svg" width="45" alt="" />
</p>

<p align="center">
  <strong>Flores de Cetim</strong><br />
  <em>Artesanato, tecnologia e experiências que aproximam pessoas.</em>
</p>

<p align="center">
  Desenvolvido por Jefferson Lopes · 2026
</p>