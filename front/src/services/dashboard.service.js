import api from './api';

const getStats = async () => {
  try {
    const response = await api.get('/dashboard/stats');
    return response.data;
  } catch (error) {
    // Return mock data if backend not ready
    return {
      productionStatus: 85,
      qualityMetrics: 98.2,
      activeOrders: 12,
      equipmentOnline: 8
    };
  }
};

const getRecentActivity = async () => {
  try {
    const response = await api.get('/dashboard/activity');
    return response.data;
  } catch (error) {
    // Return mock data
    return [
      { id: 1, type: 'alert', message: 'Machine B2 pressure warning', time: '10 mins ago' },
      { id: 2, type: 'success', message: 'Order #1234 completed', time: '2 hours ago' },
      { id: 3, type: 'info', message: 'Shift changeover', time: '4 hours ago' },
      { id: 4, type: 'warning', message: 'Material stock low: Plastic Pellets', time: '5 hours ago' },
      { id: 5, type: 'success', message: 'Quality check passed for Batch A', time: 'Yesterday' },
    ];
  }
};

export default {
  getStats,
  getRecentActivity,
};
