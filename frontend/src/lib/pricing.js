export const FREE_SHIPPING_THRESHOLD = 599;
export const SHIPPING_FEE = 49;

export function shippingFor(subtotal) {
  return subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
}
