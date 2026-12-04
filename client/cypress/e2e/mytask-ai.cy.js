describe("MyTask AI-Assisted Testing", () => {
  it("verifies homepage navigation", () => {
    cy.visit("/");
    cy.get('#root a.home-primary-button').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signup')
    // The page heading is now 'Create an Account'.
    cy.get('#root h1')
      .should('contain.text', 'Create an Account')
    
    cy.get('#root a[href="/signin"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signin')
    // The page heading is now 'Sign In'
    cy.get('#root h1')
      .should('contain.text', 'Sign In')
    // The submit button text is now 'Sign In'
    cy.get('#root button')
      .should('contain.text', 'Sign In')
    // The sign-in link is now marked as active
    cy.get('#root a[href="/signin"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    
    cy.get('#root nav a[href="/"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/')
    // The page heading is now 'Organize Your Tasks. Achieve Your Goals.'
    cy.get('#root h1')
      .should('contain.text', 'Organize Your Tasks. Achieve Your Goals.')
    // The homepage navigation link is now marked as active and has aria-current='page'
    cy.get('#root nav a[href="/"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The sign-in navigation link is no longer marked as active
    cy.get('#root nav a[href="/signin"]')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The 'Get Started' button is visible on the homepage
    cy.get('#root a.home-primary-button')
      .should(($el) => {
        expect($el).to.have.attr('href', '/signup')
        expect($el).to.contain.text('Get Started')
      })
    
    cy.get('#root a.home-primary-button').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signup')
    // The 'Sign Up' navigation link is now marked as active.
    cy.get('#root a[href="/signup"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page heading is now 'Create an Account'.
    cy.get('#root h1')
      .should('contain.text', 'Create an Account')
    
    cy.get('#root nav a[href="/"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/')
    // The brand link is now marked as active and has aria-current='page'
    cy.get('#root a.brand')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The homepage navigation link is now marked as active and has aria-current='page'
    cy.get('#root nav a[href="/"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The sign-up navigation link is no longer marked as active
    cy.get('#root nav a:nth-child(2)')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The page heading is now 'Organize Your Tasks. Achieve Your Goals.'
    cy.get('#root h1')
      .should('contain.text', 'Organize Your Tasks. Achieve Your Goals.')
    // The 'Get Started' button is visible on the homepage
    cy.get('#root a.home-primary-button')
      .should(($el) => {
        expect($el).to.have.attr('href', '/signup')
        expect($el).to.contain.text('Get Started')
      })
    
    cy.get('#root a.home-primary-button').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signup')
    // The 'Sign Up' navigation link is now active.
    cy.get('#root a[href="/signup"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page heading is 'Create an Account'.
    cy.get('#root h1')
      .should('contain.text', 'Create an Account')
    
    cy.get('#root a[href="/signin"]').click();
    // Page URL changed.
    cy.url()
      .should('eq', 'http://localhost:5173/signin')
    // The sign-up navigation link is no longer active.
    cy.get('#root a[href="/signup"]')
      .should(($el) => {
        expect($el).to.not.have.class('active')
        expect($el).to.not.have.attr('aria-current')
      })
    // The sign-in navigation link is now active.
    cy.get('#root a[href="/signin"]')
      .should(($el) => {
        expect($el).to.have.class('active')
        expect($el).to.have.attr('aria-current', 'page')
      })
    // The page heading is now 'Sign In'.
    cy.get('#root h1')
      .should('contain.text', 'Sign In')
    // The submit button text is now 'Sign In'.
    cy.get('#root button')
      .should('contain.text', 'Sign In')
    
  });
});