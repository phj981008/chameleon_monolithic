import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import authService from '../services/auth.service';
import dashboardService from '../services/dashboard.service';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, activityData] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getRecentActivity()
        ]);
        setStats(statsData);
        setActivity(activityData);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    setUser(authService.getCurrentUser());
    fetchData();
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mes-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="container mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-gray-900">Welcome back, {user?.name}</h1>
              <p className="mt-1 text-sm text-gray-500">Here's what's happening in production today.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Production Status</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats?.productionStatus}%</div>
                      </dd>
                    </dl>
                  </div>
                </div>
                <div className="relative pt-3">
                  <div className="overflow-hidden h-2 text-xs flex rounded bg-blue-100">
                    <div style={{ width: `${stats?.productionStatus}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-green-100 text-green-600">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Quality Metrics</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats?.qualityMetrics}%</div>
                      </dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-2 text-sm text-green-600 font-semibold">
                  +1.2% from yesterday
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Active Orders</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats?.activeOrders}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  <span className="text-yellow-600 font-bold">4</span> requiring attention
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Equipment Online</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{stats?.equipmentOnline}/8</div>
                      </dd>
                    </dl>
                  </div>
                </div>
                 <div className="mt-2 text-sm text-gray-500">
                  All systems nominal
                </div>
              </Card>
            </div>

            {/* Activity Feed and Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card title="Recent Activity">
                <div className="flow-root">
                  <ul className="-mb-8">
                    {activity.map((event, eventIdx) => (
                      <li key={event.id}>
                        <div className="relative pb-8">
                          {eventIdx !== activity.length - 1 ? (
                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
                          ) : null}
                          <div className="relative flex space-x-3">
                            <div>
                              <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white 
                                ${event.type === 'alert' ? 'bg-red-500' : 
                                  event.type === 'success' ? 'bg-green-500' : 
                                  event.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`}>
                                <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                  {event.type === 'alert' || event.type === 'warning' ? (
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                  ) : (
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  )}
                                </svg>
                              </span>
                            </div>
                            <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                              <div>
                                <p className="text-sm text-gray-500">{event.message}</p>
                              </div>
                              <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                <time dateTime={event.time}>{event.time}</time>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>

              <Card title="Machine Status Overview">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
                  <p className="text-gray-500">Chart Visualization Placeholder</p>
                  {/* Chart would go here - using placeholder to keep dependency list small */}
                </div>
                 <div className="mt-4 grid grid-cols-2 gap-4">
                   <div className="bg-red-50 p-3 rounded">
                     <div className="text-xs text-red-500 font-bold uppercase">Critical</div>
                     <div className="text-lg font-bold text-gray-800">0</div>
                   </div>
                   <div className="bg-orange-50 p-3 rounded">
                     <div className="text-xs text-orange-500 font-bold uppercase">Warning</div>
                     <div className="text-lg font-bold text-gray-800">2</div>
                   </div>
                 </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
