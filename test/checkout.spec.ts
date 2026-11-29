import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures/baseTest';
import { readCreditCardData, readLoginData, readSignUpData } from '../support/testData';

test('Test Case 14: Place Order: Register while Checkout', async ({ page, homePage, signUpPage, cartPage, checkoutPage, productsPage, loginPage }) => {

  test.setTimeout(120_000);

  const user = readSignUpData();
  user.email_Address = user.email_Address.replace('@', `+${randomUUID()}@`);

  const cardDetails = readCreditCardData();

  await expect(page).toHaveTitle('Automation Exercise');
  await productsPage.addProductToCart(0);
  await productsPage.viewcart();
  await expect(page).toHaveTitle('Automation Exercise - Checkout');
  await cartPage.proccedToCheckout();
  await cartPage.registeraccount();
  await signUpPage.startSignup(user);
  await signUpPage.fillPersonalDetails(user);
  await signUpPage.fillAddressDetails(user);
  await signUpPage.createAccount();
  await signUpPage.continueAfterSignup();


  await loginPage.expectLoggedIn();
  await homePage.viewcart();
  await cartPage.proccedToCheckout();

  await checkoutPage.expectAddressDetails(user);
  await checkoutPage.expectReviewYourOrder();
  await checkoutPage.expectProduct('Blue Top', 'Rs. 500', '1', 'Rs. 500');
  await checkoutPage.placeOrder('test');
  await checkoutPage.enterCardDetails(cardDetails);
  await checkoutPage.completetPayment();
});

test('Test Case 15: Place Order: Register before Checkout', async ({ page, signUpPage, cartPage, checkoutPage, loginPage, productsPage }) => {
  test.setTimeout(120_000);

  const user = readSignUpData();
  user.email_Address = user.email_Address.replace('@', `+${randomUUID()}@`);
  const cardDetails = readCreditCardData();

  await expect(page).toHaveTitle('Automation Exercise');
  await signUpPage.startSignup(user);
  await signUpPage.fillPersonalDetails(user);
  await signUpPage.fillAddressDetails(user);
  await signUpPage.createAccount();
  await signUpPage.expectAccountCreated();
  await signUpPage.continueAfterSignup();
  await loginPage.expectLoggedIn();
  await productsPage.addProductToCart(1);
  await productsPage.viewcart();
  await cartPage.expectCartVisible(1);
  await cartPage.expectProduct('Men Tshirt', 'Rs. 400', '1', 'Rs. 400');
  await cartPage.proccedToCheckout();
  await checkoutPage.expectAddressDetails(user);
  await checkoutPage.expectReviewYourOrder();
  await checkoutPage.placeOrder('Order placing');
  await checkoutPage.enterCardDetails(cardDetails);
  await checkoutPage.completetPayment();
  await checkoutPage.expectOrderConfirmation();
  await signUpPage.deleteAccount();
  await signUpPage.expectAccountDeleted();
});

test('Test Case 16: Place Order: Login before Checkout', async ({ page, homePage, loginPage, cartPage, productsPage, checkoutPage, signUpPage }) => {

  const userData = readLoginData().find(row => row.status === 'valid');
  if (!userData)
    throw new Error('No Valid user data is found')

  const singupData = readSignUpData();
  const cardDetails = readCreditCardData();

  await homePage.signUplogin();
  await loginPage.login(userData);
  await loginPage.expectLoggedIn();
  await productsPage.addProductToCart(0);
  await productsPage.viewcart();
  await expect(page).toHaveTitle('Automation Exercise - Checkout');
  await cartPage.proccedToCheckout();
  await checkoutPage.expectAddressDetails(singupData);
  await checkoutPage.expectReviewYourOrder();
  await checkoutPage.expectProduct('Blue Top', 'Rs. 500', '1', 'Rs. 500');
  await checkoutPage.expectAddressDetails(singupData);
  await checkoutPage.expectReviewYourOrder();
  await checkoutPage.placeOrder('Order placing');
  await checkoutPage.enterCardDetails(cardDetails);
  await checkoutPage.completetPayment();
  await checkoutPage.expectOrderConfirmation();
  // await signUpPage.deleteAccount();
  // await signUpPage.expectAccountDeleted();
});

test.only('Test Case 24: Download Invoice after purchase order', async ({ page, productsPage, checkoutPage, signUpPage, cartPage, loginPage }) => {
  test.setTimeout(120_000);

  const user = readSignUpData();
  user.email_Address = user.email_Address.replace('@', `+${randomUUID()}@`);
  const cardDetails = readCreditCardData();

  await expect(page).toHaveTitle('Automation Exercise');
  await signUpPage.startSignup(user);
  await signUpPage.fillPersonalDetails(user);
  await signUpPage.fillAddressDetails(user);
  await signUpPage.createAccount();
  await signUpPage.expectAccountCreated();
  await signUpPage.continueAfterSignup();
  await loginPage.expectLoggedIn();
  await productsPage.addProductToCart(1);
  await productsPage.viewcart();
  await cartPage.expectCartVisible(1);
  await cartPage.expectProduct('Men Tshirt', 'Rs. 400', '1', 'Rs. 400');
  await cartPage.proccedToCheckout();
  await checkoutPage.expectAddressDetails(user);
  await checkoutPage.expectReviewYourOrder();
  await checkoutPage.placeOrder('Order placing');
  await checkoutPage.enterCardDetails(cardDetails);
  await checkoutPage.completetPayment();
  await checkoutPage.expectOrderConfirmation();
  await checkoutPage.downloadAndVerifyInvoice();
  await signUpPage.deleteAccount();
  await signUpPage.expectAccountDeleted();
});
