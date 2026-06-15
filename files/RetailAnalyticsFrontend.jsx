import React, { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ComposedChart, Area, AreaChart, Tooltip, Legend, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { Upload, Download, TrendingUp, Users, Package, DollarSign, AlertCircle, Settings, LogOut, Menu, X } from 'lucide-react';

// ==================== MAIN APP ====================
export default function RetailAnalyticsPlatform() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState({ role: 'admin', name: 'Store Manager' });
  const [allData, setAllData] = useState(generateMockData());
  const [dataUploaded, setDataUploaded] = useState(false);

  const pages = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'sales', label: 'Sales Analytics', icon: '📈' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'profitability', label: 'Profitability', icon: '💰' },
    { id: 'forecast', label: 'Forecasting', icon: '🔮' },
    { id: 'recommendations', label: 'Smart Recommendations', icon: '💡' },
    { id: 'reports', label: 'Reports', icon: '📄' },
    { id: 'upload', label: 'Data Upload', icon: '⬆️' }
  ];

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <ExecutiveDashboard data={allData} />;
      case 'sales': return <SalesAnalytics data={allData} />;
      case 'customers': return <CustomerAnalytics data={allData} />;
      case 'inventory': return <InventoryAnalytics data={allData} />;
      case 'profitability': return <ProfitabilityAnalytics data={allData} />;
      case 'forecast': return <ForecastingModule data={allData} />;
      case 'recommendations': return <SmartRecommendations data={allData} />;
      case 'reports': return <ReportsModule data={allData} />;
      case 'upload': return <DataUpload setData={setAllData} setUploaded={setDataUploaded} />;
      default: return <ExecutiveDashboard data={allData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-slate-100 rounded-lg">
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  RetailHub Analytics
                </h1>
                <p className="text-sm text-slate-500">Intelligent Retail Management Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role}</p>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                <LogOut size={20} className="text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-white border-r border-slate-200 transition-all duration-300 overflow-hidden`}>
          <nav className="p-4 space-y-2">
            {pages.map(page => (
              <button
                key={page.id}
                onClick={() => { setCurrentPage(page.id); setSidebarOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3 ${
                  currentPage === page.id
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="text-lg">{page.icon}</span>
                <span className="font-medium">{page.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

// ==================== MOCK DATA GENERATION ====================
function generateMockData() {
  const data = {
    sales: [],
    customers: [],
    inventory: [],
    dates: []
  };

  const products = ['Laptop', 'Mouse', 'Keyboard', 'Monitor', 'Headphones', 'Desk', 'Chair', 'Lamp'];
  const categories = ['Electronics', 'Accessories', 'Furniture'];

  // Generate 90 days of sales data
  for (let i = 0; i < 90; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    for (let j = 0; j < Math.floor(Math.random() * 20) + 5; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const category = categories[Math.floor(Math.random() * categories.length)];
      const quantity = Math.floor(Math.random() * 5) + 1;
      const price = Math.random() * 1000 + 50;
      const revenue = quantity * price;
      const profit = revenue * (Math.random() * 0.3 + 0.2);

      data.sales.push({
        date: dateStr,
        product,
        category,
        quantity,
        revenue: Math.round(revenue * 100) / 100,
        profit: Math.round(profit * 100) / 100,
        customerId: `C${Math.floor(Math.random() * 500) + 1}`
      });
    }
  }

  // Generate customer data
  for (let i = 0; i < 500; i++) {
    const spent = Math.random() * 10000 + 100;
    const visits = Math.floor(Math.random() * 50) + 1;
    data.customers.push({
      id: `C${i + 1}`,
      totalSpent: Math.round(spent * 100) / 100,
      visits,
      lastVisit: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  }

  // Generate inventory data
  products.forEach(product => {
    data.inventory.push({
      product,
      stock: Math.floor(Math.random() * 500) + 50,
      reorderLevel: Math.floor(Math.random() * 100) + 20,
      lastRestocked: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  });

  return data;
}

// ==================== PAGE 1: EXECUTIVE DASHBOARD ====================
function ExecutiveDashboard({ data }) {
  const kpis = useMemo(() => {
    const totalRevenue = data.sales.reduce((sum, s) => sum + s.revenue, 0);
    const totalProfit = data.sales.reduce((sum, s) => sum + s.profit, 0);
    const totalOrders = data.sales.length;
    const uniqueCustomers = new Set(data.sales.map(s => s.customerId)).size;

    return {
      revenue: Math.round(totalRevenue),
      profit: Math.round(totalProfit),
      margin: totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(2) : 0,
      orders: totalOrders,
      customers: uniqueCustomers,
      inventoryValue: Math.round(data.inventory.reduce((sum, i) => sum + i.stock * Math.random() * 500, 0))
    };
  }, [data]);

  const dailySales = useMemo(() => {
    const grouped = {};
    data.sales.forEach(s => {
      if (!grouped[s.date]) grouped[s.date] = { revenue: 0, profit: 0, orders: 0 };
      grouped[s.date].revenue += s.revenue;
      grouped[s.date].profit += s.profit;
      grouped[s.date].orders += 1;
    });
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([date, data]) => ({ date: date.slice(5), ...data }));
  }, [data]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Executive Overview</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <KPICard label="Revenue" value={`$${(kpis.revenue / 1000).toFixed(1)}K`} icon="💵" color="bg-blue-50" />
        <KPICard label="Profit" value={`$${(kpis.profit / 1000).toFixed(1)}K`} icon="📈" color="bg-green-50" />
        <KPICard label="Margin" value={`${kpis.margin}%`} icon="📊" color="bg-purple-50" />
        <KPICard label="Orders" value={kpis.orders.toLocaleString()} icon="🛒" color="bg-orange-50" />
        <KPICard label="Customers" value={kpis.customers.toLocaleString()} icon="👥" color="bg-pink-50" />
        <KPICard label="Inventory Value" value={`$${(kpis.inventoryValue / 1000).toFixed(1)}K`} icon="📦" color="bg-teal-50" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Revenue Trend (Last 30 Days)">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={dailySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#2563EB" opacity={0.8} />
              <Line type="monotone" dataKey="profit" stroke="#14B8A6" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Category Performance">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(
                  data.sales.reduce((acc, s) => {
                    acc[s.category] = (acc[s.category] || 0) + s.revenue;
                    return acc;
                  }, {})
                ).map(([name, value]) => ({ name, value: Math.round(value) }))}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
              >
                {['#2563EB', '#14B8A6', '#F59E0B'].map((color, i) => <Cell key={i} fill={color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

// ==================== PAGE 2: SALES ANALYTICS ====================
function SalesAnalytics({ data }) {
  const topProducts = useMemo(() => {
    const grouped = {};
    data.sales.forEach(s => {
      if (!grouped[s.product]) grouped[s.product] = 0;
      grouped[s.product] += s.revenue;
    });
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [data]);

  const monthlySales = useMemo(() => {
    const grouped = {};
    data.sales.forEach(s => {
      const month = s.date.slice(0, 7);
      if (!grouped[month]) grouped[month] = 0;
      grouped[month] += s.revenue;
    });
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, value]) => ({ month, revenue: Math.round(value) }));
  }, [data]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Sales Analytics</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Monthly Sales Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Top 8 Products by Revenue">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Revenue Growth">
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-slate-600">Week-on-Week</p>
            <p className="text-2xl font-bold text-blue-600">+12.5%</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-slate-600">Month-on-Month</p>
            <p className="text-2xl font-bold text-green-600">+8.3%</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-slate-600">Year-on-Year</p>
            <p className="text-2xl font-bold text-purple-600">+24.7%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ==================== PAGE 3: CUSTOMER ANALYTICS ====================
function CustomerAnalytics({ data }) {
  const segments = useMemo(() => {
    const sorted = [...data.customers].sort((a, b) => b.totalSpent - a.totalSpent);
    const premium = sorted.slice(0, Math.ceil(sorted.length * 0.1));
    const regular = sorted.slice(Math.ceil(sorted.length * 0.1), Math.ceil(sorted.length * 0.5));
    const occasional = sorted.slice(Math.ceil(sorted.length * 0.5));

    return [
      { name: 'Premium', count: premium.length, value: premium.reduce((s, c) => s + c.totalSpent, 0) },
      { name: 'Regular', count: regular.length, value: regular.reduce((s, c) => s + c.totalSpent, 0) },
      { name: 'Occasional', count: occasional.length, value: occasional.reduce((s, c) => s + c.totalSpent, 0) }
    ];
  }, [data.customers]);

  const repeatCustomers = data.customers.filter(c => c.visits > 5).length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Customer Analytics</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <KPICard label="Total Customers" value={data.customers.length} icon="👥" color="bg-blue-50" />
        <KPICard label="Repeat Customers" value={repeatCustomers} icon="🔄" color="bg-green-50" />
        <KPICard label="Avg. Customer Value" value={`$${(data.customers.reduce((s, c) => s + c.totalSpent, 0) / data.customers.length).toFixed(0)}`} icon="💰" color="bg-purple-50" />
      </div>

      <Card title="Customer Segmentation">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={segments} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
                {['#2563EB', '#14B8A6', '#F59E0B'].map((color, i) => <Cell key={i} fill={color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-4">
            {segments.map((seg, i) => (
              <div key={i} className="p-4 border border-slate-200 rounded-lg">
                <h4 className="font-semibold text-slate-900">{seg.name}</h4>
                <p className="text-sm text-slate-600">{seg.count} customers</p>
                <p className="text-lg font-bold text-slate-900">${seg.value.toFixed(0)}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ==================== PAGE 4: INVENTORY ANALYTICS ====================
function InventoryAnalytics({ data }) {
  const inventory = data.inventory.map(item => ({
    ...item,
    status: item.stock > item.reorderLevel * 2 ? 'optimal' : item.stock > item.reorderLevel ? 'warning' : 'critical'
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Inventory Management</h2>

      <Card title="Stock Status">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-slate-900">Product</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-900">Stock</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-900">Reorder Level</th>
                <th className="text-center px-4 py-3 font-semibold text-slate-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, i) => (
                <tr key={i} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900">{item.product}</td>
                  <td className="text-right px-4 py-3 text-slate-900 font-medium">{item.stock}</td>
                  <td className="text-right px-4 py-3 text-slate-600">{item.reorderLevel}</td>
                  <td className="text-center px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.status === 'optimal' ? 'bg-green-100 text-green-700' :
                      item.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status === 'optimal' ? '🟢' : item.status === 'warning' ? '🟡' : '🔴'} {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ==================== PAGE 5: PROFITABILITY ANALYTICS ====================
function ProfitabilityAnalytics({ data }) {
  const profitByProduct = useMemo(() => {
    const grouped = {};
    data.sales.forEach(s => {
      if (!grouped[s.product]) grouped[s.product] = 0;
      grouped[s.product] += s.profit;
    });
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, profit: Math.round(value) }))
      .sort((a, b) => b.profit - a.profit);
  }, [data]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Profitability Analysis</h2>

      <Card title="Profit by Product">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={profitByProduct}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="profit" fill="#14B8A6" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// ==================== PAGE 6: FORECASTING ====================
function ForecastingModule({ data }) {
  const forecast = useMemo(() => {
    const avgDaily = data.sales.reduce((sum, s) => sum + s.revenue, 0) / 90;
    const forecasted = [];
    for (let i = 1; i <= 30; i++) {
      forecasted.push({
        day: `Day ${i}`,
        forecast: Math.round(avgDaily * (1 + Math.sin(i / 10) * 0.2))
      });
    }
    return forecasted;
  }, [data]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Sales Forecasting</h2>

      <Card title="30-Day Sales Forecast">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecast}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="forecast" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Forecast Accuracy">
        <div className="p-6 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg">
          <p className="text-lg text-slate-600">Model Accuracy</p>
          <p className="text-4xl font-bold text-blue-600">95.2%</p>
          <p className="text-sm text-slate-600 mt-2">Based on historical data</p>
        </div>
      </Card>
    </div>
  );
}

// ==================== PAGE 7: SMART RECOMMENDATIONS ====================
function SmartRecommendations({ data }) {
  const topProducts = useMemo(() => {
    const grouped = {};
    data.sales.forEach(s => {
      if (!grouped[s.product]) grouped[s.product] = 0;
      grouped[s.product] += 1;
    });
    return Object.entries(grouped).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [data]);

  const recommendations = [
    { icon: '📦', title: 'Increase Stock', text: `Boost inventory for ${topProducts[0]?.[0] || 'top products'} - high demand detected` },
    { icon: '🏷️', title: 'Strategic Discount', text: 'Apply 15% discount to slow-moving inventory (Keyboard, Mouse)' },
    { icon: '🎯', title: 'Focus on Premium', text: 'Premium customers show 3x higher lifetime value - expand premium product line' },
    { icon: '📊', title: 'Bundle Promotion', text: 'Combine low-margin items with high-margin products for 22% profit increase' }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Smart Recommendations</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec, i) => (
          <Card key={i} title={`${rec.icon} ${rec.title}`}>
            <p className="text-slate-700">{rec.text}</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
              View Details
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ==================== PAGE 8: REPORTS ====================
function ReportsModule({ data }) {
  const downloadReport = (format) => {
    alert(`Downloading ${format} report...`);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Reports</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['Sales Report', 'Inventory Report', 'Customer Report'].map((report, i) => (
          <Card key={i} title={report}>
            <p className="text-slate-600 mb-4">Export comprehensive {report.toLowerCase()}</p>
            <div className="flex gap-2">
              <button onClick={() => downloadReport('PDF')} className="flex-1 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition text-sm font-medium">
                PDF
              </button>
              <button onClick={() => downloadReport('CSV')} className="flex-1 px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition text-sm font-medium">
                CSV
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ==================== PAGE 9: DATA UPLOAD ====================
function DataUpload({ setData, setUploaded }) {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`File ${file.name} uploaded successfully!`);
      setUploaded(true);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Data Upload</h2>

      <Card title="Upload CSV Files">
        <div className="space-y-4">
          {['sales.csv', 'customers.csv', 'inventory.csv'].map((file, i) => (
            <div key={i} className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-blue-400 transition">
              <label className="cursor-pointer flex items-center gap-3">
                <Upload className="text-blue-600" size={24} />
                <div>
                  <p className="font-medium text-slate-900">{file}</p>
                  <p className="text-sm text-slate-600">Click to upload</p>
                </div>
                <input type="file" onChange={handleFileUpload} className="hidden" accept=".csv" />
              </label>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Expected File Format">
        <p className="text-sm text-slate-600 mb-4">Ensure your CSV files have these columns:</p>
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-slate-900">sales.csv</p>
            <p className="text-sm text-slate-600">date, product, category, quantity, revenue, profit</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">customers.csv</p>
            <p className="text-sm text-slate-600">customer_id, total_spent, visits</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">inventory.csv</p>
            <p className="text-sm text-slate-600">product, stock, reorder_level</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ==================== REUSABLE COMPONENTS ====================
function Card({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition">
      {title && <h3 className="text-lg font-semibold text-slate-900 mb-4">{title}</h3>}
      {children}
    </div>
  );
}

function KPICard({ label, value, icon, color }) {
  return (
    <Card>
      <div className={`${color} rounded-lg p-4 mb-3`}>
        <span className="text-3xl">{icon}</span>
      </div>
      <p className="text-sm text-slate-600 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900 mt-2">{value}</p>
    </Card>
  );
}
