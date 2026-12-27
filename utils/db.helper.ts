import { DatabaseSync } from 'node:sqlite';

export interface ProductInput {
  name: string;
  priceCents: number;
  stock: number;
}

export interface ProductRow extends ProductInput {
  id: number;
}

export interface OrderLine {
  productId: number;
  quantity: number;
}

/**
 * Data-access helper for the sample shop database. Each instance owns a separate
 * in-memory SQLite database, so tests can run in parallel without sharing state.
 */
export class ShopDatabase {
  private readonly db = new DatabaseSync(':memory:');

  constructor(schema: string) {
    this.db.exec(schema);
  }

  addUser(username: string): number {
    const result = this.db.prepare('INSERT INTO users (username) VALUES (?)').run(username);
    return Number(result.lastInsertRowid);
  }

  addProduct({ name, priceCents, stock }: ProductInput): number {
    const result = this.db
      .prepare('INSERT INTO products (name, price_cents, stock) VALUES (?, ?, ?)')
      .run(name, priceCents, stock);
    return Number(result.lastInsertRowid);
  }

  getUserId(username: string): number | undefined {
    const row = this.db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    return row && Number(row.id);
  }

  getProduct(name: string): ProductRow | undefined {
    return this.db
      .prepare('SELECT id, name, price_cents AS priceCents, stock FROM products WHERE name = ?')
      .get(name) as ProductRow | undefined;
  }

  count(table: 'users' | 'products' | 'orders' | 'order_items'): number {
    return Number(this.db.prepare(`SELECT COUNT(*) AS total FROM ${table}`).get()?.total);
  }

  /** Creates the order and reduces stock in one transaction; any failure undoes both. */
  placeOrder(userId: number, lines: OrderLine[]): number {
    this.db.exec('BEGIN');
    try {
      const order = this.db.prepare('INSERT INTO orders (user_id) VALUES (?)').run(userId);
      const orderId = Number(order.lastInsertRowid);
      for (const { productId, quantity } of lines) {
        this.db
          .prepare('INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)')
          .run(orderId, productId, quantity);
        this.db
          .prepare('UPDATE products SET stock = stock - ? WHERE id = ?')
          .run(quantity, productId);
      }
      this.db.exec('COMMIT');
      return orderId;
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  getOrderTotalCents(orderId: number): number {
    const row = this.db
      .prepare(
        `SELECT SUM(p.price_cents * i.quantity) AS total
         FROM order_items i JOIN products p ON p.id = i.product_id
         WHERE i.order_id = ?`
      )
      .get(orderId);
    return Number(row?.total);
  }

  deleteOrder(orderId: number): void {
    this.db.prepare('DELETE FROM orders WHERE id = ?').run(orderId);
  }

  close(): void {
    this.db.close();
  }
}
