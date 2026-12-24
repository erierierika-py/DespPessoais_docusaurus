# Gestor de Despesas Pessoais: site

Site de apresentação da aplicação **Gestor de Despesas Pessoais**, uma aplicação de consola em Python para gerir despesas, rendimentos e poupança. Foi feito com [Docusaurus](https://docusaurus.io) no âmbito da U.C. Ambientes de Desenvolvimento Colaborativo (ISE, Universidade do Algarve), TP3.

**Site online:** https://erierierika-py.github.io/DespPessoais_docusaurus/

**Aplicação (TP2):** https://github.com/erierierika-py/Gestao_de_despesas_pessoais

## O que tem o site

- Página inicial com as funcionalidades da aplicação
- Documentação: introdução, instalação, guia de utilização, funcionalidades e informação para programadores
- Blog com a evolução do projeto
- Página da equipa
- Diagramas Mermaid, separadores, admonições e outros elementos de Markdown

## Requisitos

- [Node.js](https://nodejs.org) 18 ou superior
- Git

## Como correr localmente

```bash
git clone https://github.com/erierierika-py/DespPessoais_docusaurus
cd DespPessoais_docusaurus/site
npm install
npm start
```

O site abre em `http://localhost:3000`. As alterações aparecem sem reiniciar.

Para gerar a versão final:

```bash
npm run build
npm run serve
```

## Estrutura

```
DespPessoais_docusaurus/
├── .github/workflows/    # Deploy automático (GitHub Actions)
├── site/
│   ├── docs/             # Páginas de documentação
│   ├── blog/             # Posts do blog
│   ├── src/
│   │   ├── pages/        # Página inicial e página da equipa
│   │   ├── components/   # Componentes da página inicial
│   │   └── css/          # Estilos e cores
│   ├── static/img/       # Imagens
│   ├── docusaurus.config.js
│   └── sidebars.js
└── README.md
```

## Publicação

O site é publicado no GitHub Pages através de GitHub Actions (`.github/workflows`), a cada alteração na `main`.

## Fluxo de trabalho

- `main`: versão publicada
- `develop`: integração
- `feature/...`: uma por tarefa, com Pull Request revisto por outro membro

Cada tarefa tem uma issue, e os Pull Requests ligam-se às issues com `Closes #N`.

## Grupo

| Membro | Contribuições |
|---|---|
| Erika | Configuração do site, página inicial, Mermaid, publicação |
| Dalila | Instalação, guia de utilização, página da equipa |
| Rodrigo | Funcionalidades, documentação para programadores, fluxo Git, blog |
