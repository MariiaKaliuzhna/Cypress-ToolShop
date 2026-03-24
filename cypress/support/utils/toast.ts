export const validateToastMessage = (msg : string) => {
    cy.get('[role=alert]').should('be.visible').and('contain.text', msg);
}
