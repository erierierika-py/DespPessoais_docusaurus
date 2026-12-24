
---
title: Fluxo de trabalho Git
---

# Fluxo de trabalho Git

A equipa utiliza o Git e o GitHub para organizar o desenvolvimento do projeto e facilitar a colaboração entre os seus elementos.

## Organização dos ramos

- **main:** versão final do projeto.
- **develop:** integração das tarefas desenvolvidas pela equipa.
- **feature:** ramos destinados ao desenvolvimento de tarefas individuais.

## Criação de um ramo

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nome-da-tarefa
```

## Guardar e enviar alterações

```bash
git add nome-do-ficheiro
git commit -m "docs: descrição da alteração"
git push -u origin HEAD
```

## Pull Requests e revisão

Após terminar uma tarefa, deve ser criado um Pull Request para o ramo develop e solicitada a revisão por outro elemento da equipa.

## Diagrama do fluxo Git

```mermaid
flowchart TD
    A[Criar issue] --> B[Atualizar develop]
    B --> C[Criar ramo feature]
    C --> D[Desenvolver tarefa]
    D --> E[Realizar commits]
    E --> F[Push para GitHub]
    F --> G[Pull Request para develop]
    G --> H{Revisão aprovada?}
    H -->|Não| D
    H -->|Sim| I[Merge em develop]
```

## Diagrama de funcionamento da aplicação

O diagrama seguinte apresenta um exemplo do fluxo de interação do utilizador com uma aplicação de gestão de despesas pessoais.

```mermaid
flowchart TD
    A[Iniciar aplicação] --> B[Menu principal]
    B --> C[Registar despesa]
    B --> D[Consultar despesas]
    B --> E[Editar despesa]
    B --> F[Eliminar despesa]
    C --> G[Guardar alterações]
    E --> G
    F --> G
    G --> B
    D --> B
```

## Regras da equipa

- Criar uma issue antes de iniciar cada tarefa.
- Não trabalhar diretamente no ramo develop.
- Realizar commits pequenos e claros.
- Não fazer merge do próprio Pull Request.
- Não apagar os ramos após o merge.
- Apenas a Erika pode alterar a configuração do Docusaurus e integrar alterações no ramo main.
