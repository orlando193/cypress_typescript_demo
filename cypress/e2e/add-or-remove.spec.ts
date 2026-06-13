import { homePage } from "../pages/home.page"
import { cartpage } from "../pages/cart.page"


describe("Add and remove to/from cart", () => {
    const homepage = new homePage();
    const cartPage = new cartpage();

    beforeEach(() => {
        cy.loginWithSession();
    })

    it("should be able to add items to cart", () => {
        homepage.addItemsToCart(3)
        homepage.clickshoppingCart()
        cy.url().should('include', '/cart.html')
        cartPage.getCartItemCount().should('eq', 3)
    });

    it("should be able to remove items from cart", () => {
        homepage.addItemsToCart(3)
        homepage.clickshoppingCart()
        cartPage.removeItems(2)
        cartPage.getCartItemCount().should('eq', 1)
    });

    it("should be able to remove all items from cart", () => {
        homepage.addItemsToCart(3)
        homepage.clickshoppingCart()
        cartPage.removeAllItems()
        cartPage.inventoryItem.should('not.exist')
    });

});