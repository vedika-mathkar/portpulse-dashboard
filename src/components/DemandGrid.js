import React from 'react';

function getCellClass(value, target) {
  if (value === 0) return 'demand-red';
  const pct = value / target;
  if (pct >= 0.9) return 'demand-green';
  if (pct >= 0.5) return 'demand-amber';
  return 'demand-red';
}

function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status}`}>{status}</span>
  );
}

const WEEKS = ['W1','W2','W3','W4','W5','W6','W7','W8'];

export default function DemandGrid({ items, selectedItem, onSelectItem, sortConfig, onSort }) {
  // Summary row: column totals for filtered items
  const weekTotals = WEEKS.map((_, wi) =>
    items.reduce((sum, item) => sum + (item.weekly_demand[wi] || 0), 0)
  );
  const grandTotal = weekTotals.reduce((a, b) => a + b, 0);

  return (
    <div className="grid-table-wrap">
      <table className="grid-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Region</th>
            <th>Status</th>
            {WEEKS.map((w, i) => (
              <th
                key={w}
                className={`week-header${sortConfig.key === i ? ' sorted' : ''}`}
                onClick={() => onSort(i)}
              >
                {w}
                {sortConfig.key === i && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '▲' : '▼'}
                  </span>
                )}
              </th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={13} style={{ textAlign: 'center', color: 'var(--text3)', padding: '40px' }}>
                No items match the current filters.
              </td>
            </tr>
          )}
          {items.map(item => {
            const total = item.weekly_demand.reduce((a, b) => a + b, 0);
            const isSelected = selectedItem?.id === item.id;
            return (
              <tr
                key={item.id}
                className={isSelected ? 'selected' : ''}
                onClick={() => onSelectItem(item)}
              >
                <td><span className="item-name">{item.item}</span></td>
                <td><span className="cat-text">{item.category}</span></td>
                <td><span className="region-text">{item.region}</span></td>
                <td><StatusBadge status={item.status} /></td>
                {item.weekly_demand.map((val, i) => (
                  <td key={i} style={{ textAlign: 'right' }}>
                    <span className={`demand-cell ${getCellClass(val, item.target)}`}>
                      {val}
                    </span>
                  </td>
                ))}
                <td><span className="total-cell">{total}</span></td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="summary-row">
            <td colSpan={4}><span className="summary-label">Totals (filtered)</span></td>
            {weekTotals.map((t, i) => (
              <td key={i} style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{t}</td>
            ))}
            <td><span className="summary-total">{grandTotal}</span></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
