import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que estou na tela de login da Lacrei Saúde em tela mobile", () => {
  cy.viewport(390, 844);
  cy.visit("/");
  cy.contains("a, button", /entrar|login/i).first().scrollIntoView().click();
});

When('clico em "Esqueci minha senha" no mobile', () => {
  cy.contains("a, button", /esqueci minha senha|recuperar senha/i)
    .first()
    .scrollIntoView()
    .click();
});

Then("devo ser direcionado para o formulário de recuperação de senha no mobile", () => {
  cy.url().should("match", /recuper|redefin|esqueci|senha/i);
  cy.get('input[type="email"], input[name*="email" i]').should("be.visible");
});

Given("que estou no formulário de recuperação de senha em tela mobile", () => {
  cy.viewport(390, 844);
  cy.visit("/");
  cy.contains("a, button", /entrar|login/i).first().scrollIntoView().click();
  cy.contains("a, button", /esqueci minha senha|recuperar senha/i)
    .first()
    .scrollIntoView()
    .click();
});

When("preencho o campo de e-mail com um endereço válido e envio no mobile", () => {
  cy.get('input[type="email"], input[name*="email" i]')
    .first()
    .should("be.visible")
    .clear()
    .type("biceca7692@keyoils.com");
  cy.contains("button", /enviar|recuperar|continuar/i)
    .first()
    .scrollIntoView()
    .click();
});

Then("devo visualizar feedback de confirmação ou instrução de envio no mobile", () => {
  cy.get("body")
    .invoke("text")
    .should("match", /e-mail|enviado|caixa de entrada|recupera/i);
});

When("envio o formulário com e-mail vazio ou em formato inválido no mobile", () => {
  cy.get('input[type="email"], input[name*="email" i]')
    .first()
    .should("be.visible")
    .clear()
    .type("email-invalido");
  cy.contains("button", /enviar|recuperar|continuar/i)
    .first()
    .scrollIntoView()
    .click();
});

Then("devo visualizar mensagem de validação e não deve ocorrer envio no mobile", () => {
  cy.get("body")
    .invoke("text")
    .should("match", /inválido|obrigatório|corrija|e-mail/i);
});