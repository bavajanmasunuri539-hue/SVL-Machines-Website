import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Send, User, Mail, Phone, Building2, Package, MessageSquare } from 'lucide-react';

const empty = {
  name: '',
  email: '',
  phone: '',
  company: '',
  product: '',
  quantity: '',
  message: ''
};

const rules = {
  name: v => v.trim().length < 2 && 'Please enter your full name.',
  email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && 'Please enter a valid email.',
  phone: v => !/^[+\d][\d\s()-]{6,19}$/.test(v.trim()) && 'Please enter a valid phone number.',
  product: v => v.trim().length < 2 && 'Please tell us which machine you need.'
};

const categories = [
  'Agricultural Machinery',
  'Construction & Mining Equipment',
  'Industrial Machinery',
  'Medical & Cleaning Equipment',
  'Food & Packaging Machinery',
  'Printing Machinery',
  'Recycling Machinery',
  'Automobile & Commercial Vehicles',
  'Power Tools',
  'Accessories & Attachments',
  'Components & Spare Parts',
  'Other Machinery'
];

export default function QuoteForm() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');
  const [serverErr, setServerErr] = useState('');

  useEffect(() => {
    const handler = e => {
      setF(old => ({ ...old, product: e.detail }));
      setErr(old => ({ ...old, product: '' }));
    };
    window.addEventListener('prefill', handler);
    return () => window.removeEventListener('prefill', handler);
  }, []);

  function update(key, value) {
    setF(old => ({ ...old, [key]: value }));
    setErr(old => ({ ...old, [key]: '' }));
  }

  async function submit(e) {
    e.preventDefault();
    setServerErr('');

    const errors = {};
    Object.keys(rules).forEach(key => {
      const result = rules[key](f[key]);
      if (result) errors[key] = result;
    });

    setErr(errors);
    if (Object.keys(errors).length) return;

    setState('sending');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f)
      });

      const result = await response.json();

      if (!response.ok) {
        setErr(result.fields || {});
        throw new Error(result.error || 'Submission failed');
      }

      setState('done');
      setF(empty);
      setErr({});
    } catch {
      setServerErr('We could not send your enquiry. Please try again or contact us by phone.');
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-2xl bg-white p-10 text-center shadow-2xl">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h3 className="mt-5 text-2xl font-extrabold text-navy">Thank You!</h3>
        <p className="mt-3 text-slate-600">
          Your machinery enquiry has been received. Our team will contact you shortly.
        </p>
        <button
          type="button"
          className="btn btn-gold mt-7"
          onClick={() => setState('idle')}
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const fields = [
    { key: 'name', label: 'Full Name', icon: User, type: 'text', required: true },
    { key: 'email', label: 'Email Address', icon: Mail, type: 'email', required: true },
    { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel', required: true },
    { key: 'company', label: 'Company Name', icon: Building2, type: 'text' },
    { key: 'product', label: 'Machine Required', icon: Package, type: 'text', required: true },
    { key: 'quantity', label: 'Required Quantity', icon: Package, type: 'text' }
  ];

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-10"
    >
      <div className="mb-8 border-b border-slate-100 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd892e]">
          Machinery Enquiry
        </p>
        <h3 className="mt-2 text-2xl font-extrabold text-navy">
          Tell Us What You Need
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Share your requirements and we'll help coordinate the next steps.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map(({ key, label, icon: Icon, type, required }) => (
          <div key={key}>
            <label htmlFor={key} className="mb-2 block text-sm font-bold text-navy">
              {label} {required && <span className="text-red-500">*</span>}
            </label>

            <div className="relative">
              <Icon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                id={key}
                type={type}
                value={f[key]}
                onChange={e => update(key, e.target.value)}
                required={required}
                maxLength={key === 'message' ? 2000 : 150}
                aria-invalid={!!err[key]}
                aria-describedby={err[key] ? `${key}-error` : undefined}
                list={key === 'product' ? 'machinery-categories' : undefined}
                placeholder={
                  key === 'product' ? 'Select or enter machinery' :
                  key === 'quantity' ? 'e.g. 2 units' :
                  `Enter your ${label.toLowerCase()}`
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-navy outline-none transition placeholder:text-slate-400 focus:border-[#bd892e] focus:bg-white focus:ring-2 focus:ring-[#bd892e]/20"
              />
              {key === 'product' && (
                <datalist id="machinery-categories">
                  {categories.map(category => <option key={category} value={category} />)}
                </datalist>
              )}
            </div>

            {err[key] && (
              <p id={`${key}-error`} className="mt-2 text-xs text-red-600">
                {err[key]}
              </p>
            )}
          </div>
        ))}

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-bold text-navy">
            Tell Us More About Your Requirement
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
            <textarea
              id="message"
              rows={5}
              maxLength={2000}
              value={f.message}
              onChange={e => update('message', e.target.value)}
              placeholder="Describe specifications, preferred brand, budget or delivery requirements..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm text-navy outline-none transition placeholder:text-slate-400 focus:border-[#bd892e] focus:bg-white focus:ring-2 focus:ring-[#bd892e]/20"
            />
          </div>
        </div>
      </div>

      {serverErr && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {serverErr}
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'sending'}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#eeb84e] px-6 py-4 font-extrabold text-[#071426] shadow-lg transition hover:bg-[#f7ca72] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === 'sending'
          ? <><Loader2 className="animate-spin" size={20} /> Sending Enquiry...</>
          : <><Send size={19} /> Submit Machinery Enquiry</>}
      </button>

      <p className="mt-4 text-center text-xs text-slate-400">
        Your enquiry details are submitted securely to SVL Machines.
      </p>
    </form>
  );
}
