export const headerSelectors = {
  title: '#Layer_1',
  home: '[data-test="nav-home"]',
  categories: '[data-test="nav-categories"]',
  contact: '[data-test="nav-contact"]',
  profile: '[data-test="nav-menu"]',
  language: '[data-test="language-select"]',
  cartIndicator : '#lblCartCount'
};

export const validateCartIndicator = (index : string) => {
  cy.get(headerSelectors.cartIndicator).should('have.text', index);
}