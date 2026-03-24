declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;   
    }
  }
}

Cypress.Commands.add('login', (email : string, password : string) => { 
    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('[data-test="login-submit"]').click();
});

export {};