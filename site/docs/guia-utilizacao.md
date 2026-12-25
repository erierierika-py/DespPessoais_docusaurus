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

:::note[Segurança]

A aplicação utiliza uma palavra-passe para proteger o acesso
aos dados financeiros.

Quando terminares a sessão, os dados continuam guardados
e estarão disponíveis na próxima utilização.

:::

## 2. Menu principal

Depois de iniciares sessão, aparece o seguinte menu:

```text
GESTÃO DE DESPESAS PESSOAIS

6 despesas registadas.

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
![Menu principal da aplicação](./img/menu-principal.png)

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

:::tip[Cancelar operações]

Para cancelar uma operação, basta carregar em **Enter** sem escrever nada.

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

:::warning[Atenção]

Os valores devem ser superiores a zero.

As datas devem respeitar o formato AAAA-MM-DD.

Se introduzires dados inválidos, a aplicação apresenta
uma mensagem de erro.

:::

## 4. Gestão de despesas

A aplicação permite adicionar, consultar, editar e remover despesas.

### 4.1 Adicionar uma despesa

No menu principal, seleciona:

**1 - Adicionar despesa**

A aplicação solicita as seguintes informações:

1. Descrição da despesa.
2. Valor.
3. Categoria.
4. Data.

**Exemplo de registo:**

| Campo | Exemplo |
|---|---|
| Descrição | Supermercado |
| Valor | 35,50 |
| Categoria | Alimentação |
| Data | 2026-12-03 |

![Registo de uma despesa na consola](./img/adicionar-despesa.png)

Depois de introduzires os dados corretamente,
a despesa fica registada.

### 4.2 Consultar despesas

Seleciona:

**2 - Consultar despesas**

Esta opção permite visualizar as despesas
anteriormente registadas.

![Lista de despesas registadas](./img/consultar-despesas.png)

### 4.3 Editar uma despesa

Seleciona:

**3 - Editar despesa**

Para alterar uma despesa:

1. Consulta as despesas existentes.
2. Identifica o ID da despesa.
3. Seleciona a opção de edição.
4. Introduz o ID correspondente.
5. Altera os dados pretendidos.

### 4.4 Remover uma despesa

Seleciona:

**4 - Remover despesa**

A aplicação permite eliminar despesas através do respetivo ID.

Antes da eliminação, é solicitada uma confirmação.

:::warning[Eliminação de dados]

Confirma sempre que selecionaste a despesa correta
antes de proceder à eliminação.

:::

Para confirmar, responde **s**. Para cancelar, responde **n**.

### 4.5 Pesquisar despesas

Seleciona:

**8 - Pesquisar despesas**

Permite procurar despesas através da descrição.

A pesquisa não distingue letras maiúsculas de minúsculas.

**Exemplo:**

Pesquisar por `supermercado` permite encontrar
uma despesa com a descrição `Supermercado`.

![Pesquisa de despesas pela descrição](./img/pesquisar-despesas.png)

### 4.6 Filtrar por categoria

Seleciona:

**9 - Filtrar por categoria**

Esta funcionalidade apresenta apenas as despesas
pertencentes à categoria selecionada.

Por exemplo, podes consultar apenas despesas
da categoria Alimentação.

:::note

Esta opção só mostra categorias que já estejam registadas na aplicação.

:::

### 4.7 Consultar gastos por categoria

Seleciona:

**10 - Gasto por categoria**

A aplicação apresenta:

- O valor total gasto em cada categoria.
- A percentagem que cada categoria representa
  no total das despesas.

![Gasto por categoria, com totais e percentagens](./img/gasto-por-categoria.png)

Esta funcionalidade ajuda a identificar
as categorias com maiores gastos.

## 5. Rendimentos e saldo

### 5.1 Gestão de rendimentos

Seleciona:

**5 - Rendimentos**

Esta funcionalidade permite:

- Registar rendimentos.
- Listar rendimentos
- Alterar rendimentos.
- Eliminar rendimentos.
- Voltar

![Lista de rendimentos registados](./img/rendimentos.png)

Os rendimentos representam o dinheiro recebido,
como salários ou outras fontes de rendimento.

### 5.2 Consultar saldo e histórico

Seleciona:

**6 - Saldo e histórico**

O saldo corresponde à diferença entre
os rendimentos e as despesas.

**Fórmula:**

```text
Saldo = Total de rendimentos - Total de despesas
```

Este menu tem cinco opções:

| Opção | O que faz |
|---|---|
| 1 - Saldo total | Diferença entre todos os rendimentos e todas as despesas |
| 2 - Resumo de um mês | Rendimentos, despesas e saldo de um mês à escolha |
| 3 - Histórico mês a mês | Evolução financeira ao longo dos meses |
| 4 - Definir limite de gastos mensal | Define o máximo que queres gastar por mês |
| 5 - Consultar limite restante | Mostra quanto ainda podes gastar |

![Saldo mensal e histórico](./img/saldo-historico.png)

:::warning[Saldo negativo]

Se o saldo ficar negativo, o menu principal mostra uma linha de **AVISO**
com o valor em falta.

:::

:::info
A consulta do saldo permite acompanhar
a situação financeira ao longo do tempo.
:::

## 6. Poupança

### 6.1 Objetivos de poupança

Seleciona:

**7 - Poupança**

O menu de poupança tem duas opções:

| Opção | O que faz |
|---|---|
| 1 - Ver progresso | Mostra o progresso em relação ao objetivo definido |
| 2 - Definir/alterar objetivo | Define um novo objetivo de poupança ou altera o atual |

**Exemplo:**

| Informação | Valor |
|---|---|
| Objetivo | 1000 € |
| Valor poupado | 400 € |
| Progresso | 40% |
| Valor em falta | 600 € |

![Menu de poupança da aplicação](./img/poupanca.png)

:::tip

Definir objetivos de poupança ajuda a organizar
as finanças e a acompanhar o progresso financeiro.

:::

## 7. Gestão de subscrições

Seleciona:

**11 - Subscrições**

Esta funcionalidade permite gerir
pagamentos regulares.

O menu de subscrições tem três opções:

| Opção | O que faz |
|---|---|
| 1 - Adicionar | Regista uma subscrição (por exemplo, Netflix) |
| 2 - Listar | Mostra as subscrições registadas |
| 3 - Remover | Elimina uma subscrição |

![Menu de subscrições da aplicação](./img/subscricoes.png)

Exemplos:

- Netflix
- Spotify
- Ginásio
- Outros serviços

O utilizador pode acompanhar os custos
associados às suas subscrições.

## 8. Gestão de dados

### 8.1 Cópias de segurança

Seleciona:

**12 - Backup**

Esta funcionalidade permite:

1. Criar uma cópia de segurança dos dados.
2. Consultar cópias existentes.
3. Restaurar uma cópia anterior.

![Menu de backup da aplicação](./img/backup.png)

As cópias são guardadas na pasta `backups/`.

:::danger[Atenção]

Restaurar uma cópia de segurança pode substituir
os dados atuais.

Antes de restaurar, confirma que escolheste
a cópia correta.

:::

## 9. Ajuda

Seleciona:

**13 - Ajuda**

A aplicação apresenta instruções sobre:

- Gestão de despesas.
- Rendimentos e saldo.
- Orçamento e poupança.
- Subscrições.
- Exportação e backup.
- Formatos de dados aceites.

![Ecrã de ajuda da aplicação](./img/ajuda.png)

Esta funcionalidade permite consultar
as instruções sem sair da aplicação.

## 10. Sair da aplicação

Seleciona:

**0 - Sair**

A aplicação termina a sessão.

Os dados registados permanecem guardados
e estarão disponíveis quando voltares
a iniciar sessão.

:::note
Não precisas de registar novamente as despesas
ou os rendimentos sempre que abres a aplicação.
:::