import { choseProductByName, validatecardName } from "../utils/productCard";
import { lookForProduct, sideBarSelectors } from "../utils/sideBar";

export const goToHomePage = () => {
    cy.visit('');
}

export const findAndChooseProduct = (product : string) => {
    lookForProduct(product);
    choseProductByName(product);
}

export const checkProductName = (product : string, index : number) => {
    validatecardName(product, index);
}

export const filterByZeroPrice = () => {
    cy.get(sideBarSelectors.rangePrice).eq(0).click().type('{home}');
    cy.get(sideBarSelectors.rangePrice).eq(1).click().type('{home}{enter}');
}

export const validateNoResultsMessage = (message: string) => {
    cy.get('[data-test="no-results"]').should('contain.text', message);
}