import { goToHomePage, goToCheckoutPage, goToLoginPage, findAndChooseProduct, checkoutFlow, validateTitle, validateCheckoutProduct, checkCheckoutConfirmation, linkToInvoices, chooseInvoice, checkInvoiceNumber, checkDownloadButton, filterByZeroPrice, validateNoResultsMessage } from "../support/pages";
import { validateCartIndicator, addToCart, validateToastMessage } from "../support/utils";

describe('Positive testing', () => {
  beforeEach(() => {
    goToLoginPage();
    cy.login('customer@practicesoftwaretesting.com', 'welcome01');
    validateTitle();
  });

  it('TC5 - should add product to cart', () => {
    goToHomePage();
    findAndChooseProduct('cross-head screws');
    addToCart();
    validateToastMessage('Product added to shopping cart.');
    validateCartIndicator('1');
    goToCheckoutPage();
    validateCheckoutProduct('Cross-head screws');
  });

  it('TC6 - should checkout successfully', () => {
    goToHomePage();
    findAndChooseProduct('cross-head screws');
    addToCart();
    validateToastMessage('Product added to shopping cart.');

    goToCheckoutPage();
    checkoutFlow('Test', '1', 'cash-on-delivery');
    checkCheckoutConfirmation('Payment was successful');
  });

  it('TC7 - should check invoices', () => {
    linkToInvoices();
    chooseInvoice(0);
    checkInvoiceNumber();
    checkDownloadButton();
  });
});

describe ('Negative testing', () => {
  it('TC8 - should not display products when using zero price filter', () => {
    goToHomePage();
    filterByZeroPrice();
    validateNoResultsMessage('There are no products found.');
  });
});