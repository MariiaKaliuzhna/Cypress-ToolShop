export const goToCheckoutPage = () => {
    cy.visit('/checkout');
}

export const checkoutSelectors = {
    productTitle: '.product-title',
    btnContinue: (num: number) => `[data-test="proceed-${num}"]`,
    btnComplete: '[data-test=finish]',
    listPayment: '[data-test=payment-method]',
    optionPayment: '[value="cash-on-delivery"]',
    msgCheckout: '.help-block',
    inputState: '#state',
    inputPostalCode: '#postal_code',
};

export const clickContinue = (step: number) => {
    cy.get(checkoutSelectors.btnContinue(step)).should('be.enabled').click();
};

export const fillingAddress = (state: string, postalCode: string) => {
    cy.get(checkoutSelectors.inputState).type(state);
    cy.get(checkoutSelectors.inputPostalCode).type(postalCode);
};

export const choosePaymentMethod = (paymentMethod: string) => {
    cy.get(checkoutSelectors.listPayment).select(paymentMethod);
};

export const completeCheckout = () => {
    cy.get(checkoutSelectors.btnComplete).click();
};

export const checkoutFlow = (state : string, postalCode : string, paymentMethod : string) => {
    clickContinue(1);
    clickContinue(2);
    fillingAddress(state, postalCode);
    clickContinue(3);
    choosePaymentMethod(paymentMethod);
    completeCheckout();
}

export const checkCheckoutConfirmation = (message : string) => {
    cy.get(checkoutSelectors.msgCheckout).should('include.text', message);
}

export const validateCheckoutProduct = (product : string) => {
    cy.get(checkoutSelectors.productTitle).should('contain.text', product)
}