import { setupClerkTestingToken } from '@clerk/testing/cypress'


describe('clerk', () => {
  it('sign in', () => {
    setupClerkTestingToken()
    cy.visit('/sign-in')
    cy.contains("h1", "Continue to NxtJob");
    cy.get(".cl-signIn-root").should("exist");
    cy.get("input[name=identifier]").type("devansh@nxtjob.ai");
    cy.get(".cl-formButtonPrimary").contains("button", "Continue").click();
    cy.get("input[name=password]").type("Nxtjob@123");
    cy.get(".cl-formButtonPrimary").contains("button", "Continue").click();
    cy.contains("h1", "Your next job search revolutionized", { timeout: 10000 });
    cy.visit("/dashboard");
    // go to sub domain resume.nxtjob.ai/all
    cy.visit("resume.nxtjob.ai/all");


  })
})