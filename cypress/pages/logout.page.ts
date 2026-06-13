/// <reference types="cypress" />

export default class LogoutPage {
     private readonly selectors = {
        burgerMenu : '#react-burger-menu-btn',
        logoutButton : '#logout_sidebar_link',
    } as const;

    // getters - return Cypress chainable elements

    get burgerMenu(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.burgerMenu)
    }

    get logOutButton(): Cypress.Chainable<JQuery> {
        return cy.get(this.selectors.logoutButton)
    }

    clickBurgerMenu(): this{
        this.burgerMenu.click()
        return this
    }

    clickLogout(): this{
        this.logOutButton.click()
        return this
    }
}
