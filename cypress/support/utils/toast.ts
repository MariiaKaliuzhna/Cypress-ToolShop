export const validateAddingToFavorite = (msg : string) => {
    cy.get('[role=alert]').should('be.visible').and('have.text', msg);
}
