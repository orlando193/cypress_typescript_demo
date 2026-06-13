/// <reference types="cypress" />

export class CheckOutCompletePage {

    private readonly selectors ={
     title : '[data-test="title"]',
     successMessage : '[data-test="complete-header"]',
	 backToHomeButton : '[data-test="back-to-products"]',
    } as const;

    // getters - return Cypress chainable elements

    get title(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.title)
    }

    get successMessage(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.successMessage)
    }

    get backToHomeButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.backToHomeButton)
    }

    // Click back to home button
    clickBackToHome(): this {
        this.backToHomeButton.click()
        return this
    }
}