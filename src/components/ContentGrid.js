import React, { useRef, useEffect } from 'react';
import ContentCard from './ContentCard';

export default function ContentGrid({ items, hasMore, loadMore }) {
  const sentinelRef = useRef();

  useEffect(() => {
    if (!hasMore) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    }, { rootMargin: '200px' });
    if (sentinelRef.current) obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [hasMore, loadMore]);

  return (
    <div className="grid-wrap">
      <h3 className="section-title" style={{marginLeft:"10px"}}>Contents List</h3>
      <div className="grid">
        {items.map(item => <ContentCard key={item.id || item._id || item.name} item={item} />)}
      </div>
      <div ref={sentinelRef} style={{height:1}} />
      {hasMore && <div className="loading-more">Loading more...</div>}
      {!hasMore && items.length === 0 && <div>No results found</div>}
    </div>
  );
}