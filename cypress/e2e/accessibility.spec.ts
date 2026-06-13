import { homePage } from "../pages/home.page";
import { cartpage } from "../pages/cart.page";
import { CheckOutPage } from "../pages/checkout.page";
import { CheckOutOverviewPage } from "../pages/checkOutOverview.page";

describe("Accessibility checks", () => {
  const homepage = new homePage();
  const cartPage = new cartpage();
  const checkOutPage = new CheckOutPage();
  const checkOutOverviewPage = new CheckOutOverviewPage();

  beforeEach(() => {
    cy.loginWithSession();
  });

  it("has no detectable accessibility violations on the inventory page", () => {
    cy.injectAxe();
    cy.checkA11y(null, {
      runOnly: {
        type: "tag",
        values: ["wcag2aa"],
      },
    });
  });

  it("has no accessibility violations on cart and checkout pages", () => {
    homepage.addItemsToCart(1);
    homepage.clickshoppingCart();

    cy.injectAxe();
    cy.checkA11y();

    cartPage.clickCheckout();
    cy.injectAxe();
    cy.checkA11y();

    checkOutPage.fillFirstName("John");
    checkOutPage.fillLastName("Doe");
    checkOutPage.fillPostalCode("12345");
    cy.checkA11y();

    checkOutPage.clickContinue();
    cy.injectAxe();
    cy.checkA11y();

    checkOutOverviewPage.clickFinish();
    cy.injectAxe();
    cy.checkA11y();
  });
});
