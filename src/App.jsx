
import { useState, useEffect } from 'react';
import { Package, Truck, MapPin, Clock, CheckCircle, AlertCircle, Search, Plus, X, BarChart3, Users, Settings, LogOut, Menu, TrendingUp, DollarSign, Home } from 'lucide-react';

// Login Page Component
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ email, name: email.split('@')[0] });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Package className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">LogiTrack</h1>
          </div>
          <p className="text-gray-600">Your Complete Logistics Solution</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            {isSignup ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-blue-600 hover:text-blue-700 text-sm"
          >
            {isSignup ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Demo: Use any email and password to login
          </p>
        </div>
      </div>
    </div>
  );
}

// Dashboard Page Component
function DashboardPage({ shipments }) {
  const stats = {
    total: shipments.length,
    pending: shipments.filter(s => s.status === 'pending').length,
    inTransit: shipments.filter(s => s.status === 'in-transit').length,
    delivered: shipments.filter(s => s.status === 'delivered').length,
    delayed: shipments.filter(s => s.status === 'delayed').length,
  };

  const revenue = shipments.filter(s => s.status === 'delivered').length * 1250;
  const onTimeRate = stats.total > 0 ? ((stats.delivered / stats.total) * 100).toFixed(1) : 0;

  const recentShipments = shipments.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your logistics overview.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Total Shipments</div>
            <Package className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-500 mt-1">All time</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Delivered</div>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.delivered}</div>
          <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            {onTimeRate}% on-time
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">In Transit</div>
            <Truck className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.inTransit}</div>
          <div className="text-sm text-gray-500 mt-1">Active deliveries</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Revenue</div>
            <DollarSign className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">KSh {revenue.toLocaleString()}</div>
          <div className="text-sm text-gray-500 mt-1">From deliveries</div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Shipment Status</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-gray-900">Pending</span>
              </div>
              <span className="text-2xl font-bold text-yellow-600">{stats.pending}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">In Transit</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">{stats.inTransit}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">Delivered</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{stats.delivered}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="font-medium text-gray-900">Delayed</span>
              </div>
              <span className="text-2xl font-bold text-red-600">{stats.delayed}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Shipments</h2>
          {recentShipments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No shipments yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentShipments.map(shipment => (
                <div key={shipment.trackingId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <div className="font-mono font-semibold text-sm text-gray-900">{shipment.trackingId}</div>
                    <div className="text-xs text-gray-600">{shipment.customer}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    shipment.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    shipment.status === 'in-transit' ? 'bg-blue-100 text-blue-800' :
                    shipment.status === 'delayed' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {shipment.status.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Tracking Page Component
function TrackingPage({ shipments, setShipments }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newShipment, setNewShipment] = useState({
    origin: '',
    destination: '',
    customer: '',
    status: 'pending'
  });

  const generateTrackingId = () => {
    return 'LT' + Date.now().toString().slice(-8);
  };

  const addShipment = () => {
    if (!newShipment.origin || !newShipment.destination || !newShipment.customer) {
      alert('Please fill in all fields');
      return;
    }

    const shipment = {
      ...newShipment,
      trackingId: generateTrackingId(),
      createdAt: new Date().toISOString(),
      history: [{
        status: 'pending',
        location: newShipment.origin,
        timestamp: new Date().toISOString(),
        note: 'Shipment created'
      }]
    };

    setShipments([shipment, ...shipments]);
    setNewShipment({ origin: '', destination: '', customer: '', status: 'pending' });
    setShowAddModal(false);
  };

  const updateShipmentStatus = (trackingId, newStatus, note = '') => {
    setShipments(shipments.map(s => {
      if (s.trackingId === trackingId) {
        const historyEntry = {
          status: newStatus,
          location: newStatus === 'delivered' ? s.destination : 'In transit',
          timestamp: new Date().toISOString(),
          note: note || `Status updated to ${newStatus}`
        };
        return {
          ...s,
          status: newStatus,
          history: [...s.history, historyEntry]
        };
      }
      return s;
    }));
  };

  const deleteShipment = (trackingId) => {
    if (confirm('Are you sure you want to delete this shipment?')) {
      setShipments(shipments.filter(s => s.trackingId !== trackingId));
    }
  };

  const filteredShipments = shipments.filter(s => {
    const matchesSearch = s.trackingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || s.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'in-transit': return <Truck className="w-5 h-5 text-blue-500" />;
      case 'delivered': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'delayed': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-transit': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'delayed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shipment Tracking</h1>
          <p className="text-gray-600">Manage and track all your shipments</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          New Shipment
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by tracking ID, customer, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="delayed">Delayed</option>
          </select>
        </div>
      </div>

      {/* Shipments List */}
      <div className="space-y-4">
        {filteredShipments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-2">
              {searchTerm || filterStatus !== 'all' ? 'No shipments found' : 'No shipments yet'}
            </p>
            <p className="text-gray-400 text-sm">
              {searchTerm || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Click "New Shipment" to create your first shipment'}
            </p>
          </div>
        ) : (
          filteredShipments.map(shipment => (
            <div key={shipment.trackingId} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getStatusIcon(shipment.status)}
                    <div>
                      <div className="font-mono font-semibold text-lg text-gray-900">{shipment.trackingId}</div>
                      <div className="text-sm text-gray-600">{shipment.customer}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(shipment.status)}`}>
                      {shipment.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{shipment.origin}</span>
                    <span className="text-gray-400">→</span>
                    <span>{shipment.destination}</span>
                  </div>

                  {shipment.history && shipment.history.length > 0 && (
                    <div className="mt-3 text-xs text-gray-500">
                      Last update: {new Date(shipment.history[shipment.history.length - 1].timestamp).toLocaleString()} - {shipment.history[shipment.history.length - 1].note}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {shipment.status === 'pending' && (
                    <button
                      onClick={() => updateShipmentStatus(shipment.trackingId, 'in-transit', 'Shipment picked up and in transit')}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                    >
                      Start Transit
                    </button>
                  )}
                  {shipment.status === 'in-transit' && (
                    <>
                      <button
                        onClick={() => updateShipmentStatus(shipment.trackingId, 'delivered', 'Package delivered successfully')}
                        className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                      >
                        Mark Delivered
                      </button>
                      <button
                        onClick={() => updateShipmentStatus(shipment.trackingId, 'delayed', 'Shipment delayed')}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                      >
                        Mark Delayed
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => deleteShipment(shipment.trackingId)}
                    className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Shipment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">New Shipment</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input
                  type="text"
                  value={newShipment.customer}
                  onChange={(e) => setNewShipment({...newShipment, customer: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Origin</label>
                <input
                  type="text"
                  value={newShipment.origin}
                  onChange={(e) => setNewShipment({...newShipment, origin: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Nairobi, Kenya"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                <input
                  type="text"
                  value={newShipment.destination}
                  onChange={(e) => setNewShipment({...newShipment, destination: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Mombasa, Kenya"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addShipment}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Shipment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Analytics Page
function AnalyticsPage({ shipments }) {
  const stats = {
    total: shipments.length,
    delivered: shipments.filter(s => s.status === 'delivered').length,
    delayed: shipments.filter(s => s.status === 'delayed').length,
  };

  const deliveryRate = stats.total > 0 ? ((stats.delivered / stats.total) * 100).toFixed(1) : 0;
  const delayRate = stats.total > 0 ? ((stats.delayed / stats.total) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Performance insights and trends</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{deliveryRate}%</div>
          <div className="text-sm text-gray-600">Delivery Success Rate</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{stats.delivered}</div>
          <div className="text-sm text-gray-600">Successful Deliveries</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{delayRate}%</div>
          <div className="text-sm text-gray-600">Delay Rate</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Overview</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Delivered</span>
              <span className="font-medium">{stats.delivered} / {stats.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${deliveryRate}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Delayed</span>
              <span className="font-medium">{stats.delayed} / {stats.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-red-500 h-3 rounded-full transition-all"
                style={{ width: `${delayRate}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Settings Page
function SettingsPage({ user }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Account Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={user.name}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Email Notifications</div>
              <div className="text-sm text-gray-500">Receive updates about your shipments</div>
            </div>
            <input type="checkbox" className="w-5 h-5 text-blue-600" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">SMS Alerts</div>
              <div className="text-sm text-gray-500">Get text messages for important updates</div>
            </div>
            <input type="checkbox" className="w-5 h-5 text-blue-600" />
          </div> 
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  const [user, setUser] = useState(null);
  const [shipments, setShipments] = useState([]);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 z-50`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <Package className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">LogiTrack</h1>
          </div>
          <nav className="space-y-2">
            {[
              { name: 'Dashboard', icon: Home, key: 'dashboard' },
              { name: 'Tracking', icon: Truck, key: 'tracking' },
              { name: 'Analytics', icon: BarChart3, key: 'analytics' },
              { name: 'Settings', icon: Settings, key: 'settings' },
            ].map(item => (
              <button
                key={item.key}
                onClick={() => { setActivePage(item.key); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors ${
                  activePage === item.key ? 'bg-gray-200 font-semibold' : 'text-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">{activePage.charAt(0).toUpperCase() + activePage.slice(1)}</h2>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Hello, {user.name}</span>
            <LogOut className="w-5 h-5 text-gray-700 cursor-pointer" onClick={() => setUser(null)} />
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 flex-1 overflow-y-auto">
          {activePage === 'dashboard' && <DashboardPage shipments={shipments} />}
          {activePage === 'tracking' && <TrackingPage shipments={shipments} setShipments={setShipments} />}
          {activePage === 'analytics' && <AnalyticsPage shipments={shipments} />}
          {activePage === 'settings' && <SettingsPage user={user} />}
        </main>
      </div>
    </div>
  );
}

