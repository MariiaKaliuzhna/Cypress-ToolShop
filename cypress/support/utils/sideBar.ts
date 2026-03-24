export const sideBarSelectors = {
    inputSearch : '#search-query',
    rangePrice : '[role=slider]',
    btnSearch : '[data-test="search-submit"]'
}

export const lookForProduct = (product : string) => {
    cy.get(sideBarSelectors.inputSearch).type(product);
    cy.get(sideBarSelectors.btnSearch).click();
};