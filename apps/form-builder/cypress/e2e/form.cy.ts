describe('Form creation flow with fields using data-test-id', () => {
  const formTitle = 'Test Form Title'
  const formDescription = 'This is a description for the test form.'
  const email = 'test@example.com'
  const password = '123456'

  it('logs in if needed, adds fields, publishes the form, and visits it', () => {

    cy.visit('/login')

    cy.get('[data-test-id="login-email"]').should('be.visible').type(email)
    cy.get('[data-test-id="login-password"]').should('be.visible').type(password)
    cy.get('[data-test-id="login-submit"]').should('be.visible').click()

    // cy.visit('/dashboard')
    cy.url().should('include', '/dashboard')

    cy.contains('Create new form').should('be.visible').click()
    cy.url().should('include', '/forms/create')

    cy.get('input[placeholder="Put your form title"]').type(formTitle)
    cy.get('textarea[placeholder="Put your form description"]').type(formDescription)

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {
        cy.get('[data-test-id^="type-select-"]').select('text')
        cy.get('input').first().clear().type('First Name')
      })

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {
        cy.get('[data-test-id^="type-select-"]').select('email')
        cy.get('input').first().clear().type('Email Address')
      })

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {

        cy.get('[data-test-id^="type-select-"]').select('select')

        cy.get('[data-test-id^="question-label-"]')
          .clear()
          .type('Favorite Color')


        cy.get('[data-test-id$="-0"]').clear().type('Red')

        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-1"]').clear().type('Blue')

        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-2"]').clear().type('Green')
      })

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {
        cy.get('[data-test-id^="type-select-"]').select('number')
        cy.get('input').first().clear().type('Age')
      })

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {
        cy.get('[data-test-id^="type-select-"]').select('checkbox')
        cy.get('[data-test-id^="question-label-"]').clear().type('Hobbies')

        cy.get('[data-test-id$="-0"]').clear().type('Reading')
        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-1"]').clear().type('Sports')
        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-2"]').clear().type('Traveling')
      })

    cy.get('img[alt="add icon"]').click()
    cy.get('[data-test-id^="question-"]').last()
      .click()
      .within(() => {
        cy.get('[data-test-id^="type-select-"]').select('radio')
        cy.get('[data-test-id^="question-label-"]').clear().type('Gender')

        cy.get('[data-test-id$="-0"]').clear().type('Male')
        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-1"]').clear().type('Female')
        cy.contains('+ Add option').click()
        cy.get('[data-test-id$="-2"]').clear().type('Other')
      })

    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert')
    })

    cy.contains('button', 'Publish').click()
    cy.get('@alert').should('have.been.calledWithMatch', /Form published/)

    cy.contains('Go to form').should('have.attr', 'href').then((href) => {
      cy.visit(href as string)
    })

    cy.contains(formTitle).should('exist')
    cy.contains(formDescription).should('exist')
    cy.contains('First Name').should('exist')
    cy.contains('Email Address').should('exist')
    cy.contains('Favorite Color').should('exist')
    cy.contains('Red').should('exist')
    cy.contains('Blue').should('exist')
    cy.contains('Green').should('exist')
    cy.contains('Age').should('exist')
    cy.contains('Hobbies').should('exist')
    cy.contains('Reading').should('exist')
    cy.contains('Sports').should('exist')
    cy.contains('Traveling').should('exist')
    cy.contains('Gender').should('exist')
    cy.contains('Male').should('exist')
    cy.contains('Female').should('exist')
    cy.contains('Other').should('exist')
  })
})
