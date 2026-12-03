import { useCallback, useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { LogOut, Trash2, X, Search } from 'lucide-react';
const STATUSES = ['new', 'contacted', 'quoted', 'closed'];
export default function Admin() {
  const [token, setToken] = useState(sessionStorage.getItem('svl_token') || '');
  const [cred, setCred] = useState({ username: '', password: '' }), [loginErr, setLoginErr] = useState('');
  const [rows, setRows] = useState([]), [q, setQ] = useState(''), [from, setFrom] = useState(''), [to, setTo] = useState(''), [sel, setSel] = useState(null), [err, setErr] = useState('');
  const logout = useCallback(() => { sessionStorage.removeItem('svl_token'); setToken(''); }, []);
  const api = useCallback(async (url, opt = {}) => {
    const r = await fetch(url, { ...opt, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } });
    if (r.status === 401) { logout(); throw new Error('Session expired'); }
    const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Error'); return j;
  }, [token, logout]);
  const load = useCallback(() => { const p = new URLSearchParams({ ...(q && { q }), ...(from && { from }), ...(to && { to }) }); api(`/api/enquiries?${p}`).then((d) => { setRows(d); setErr(''); }).catch((e) => setErr(e.message)); }, [api, q, from, to]);
  useEffect(() => { if (token) load(); }, [token, load]);
  async function login(e) {
    e.preventDefault(); setLoginErr('');
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cred) });
    const j = await r.json(); if (!r.ok) return setLoginErr(j.error || 'Login failed');
    sessionStorage.setItem('svl_token', j.token); setToken(j.token);
  }
  async function setStatus(id, status) { try { await api(`/api/enquiries/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }); setSel((s) => s && { ...s, status }); load(); } catch (e) { setErr(e.message); } }
  async function del(id) { if (!window.confirm('Delete this enquiry permanently?')) return; try { await api(`/api/enquiries/${id}`, { method: 'DELETE' }); setSel(null); load(); } catch (e) { setErr(e.message); } }
  if (!token) return (
    <div className="flex min-h-screen items-center justify-center bg-navy p-4">
      <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-2xl">
        <h1 className="text-2xl font-bold">Admin Login</h1>
        <input className="input" placeholder="Username" autoComplete="username" value={cred.username} onChange={(e) => setCred({ ...cred, username: e.target.value })} />
        <input className="input" type="password" placeholder="Password" autoComplete="current-password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} />
        {loginErr && <p className="text-sm text-red-600">{loginErr}</p>}
        <button className="btn btn-gold w-full">Sign in</button><Link to="/" className="block text-center text-sm text-navy hover:text-gold">← Back to website</Link>
      </form></div>);
  return (
    <div className="min-h-screen bg-steel">
      <header className="flex items-center justify-between bg-navy px-6 py-4 text-white"><h1 className="font-display text-xl font-bold !text-white">Enquiries <span className="text-gold">({rows.length})</span></h1><button onClick={logout} className="flex items-center gap-2 hover:text-gold"><LogOut size={18} />Logout</button></header>
      <div className="mx-auto max-w-7xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap gap-3">
          <div className="relative min-w-[220px] flex-1"><Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><input className="input !pl-9" placeholder="Search name, email, phone, product…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <input type="date" className="input !w-auto" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" /><input type="date" className="input !w-auto" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" />
        </div>
        {err && <p className="mb-3 text-red-600">{err}</p>}
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left text-sm"><thead className="bg-navy text-white"><tr>{['Date', 'Name', 'Product', 'Phone', 'Status', ''].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r.id} className="border-t hover:bg-navy-50"><td className="px-4 py-3">{r.created_at?.slice(0, 10)}</td><td className="px-4 py-3 font-medium">{r.name}</td><td className="px-4 py-3">{r.product}</td><td className="px-4 py-3">{r.phone}</td><td className="px-4 py-3 capitalize">{r.status}</td>
              <td className="px-4 py-3"><button onClick={() => setSel(r)} className="font-semibold text-navy hover:text-gold">View</button></td></tr>)}
              {!rows.length && <tr><td colSpan="6" className="px-4 py-10 text-center text-slate-500">No enquiries found</td></tr>}</tbody></table>
        </div>
      </div>
      {sel && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true"><div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
        <div className="flex justify-between"><h2 className="text-xl font-bold">Enquiry #{sel.id}</h2><button onClick={() => setSel(null)} aria-label="Close"><X /></button></div>
        <dl className="mt-4 space-y-2 text-sm">{[['Name', sel.name], ['Email', sel.email], ['Phone', sel.phone], ['Company', sel.company], ['Product', sel.product], ['Quantity', sel.quantity], ['Message', sel.message], ['Received', sel.created_at]].map(([k, v]) => <div key={k}><dt className="font-semibold text-navy">{k}</dt><dd className="whitespace-pre-wrap break-words">{v || '—'}</dd></div>)}</dl>
        <label className="mt-4 block text-sm font-semibold text-navy">Status<select className="input mt-1 capitalize" value={sel.status} onChange={(e) => setStatus(sel.id, e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <button onClick={() => del(sel.id)} className="mt-5 flex items-center gap-2 text-red-600 hover:underline"><Trash2 size={16} />Delete enquiry</button></div></div>}
    </div>);
}
