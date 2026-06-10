# 🌲 Cypress E2E Suite — Automation Exercise

Suite de automatización E2E y API testing construida con **Cypress**, dirigida a [automationexercise.com](https://automationexercise.com).

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)

## 🎬 Demo

![Demo de tests de autenticación](docs/demo.gif)

## 📂 Estructura del proyecto

cypress-e2e-suite/
├── cypress/
│ ├── e2e/
│ │ ├── auth.cy.js # Registro, login válido e inválido
│ │ └── api.cy.js # Tests de API (productsList, verifyLogin)
│ └── support/
├── docs/
│ └── demo.gif
├── cypress.config.js
└── package.json

## Tests incluidos

**`auth.cy.js`**

- Registro completo de un nuevo usuario (flujo end-to-end)
- Login con credenciales válidas (cuenta creada dinámicamente)
- Login con credenciales inválidas (validación de mensaje de error)

**`api.cy.js`**

- `GET /api/productsList` → valida status 200 y estructura de la respuesta
- `POST /api/verifyLogin` → valida login a nivel de API

## Cómo correr el proyecto

```bash
npm install
npm run cy:open      # Modo interactivo
npm run cy:run       # Modo headless (CI/CD)
npm run cy:run:auth  # Solo tests de autenticación
npm run cy:run:api   # Solo tests de API
```

## Contacto

- Email: denisxona5@gmail.com
