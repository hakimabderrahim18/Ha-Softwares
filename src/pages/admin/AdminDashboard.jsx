import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  X,
  ShoppingBag,
  FolderGit2,
  Wrench,
  GraduationCap,
  ShoppingCart,
  UserCheck,
  Mail,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const TABS = [
  { key: 'products', label: 'Store Products', icon: ShoppingBag },
  { key: 'projects', label: 'Portfolio', icon: FolderGit2 },
  { key: 'services', label: 'Services', icon: Wrench },
  { key: 'courses', label: 'Courses', icon: GraduationCap },
  { key: 'orders', label: 'Orders', icon: ShoppingCart },
  { key: 'enrollments', label: 'Enrollments', icon: UserCheck },
  { key: 'contacts', label: 'Inquiries', icon: Mail },
];

export default function AdminDashboard() {
  const { refreshCatalog } = useApp();
  const [token, setToken] = useState(() => localStorage.getItem('ha_admin_token') || '');
  const [authed, setAuthed] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('products');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const [stats, setStats] = useState({
    products: 0,
    projects: 0,
    services: 0,
    courses: 0,
    orders: 0,
    enrollments: 0,
    contacts: 0,
  });

  const [data, setData] = useState({
    products: [],
    projects: [],
    services: [],
    courses: [],
    orders: [],
    enrollments: [],
    contacts: [],
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState({});

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const authHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchAllAdminData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [statsRes, prodRes, projRes, servRes, courRes, ordRes, enrRes, conRes] =
        await Promise.all([
          fetch(`${API_BASE}/api/stats`),
          fetch(`${API_BASE}/api/products/all`, { headers }),
          fetch(`${API_BASE}/api/projects`),
          fetch(`${API_BASE}/api/services`),
          fetch(`${API_BASE}/api/courses`),
          fetch(`${API_BASE}/api/orders`, { headers }),
          fetch(`${API_BASE}/api/enrollments`, { headers }),
          fetch(`${API_BASE}/api/contacts`, { headers }),
        ]);

      if (prodRes.status === 401) {
        setAuthed(false);
        localStorage.removeItem('ha_admin_token');
        return;
      }

      const [s, products, projects, services, courses, orders, enrollments, contacts] =
        await Promise.all([
          statsRes.json(),
          prodRes.json(),
          projRes.json(),
          servRes.json(),
          courRes.json(),
          ordRes.json(),
          enrRes.json(),
          conRes.json(),
        ]);

      setStats(s);
      setData({
        products: Array.isArray(products) ? products : [],
        projects: Array.isArray(projects) ? projects : [],
        services: Array.isArray(services) ? services : [],
        courses: Array.isArray(courses) ? courses : [],
        orders: Array.isArray(orders) ? orders : [],
        enrollments: Array.isArray(enrollments) ? enrollments : [],
        contacts: Array.isArray(contacts) ? contacts : [],
      });
    } catch (err) {
      showToast('Failed to load dashboard data: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setCheckingAuth(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/api/admin/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          setAuthed(true);
        } else {
          localStorage.removeItem('ha_admin_token');
          setToken('');
        }
      } catch {
        // ignore
      } finally {
        setCheckingAuth(false);
      }
    };
    verify();
  }, [token]);

  useEffect(() => {
    if (authed) {
      fetchAllAdminData();
    }
  }, [authed, fetchAllAdminData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || 'Invalid password');
        return;
      }
      localStorage.setItem('ha_admin_token', json.token);
      setToken(json.token);
      setAuthed(true);
      setPassword('');
    } catch {
      setLoginError('Cannot reach backend server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ha_admin_token');
    setToken('');
    setAuthed(false);
  };

  const openModal = (item = null) => {
    setEditingItem(item);
    if (activeTab === 'products') {
      setFormState(
        item
          ? {
              ...item,
              tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
              images: Array.isArray(item.images) ? item.images.join(', ') : '',
            }
          : {
              title: '',
              category: 'E-Commerce',
              priceDzd: '',
              priceUsd: '',
              badge: 'Featured',
              image: '/projects/yata.png',
              images: '',
              url: '',
              downloadUrl: '',
              downloadLabel: '',
              tags: 'React, Node.js',
              description: '',
              fullDescription: '',
              active: true,
            }
      );
    } else if (activeTab === 'projects') {
      setFormState(
        item
          ? { ...item, tags: Array.isArray(item.tags) ? item.tags.join(', ') : '' }
          : {
              title: '',
              category: 'E-Commerce',
              image: '/projects/yata.png',
              url: '',
              tags: 'React, TailwindCSS',
              description: '',
            }
      );
    } else if (activeTab === 'services') {
      setFormState(
        item
          ? {
              ...item,
              technologies: Array.isArray(item.technologies) ? item.technologies.join(', ') : '',
            }
          : {
              title: '',
              icon: 'Code2',
              color: 'sky',
              technologies: 'React, Node.js',
              description: '',
            }
      );
    } else if (activeTab === 'courses') {
      setFormState(
        item
          ? {
              ...item,
              technologies: Array.isArray(item.technologies) ? item.technologies.join(', ') : '',
            }
          : {
              title: '',
              duration: '2 months',
              level: 'Intermediate',
              levelColor: 'yellow',
              students: '100+',
              rating: 4.9,
              image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
              technologies: 'JavaScript, React',
              description: '',
            }
      );
    }
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = { ...formState };
    if (typeof payload.tags === 'string') {
      payload.tags = payload.tags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (typeof payload.images === 'string') {
      payload.images = payload.images
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (typeof payload.technologies === 'string') {
      payload.technologies = payload.technologies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (payload.url === '') payload.url = null;
    if (payload.downloadUrl === '') payload.downloadUrl = null;
    if (payload.downloadLabel === '') payload.downloadLabel = null;

    const endpoint = `/api/${activeTab}`;
    const itemId = editingItem?._id || editingItem?.id;
    const url = editingItem ? `${API_BASE}${endpoint}/${itemId}` : `${API_BASE}${endpoint}`;
    const method = editingItem ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Failed to save');
        return;
      }
      setModalOpen(false);
      showToast(editingItem ? 'Updated successfully!' : 'Created successfully!');
      await fetchAllAdminData();
      await refreshCatalog();
    } catch (err) {
      showToast('Error: ' + err.message);
    }
  };

  const handleDelete = async (tab, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/${tab}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        showToast('Deleted successfully');
        await fetchAllAdminData();
        if (['products', 'projects', 'services', 'courses'].includes(tab)) {
          await refreshCatalog();
        }
      }
    } catch (err) {
      showToast('Delete failed: ' + err.message);
    }
  };

  const handleStatusChange = async (tab, id, status) => {
    try {
      const res = await fetch(`${API_BASE}/api/${tab}/${id}`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        showToast('Status updated');
        await fetchAllAdminData();
      }
    } catch (err) {
      showToast('Update failed: ' + err.message);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center text-stone-700 font-semibold">
        Verifying admin session...
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center px-4">
        <div className="bg-white border border-rose-900/15 shadow-xl rounded-3xl p-8 max-w-md w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-800 to-red-950 flex items-center justify-center text-white shadow-md">
              <Lock size={20} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-stone-900">HA Group Admin</h1>
              <p className="text-xs text-stone-500">Sign in to manage products, services, orders & leads</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:border-rose-700"
              />
            </div>
            {loginError && <p className="text-xs text-red-600 font-semibold">{loginError}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-800 via-red-900 to-rose-950 text-white font-bold text-sm shadow-lg cursor-pointer hover:opacity-95 transition"
            >
              Unlock Dashboard
            </button>
          </form>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-rose-800"
          >
            <ArrowLeft size={14} /> Back to Website
          </Link>
        </div>
      </div>
    );
  }

  const isCatalogTab = ['products', 'projects', 'services', 'courses'].includes(activeTab);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-stone-900">
      {/* Top Bar */}
      <header className="bg-white/90 backdrop-blur-md border-b border-rose-950/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-800 to-red-950 text-white font-black text-sm flex items-center justify-center">
              HA
            </div>
            <div>
              <h1 className="font-extrabold text-base text-stone-900 leading-tight">
                HA Platform Control Center
              </h1>
              <p className="text-[11px] text-stone-500">MongoDB Live Management</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAllAdminData}
              className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            <Link
              to="/"
              className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> View Site
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-rose-900/10 hover:bg-rose-900/20 text-rose-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                activeTab === key
                  ? 'bg-gradient-to-br from-rose-800 to-red-950 text-white border-rose-900 shadow-lg'
                  : 'bg-white border-rose-900/15 text-stone-800 hover:border-rose-700/40'
              }`}
            >
              <Icon size={18} className={activeTab === key ? 'text-amber-300 mb-2' : 'text-rose-800 mb-2'} />
              <div className="text-2xl font-black">{stats[key] ?? 0}</div>
              <div className={`text-[11px] font-semibold ${activeTab === key ? 'text-white/80' : 'text-stone-500'}`}>
                {label}
              </div>
            </button>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-stone-900 capitalize">
            Manage {TABS.find((t) => t.key === activeTab)?.label}
          </h2>
          {isCatalogTab && (
            <button
              onClick={() => openModal(null)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-800 to-red-950 text-white text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Plus size={16} /> Add New
            </button>
          )}
        </div>

        {/* Content List */}
        <div className="bg-white border border-rose-900/15 rounded-2xl shadow-sm overflow-hidden">
          {data[activeTab]?.length === 0 ? (
            <div className="p-12 text-center text-stone-500 text-sm">No records found in {activeTab}.</div>
          ) : (
            <div className="divide-y divide-stone-200">
              {data[activeTab].map((item) => (
                <div
                  key={item._id || item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/70 transition"
                >
                  <div className="flex items-start gap-4 min-w-0 flex-1">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-stone-900 text-sm truncate">
                          {item.title || item.productTitle || item.name}
                        </h3>
                        {item.category && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-900/10 text-rose-900">
                            {item.category}
                          </span>
                        )}
                        {item.priceDzd && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-900">
                            {item.priceDzd}
                          </span>
                        )}
                        {item.active === false && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-200 text-stone-600">
                            Hidden
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                        {item.description ||
                          item.message ||
                          (item.email ? `${item.email} ${item.course ? `• ${item.course}` : ''}` : '') ||
                          (item.customerName ? `${item.customerName} (${item.source || 'web'})` : '')}
                      </p>

                      {item.createdAt && (
                        <p className="text-[10px] text-stone-400 mt-1">
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {!isCatalogTab && (
                      <select
                        value={item.status || 'pending'}
                        onChange={(e) => handleStatusChange(activeTab, item._id, e.target.value)}
                        className="text-xs font-bold bg-stone-100 border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 cursor-pointer"
                      >
                        {activeTab === 'orders' && (
                          <>
                            <option value="pending">pending</option>
                            <option value="confirmed">confirmed</option>
                            <option value="delivered">delivered</option>
                            <option value="cancelled">cancelled</option>
                          </>
                        )}
                        {activeTab === 'enrollments' && (
                          <>
                            <option value="pending">pending</option>
                            <option value="confirmed">confirmed</option>
                            <option value="completed">completed</option>
                          </>
                        )}
                        {activeTab === 'contacts' && (
                          <>
                            <option value="new">new</option>
                            <option value="reviewed">reviewed</option>
                            <option value="replied">replied</option>
                          </>
                        )}
                      </select>
                    )}

                    {isCatalogTab && (
                      <button
                        onClick={() => openModal(item)}
                        className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(activeTab, item._id || item.id)}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center cursor-pointer"
            >
              <X size={16} />
            </button>

            <h3 className="text-lg font-extrabold text-stone-900 mb-4">
              {editingItem ? 'Edit' : 'Create'} {activeTab.slice(0, -1)}
            </h3>

            <form onSubmit={handleSave} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formState.title || ''}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="w-full border border-stone-300 rounded-xl px-3 py-2"
                />
              </div>

              {activeTab === 'products' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Category</label>
                      <input
                        type="text"
                        required
                        value={formState.category || ''}
                        onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Badge</label>
                      <input
                        type="text"
                        value={formState.badge || ''}
                        onChange={(e) => setFormState({ ...formState, badge: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Price DZD</label>
                      <input
                        type="text"
                        required
                        value={formState.priceDzd || ''}
                        onChange={(e) => setFormState({ ...formState, priceDzd: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Price USD</label>
                      <input
                        type="text"
                        required
                        value={formState.priceUsd || ''}
                        onChange={(e) => setFormState({ ...formState, priceUsd: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Live Demo URL</label>
                      <input
                        type="text"
                        value={formState.url || ''}
                        onChange={(e) => setFormState({ ...formState, url: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-600 mb-1">Download URL (.exe)</label>
                      <input
                        type="text"
                        value={formState.downloadUrl || ''}
                        onChange={(e) => setFormState({ ...formState, downloadUrl: e.target.value })}
                        className="w-full border border-stone-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Download Button Label</label>
                    <input
                      type="text"
                      value={formState.downloadLabel || ''}
                      onChange={(e) => setFormState({ ...formState, downloadLabel: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={formState.active !== false}
                      onChange={(e) => setFormState({ ...formState, active: e.target.checked })}
                    />
                    Visible in Store (Active)
                  </label>
                </>
              )}

              {activeTab === 'projects' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Category</label>
                    <input
                      type="text"
                      required
                      value={formState.category || ''}
                      onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Project URL</label>
                    <input
                      type="text"
                      value={formState.url || ''}
                      onChange={(e) => setFormState({ ...formState, url: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Lucide Icon Name</label>
                    <input
                      type="text"
                      required
                      value={formState.icon || ''}
                      onChange={(e) => setFormState({ ...formState, icon: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Color (sky, indigo, cyan, teal)</label>
                    <input
                      type="text"
                      value={formState.color || ''}
                      onChange={(e) => setFormState({ ...formState, color: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'courses' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Duration</label>
                    <input
                      type="text"
                      required
                      value={formState.duration || ''}
                      onChange={(e) => setFormState({ ...formState, duration: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Level</label>
                    <input
                      type="text"
                      required
                      value={formState.level || ''}
                      onChange={(e) => setFormState({ ...formState, level: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1">Students</label>
                    <input
                      type="text"
                      value={formState.students || ''}
                      onChange={(e) => setFormState({ ...formState, students: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>
              )}

              {activeTab !== 'services' && (
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">Image URL</label>
                  <input
                    type="text"
                    required={activeTab !== 'courses'}
                    value={formState.image || ''}
                    onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl px-3 py-2"
                  />
                </div>
              )}

              {(activeTab === 'products' || activeTab === 'projects') && (
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formState.tags || ''}
                    onChange={(e) => setFormState({ ...formState, tags: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl px-3 py-2"
                  />
                </div>
              )}

              {(activeTab === 'services' || activeTab === 'courses') && (
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">Technologies (comma separated)</label>
                  <input
                    type="text"
                    value={formState.technologies || ''}
                    onChange={(e) => setFormState({ ...formState, technologies: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl px-3 py-2"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={formState.description || ''}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full border border-stone-300 rounded-xl px-3 py-2"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-800 to-red-950 text-white text-xs font-bold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
