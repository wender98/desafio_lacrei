import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que acedo à página inicial da Lacrei Saúde", () => {
  cy.visit("/");
});

Then("devo visualizar a página carregada corretamente", () => {
  cy.url().should("include", "paciente-staging.lacreisaude.com.br");
});