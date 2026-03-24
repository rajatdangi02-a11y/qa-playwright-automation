class LoginModalPage {
  constructor(page) {
    this.page = page;

    // Open modal
    this.loginButton = page.getByRole('button', { name: 'LOG IN' });

    // Inputs
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });

    // Actions
    this.signInButton = page.getByRole('button', { name: 'SIGN IN', exact: true });

    // Error message
    this.invalidCredentialsError = page.getByText('Invalid email or password');
  }

  async openLoginModal() {
    await this.loginButton.first().click();
  }

  async loginWithEmail(email, password) {
  await this.emailInput.fill(email);
  await this.passwordInput.fill(password);
  await this.signInButton.click();
}

  async isInvalidCredentialErrorVisible() {
  await this.invalidCredentialsError.waitFor({ state: 'visible' });
  return true;
}
}

module.exports = LoginModalPage;
