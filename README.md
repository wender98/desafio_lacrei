# Desafio Técnico QA — Lacrei Saúde

Repositório com a automação de testes E2E (Desktop e Mobile) e links para a documentação completa de QA do desafio técnico da **Lacrei Saúde**.

- **Ambiente testado (Staging):** `https://paciente-staging.lacreisaude.com.br/`
- **Documentação completa no Notion (evidências, bugs, desempenho e acessibilidade):** [LINK_DO_NOTION]

---

## Tecnologias Utilizadas

- **Cypress** + **Cucumber (BDD)** com **esbuild**
- **GitHub Actions** (CI/CD)
- **Google Chrome DevTools** & **Lighthouse** (Desempenho e Acessibilidade)
- **Narrador do Windows 11** (Leitor de tela)

---

## Estrutura do Projeto

```text
.
├── .github/workflows/cypress.yml   # Pipeline de CI/CD
├── cypress/
│   ├── e2e/                        # Features (Gherkin) Desktop e Mobile
│   ├── support/step_definitions/   # Steps do Cucumber
│   └── support/                    # Comandos e configurações
├── cypress.config.js
├── cypress.env.example.json        # Exemplo de variáveis de ambiente
├── package.json
└── README.md