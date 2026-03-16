# Spring Boot + React API Integration

## 📌 Sobre o projeto

Este projeto foi desenvolvido com o objetivo de praticar a integração entre **backend** e **frontend**, utilizando uma API criada com **Spring Boot** e consumindo seus dados em uma aplicação **React**.

A aplicação realiza uma requisição para a API utilizando **fetch**, armazena os dados no **state do React** e renderiza as informações dinamicamente na interface utilizando **map()**.

Este exercício foi importante para entender melhor o fluxo de comunicação entre **backend e frontend** em aplicações modernas.

---

## 🚀 Tecnologias utilizadas

### Backend

* Java
* Spring Boot
* REST API

### Frontend

* React
* JavaScript
* Fetch API
* HTML / CSS

---

## ⚙️ Funcionalidades

* Consumo de API REST criada com Spring Boot
* Requisição HTTP utilizando `fetch`
* Gerenciamento de estado com `useState`
* Uso de `useEffect` para buscar dados da API
* Renderização dinâmica de dados utilizando `map()`

---

## 📂 Estrutura do projeto

```
backend/
 └── springboot-api

frontend/
 └── react-app
```

---

## 🔗 Como funciona o fluxo da aplicação

```
Spring Boot API
      ↓
Requisição HTTP (fetch)
      ↓
useEffect no React
      ↓
Armazenamento dos dados com useState
      ↓
Renderização dinâmica no JSX usando map()
```

---

## 📸 Demonstração

Você pode adicionar aqui prints da aplicação rodando.

```
/images/demo.png
```

---

## 🎯 Objetivo

Este projeto faz parte dos meus estudos em **desenvolvimento full stack**, com foco em aprender como aplicações frontend consomem APIs backend.

---

## 👨‍💻 Autor

**Ariel Marinho**

Estudante de Desenvolvimento de Sistemas
Focado em desenvolvimento **Backend com Java**.

---

## 📎 Possíveis melhorias futuras

* Tratamento de erros na requisição
* Implementação de loading durante a chamada da API
* Estilização da interface
* Implementação de novas rotas na API
