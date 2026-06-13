/// <reference types="cypress" />

export class homePage {

    private readonly selectors ={
	 title : '[data-test="title"]',
     inventoryContainer : '[data-test="inventory-container"]',
     inventoryItem : '[data-test="inventory-item"]',
     addToCartButton : '[data-test^="add-to-cart-"]',
     shoppingCart : '[data-test="shopping-cart-link"]',
    } as const;

    // getters - return Cypress chainable elements

    get title(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.title)
    }

    get addToCartButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.addToCartButton)
    }

    get shoppingCart(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.shoppingCart)
    }

    clickaddToCartButton(): this{
        this.addToCartButton.click()
        return this
    }   

    clickshoppingCart(): this{
        this.shoppingCart.click()
        return this
    }

    // Get all inventory items
    getAllInventoryItems(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.inventoryContainer).find(this.selectors.inventoryItem)
    }

    // Add all items to cart
    addAllItemsToCart(): this {
        this.getAllInventoryItems().each(($item) => {
            cy.wrap($item).find(this.selectors.addToCartButton).click()
        })
        return this
    }

    // Add specific number of items to cart
    addItemsToCart(count: number): this {
        this.getAllInventoryItems().then(($items) => {
            Cypress._.take($items.toArray(), count).forEach((item) => {
                cy.wrap(item).find(this.selectors.addToCartButton).click()
            })
        })
        return this
    }

    // Get count of all inventory items
    getInventoryItemCount(): Cypress.Chainable<number> {
        return this.getAllInventoryItems().then((items) => items.length)
    }
}