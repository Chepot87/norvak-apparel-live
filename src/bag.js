import { products } from './catalog.js';

const maximumQuantity = 10;
const productById = new Map(products.map(product => [product.id, product]));

export const itemKey = ({ productId, color, size }) => `${productId}:${color}:${size}`;

function validVariant(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
  const product = productById.get(item.productId);
  return Boolean(product && product.colors.includes(item.color) && product.sizes.includes(item.size));
}

function normalizeQuantity(quantity) {
  if (typeof quantity !== 'number' || !Number.isFinite(quantity)) return null;
  return Math.min(maximumQuantity, Math.max(1, Math.floor(quantity)));
}

/** Read only known catalog variants and quantities; discard everything else. */
export function parseBag(raw) {
  let input = raw;
  if (typeof raw === 'string') {
    try { input = JSON.parse(raw); } catch { return []; }
  }
  if (!Array.isArray(input)) return [];
  const items = new Map();
  for (const candidate of input) {
    if (!validVariant(candidate)) continue;
    const quantity = normalizeQuantity(candidate.quantity);
    if (quantity === null) continue;
    const item = {
      productId: candidate.productId,
      color: candidate.color,
      size: candidate.size,
      quantity,
    };
    const key = itemKey(item);
    const previous = items.get(key);
    item.quantity = Math.min(maximumQuantity, quantity + (previous?.quantity ?? 0));
    items.set(key, item);
  }
  return [...items.values()];
}

/** Add a catalog variant. Repeated additions merge with the existing line. */
export function addItem(bag, { productId, color, size, quantity = 1 }) {
  const item = { productId, color, size, quantity };
  if (!validVariant(item)) throw new RangeError('Invalid product variant');
  const normalizedQuantity = normalizeQuantity(quantity);
  if (normalizedQuantity === null) throw new RangeError('Invalid quantity');
  return parseBag([...parseBag(bag), { ...item, quantity: normalizedQuantity }]);
}

/** Quantity controls stay within 1–10; removal uses removeItem explicitly. */
export function updateQuantity(bag, key, quantity) {
  const next = parseBag(bag);
  const normalizedQuantity = normalizeQuantity(quantity);
  if (normalizedQuantity === null) throw new RangeError('Invalid quantity');
  return next.map(item => itemKey(item) === key ? { ...item, quantity: normalizedQuantity } : item);
}

export function removeItem(bag, key) {
  return parseBag(bag).filter(item => itemKey(item) !== key);
}

export function bagTotals(bag) {
  return parseBag(bag).reduce((totals, item) => ({
    quantity: totals.quantity + item.quantity,
    subtotal: totals.subtotal + productById.get(item.productId).price * item.quantity,
  }), { quantity: 0, subtotal: 0 });
}
