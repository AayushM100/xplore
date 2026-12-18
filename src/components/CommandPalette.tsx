import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useSearch(query.trim());
  const visibleResults = results.slice(0, 10);

  // Reset state and focus the input whenever the palette opens.
  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      inputRef.current?.focus();
    }
  }, [open]);

  // Global keyboard navigation while open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex(index => Math.min(index + 1, visibleResults.length - 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex(index => Math.max(index - 1, 0));
      } else if (event.key === 'Enter') {
        const selected = visibleResults[activeIndex];
        if (selected) {
          onClose();
          navigate(`/term/${selected.slug}`);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, navigate, visibleResults, activeIndex]);

  if (!open) return null;

  return (
    <div className="palette-overlay" role="dialog" aria-modal="true" aria-label="Search terms">
      <div className="palette-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="palette slab">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          placeholder="Search a term, like API or Docker"
          aria-label="Search terms"
        />
        <ul className="palette-results" role="listbox" aria-label="Matching terms">
          {visibleResults.length === 0 ? (
            <li className="palette-empty">
              No terms match &ldquo;{query.trim()}&rdquo;. Check the spelling or browse by category.
            </li>
          ) : (
            visibleResults.map((result, index) => (
              <li key={result.slug} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  className={`palette-row${index === activeIndex ? ' palette-row--active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    onClose();
                    navigate(`/term/${result.slug}`);
                  }}
                >
                  <span className="palette-row-term">{result.term}</span>
                  <span className="palette-row-full-form">{result.fullForm}</span>
                  <span className="category-chip">{result.category}</span>
                </button>
              </li>
            ))
          )}
        </ul>
        <div className="palette-footer">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> open term</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}