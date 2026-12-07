import { db } from '../config/firebase.js';
import { formatFirestoreDate } from '../utils/validators.js';

export const getAllCustomers = async (req, res, next) => {
  try {
    const [customersSnap, ordersSnap] = await Promise.all([
      db.collection('customers').get(),
      db.collection('orders').get(),
    ]);

    const customerMap = new Map();

    // Seed from customers collection (created by n8n bot)
    customersSnap.forEach((doc) => {
      const data = doc.data();
      const phone = String(doc.id);
      customerMap.set(phone, {
        phone,
        name: data.tempName || data.name || 'WhatsApp User',
        step: data.step || 'new',
        lastItem: data.tempItem || '—',
        orderCount: 0,
        lastOrderDate: null,
      });
    });

    // Aggregate order counts & latest order dates from orders collection
    ordersSnap.forEach((doc) => {
      const data = doc.data();
      const phone = String(data.phone || '').trim();
      if (!phone) return;

      const orderDate = formatFirestoreDate(data.createdAt);
      const existing = customerMap.get(phone) || {
        phone,
        name: data.customerName || 'WhatsApp User',
        step: 'new',
        lastItem: data.item || '—',
        orderCount: 0,
        lastOrderDate: null,
      };

      existing.orderCount += 1;
      if (data.customerName && existing.name === 'WhatsApp User') {
        existing.name = data.customerName;
      }
      if (!existing.lastOrderDate || new Date(orderDate) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = orderDate;
        existing.lastItem = data.item || existing.lastItem;
      }

      customerMap.set(phone, existing);
    });

    const customers = Array.from(customerMap.values()).sort((a, b) => {
      if (!a.lastOrderDate) return 1;
      if (!b.lastOrderDate) return -1;
      return new Date(b.lastOrderDate) - new Date(a.lastOrderDate);
    });

    res.json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    next(error);
  }
};