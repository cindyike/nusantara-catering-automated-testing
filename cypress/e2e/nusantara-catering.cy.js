describe('Pengujian Nusantara Catering', () => {
  before(() => {
    cy.visit('/')
    cy.contains('Pesanan', { timeout: 20000 }).should('be.visible')
  })

  it('TC-01 - Membuka halaman Pesanan dan melihat daftar pesanan', () => {
    cy.contains('Pesanan').click()
    cy.url().should('include', '/orders')
    cy.contains('Manajemen Pesanan').should('be.visible')
  })

  it('TC-02 - Membuka halaman Katalog Menu dan melihat daftar hidangan', () => {
    cy.contains('Katalog Menu').click()
    cy.url().should('include', '/menu')
    cy.contains('Katalog Menu').should('be.visible')
  })

  it('TC-03 - Membuka halaman Stok dan melihat daftar bahan baku', () => {
    cy.contains('Stok').click()
    cy.url().should('include', '/stock')
    cy.contains('Manajemen Inventaris').should('be.visible')
    cy.contains('Bahan Baku').should('be.visible')
  })
})
