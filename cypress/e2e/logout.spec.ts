import LogoutPage from "../pages/logout.page"
import { LoginPage } from "../pages/login.page"

describe("Logout tests", () => {
    const logoutPage = new LogoutPage()
    const loginPage = new LoginPage()

    beforeEach(() => {
        cy.loginWithSession();
    })
    it("should be able to logout", () => {
        logoutPage.clickBurgerMenu();
        logoutPage.clickLogout();
        loginPage.getLoginButton.should('be.visible')
    })
})