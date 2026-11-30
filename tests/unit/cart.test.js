const { total, remise } = require('../../src/cart');
test('panier vide', () => expect(total([])).toBe(0));
test('addition des produits', () => expect(total([{ price: 12.5, quantity: 2 }, { price: 4, quantity: 1 }])).toBe(29));
test('arrondi monétaire', () => expect(total([{ price: 0.1, quantity: 3 }])).toBe(0.3));
test('remise de dix pour cent', () => expect(remise(100, 10)).toBe(90));
test('remise totale', () => expect(remise(25, 100)).toBe(0));
test.each([-1, 101])('remise invalide %s', p => expect(() => remise(25, p)).toThrow(RangeError));
