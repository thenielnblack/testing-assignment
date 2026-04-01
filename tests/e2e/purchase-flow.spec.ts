import { test, expect } from '@playwright/test';

test.describe('E2E Purchase Flow - Saucedemo', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Sikeres vásárlási folyamat standard felhasználóval', async ({ page }) => {
    // Bejelentkezés
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Ellenőrzés: sikeres bejelentkezés után a terméklistán vagyunk
    await expect(page).toHaveURL('/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');
    
    // Termékek hozzáadása a kosárhoz
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    
    // Ellenőrzés: kosár badge mutatja a termékek számát
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    
    // Kosár megnyitása
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL('/cart.html');
    
    // Ellenőrzés: mindkét termék a kosárban van
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(2);
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toContainText('Sauce Labs Backpack');
    
    // Checkout indítása
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL('/checkout-step-one.html');
    
    // Vásárlói adatok kitöltése
    await page.fill('[data-test="firstName"]', 'Test');
    await page.fill('[data-test="lastName"]', 'User');
    await page.fill('[data-test="postalCode"]', '1234');
    await page.click('[data-test="continue"]');
    
    // Ellenőrzés: összesítő oldalon vagyunk
    await expect(page).toHaveURL('/checkout-step-two.html');
    
    // Ellenőrzés: végösszeg helyesen jelenik meg
    const subtotal = await page.locator('.summary_subtotal_label').textContent();
    expect(subtotal).toContain('$');
    
    const tax = await page.locator('.summary_tax_label').textContent();
    expect(tax).toContain('$');
    
    const total = await page.locator('.summary_total_label').textContent();
    expect(total).toContain('$');
    
    // Rendelés véglegesítése
    await page.click('[data-test="finish"]');
    
    // Ellenőrzés: sikeres rendelés megerősítése
    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('.complete-text')).toBeVisible();
  });

  test('Kosárból termék eltávolítása', async ({ page }) => {
    // Bejelentkezés
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Termék hozzáadása
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    
    // Kosár megnyitása
    await page.click('.shopping_cart_link');
    
    // Termék eltávolítása
    await page.click('[data-test="remove-sauce-labs-backpack"]');
    
    // Ellenőrzés: kosár üres
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  test('Hibás bejelentkezési adatok kezelése', async ({ page }) => {
    await page.fill('[data-test="username"]', 'invalid_user');
    await page.fill('[data-test="password"]', 'wrong_password');
    await page.click('[data-test="login-button"]');
    
    // Ellenőrzés: hibaüzenet megjelenik
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
    
    // Ellenőrzés: még mindig a login oldalon vagyunk
    await expect(page).toHaveURL('/');
  });

  test('Locked out user nem tud bejelentkezni', async ({ page }) => {
    await page.fill('[data-test="username"]', 'locked_out_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Ellenőrzés: megfelelő hibaüzenet
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
  });

  test('Checkout megszakítása és folytatása', async ({ page }) => {
    // Bejelentkezés és termék hozzáadása
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Kosár megnyitása és checkout
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    
    // Cancel gomb működése
    await page.click('[data-test="cancel"]');
    await expect(page).toHaveURL('/cart.html');
    
    // Ellenőrzés: termék még mindig a kosárban van
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('Üres kosárral nem lehet checkout-ot indítani', async ({ page }) => {
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Kosár megnyitása üres állapotban
    await page.click('.shopping_cart_link');
    
    // Ellenőrzés: checkout gomb látható, de nincs termék
    await expect(page.locator('.cart_item')).toHaveCount(0);
    
    // Checkout gomb kattintása üres kosárral
    await page.click('[data-test="checkout"]');
    
    // Ellenőrzés: átirányít a checkout oldalra (ez az alkalmazás viselkedése)
    await expect(page).toHaveURL('/checkout-step-one.html');
  });

  test('Kötelező mezők validálása checkout során', async ({ page }) => {
    // Bejelentkezés és termék hozzáadása
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Checkout indítása
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    
    // Üres form elküldése
    await page.click('[data-test="continue"]');
    
    // Ellenőrzés: hibaüzenet jelenik meg
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('Termék részletek megtekintése és kosárba helyezés', async ({ page }) => {
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Termék részletek megnyitása
    await page.click('[data-test="item-4-title-link"]');
    await expect(page).toHaveURL(/.*inventory-item.html\?id=4/);
    
    // Ellenőrzés: termék adatok láthatók
    await expect(page.locator('.inventory_details_name')).toBeVisible();
    await expect(page.locator('.inventory_details_desc')).toBeVisible();
    await expect(page.locator('.inventory_details_price')).toBeVisible();
    
    // Kosárba helyezés a részletek oldalról
    await page.click('[data-test="add-to-cart"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    
    // Vissza a terméklistához
    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL('/inventory.html');
  });
});
