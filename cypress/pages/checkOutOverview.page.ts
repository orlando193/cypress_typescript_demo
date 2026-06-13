/// <reference types="cypress" />

export class CheckOutOverviewPage {

    private readonly selectors ={
     title : '[data-test="title"]',
	 finishButton : '[data-test="finish"]',
     cancelButton : '[data-test="cancel"]',
     cartList : '[data-test="cart-list"]',
     inventoryItem : '[data-test="inventory-item"]',
    } as const;

    // getters - return Cypress chainable elements

    get finishButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.finishButton)
    }

    get cancelButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.cancelButton)
    }

    // Get all items in checkout overview
    getAllOverviewItems(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.cartList).find(this.selectors.inventoryItem)
    }

    // Get count of items in checkout overview
    getOverviewItemCount(): Cypress.Chainable<number> {
        return this.getAllOverviewItems().then((items) => items.length)
    }

    // Verify item count matches expected count
    verifyItemCount(expectedCount: number): this {
        this.getOverviewItemCount().then((actualCount) => {
            expect(actualCount).to.equal(expectedCount)
        })
        return this
    }

    // Click finish button
    clickFinish(): this {
        this.finishButton.click()
        return this
    }

    // Click cancel button
    clickCancel(): this {
        this.cancelButton.click()
        return this
    }
}