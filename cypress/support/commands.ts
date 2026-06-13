/// <reference types="cypress" />

import { interfaces } from "mocha";
import { LoginPage } from "../pages/login.page";
import users from '../fixtures/users.json'

const loginPage = new LoginPage()

declare global {
    namespace Cypress {
        interface Chainable<Subject = any> {
            loginWithSession(user?: any): Chainable<any>;
        }
    }
}


// Session-based login with robust validation and fallback
Cypress.Commands.add('loginWithSession', (user?: any) => {
    const performLogin = (userData) => {
        cy.visit('/');
        cy.get('#user-name').clear().type(userData.username);
        cy.get('#password').clear().type(userData.password);
        cy.get('#login-button').click();
        cy.get('.product_sort_container', { timeout: 10000 }).should('be.visible');
    };

    const validateSession = () => {
        // Attempt to load the inventory page without failing on 4xx/5xx
        return cy.visit('/inventory.html', { failOnStatusCode: false }).then(() => {
            return cy.document().then((doc) => {
                const found = !!doc.querySelector('.product_sort_container');
                if (!found) {
                    // force validation to fail so Cypress will recreate the session
                    throw new Error('inventory not present');
                }
            });
        });
    };

    return cy.fixture('users').then((data) => {
        const userToLogin = user || data.standar_user;

        return cy.session(userToLogin.username, () => {
            performLogin(userToLogin);
        }, {
            validate: validateSession,
        }).then(() => {
            // After restoring session, ensure we end up on the inventory page.
            // Try a gentle visit first; if the inventory container isn't present,
            // fall back to performing a UI login to guarantee the app is ready.
            return cy.visit('/inventory.html', { failOnStatusCode: false }).then(() => {
                return cy.document().then((doc) => {
                    if (!doc.querySelector('.product_sort_container')) {
                        performLogin(userToLogin);
                    }
                });
            });
        });
    });
});
