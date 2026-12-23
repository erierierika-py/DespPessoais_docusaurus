
---
title: Guia para programadores
---

# Guia para programadores

Este guia apresenta os passos necessários para configurar e desenvolver o website do projeto Despesas Pessoais.

## Requisitos

- Node.js
- npm
- Git
- Visual Studio Code (recomendado)

## Clonar o repositório

```bash
git clone https://github.com/erierierika-py/DespPessoais_docusaurus
cd DespPessoais_docusaurus
git checkout develop
```

## Instalar as dependências

```bash
cd site
npm install
```

## Executar o website

```bash
npm start
```

O website fica disponível em http://localhost:3000.

Para parar o servidor, utilizar Ctrl+C.

## Estrutura do projeto

| Pasta ou ficheiro | Descrição |
|---|---|
| `site/docs/` | Páginas de documentação. |
| `site/blog/` | Publicações do blog. |
| `site/src/pages/` | Páginas independentes do website. |
| `site/static/` | Imagens e outros recursos estáticos. |
| `site/docusaurus.config.js` | Configuração do Docusaurus. |
| `site/package.json` | Dependências e comandos do projeto. |

## Desenvolvimento colaborativo

Cada elemento da equipa deve criar um ramo a partir de develop para desenvolver a sua tarefa, realizar commits e abrir um Pull Request para revisão.

