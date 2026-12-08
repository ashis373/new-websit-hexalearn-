import React from 'react';
import { TrackerStats } from './types';
import { 
  FileText, 
  FileCheck, 
  Code2, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  CircleDashed 
} from 'lucide-react';

interface Props {
  stats: TrackerStats;
}

export const TrackerStatsBar: React.FC<Props> = ({ stats }) => {
  const cards = [
    {
      title: 'Total Pages',
      value: `${stats.total_pages}+`,
      icon: <FileText size={15} />,
      className: 'stat-card-total'
    },
    {
      title: 'Content Ready',
      value: stats.content_ready,
      icon: <FileCheck size={15} />,
      className: 'stat-card-content'
    },
    {
      title: 'Development Done',
      value: stats.dev_done,
      icon: <Code2 size={15} />,
      className: 'stat-card-dev'
    },
    {
      title: 'QA Completed',
      value: stats.qa_done,
      icon: <ShieldCheck size={15} />,
      className: 'stat-card-qa'
    },
    {
      title: 'Fully Completed',
      value: stats.fully_completed,
      icon: <CheckCircle2 size={15} />,
      className: 'stat-card-completed'
    },
    {
      title: 'In Progress',
      value: stats.in_progress,
      icon: <Clock size={15} />,
      className: 'stat-card-progress'
    },
    {
      title: 'Blocked',
      value: stats.blocked,
      icon: <AlertTriangle size={15} />,
      className: 'stat-card-blocked'
    },
    {
      title: 'Not Started',
      value: stats.not_started,
      icon: <CircleDashed size={15} />,
      className: 'stat-card-notstarted'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* 8 Stats Cards Grid */}
      <div className="tracker-stats-grid">
        {cards.map((card, idx) => (
          <div key={idx} className={`tracker-stat-card ${card.className}`}>
            <div className="stat-header">
              <div className="stat-icon">{card.icon}</div>
              <span className="stat-title">{card.title}</span>
            </div>
            <div className="stat-value">{card.value}</div>
          </div>
        ))}
      </div>

      {/* Overall Website Progress Bar */}
      <div className="tracker-progress-section">
        <div className="tracker-progress-header">
          <span className="tracker-progress-title">Overall Website Progress</span>
          <div className="tracker-progress-text">
            {stats.progress_percent}%
            <span className="tracker-progress-subtext">
              ({stats.fully_completed}/{stats.total_pages}+ pages)
            </span>
          </div>
        </div>
        <div className="tracker-progress-track">
          <div 
            className="tracker-progress-fill" 
            style={{ width: `${Math.min(100, Math.max(0, stats.progress_percent))}%` }} 
          />
        </div>
      </div>
    </div>
  );
};
