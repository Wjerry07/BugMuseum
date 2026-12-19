// Original-language examples for the local teaching models.
export const native: Record<number, [string, string]> = {
  115: ["SELECT COUNT(amount) FROM sales;", "SELECT COUNT(*) FROM sales;"],
  116: [
    "SELECT 3 WHERE 3 NOT IN (SELECT id FROM blocked);",
    "SELECT 3 WHERE NOT EXISTS (SELECT 1 FROM blocked WHERE id = 3);",
  ],
  117: [
    "SELECT COUNT(DISTINCT c.id) FROM customers c LEFT JOIN orders o ON o.user_id=c.id WHERE o.id IS NOT NULL;",
    "SELECT COUNT(DISTINCT c.id) FROM customers c LEFT JOIN orders o ON o.user_id=c.id AND o.id IS NOT NULL;",
  ],
  118: [
    "SELECT SUM(o.amount) FROM orders o JOIN items i ON o.id=i.order_id;",
    "SELECT SUM(amount) FROM orders;",
  ],
  119: [
    "SELECT SUM(amount) FROM sales;",
    "SELECT COALESCE(SUM(amount), 0) FROM sales;",
  ],
  120: [
    "SELECT amount FROM a UNION SELECT amount FROM b;",
    "SELECT amount FROM a UNION ALL SELECT amount FROM b;",
  ],
  121: [
    "SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET ($1 * 10);",
    "SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET (($1 - 1) * 10);",
  ],
  122: [
    "def add(item, cart=[]):\n    cart.append(item)\n    return cart",
    "def add(item, cart=None):\n    if cart is None:\n        cart = []\n    cart.append(item)\n    return cart",
  ],
  123: ["list(zip(names, scores))", "list(zip(names, scores, strict=True))"],
  124: ['name.rstrip(".txt")', 'name.removesuffix(".txt")'],
  125: ["result = numbers.sort()", "result = sorted(numbers)"],
  126: ["new String(a) == new String(b)", "java.util.Objects.equals(a, b)"],
  127: ["double ratio = a / b;", "double ratio = (double) a / b;"],
  128: [
    "uint8_t stock = 0;\nstock--;",
    "uint8_t stock = 0;\nif (stock > 0) stock--;",
  ],
};
