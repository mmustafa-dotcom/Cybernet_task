import { Then,Given,When } from "cypress-cucumber-preprocessor/steps";

Given(`I am on the Login page`, () => {
    cy.visit("https://new.e-taxes.gov.az/eportal/az/login/pin")
  })

Then(`Enter the mobile number`, () => {
    cy.get('[data-testid="loginPageNumber"]').type("505399992")
  })

Then(`Click the login button`, () => {
    cy.get('[data-testid="loginPageSignInButton"]').should('be.enabled').click()
  })

When(`enter username FIN`, () => {
    cy.get('[data-testid="loginPageFieldPin"]').type("27M051X") 
  })

Then(`Enter the invalid mobile number`, () => {
    cy.get('[data-testid="loginPageNumber"]').type("885399992")
  })
