export const cardSelectors = {
    product : '.card',
    image : '.card-img-top',
    title  : '.card-title',
    footer : '.card-footer'
}

export const choseProductByName = (name: string) => {
    cy.get(cardSelectors.title).contains(name, { matchCase: false }) 
      .should('be.visible').click(); 
}

export const validatecardName = (name : string, index : number) => {
    cy.get(cardSelectors.title).eq(index).should('have.text', name);
}