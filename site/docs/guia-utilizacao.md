---
sidebar_position: 3
title: Guia de utilização
description: Manual de utilização do Gestor de Despesas Pessoais.
---

# Guia de utilização

Bem-vindo ao guia de utilização do **Gestor de Despesas Pessoais**!

Esta aplicação foi desenvolvida em Python e permite gerir
despesas, rendimentos, poupanças e outras informações financeiras
através de uma consola de texto.

Neste guia, vais aprender a utilizar as principais funcionalidades
da aplicação.

## 1. Primeiros passos

Para começar a utilizar a aplicação:

1. Abre o terminal na pasta do projeto.
2. Executa o seguinte comando:

```bash
python main.py
```

3. Introduz a tua palavra-passe.
4. Depois da autenticação, aparece o menu principal.
5. Escolhe uma opção introduzindo o número correspondente.

:::note Segurança
A aplicação utiliza uma palavra-passe para proteger o acesso
aos dados financeiros.

Quando terminares a sessão, os dados continuam guardados
e estarão disponíveis na próxima utilização.
:::

## 2. Menu principal

Depois de iniciares sessão, aparece o seguinte menu:

```text
GESTÃO DE DESPESAS PESSOAIS

0 despesas registadas.

1 - Adicionar despesa
2 - Consultar despesas
3 - Editar despesa
4 - Remover despesa
5 - Rendimentos
6 - Saldo e histórico
7 - Poupança
8 - Pesquisar despesas
9 - Filtrar por categoria
10 - Gasto por categoria
11 - Subscrições
12 - Backup
13 - Ajuda
0 - Sair
```

Cada número corresponde a uma funcionalidade.

Por exemplo:

- **1** - Registar uma nova despesa.
- **2** - Consultar as despesas existentes.
- **5** - Gerir rendimentos.
- **6** - Consultar o saldo e o histórico financeiro.
- **7** - Gerir a poupança.
- **12** - Criar ou restaurar cópias de segurança.
- **13** - Consultar a ajuda.
- **0** - Sair da aplicação.

:::tip Cancelar operações
Para cancelar uma operação, basta carregar em
**Enter** sem escrever nada.
:::

## 3. Formatos aceites

A aplicação utiliza formatos específicos para introduzir
informações financeiras.

| Campo | Formato | Exemplo |
|---|---|---|
| Data | AAAA-MM-DD | 2026-11-18 |
| Valor | Número positivo | 25.50 |
| Valor com vírgula | Número positivo | 25,50 |
| Descrição | Texto | Supermercado |
| Categoria | Categoria disponível | Alimentação |

:::warning Atenção
Os valores devem ser superiores a zero.

As datas devem respeitar o formato AAAA-MM-DD.

Se introduzires dados inválidos, a aplicação apresenta
uma mensagem de erro.
:::