/// <reference types="cypress" />

export class LoginPage {

    private readonly selectors ={
	 userNameInput : '#user-name',
	 passwordInput : '#password',
	 loginButton : '#login-button',
	 errorButton : '.error-button',
     products: '.product_sort_container'
    } as const;

	// getters - return Cypress chainable elements
	get getUsernameInput(): Cypress.Chainable<JQuery> {
		return cy.get(this.selectors.userNameInput)
	}

	get getPasswordInput(): Cypress.Chainable<JQuery> {
		return cy.get(this.selectors.passwordInput)
	}

	get getLoginButton(): Cypress.Chainable<JQuery> {
		return cy.get(this.selectors.loginButton)
	}

	get getErrorMessage(): Cypress.Chainable<JQuery> {
		return cy.get(this.selectors.errorButton)
	}

    get products(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.products)
    }

	// actions
	visit(url: string = 'https://www.saucedemo.com/') {
		cy.visit(url)
	}

	fillUsername(username: string): this {
		this.getUsernameInput.clear().type(username)
        return this;
	}

	fillPassword(password: string): this {
		this.getPasswordInput.clear().type(password)
        return this;
	}

	clickLogin(): this {
		this.getLoginButton.click()
        return this;
	}

    waitForPageLoad(): void{
        this.getLoginButton.should('be.visible');
    }
}

