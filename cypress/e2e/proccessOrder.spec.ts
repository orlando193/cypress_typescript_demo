import { homePage } from "../pages/home.page"
import { cartpage } from "../pages/cart.page"
import { CheckOutOverviewPage } from "../pages/checkOutOverview.page"
import { CheckOutCompletePage } from "../pages/checkOutComplete.page"   
import { CheckOutPage } from "../pages/checkOut.page"


describe("Process order tests", () => {
    const homepage = new homePage();
    const cartPage = new cartpage();
    const checkOutOverviewPage = new CheckOutOverviewPage();
    const checkOutCompletePage = new CheckOutCompletePage();    
    const checkOutPage = new CheckOutPage();

    beforeEach(() => {
        cy.loginWithSession();
    })

    it("should be able to process order successfully", () => {
        homepage.addItemsToCart(2)
        homepage.clickshoppingCart()
        cartPage.getCartItemCount().should('eq', 2)
        cartPage.clickCheckout()
        checkOutPage.fillFirstName("John")
        checkOutPage.fillLastName("Doe")
        checkOutPage.fillPostalCode("12345")
        checkOutPage.clickContinue()
        checkOutOverviewPage.verifyItemCount(2)
        checkOutOverviewPage.clickFinish()
        checkOutCompletePage.successMessage.should('be.visible')

    });

    it("should not be able to continue checkout with empty fields", () => {
        homepage.addItemsToCart(1)
        homepage.clickshoppingCart()
        cartPage.clickCheckout()
        checkOutPage.clickContinue()
        checkOutPage.errorMessage.should('be.visible')
    });

    it("should be able to cancel checkout", () => {
        homepage.addItemsToCart(1)
        homepage.clickshoppingCart()
        cartPage.clickCheckout()
        checkOutPage.clickCancel()
        cy.url().should('include', '/cart.html')
    }); 

});