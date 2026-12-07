import { db } from '../config/firebase.js';
import { formatFirestoreDate, normalizeStatus } from '../utils/validators.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const [ordersSnap, customersSnap] = await Promise.all([
      db.collection('orders').get(),
      db.collection('customers').get(),
    ]);

    const counts = {
      totalOrders: ordersSnap.size,
      pending: 0,
      confirmed: 0,
      delivered: 0,
      cancelled: 0,
      totalCustomers: customersSnap.size,
    };

    const dailyMap = {};
    const itemMap = {};

    ordersSnap.forEach((doc) => {
      const data = doc.data();
      const status = normalizeStatus(data.status) || 'pending';
      counts[status] = (counts[status] || 0) + 1;

      const isoDate = formatFirestoreDate(data.createdAt);
      const dayKey = isoDate.slice(0, 10);
      if (!dailyMap[dayKey]) {
        dailyMap[dayKey] = { date: dayKey, orders: 0, delivered: 0 };
      }
      dailyMap[dayKey].orders += 1;
      if (status === 'delivered') {
        dailyMap[dayKey].delivered += 1;
      }

      const itemName = String(data.item || 'Other').trim();
      itemMap[itemName] = (itemMap[itemName] || 0) + 1;
    });

    const fulfillmentRate =
      counts.totalOrders > 0
        ? Number(((counts.delivered / counts.totalOrders) * 100).toFixed(1))
        : 0;

    const dailyTrend = Object.values(dailyMap)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-14);

    const topItems = Object.entries(itemMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const statusDistribution = [
      { name: 'Pending', key: 'pending', value: counts.pending, color: '#F59E0B' },
      { name: 'Confirmed', key: 'confirmed', value: counts.confirmed, color: '#22C55E' },
      { name: 'Delivered', key: 'delivered', value: counts.delivered, color: '#14B8A6' },
      { name: 'Cancelled', key: 'cancelled', value: counts.cancelled, color: '#EF4444' },
    ];

    res.json({
      success: true,
      data: {
        ...counts,
        fulfillmentRate,
        botStatus: 'Connected & Running',
        charts: {
          statusDistribution,
          dailyTrend,
          topItems,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};