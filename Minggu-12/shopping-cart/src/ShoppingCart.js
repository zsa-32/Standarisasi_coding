export class ShoppingCart {
  #items = new Map();

  add(name, price, quantity = 1) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new TypeError('nama produk wajib diisi');
    }
    if (!Number.isSafeInteger(price) || price < 0) {
      throw new RangeError('harga harus berupa rupiah bulat nonnegatif');
    }
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('jumlah harus berupa bilangan bulat positif');
    }

    const item = this.#items.get(name);
    if (item && item.price !== price) {
      throw new RangeError('harga produk berbeda dari entri sebelumnya');
    }

    const newQuantity = (item?.quantity ?? 0) + quantity;
    if (!Number.isSafeInteger(newQuantity)) {
      throw new RangeError('jumlah produk melebihi batas aman');
    }
    this.#items.set(name, {price, quantity: newQuantity});
  }

  remove(name) {
    return this.#items.delete(name);
  }

  total(discount = 0) {
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      throw new RangeError('diskon harus antara 0 dan 100');
    }

    let subtotal = 0;
    for (const {price, quantity} of this.#items.values()) {
      subtotal += price * quantity;
    }
    if (!Number.isSafeInteger(subtotal)) {
      throw new RangeError('subtotal melebihi batas rupiah aman');
    }
    return Math.round(subtotal * ((100 - discount) / 100));
  }
}
export const buktiFormat={hasil:true};
