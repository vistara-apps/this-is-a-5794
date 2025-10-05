import React from 'react';

interface GenreChipProps {
  genre: string;
  selected?: boolean;
  onClick?: () => void;
  small?: boolean;
}

export function GenreChip({ genre, selected = false, onClick, small = false }: GenreChipProps) {
  const displayName = genre === 'all' ? 'All Genres' : genre;
  
  return (
    <button
      onClick={onClick}
      className={`
        ${small ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'} 
        font-medium rounded-full transition-all 
        ${selected 
          ? 'bg-primary text-white border border-primary' 
          : 'bg-surface text-textMuted border border-border hover:border-primary/50 hover:text-text'
        }
      `}
    >
      {displayName}
    </button>
  );
}