import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Search } from 'lucide-react';

interface CatalogItem {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface StudioCatalogProps<Item extends CatalogItem> {
  items: readonly Item[];
  renderDetail: (item: Item) => ReactNode;
}

const resultsPerPage = 9;

export function StudioCatalog<Item extends CatalogItem>({ items, renderDetail }: StudioCatalogProps<Item>) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selection, setSelection] = useState('');
  const [page, setPage] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  const keywords = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const categories = [...new Set(items.map((item) => item.category))].sort();
  const matches = items.filter((item) => {
    const searchable = `${item.name} ${item.id} ${item.category} ${item.description}`.toLowerCase();
    return (category === 'all' || item.category === category) && keywords.every((word) => searchable.includes(word));
  });
  const pageItems = matches.slice(page * resultsPerPage, (page + 1) * resultsPerPage);
  const current = pageItems.find((item) => item.id === selection) ?? pageItems[0];
  const totalPages = Math.ceil(matches.length / resultsPerPage);

  function selectItem(id: string) {
    setSelection(id);
    if (window.matchMedia('(max-width: 46rem)').matches) {
      detail.current?.focus({ preventScroll: true });
      detail.current?.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <div className="ds-catalog">
      <div className="ds-catalog-filters">
        <label className="ds-catalog-search">
          <span className="sr-only">Search components</span>
          <Search size={19} aria-hidden="true" />
          <input type="search" placeholder="Search components" value={query} onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }} />
        </label>
        <label className="ds-catalog-filter">
          <span className="sr-only">Component category</span>
          <select value={category} onChange={(event) => {
            setCategory(event.target.value);
            setPage(0);
          }}>
            <option value="all">All categories</option>
            {categories.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <p className="ds-catalog-count" role="status">{matches.length} {matches.length === 1 ? 'result' : 'results'}</p>
      </div>
      {current ? (
        <div className="ds-catalog-grid">
          <div className="ds-catalog-index">
            <ul aria-label="Components" role="list">
              {pageItems.map((item) => (
                <li key={item.id}>
                  <button type="button" aria-pressed={current.id === item.id} onClick={() => selectItem(item.id)}>
                    <span><strong>{item.name}</strong><small>{item.category}</small></span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            {totalPages > 1 && (
              <div className="ds-catalog-pages" aria-label="Component pages">
                <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} aria-label="Previous results page"><ArrowLeft size={17} aria-hidden="true" /></button>
                <span>Page {page + 1} of {totalPages}</span>
                <button type="button" disabled={page === totalPages - 1} onClick={() => setPage(page + 1)} aria-label="Next results page"><ArrowRight size={17} aria-hidden="true" /></button>
              </div>
            )}
          </div>
          <div className="ds-catalog-detail" ref={detail} tabIndex={-1} aria-label="Component details">
            {renderDetail(current)}
          </div>
        </div>
      ) : (
        <div className="ds-catalog-empty">
          <p>No components match your filters.</p>
          <button className="ds-text-link" type="button" onClick={() => {
            setQuery('');
            setCategory('all');
            setPage(0);
          }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
