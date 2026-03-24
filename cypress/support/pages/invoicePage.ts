export const goToInvoices = () => {
    cy.visit('/account/invoices');
}

export const chooseInvoice = (index : number) => {
    cy.get('a.btn.btn-sm.mr-1').eq(index).click();
}

export const checkInvoiceNumber = () => {
    cy.get('[data-test="invoice-number"]').should('be.visible');
}

export const checkDownloadButton = () => {
    cy.get('[data-test="download-invoice"]').should('be.enabled');
}