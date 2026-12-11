# ADR-001 — Adoção de Monorepo

## Status

Aceito.

## Contexto

A aplicação de gerenciamento de eventos possui um frontend Angular, um backend Spring Boot e uma infraestrutura compartilhada baseada em Docker Compose.

O projeto possui escopo reduzido, um único domínio de negócio e um ciclo de entrega integrado.

## Alternativas consideradas

### Monorepo

Manter frontend, backend, documentação e infraestrutura em um único repositório.

### Polyrepo

Manter frontend e backend em repositórios independentes.

## Decisão

Adotar um Monorepo, organizando os componentes da aplicação em diretórios independentes dentro do mesmo repositório Git.

## Justificativa

- Simplificar o processo de configuração e execução.
- Facilitar o versionamento integrado.
- Centralizar a documentação técnica.
- Permitir alterações coordenadas entre frontend e backend.
- Facilitar a avaliação e reprodução do projeto.

## Consequências positivas

- Um único clone para obter toda a aplicação.
- Menor esforço de configuração.
- Histórico de alterações centralizado.
- Integração simplificada entre os componentes.

## Consequências negativas

- O histórico do repositório contém alterações de diferentes componentes.
- O crescimento do projeto pode exigir pipelines de build seletivos.
- Permissões independentes por componente podem ser mais difíceis de administrar.

## Considerações futuras

Caso os componentes evoluam para ciclos de entrega ou equipes independentes, a separação em múltiplos repositórios poderá ser reavaliada.
