import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que acesso a página inicial da Lacrei Saúde", () => {
  cy.visit("/");
});

Then("devo visualizar a página carregada corretamente", () => {
  cy.url().should("include", "paciente-staging.lacreisaude.com.br");
});

When('clico no botão {string}', (textoBotao) => {
  cy.contains("button", textoBotao).click();
});

Then("devo ser redirecionado para a página de cadastro", () => {
  cy.url().should("not.include", "/login");
});

When('preencho o campo {string} com {string}', (placeholder, valor) => {
  cy.get(`input[placeholder="${placeholder}"]`).type(valor).blur();
});

When('deixo o campo {string} em branco', (placeholder) => {
  cy.get(`input[placeholder="${placeholder}"]`).focus().blur();
});

Then('devo visualizar a mensagem {string}', (mensagem) => {
  cy.contains(mensagem).should("be.visible");
});

When('aceito os termos e confirmo ter 18 anos ou mais', () => {
  cy.get('input[type="checkbox"]').check({ force: true });
});

Then('o botão {string} deve estar habilitado', (textoBotao) => {
  cy.contains("button", textoBotao).should("be.enabled");
});

Then('o botão {string} deve estar desabilitado', (textoBotao) => {
  cy.contains("button", textoBotao).should("be.disabled");
});
