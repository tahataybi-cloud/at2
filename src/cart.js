function total(items) {
  return Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
}
function remise(amount, percentage) {
  if (percentage < 0 || percentage > 100) throw new RangeError('remise invalide');
  return Math.round(amount * (1 - percentage / 100) * 100) / 100;
}
module.exports = { total, remise };
