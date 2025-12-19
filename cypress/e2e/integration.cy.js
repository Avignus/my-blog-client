describe('Rails + React Integration', () => {
  // Clean DB before test (Optional: requires a specific Rails endpoint or rake task)
  // For now, we just assume a running server.

  it('loads the feed and creates a new article', () => {
    // 1. Visit React App
    cy.visit('http://localhost:5173');

    // 2. Verify Rails Connection (Initial Load)
    // Should see the "Latest Articles" header
    cy.contains('Latest Articles').should('be.visible');

    // 3. Fill out the Form (Testing the POST /create endpoint)
    const title = `Integration Test ${Date.now()}`;
    cy.get('input#title').type(title);
    cy.get('textarea#body').type('This is a test post from Cypress.');
    
    // 4. Submit
    cy.contains('Publish Article').click();

    // 5. Verify Optimistic Update OR Server Response
    // The new article should appear in the list immediately
    cy.contains(title).should('be.visible');
    
    // 6. Verify Persistence (Reload page to ensure it wasn't just UI state)
    cy.reload();
    cy.contains(title).should('be.visible');
  });
});
