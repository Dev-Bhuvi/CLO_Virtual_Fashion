import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllContents } from './features/contentSlice';
import FilterPanel from './components/FilterPanel';
import ContentGrid from './components/ContentGrid';
import qs from 'query-string';
import conlogo from '../src/conlogo.png';

const PAGE_SIZE = 16; // how many items to load per batch

function App() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.content);

  // local UI state for filters and search, mirrored to URL for persistence
  const [filters, setFilters] = useState({ paid: false, free: false, viewOnly: false });
  const [keyword, setKeyword] = useState('');
  const [priceRange, setPriceRange] = useState([0, 999]);

  // pagination slice for infinite scroll
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // initialize state from URL query on mount
  useEffect(() => {
    const parsed = qs.parse(window.location.search, { parseBooleans: true });
    setFilters({
      paid: parsed.paid === true || parsed.paid === 'true',
      free: parsed.free === true || parsed.free === 'true',
      viewOnly: parsed.viewOnly === true || parsed.viewOnly === 'true',
    });
    setKeyword(parsed.q || '');
  }, []);

  // push state to URL whenever filters/keyword change
  useEffect(() => {
    const q = qs.stringify({ paid: filters.paid || undefined, free: filters.free || undefined, viewOnly: filters.viewOnly || undefined, q: keyword || undefined }, { skipNull: true, skipEmptyString: true });
    const newUrl = window.location.pathname + (q ? `?${q}` : '');
    window.history.replaceState({}, '', newUrl);
  }, [filters, keyword]);

  useEffect(() => { dispatch(fetchAllContents()); }, [dispatch]);

  // filter logic
  const filtered = useMemo(() => {
    if (!items || items.length === 0) return [];

    // Pricing option filter
    
    const opts = [];
    if (filters.paid) opts.push('Paid');
    if (filters.free) opts.push('Free');
    if (filters.viewOnly) opts.push('View Only');

    let result = items;

    if (opts.length > 0) {
      result = result.filter((it) => {
        if (it.pricingOption === 0 && opts.includes("Paid")) return true;
        if (it.pricingOption === 1 && opts.includes("Free")) return true;
        if (it.pricingOption === 2 && opts.includes("View Only")) return true;
        return false;
      });
    }

    
    if (priceRange) {
      result = result.filter(
        (it) => it.price >= priceRange[0] && it.price <= priceRange[1]
      );
    }
    

    // keyword search in user or title
    const q = keyword.trim().toLowerCase();
    if (q) {
      result = result.filter(it => {
        const user = (it.userName || it.username || it.creator || '').toString().toLowerCase();
        const title = (it.title || it.name || '').toString().toLowerCase();
        return user.includes(q) || title.includes(q);
      });
    }


    return result;
  }, [items, filters, keyword, priceRange]);

  // increment visible items for infinite scroll
  const loadMore = useCallback(() => {
    setVisibleCount((c) => Math.min(filtered.length, c + PAGE_SIZE));
  }, [filtered.length]);

  // reset visible when filters change
  useEffect(() => { setVisibleCount(PAGE_SIZE); }, [filters, keyword]);

  return (
    <div className="app-root">
      <header className="header">
        <img src={conlogo} alt="store logo" />
      </header>
      <main className="main">
        <FilterPanel
        filters={filters}
        setFilters={setFilters}
        keyword={keyword}
        setKeyword={setKeyword}
        priceRange={priceRange}           
        setPriceRange={setPriceRange}  
        onReset={() => {
        setFilters({ paid: false, free: false, viewOnly: false });
        setKeyword('');
        setPriceRange([0, 1000]);      
        }}
       />
        <section className="content-area">
          {status === 'loading' && <div>Loading data...</div>}
          {status === 'failed' && <div>Error: {error}</div>}

          <ContentGrid items={filtered.slice(0, visibleCount)} hasMore={visibleCount < filtered.length} loadMore={loadMore} />

          <div style={{marginTop:12}}>Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} items</div>
        </section>
      </main>
    </div>
  );
}

function itersMatch(value, check) {
  if (!value) return false;
  const v = value.toString().toLowerCase();
  return v.includes(check.toLowerCase());
}

export default App;