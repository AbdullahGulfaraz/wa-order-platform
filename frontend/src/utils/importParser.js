import Papa from 'papaparse';

const VALID_STATUSES = ['pending', 'confirmed', 'delivered', 'cancelled'];

function validateRow(raw, index) {
  const row = raw && typeof raw === 'object' ? raw : {};
  const customerName = String(row.customerName ?? row.name ?? '').trim();
  const item = String(row.item ?? '').trim();
  const address = String(row.address ?? '').trim();
  const phone = String(row.phone ?? '').replace(/[^\d+]/g, '').trim();
  const rawStatus = String(row.status ?? 'pending').trim().toLowerCase() || 'pending';

  const errors = [];
  if (customerName.length < 2) {
    errors.push(`Row ${index + 1}: Customer name must be at least 2 characters.`);
  }
  if (!item) {
    errors.push(`Row ${index + 1}: Item is required.`);
  }
  if (address.length < 4) {
    errors.push(`Row ${index + 1}: Address must be at least 4 characters.`);
  }
  if (phone.length < 7) {
    errors.push(`Row ${index + 1}: Valid phone number is required.`);
  }
  if (!VALID_STATUSES.includes(rawStatus)) {
    errors.push(
      `Row ${index + 1}: Invalid status "${rawStatus}" (use pending, confirmed, delivered, or cancelled).`
    );
  }

  return {
    rowNumber: index + 1,
    customerName,
    item,
    address,
    phone: phone.replace(/^\+/, ''),
    status: VALID_STATUSES.includes(rawStatus) ? rawStatus : 'pending',
    isValid: errors.length === 0,
    errors,
  };
}

export function parseImportFile(file) {
  return new Promise((resolve, reject) => {
    const ext = file.name.split('.').pop()?.toLowerCase();

    if (ext === 'json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(String(e.target?.result || '[]'));
          const list = Array.isArray(parsed) ? parsed : parsed?.records;
          if (!Array.isArray(list) || list.length === 0) {
            reject(new Error('JSON file must contain a non-empty array of order objects.'));
            return;
          }
          resolve(list.map((item, idx) => validateRow(item, idx)));
        } catch {
          reject(new Error('Invalid JSON syntax in selected file.'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read JSON file.'));
      reader.readAsText(file);
      return;
    }

    if (ext === 'csv') {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (!results.data || results.data.length === 0) {
            reject(new Error('CSV file contains no data rows.'));
            return;
          }
          resolve(results.data.map((row, idx) => validateRow(row, idx)));
        },
        error: () => reject(new Error('Failed to parse CSV file.')),
      });
      return;
    }

    reject(new Error('Unsupported file type. Please upload a .csv or .json file.'));
  });
}