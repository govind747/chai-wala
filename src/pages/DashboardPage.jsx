import React, { useEffect, useState } from "react";
import { NavLink, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../lib/api";
import { User, Package, Receipt, RotateCcw, LifeBuoy } from "lucide-react";
import { toast } from "sonner";

const Sidebar = () => {
  const links = [
    { to: "profile", label: "Profile", icon: User },
    { to: "orders", label: "Orders", icon: Package },
    { to: "transactions", label: "Transactions", icon: Receipt },
    { to: "returns", label: "Cancel / Returns", icon: RotateCcw },
    { to: "support", label: "Support", icon: LifeBuoy },
  ];
  return (
    <aside className="cw-card p-4 h-fit sticky top-28" data-testid="dashboard-sidebar">
      {links.map(l => (
        <NavLink key={l.to} to={l.to}
          className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold ${isActive ? 'bg-[#1A3626] text-white' : 'text-[#1A3626] hover:bg-[#FCFAF5]'}`}
          data-testid={`sidebar-${l.to}`}>
          <l.icon size={16}/> {l.label}
        </NavLink>
      ))}
    </aside>
  );
};

const Profile = () => {
  const { user, checkAuth } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  useEffect(() => { if (user) setForm({ name: user.name, phone: user.phone || "", address: user.address || "" }); }, [user]);
  const save = async () => {
    await api.put("/auth/profile", form);
    toast.success("Profile updated");
    checkAuth();
  };
  return (
    <div className="cw-card p-8" data-testid="profile-section">
      <h2 className="font-serif text-3xl text-[#1A3626]">Profile</h2>
      <div className="mt-6 grid gap-4">
        <div><label className="cw-overline">Email</label><div className="mt-1 p-3 rounded-xl bg-[#FCFAF5] border border-[#E5E0D8]">{user?.email}</div></div>
        <div><label className="cw-overline">Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="mt-1 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="profile-name"/></div>
        <div><label className="cw-overline">Phone</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="mt-1 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="profile-phone"/></div>
        <div><label className="cw-overline">Address</label><textarea value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows={3} className="mt-1 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="profile-address"/></div>
      </div>
      <button onClick={save} className="cw-btn-primary mt-6" data-testid="profile-save">Save changes</button>
    </div>
  );
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [reason, setReason] = useState("");
  const [activeOrder, setActiveOrder] = useState(null);
  const [actionType, setActionType] = useState("cancel");
  const refresh = () => api.get("/orders").then(r => setOrders(r.data.items));
  useEffect(() => { refresh(); }, []);
  const submitReturn = async () => {
    if (!reason.trim()) return;
    await api.post("/orders/return", { order_id: activeOrder, reason, action: actionType });
    toast.success(`${actionType === 'cancel' ? 'Cancellation' : 'Return'} requested`);
    setActiveOrder(null); setReason(""); refresh();
  };
  return (
    <div className="cw-card p-8" data-testid="orders-section">
      <h2 className="font-serif text-3xl text-[#1A3626]">Your orders</h2>
      <div className="mt-6 space-y-4">
        {orders.length === 0 && <p className="text-[#57534E]">No orders yet.</p>}
        {orders.map(o => (
          <div key={o.order_id} className="border border-[#E5E0D8] rounded-xl p-4" data-testid={`order-${o.order_id}`}>
            <div className="flex justify-between flex-wrap gap-2">
              <div>
                <div className="font-mono text-xs text-[#57534E]">{o.order_id}</div>
                <div className="font-serif text-xl text-[#1A3626]">₹{o.total_inr?.toFixed(0)} · {o.items.length} items</div>
                <div className="text-xs cw-overline mt-1">{o.status}</div>
              </div>
              <div className="flex gap-2">
                {(o.status === 'paid' || o.status === 'pending_payment') && (
                  <>
                    <button onClick={() => { setActiveOrder(o.order_id); setActionType("cancel"); }} className="cw-btn-outline text-sm py-1 px-3" data-testid={`cancel-${o.order_id}`}>Cancel</button>
                    <button onClick={() => { setActiveOrder(o.order_id); setActionType("return"); }} className="cw-btn-outline text-sm py-1 px-3" data-testid={`return-${o.order_id}`}>Return</button>
                  </>
                )}
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-auto">
              {o.items.map((it, i) => <img key={i} src={it.image} className="w-14 h-14 rounded-lg object-cover" alt={it.name}/>)}
            </div>
          </div>
        ))}
      </div>
      {activeOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="cw-card p-6 max-w-md w-full">
            <h3 className="font-serif text-2xl">{actionType === 'cancel' ? 'Cancel order' : 'Return order'}</h3>
            <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason…" rows={4} className="mt-4 w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="return-reason"/>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setActiveOrder(null)} className="cw-btn-outline">Close</button>
              <button onClick={submitReturn} className="cw-btn-primary" data-testid="return-submit">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Transactions = () => {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get("/transactions").then(r => setItems(r.data.items)); }, []);
  return (
    <div className="cw-card p-8" data-testid="tx-section">
      <h2 className="font-serif text-3xl text-[#1A3626]">Transactions</h2>
      <div className="mt-6 overflow-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left cw-overline border-b border-[#E5E0D8]"><th className="py-2">Txn</th><th>Order</th><th>Method</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {items.map(t => (
              <tr key={t.txn_id} className="border-b border-[#E5E0D8]">
                <td className="py-3 font-mono text-xs">{t.txn_id}</td>
                <td className="font-mono text-xs">{t.order_id}</td>
                <td className="uppercase">{t.method}</td>
                <td>₹{t.amount_inr?.toFixed(0)}</td>
                <td className="uppercase text-[#1A3626]">{t.status}</td>
                <td>{new Date(t.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-[#57534E]">No transactions yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Returns = () => {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get("/returns").then(r => setItems(r.data.items)); }, []);
  return (
    <div className="cw-card p-8" data-testid="returns-section">
      <h2 className="font-serif text-3xl text-[#1A3626]">Cancel / Returns</h2>
      <div className="mt-6 space-y-3">
        {items.length === 0 && <p className="text-[#57534E]">No requests yet.</p>}
        {items.map(r => (
          <div key={r.return_id} className="border border-[#E5E0D8] rounded-xl p-4 text-sm">
            <div className="flex justify-between">
              <span className="font-mono text-xs">{r.return_id}</span>
              <span className="cw-overline">{r.action} · {r.status}</span>
            </div>
            <div className="text-[#57534E] mt-1">Order: {r.order_id}</div>
            <div className="mt-2">{r.reason}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Support = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ subject: "", message: "", order_id: "" });
  const refresh = () => api.get("/support/tickets").then(r => setItems(r.data.items));
  useEffect(() => { refresh(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    await api.post("/support/tickets", form);
    toast.success("Ticket submitted");
    setForm({ subject: "", message: "", order_id: "" });
    refresh();
  };
  return (
    <div className="cw-card p-8" data-testid="support-section">
      <h2 className="font-serif text-3xl text-[#1A3626]">Support tickets</h2>
      <form onSubmit={submit} className="mt-6 grid gap-3">
        <input required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="Subject" className="p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="ticket-subject"/>
        <input value={form.order_id} onChange={e => setForm({...form, order_id: e.target.value})} placeholder="Order ID (optional)" className="p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="ticket-order"/>
        <textarea required value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help?" rows={4} className="p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="ticket-message"/>
        <button type="submit" className="cw-btn-primary self-start" data-testid="ticket-submit">Submit ticket</button>
      </form>
      <div className="mt-8 space-y-3">
        {items.map(t => (
          <div key={t.ticket_id} className="border border-[#E5E0D8] rounded-xl p-4 text-sm">
            <div className="flex justify-between">
              <span className="font-serif text-lg text-[#1A3626]">{t.subject}</span>
              <span className="cw-overline">{t.status}</span>
            </div>
            <p className="mt-1 text-[#57534E]">{t.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  useEffect(() => { if (!loading && !user) navigate("/login"); }, [loading, user, navigate]);
  if (loading || !user) return <div className="min-h-screen"><Header/><div className="p-12">Loading…</div></div>;

  return (
    <div data-testid="dashboard-page">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="cw-overline">Welcome</div>
        <h1 className="font-serif text-5xl text-[#1A3626] mt-2">{user.name?.split(" ")[0]}'s desk</h1>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          <Sidebar />
          <div>
            <Routes>
              <Route index element={<Navigate to="profile" replace/>}/>
              <Route path="profile" element={<Profile/>}/>
              <Route path="orders" element={<Orders/>}/>
              <Route path="transactions" element={<Transactions/>}/>
              <Route path="returns" element={<Returns/>}/>
              <Route path="support" element={<Support/>}/>
            </Routes>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default DashboardPage;
