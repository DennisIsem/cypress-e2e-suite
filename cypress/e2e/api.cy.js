describe('API Testing - automationexercise.com', () => {

  it('GET /api/productsList - retorna status 200 y lista de productos', () => {
    cy.request({
      method: 'GET',
      url: 'https://automationexercise.com/api/productsList'
    }).then((response) => {
      expect(response.status).to.eq(200)
      const body = JSON.parse(response.body)
      expect(body).to.have.property('products')
      expect(body.products).to.be.an('array')
      expect(body.products.length).to.be.greaterThan(0)
    })
  })

  it('POST /api/verifyLogin - verificar login via API', () => {
    cy.request({
      method: 'POST',
      url: 'https://automationexercise.com/api/verifyLogin',
      form: true,
      body: {
        email: 'dennis@test.com',
        password: 'Password123'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      const body = JSON.parse(response.body)
      expect(body).to.have.property('message')
    })
  })

})