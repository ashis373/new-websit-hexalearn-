import React from 'react';
import { AttentionItem } from './types';
import { AlertTriangle, ChevronRight } from 'lucide-react';

interface Props {
  attentionItems: AttentionItem[];
  onSelectPage?: (pageName: string) => void;
  onViewAll?: () => void;
}

export const TrackerAttentionBar: React.FC<Props> = ({ 
  attentionItems, 
  onSelectPage,
  onViewAll 
}) => {
  if (!attentionItems || attentionItems.length === 0) return null;

  return (
    <div className="tracker-attention-box">
      <div className="tracker-attention-head">
        <div className="tracker-attention-title">
          <AlertTriangle size={18} />
          <span>Attention Required ({attentionItems.length} pages)</span>
        </div>
        <button 
          className="tracker-attention-viewall" 
          onClick={onViewAll}
          type="button"
        >
          View all
        </button>
      </div>

      <div className="tracker-attention-cards">
        {attentionItems.slice(0, 5).map((item) => (
          <div 
            key={item.id} 
            className="attention-card"
            onClick={() => onSelectPage && onSelectPage(item.page_name)}
            style={{ cursor: onSelectPage ? 'pointer' : 'default' }}
          >
            <div className="attention-card-name">
              <span>{item.page_name}</span>
              <ChevronRight size={13} style={{ color: '#94a3b8' }} />
            </div>
            <div className="attention-card-note">{item.note}</div>
            <div className="attention-card-meta">
              {item.team} • {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
