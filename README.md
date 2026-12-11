# Event Management

Sistema full-stack de gerenciamento de eventos desenvolvido como solução para um desafio técnico de desenvolvimento de software.

## Objetivo

Disponibilizar uma aplicação web para cadastro, consulta, edição e exclusão lógica de eventos, utilizando uma API REST integrada a um banco de dados relacional.

## Stack tecnológica

### Backend

- Java 21
- Spring Boot
- Spring Data JPA
- Maven
- Bean Validation
- Flyway
- PostgreSQL

### Frontend

- Angular 20
- TypeScript
- Angular Material
- Reactive Forms

### Infraestrutura

- Docker
- Docker Compose
- Nginx

## Arquitetura

A aplicação utiliza uma arquitetura monolítica em camadas no backend, com separação de responsabilidades entre Controller, Service e Repository.

O frontend é organizado por módulos e funcionalidades, consumindo os recursos disponibilizados pela API REST.

## Organização do repositório

- `backend/`: API REST.
- `frontend/`: aplicação Angular.
- `docs/`: documentação e decisões arquiteturais.

## Princípios de desenvolvimento

- KISS
- SOLID
- YAGNI
- Separation of Concerns
- Conventional Commits
- GitHub Flow

## Status

Em desenvolvimento.