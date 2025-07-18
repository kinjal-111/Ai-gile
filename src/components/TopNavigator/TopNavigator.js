import React from 'react';
import './TopNavigator.css';

const STAGES = [
    'Project Requirements',
    'Epics and Features',
    'Database Design',
    'User Stories',
    'Technical Design Document',
    'Screen Mockups',
    'Project Summary',
];

const TopNavigator = ({ page, setPage, visitedPages }) => {
    return (
        <nav
            style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.85)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                padding: '24px 0 16px 0',
                position: 'relative',
                zIndex: 100,
                borderBottom: '1px solid #f3f4f6',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0,
                    width: '100%',
                    maxWidth: 1100,
                    justifyContent: 'center',
                }}
            >
                {STAGES.map((label, idx) => (
                    <React.Fragment key={label}>
                        <button
                            disabled={!visitedPages[idx]}
                            onClick={() => setPage(idx)}
                            style={{
                                background: page === idx
                                    ? 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)'
                                    : visitedPages[idx]
                                        ? '#f3f4f6'
                                        : '#e5e7eb',
                                color: page === idx
                                    ? '#fff'
                                    : visitedPages[idx]
                                        ? '#1d1d1f'
                                        : '#bdbdbd',
                                border: 'none',
                                borderRadius: 20,
                                minWidth: 36,
                                padding: '8px 18px',
                                fontWeight: 600,
                                fontSize: 15,
                                boxShadow: page === idx ? '0 2px 8px rgba(0,122,255,0.10)' : 'none',
                                cursor: visitedPages[idx] ? 'pointer' : 'not-allowed',
                                transition: 'all 0.2s',
                                outline: 'none',
                                margin: 0,
                                zIndex: 2,
                                position: 'relative',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {label}
                        </button>
                        {idx < STAGES.length - 1 && (
                            <div
                                style={{
                                    flex: '0 0 36px',
                                    height: 4,
                                    background:
                                        idx < page
                                            ? 'linear-gradient(90deg, #007AFF 60%, #0056CC 100%)'
                                            : '#e5e7eb',
                                    borderRadius: 2,
                                    margin: '0 2px',
                                    alignSelf: 'center',
                                    zIndex: 1,
                                    transition: 'background 0.2s',
                                }}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </nav>
    );
};

export default TopNavigator; 