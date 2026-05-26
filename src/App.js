import React, { useState, useMemo, useEffect } from 'react';
import './index.css';
import './App.css';
import demandData from './data/demandData';
import DemandGrid from './components/DemandGrid';
import DetailPanel from './components/DetailPanel';
import AddItemModal from './components/AddItemModal';
import FilterBar from './components/FilterBar';
import HomePage from './components/HomePage';

const CATEGORIES = ['Electronics', 'Textiles', 'Chemicals', 'Furniture', 'Pharma'];
const REGIONS = ['North', 'South', 'East', 'West'];
const STATUSES = ['active', 'paused', 'discontinued'];

function loadItems() {
  try {
    const saved = localStorage.getItem('portpulse_items');
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  return demandData;
}

export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'dashboard'
  const [items, setItems] = useState(loadItems);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilters, setStatusFilters] = useState({ active: true, paused: true, discontinued: true });
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  useEffect(() => {
    try { localStorage.setItem('portpulse_items', JSON.stringify(items)); } catch (_) {}
  }, [items]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        setShowAddModal(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filtered = useMemo(() => {
    let result = items.filter(item => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (!statusFilters[item.status]) return false;
      return true;
    });
    if (sortConfig.key !== null) {
      result = [...result].sort((a, b) => {
        const aVal = a.weekly_demand[sortConfig.key];
        const bVal = b.weekly_demand[sortConfig.key];
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      });
    }
    return result;
  }, [items, categoryFilter, statusFilters, sortConfig]);

  const handleSort = (weekIndex) => {
    setSortConfig(prev => ({
      key: weekIndex,
      direction: prev.key === weekIndex && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleAddItem = (newItem) => {
    const id = Math.max(...items.map(i => i.id), 0) + 1;
    setItems(prev => [...prev, { ...newItem, id }]);
    setShowAddModal(false);
  };

  const handleResetFilters = () => {
    setCategoryFilter('All');
    setStatusFilters({ active: true, paused: true, discontinued: true });
    setSortConfig({ key: null, direction: 'asc' });
  };

  if (page === 'home') {
    return <HomePage onEnter={() => setPage('dashboard')} />;
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-left">
          <div className="logo-mark" style={{ cursor: 'pointer' }} onClick={() => setPage('home')} title="Back to Home">PP</div>
          <div>
            <h1 className="app-title">PortPulse</h1>
            <p className="app-subtitle">Weekly Demand Grid</p>
          </div>
        </div>
        <div className="header-right">
          <button className="btn-reset" onClick={() => setPage('home')}>
            ← Home
          </button>
          <button className="btn-reset" onClick={handleResetFilters}>
            ↺ Reset Filters
          </button>
          <button className="btn-add" onClick={() => setShowAddModal(true)}>
            + Add Item
          </button>
        </div>
      </header>

      <FilterBar
        categories={CATEGORIES}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        statusFilters={statusFilters}
        setStatusFilters={setStatusFilters}
      />

      <div className="main-content">
        <div className={`grid-wrapper ${selectedItem ? 'panel-open' : ''}`}>
          <DemandGrid
            items={filtered}
            selectedItem={selectedItem}
            onSelectItem={setSelectedItem}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </div>
        {selectedItem && (
          <DetailPanel
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </div>

      {showAddModal && (
        <AddItemModal
          categories={CATEGORIES}
          regions={REGIONS}
          statuses={STATUSES}
          onAdd={handleAddItem}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
