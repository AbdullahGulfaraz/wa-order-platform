import { db, Timestamp } from '../config/firebase.js';
import {
  ALLOWED_STATUSES,
  formatFirestoreDate,
  normalizeStatus,
  validateOrderRecord,
} from '../utils/validators.js';

const mapOrderDoc = (doc) => {
  const data = doc.data();
  return {
    orderId: doc.id,
    customerName: data.customerName || data.name || 'Unknown Customer',
    item: data.item || '—',
    address: data.address || '—',
    phone: String(data.phone || '—'),
    status: normalizeStatus(data.status) || 'pending',
    createdAt: formatFirestoreDate(data.createdAt),
    source: data.source || 'whatsapp',
  };
};

export const getAllOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const snapshot = await db.collection('orders').get();

    let orders = snapshot.docs.map(mapOrderDoc);

    // Sort newest first
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (status && status.toLowerCase() !== 'all') {
      const targetStatus = status.toLowerCase();
      orders = orders.filter((o) => o.status === targetStatus);
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      orders = orders.filter(
        (o) =>
          o.customerName.toLowerCase().includes(q) ||
          o.item.toLowerCase().includes(q) ||
          o.phone.toLowerCase().includes(q) ||
          o.address.toLowerCase().includes(q) ||
          o.orderId.toLowerCase().includes(q)
      );
    }

    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doc = await db.collection('orders').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    res.json({
      success: true,
      data: mapOrderDoc(doc),
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const nextStatus = normalizeStatus(req.body.status);

    if (!nextStatus) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`,
      });
    }

    const orderRef = db.collection('orders').doc(id);
    const doc = await orderRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    await orderRef.update({
      status: nextStatus,
      updatedAt: Timestamp.now(),
    });

    const updatedDoc = await orderRef.get();
    res.json({
      success: true,
      message: `Order marked as ${nextStatus}.`,
      data: mapOrderDoc(updatedDoc),
    });
  } catch (error) {
    next(error);
  }
};

export const importOrdersBatch = async (req, res, next) => {
  try {
    const { records } = req.body;

    if (!Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Request body must include a non-empty "records" array.',
      });
    }

    const validRecords = [];
    const validationErrors = [];

    records.forEach((row, index) => {
      const result = validateOrderRecord(row, index);
      if (result.isValid) {
        validRecords.push(result.sanitized);
      } else {
        validationErrors.push(...result.errors);
      }
    });

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed for one or more imported records.',
        errors: validationErrors,
      });
    }

    const batch = db.batch();
    const now = Timestamp.now();

    validRecords.forEach((record) => {
      const orderRef = db.collection('orders').doc();
      batch.set(orderRef, {
        ...record,
        source: 'import',
        createdAt: now,
      });

      const customerRef = db.collection('customers').doc(record.phone);
      batch.set(
        customerRef,
        {
          tempName: record.customerName,
          tempItem: record.item,
          step: 'new',
        },
        { merge: true }
      );
    });

    await batch.commit();

    res.status(201).json({
      success: true,
      message: `Successfully imported ${validRecords.length} orders.`,
      importedCount: validRecords.length,
    });
  } catch (error) {
    next(error);
  }
};