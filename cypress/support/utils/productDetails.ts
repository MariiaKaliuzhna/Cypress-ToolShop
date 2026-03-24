export const detailsSelector = {
    name : '[data-test="product-name"]',
    price : '.price-section',
    descrfiption : '#description',
    quantity : '#quantity-input',
    btnAddToCart : '#btn-add-to-cart',
    btnAddToFavorites : '#btn-add-to-favorites'
}

export const addToCart = () => {
    cy.get(detailsSelector.btnAddToCart).click();
}