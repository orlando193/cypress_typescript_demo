
import { LoginPage } from "../pages/login.page"
import users from '../fixtures/users.json'

describe ('Login e2e tests', () => {

    const loginPage = new LoginPage

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
    })

    it('should show error when login with wrong username', () => {
        loginPage.waitForPageLoad();
        loginPage.fillUsername(users.wrong_username.username);
        loginPage.fillPassword(users.standar_user.password);
        loginPage.clickLogin();
        loginPage.getErrorMessage.should('be.visible');
    })    


    it('should show error when login with wrong password', () => {
        loginPage.waitForPageLoad();
        loginPage.fillUsername(users.standar_user.username);
        loginPage.fillPassword(users.wrong_password.password);
        loginPage.clickLogin();
        loginPage.getErrorMessage.should('be.visible');
    })    

    it('should show error when login with empty fields', () => {
        loginPage.waitForPageLoad();
        loginPage.fillUsername("");
        loginPage.fillPassword("");
        loginPage.clickLogin();
        loginPage.getErrorMessage.should('be.visible');
    })        

    it('should Login successfull with valid credentials', () => {
        loginPage.waitForPageLoad();
        loginPage.fillUsername(users.standar_user.username);
        loginPage.fillPassword(users.standar_user.password);
        loginPage.clickLogin();
        loginPage.products.should('be.visible');
        
    })

    it('should be able to Logout', () => {
        
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()  
        cy.get('.product_sort_container').should('exist')
        cy.get('.bm-burger-button').click()
        cy.get('#logout_sidebar_link').click()
        cy.get('#login-button').should('exist')

        
    })



    it('Add/Remove to/from cart', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()  
        cy.get('.product_sort_container').should('exist')
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('.cart_list').should('exist')
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()
        cy.get('.removed_cart_item').should('exist')


        
    })

    it('Order', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()  
        cy.get('.product_sort_container').should('exist')
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('.cart_list').should('exist')
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="firstName"]').type('Orlando')
        cy.get('[data-test="lastName"]').type('Burdusel')
        cy.get('[data-test="postalCode"]').type('123456')
        cy.get('[data-test="continue"]').click()
        cy.get('[data-test="inventory-item-name"]').should('exist')
        cy.get('[data-test="finish"]').click()
        cy.get('[data-test="complete-header"]').should('exist')


        
    })

    it('Product info', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()  
        cy.get('.product_sort_container').should('exist')
        cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]').click()
        cy.get('[data-test="inventory-item-name"]').should('exist')
        cy.get('[data-test="back-to-products"]').click()
        cy.get('[data-test="product-sort-container"]').should('exist')


        
    })
})      
