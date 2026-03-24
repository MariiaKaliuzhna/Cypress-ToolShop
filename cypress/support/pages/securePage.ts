export const linkSelectors = {
    favourites : '[data-test="nav-favorites"]',
    profile : '[data-test="nav-profile"]',
    invoices : '[data-test="nav-invoices"]',
    messages : '[data-test="language-messages"]'
}

export const validateTitle = () => {
    cy.get('[data-test="page-title"]').should('contain.text', 'My account')
}

export const linkToInvoices = () => {
    cy.get(linkSelectors.invoices).click();
}