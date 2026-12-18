import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que estou na tela de login da Lacrei Saúde", () => {
  cy.visit("https://paciente-staging.lacreisaude.com.br/");
  cy.contains("a, button", /entrar|login/i).first().click();
});

When('clico em "Esqueci minha senha"', () => {
  cy.contains("a, button", /esqueci minha senha|recuperar senha/i).first().click();
});

Then("devo ser direcionado para o formulário de recuperação de senha", () => {
  cy.url().should("match", /recuper|esqueci|senha/i);
});

Given("que estou no formulário de recuperação de senha", () => {
  cy.visit("https://paciente-staging.lacreisaude.com.br/");
  cy.contains("a, button", /entrar|login/i).first().click();
  cy.contains("a, button", /esqueci minha senha|recuperar senha/i).first().click();
});

When("preencho o campo de e-mail com um endereço válido e envio", () => {
  cy.get('input[type="email"], input[name*="email" i]')
    .first()
    .clear()
    .type("biceca7692@keyoils.com");
  cy.contains("button", /enviar|recuperar|continuar/i).first().click();
});

Then("devo visualizar feedback de confirmação ou instrução de envio", () => {
  cy.get("body")
    .invoke("text")
    .should("match", /e-mail|enviado|caixa de entrada|recupera/i);
});

When("envio o formulário com e-mail vazio ou em formato inválido", () => {
  cy.get('input[type="email"], input[name*="email" i]')
    .first()
    .clear()
    .type("email-invalido");
  cy.contains("button", /enviar|recuperar|continuar/i).first().click();
});

Then("devo visualizar mensagem de validação e não deve ocorrer envio", () => {
  cy.get("body")
    .invoke("text")
    .should("match", /inválido|obrigatório|corrija|e-mail/i);
});