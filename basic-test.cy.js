// cypress/e2e/basic-test.cy.js

describe('Cypress Assignment Test - Commands Dropdown Navigation', () => {
  it('Opens Commands dropdown, clicks Navigation, and verifies URL', () => {
    // Step 1: Visit the homepage
    cy.visit('https://example.cypress.io');

    // Step 2: Click on the "Commands" dropdown
    cy.contains('Commands').click();

    // Step 3: From the dropdown, click the "Navigation" link
    cy.contains('Navigation').click();

    // Step 4: Assert the new URL contains both "commands" and "navigation"
    cy.url().should('include', '/commands/navigation');
  });
});