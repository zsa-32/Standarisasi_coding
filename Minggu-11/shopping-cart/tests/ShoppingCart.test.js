import assert from 'node:assert/strict';
import {test} from 'node:test';
import {ShoppingCart} from '../src/ShoppingCart.js';

test('should add a new product when the cart is empty', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  cart.add('buku', 25000);

  // Assert
  assert.equal(cart.total(), 25000);
});

test('should combine quantities when the same product is added twice', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 25000, 2);

  // Act
  cart.add('buku', 25000, 3);

  // Assert
  assert.equal(cart.total(), 125000);
});

test('should reject an empty key when the product name is whitespace', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const add = () => cart.add(' ', 1000);

  // Assert
  assert.throws(add, /nama/);
});

test('should reject negative prices when the price is below zero', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const add = () => cart.add('buku', -1);

  // Assert
  assert.throws(add, /harga/);
});

test('should reject fractional prices when the price is not whole rupiah', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const add = () => cart.add('buku', 1.5);

  // Assert
  assert.throws(add, /harga/);
});

test('should reject zero quantity when the quantity is not positive', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const add = () => cart.add('buku', 1000, 0);

  // Assert
  assert.throws(add, /jumlah/);
});

test('should reject fractional quantity when the quantity is not whole', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const add = () => cart.add('buku', 1000, 1.5);

  // Assert
  assert.throws(add, /jumlah/);
});

test('should keep the original item when an existing key has a conflicting price', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 1000);

  // Act
  const add = () => cart.add('buku', 2000);

  // Assert
  assert.throws(add, /berbeda/);
  assert.equal(cart.total(), 1000);
});

test('should remove a product when the product is present', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 1000);

  // Act
  const removed = cart.remove('buku');

  // Assert
  assert.equal(removed, true);
  assert.equal(cart.total(), 0);
});

test('should return false when the deleted product is absent', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const removed = cart.remove('buku');

  // Assert
  assert.equal(removed, false);
});

test('should return zero when the cart is empty', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const total = cart.total();

  // Assert
  assert.equal(total, 0);
});

test('should sum all products when the cart contains different entries', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 1000, 2);
  cart.add('pena', 2500);

  // Act
  const total = cart.total();

  // Assert
  assert.equal(total, 4500);
});

test('should apply percentage discount when the rate is 25 percent', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 15000);

  // Act
  const total = cart.total(25);

  // Assert
  assert.equal(total, 11250);
});

test('should apply a full discount when the rate is 100 percent', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 15000);

  // Act
  const total = cart.total(100);

  // Assert
  assert.equal(total, 0);
});

test('should reject invalid discount rates when the rate is outside 0 to 100', () => {
  // Arrange
  const cart = new ShoppingCart();

  // Act
  const rates = [-1, 101, NaN];

  // Assert
  for (const rate of rates) {
    assert.throws(() => cart.total(rate), /diskon/);
  }
});
test('should reject merged quantities when the safe integer limit is exceeded', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', 0, Number.MAX_SAFE_INTEGER);

  // Act
  const add = () => cart.add('buku', 0);

  // Assert
  assert.throws(add, /batas aman/);
});

test('should reject a subtotal when the safe integer limit is exceeded', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.add('buku', Number.MAX_SAFE_INTEGER, 2);

  // Act
  const total = () => cart.total();

  // Assert
  assert.throws(total, /subtotal/);
});
