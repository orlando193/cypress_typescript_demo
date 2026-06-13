/// <reference types="cypress" />

export class CheckOutPage {

    private readonly selectors ={
	 firstName : '[data-test="firstName"]',
	 lastName : '[data-test="lastName"]',
	 postalCode : '[data-test="postalCode"]',
	 continueButton : '[data-test="continue"]',
     cancelButton : '[data-test="cancel"]',
     errorMessage : '.error-button',

    } as const;

    // getters - return Cypress chainable elements

    get firstName(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.firstName)
    }

    get lastName(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.lastName)
    }

    get postalCode(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.postalCode)
    }

    get continueButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.continueButton)
    }

    get cancelButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.cancelButton)
    }

    get errorMessage(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.errorMessage)
    }

    fillFirstName(firstName: string): this {
        this.firstName.clear().type(firstName)
        return this;
    }

    fillLastName(lastName: string): this {
        this.lastName.clear().type(lastName)
        return this;
    }

    fillPostalCode(postalCode: string): this {
        this.postalCode.clear().type(postalCode)
        return this;
    }

    clickContinue(): this {
        this.continueButton.click()
        return this;
    }

    clickCancel(): this {
        this.cancelButton.click()
        return this;
    }

}