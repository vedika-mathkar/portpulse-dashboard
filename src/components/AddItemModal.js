import React, { useState } from 'react';

const WEEKS = ['W1','W2','W3','W4','W5','W6','W7','W8'];

const emptyForm = {
  item: '',
  category: 'Electronics',
  region: 'North',
  status: 'active',
  target: '',
  weekly_demand: ['','','','','','','',''],
};

export default function AddItemModal({ categories, regions, statuses, onAdd, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const setField = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const setWeekly = (index, val) => {
    setForm(prev => {
      const wd = [...prev.weekly_demand];
      wd[index] = val;
      return { ...prev, weekly_demand: wd };
    });
    setErrors(prev => ({ ...prev, [`w${index}`]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!form.item.trim()) errs.item = 'Item name is required.';
    const t = parseInt(form.target, 10);
    if (!form.target || isNaN(t) || t <= 0) errs.target = 'Target must be a positive integer.';

    form.weekly_demand.forEach((v, i) => {
      const n = parseInt(v, 10);
      if (v === '' || isNaN(n) || n < 0 || !Number.isInteger(Number(v))) {
        errs[`w${i}`] = 'Must be ≥ 0';
      }
    });

    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd({
      item: form.item.trim(),
      category: form.category,
      region: form.region,
      status: form.status,
      target: parseInt(form.target, 10),
      weekly_demand: form.weekly_demand.map(v => parseInt(v, 10)),
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <span className="modal-title">Add New Item</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body" onKeyDown={handleKeyDown}>
          {/* Item name */}
          <div className="form-field">
            <label className="form-label">Item Name *</label>
            <input
              className={`form-input${errors.item ? ' error' : ''}`}
              placeholder="e.g. Display Panels"
              value={form.item}
              onChange={e => setField('item', e.target.value)}
              autoFocus
            />
            {errors.item && <span className="form-error">{errors.item}</span>}
          </div>

          {/* Category + Region */}
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={e => setField('category', e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Region</label>
              <select className="form-select" value={form.region} onChange={e => setField('region', e.target.value)}>
                {regions.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>

          {/* Status + Target */}
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => setField('status', e.target.value)}>
                {statuses.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Weekly Target *</label>
              <input
                className={`form-input${errors.target ? ' error' : ''}`}
                type="number"
                min="1"
                placeholder="e.g. 140"
                value={form.target}
                onChange={e => setField('target', e.target.value)}
              />
              {errors.target && <span className="form-error">{errors.target}</span>}
            </div>
          </div>

          {/* Weekly demand values */}
          <div>
            <div className="section-divider">Weekly Demand Values (W1 – W8) *</div>
          </div>
          <div className="weekly-inputs">
            {WEEKS.map((w, i) => (
              <div className="form-field" key={w}>
                <label className="form-label">{w}</label>
                <input
                  className={`form-input${errors[`w${i}`] ? ' error' : ''}`}
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.weekly_demand[i]}
                  onChange={e => setWeekly(i, e.target.value)}
                />
                {errors[`w${i}`] && <span className="form-error">{errors[`w${i}`]}</span>}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button className="btn-cancel" onClick={onClose}>Cancel</button>
            <button className="btn-submit" onClick={handleSubmit}>Add Item</button>
          </div>
        </div>
      </div>
    </div>
  );
}
