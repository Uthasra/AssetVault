import { useEffect, useState } from 'react';

/**
 * The frontend mirrors the same ideas in a React way:
 *  - Small components, each with ONE job (SRP): AddAssetForm, AssetTable.
 *  - App COMPOSES them instead of inheriting (React favours composition over
 *    class inheritance — the OOP "prefer composition" lesson, in practice).
 *  - Each component's props are a narrow contract (an ISP-flavoured idea).
 */

const money = (n) =>
  n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

// Extra field needed per asset type — keeps the form data-driven.
const EXTRA_FIELDS = {
  real_estate: [
    { key: 'squareMeters', label: 'Square meters', type: 'number' },
    { key: 'address', label: 'Address', type: 'text' },
  ],
  vehicle: [{ key: 'mileageKm', label: 'Mileage (km)', type: 'number' }],
  equipment: [{ key: 'warrantyMonths', label: 'Warranty (months)', type: 'number' }],
};

function AddAssetForm({ onAdded }) {
  const [type, setType] = useState('real_estate');
  const [form, setForm] = useState({});
  const [error, setError] = useState('');

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async () => {
    setError('');
    const payload = {
      type,
      name: form.name,
      purchaseValue: Number(form.purchaseValue),
      purchaseDate: form.purchaseDate,
    };
    for (const field of EXTRA_FIELDS[type]) {
      payload[field.key] = field.type === 'number' ? Number(form[field.key]) : form[field.key];
    }
    const res = await fetch('/api/assets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const body = await res.json();
      setError(body.error || 'Could not register asset.');
      return;
    }
    setForm({});
    onAdded();
  };

  return (
    <section className="panel">
      <h2>Register an asset</h2>
      <div className="grid">
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="real_estate">Real Estate</option>
            <option value="vehicle">Vehicle</option>
            <option value="equipment">Equipment</option>
          </select>
        </label>
        <label>
          Name
          <input value={form.name || ''} onChange={(e) => set('name', e.target.value)} />
        </label>
        <label>
          Purchase value
          <input
            type="number"
            value={form.purchaseValue || ''}
            onChange={(e) => set('purchaseValue', e.target.value)}
          />
        </label>
        <label>
          Purchase date
          <input
            type="date"
            value={form.purchaseDate || ''}
            onChange={(e) => set('purchaseDate', e.target.value)}
          />
        </label>
        {EXTRA_FIELDS[type].map((field) => (
          <label key={field.key}>
            {field.label}
            <input
              type={field.type}
              value={form[field.key] || ''}
              onChange={(e) => set(field.key, e.target.value)}
            />
          </label>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
      <button className="primary" onClick={submit}>
        Add to register
      </button>
    </section>
  );
}

function AssetTable({ assets }) {
  if (assets.length === 0) {
    return <p className="empty">No assets yet. Register one above to see it here.</p>;
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th className="num">Purchase</th>
          <th className="num">Current value</th>
          <th className="num">Age (yrs)</th>
          <th className="num">Annual upkeep</th>
        </tr>
      </thead>
      <tbody>
        {assets.map((a) => (
          <tr key={a.id}>
            <td>{a.name}</td>
            <td><span className="tag">{a.category}</span></td>
            <td className="num">{money(a.purchaseValue)}</td>
            <td className="num strong">{money(a.currentValue)}</td>
            <td className="num">{a.ageYears}</td>
            <td className="num">{money(a.annualMaintenance)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function App() {
  const [assets, setAssets] = useState([]);

  const load = async () => {
    const res = await fetch('/api/assets');
    setAssets(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <main>
      <header>
        <h1>AssetVault</h1>
        <p>A property &amp; asset register — OOP and SOLID, made tangible.</p>
      </header>
      <AddAssetForm onAdded={load} />
      <section className="panel">
        <h2>Register</h2>
        <AssetTable assets={assets} />
      </section>
    </main>
  );
}
