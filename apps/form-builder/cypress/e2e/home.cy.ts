describe('Form Builder', () => {
  it('should load home page', () => {
    cy.visit('/');
    cy.url().should('include', 'localhost');
  });
});
