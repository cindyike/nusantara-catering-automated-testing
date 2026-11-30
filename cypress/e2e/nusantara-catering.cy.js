describe('Pengujian Nusantara Catering', () => {
  before(() => {
    cy.env(['testEmail', 'testPassword']).then(
      ({ testEmail, testPassword }) => {
        expect(testEmail).to.be.a('string').and.not.empty;
        expect(testPassword).to.be.a('string').and.not.empty;

        cy.visit('/login');

        cy.get('input[type="email"]')
          .should('be.visible')
          .type(testEmail);

        cy.get('input[type="password"]')
          .should('be.visible')
          .type(testPassword, { log: false });

        cy.contains('button', 'MASUK SEKARANG').click();

        cy.contains('Pesanan', { timeout: 30000 }).should('be.visible');
      }
    );
  });

  it('TC-01 - Membuka halaman Pesanan dan melihat daftar pesanan', () => {
    cy.visit('/orders');
    cy.url().should('include', '/orders');
    cy.contains('Manajemen Pesanan').should('be.visible');
  });

  it('TC-02 - Membuka halaman Katalog Menu dan melihat daftar hidangan', () => {
    cy.visit('/menu');
    cy.url().should('include', '/menu');
    cy.contains('Katalog Menu').should('be.visible');
  });

  it('TC-03 - Membuka halaman Stok dan melihat daftar bahan baku', () => {
    cy.visit('/stock');
    cy.url().should('include', '/stock');
    cy.contains('Manajemen Inventaris').should('be.visible');
    cy.contains('Bahan Baku').should('be.visible');
  });
});
