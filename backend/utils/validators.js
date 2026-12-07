export const ALLOWED_STATUSES = ['pending', 'confirmed', 'delivered', 'cancelled'];

export const normalizeStatus = (status) => {
  if (!status || typeof status !== 'string') return 'pending';
  const clean = status.trim().toLowerCase();
  return ALLOWED_STATUSES.includes(clean) ? clean : null;
};

export const validateOrderRecord = (row, index = 0) => {
  const errors = [];
  const customerName = String(row.customerName || row.name || '').trim();
  const item = String(row.item || '').trim();
  const address = String(row.address || '').trim();
  const rawPhone = String(row.phone || '').replace(/[^\d+]/g, '').trim();
  const status = normalizeStatus(row.status || 'pending');

  if (!customerName || customerName.length < 2) {
    errors.push(`Row ${index + 1}: Customer name is required (min 2 characters).`);
  }
  if (!item) {
    errors.push(`Row ${index + 1}: Ordered item is required.`);
  }
  if (!address || address.length < 4) {
    errors.push(`Row ${index + 1}: Delivery address is required (min 4 characters).`);
  }
  if (!rawPhone || rawPhone.length < 7) {
    errors.push(`Row ${index + 1}: Valid phone number is required.`);
  }
  if (!status) {
    errors.push(
      `Row ${index + 1}: Invalid status "${row.status}". Must be pending, confirmed, delivered, or cancelled.`
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized: {
      customerName,
      item,
      address,
      phone: rawPhone.replace(/^\+/, ''),
      status: status || 'pending',
    },
  };
};

export const formatFirestoreDate = (value) => {
  if (!value) return new Date().toISOString();
  if (typeof value.toDate === 'function') return value.toDate().toISOString();
  if (value._seconds) return new Date(value._seconds * 1000).toISOString();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
};