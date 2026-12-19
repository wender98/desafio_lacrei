import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const STAGING_URL = "https://paciente-staging.lacreisaude.com.br/";

Given("que estou utilizando uma tela mobile", () => {
  cy.viewport(390, 844);
});

Given("acesso a página inicial da Lacrei Saúde", () => {
  cy.visit(STAGING_URL);
});

// Cadastro Mobile (CT-04 a CT-06)
Then('o botão "Cadastrar" deve permanecer bloqueado em tela mobile', () => {
  cy.contains("button", "Cadastrar").should(($btn) => {
    const desabilitado =
      $btn.is(":disabled") || $btn.attr("aria-disabled") === "true";
    expect(
      desabilitado,
      "O botão Cadastrar deveria estar desabilitado com campos vazios"
    ).to.be.true;
  });
});

When('clico no botão "Cadastrar" sem preencher os campos', () => {
  cy.contains("button", "Cadastrar").scrollIntoView().click();
});

Then("devem ser exibidas mensagens de erro de preenchimento obrigatório", () => {
  cy.get("main, form")
    .contains(/obrigatório|preencha|inválido|aceite|concorde/i)
    .should("be.visible");
});

// Login Mobile (CT-07 a CT-10)
When('clico no botão "Entrar" em tela mobile', () => {
  cy.contains("a, button", "Entrar").scrollIntoView().click();
});

Then("devo visualizar o formulário de login em tela mobile", () => {
  cy.get('input[type="email"], input[name*="email"]').should("be.visible");
  cy.get('input[type="password"]').should("be.visible");
});

When("preencho credenciais inválidas de login no mobile", () => {
  cy.get('input[type="email"], input[name*="email"]')
    .should("be.visible")
    .clear()
    .type("usuario.invalido@teste.com");
  cy.get('input[type="password"]')
    .should("be.visible")
    .clear()
    .type("SenhaErrada123!");
});

When("confirmo o login em tela mobile", () => {
  cy.get('button[type="submit"]').scrollIntoView().click();
});

Then("deve exibir mensagem de erro de autenticação no mobile", () => {
  cy.get("main, form")
    .contains(/inválid|incorret|não encontrad|erro/i)
    .should("be.visible");
});

Then("deve permanecer na tela de login exibindo o botão desabilitado", () => {
  cy.get('input[type="email"], input[name*="email"]').should("be.visible");
  cy.get('button[type="submit"]').should("be.disabled");
});

When('clico em "Esqueci minha senha" em tela mobile', () => {
  cy.contains("a, button", /Esqueci minha senha/i).scrollIntoView().click();
});

Then("devo ser redirecionado para a tela de recuperação de senha no mobile", () => {
  cy.url().should("match", /recuper|redefin|senha|forgot/i);
  cy.get('input[type="email"], input[name*="email"]').should("be.visible");
});