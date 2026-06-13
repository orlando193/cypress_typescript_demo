/// <reference types="cypress" />

export class cartpage {

    private readonly selectors ={
	 title : '[data-test="title"]',
     cartList : '[data-test="cart-list"]',
     inventoryItem : '[data-test="inventory-item"]',
     shoppingCart : '[data-test="shopping-cart-link"]',
     removeButton : '[data-test^="remove-sauce-labs-"]',
     checkoutButton : '[data-test="checkout"]',
     continueShoppingButton : '[data-test="continue-shopping"]',
    } as const;

    // getters - return Cypress chainable elements

    get title(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.title)
    }

    get cartList(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.cartList)
    }

    get inventoryItem(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.inventoryItem)
    }

    get checkoutButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.checkoutButton)
    }

    // Get all cart items
    getAllCartItems(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.cartList).find(this.selectors.inventoryItem)
    }

    // Remove all items from cart
    removeAllItems(): this {
        this.getAllCartItems().each(($item) => {
            cy.wrap($item).find(this.selectors.removeButton).click()
        })
        return this
    }

    // Remove specific number of items from cart
    removeItems(count: number): this {
        this.getAllCartItems().then(($items) => {
            Cypress._.take($items.toArray(), count).forEach((item) => {
                cy.wrap(item).find(this.selectors.removeButton).click()
            })
        })
        return this
    }

    // Get count of items in cart
    getCartItemCount(): Cypress.Chainable<number> {
        return this.getAllCartItems().then((items) => items.length)
    }

    clickCheckout(): this {
        this.checkoutButton.click()
        return this
    }
}