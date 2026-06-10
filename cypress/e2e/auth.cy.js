describe('Autenticación - automationexercise.com', () => {

  const usuario = {
    nombre: 'Dennis Isem',
    email: `dennis_${Date.now()}@test.com`,
    password: 'Password123'
  }

  it('Registro exitoso de nuevo usuario', () => {
    cy.visit('/')
    cy.get('a[href="/login"]').click()

    // Formulario de signup inicial
    cy.get('input[data-qa="signup-name"]').type(usuario.nombre)
    cy.get('input[data-qa="signup-email"]').type(usuario.email)
    cy.get('button[data-qa="signup-button"]').click()

    cy.url().should('include', '/signup')
    cy.get('b').should('contain', 'Enter Account Information')

    // Formulario de información de cuenta
    cy.get('#id_gender1').click() // Mr.
    cy.get('#password').type(usuario.password)
    cy.get('#days').select('10')
    cy.get('#months').select('5')
    cy.get('#years').select('1995')

    cy.get('#first_name').type('Dennis')
    cy.get('#last_name').type('Isem')
    cy.get('#address1').type('BARRIO EL CARMEN')
    cy.get('#country').select('Canada')
    cy.get('#state').type('Guatemala')
    cy.get('#city').type('Ciudad de Guatemala')
    cy.get('#zipcode').type('01001')
    cy.get('#mobile_number').type('30406393')

    cy.get('button[data-qa="create-account"]').click()

    // Confirmación de cuenta creada
    cy.get('b').should('contain', 'Account Created!')
    cy.get('a[data-qa="continue-button"]').click()

    // Logout para dejar limpio el siguiente test
    cy.get('a[href="/logout"]').should('be.visible').click()
  })

  it('Login con credenciales válidas', () => {
    cy.visit('/login')
    cy.get('input[data-qa="login-email"]').type(usuario.email)
    cy.get('input[data-qa="login-password"]').type(usuario.password)
    cy.get('button[data-qa="login-button"]').click()
    cy.get('a[href="/logout"]').should('be.visible')
  })

  it('Login con credenciales inválidas', () => {
    cy.visit('/login')
    cy.get('input[data-qa="login-email"]').type('usuario_falso@test.com')
    cy.get('input[data-qa="login-password"]').type('claveincorrecta')
    cy.get('button[data-qa="login-button"]').click()
    cy.get('p').should('contain', 'Your email or password is incorrect!')
  })

})