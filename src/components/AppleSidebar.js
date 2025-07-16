import React from 'react';

const STAGES = [
    'Project Requirements',
    'Epics and Features',
    'Database Design',
    'User Stories',
    'Technical Design Document',
    'Screen Mockups',
    'Project Summary'
];

const AppleSidebar = ({ page, setPage, visitedPages }) => {
    return (
        <div style={{
            width: '260px',
            background: '#ffffff',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
            padding: '24px 0',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            overflowY: 'auto',
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
        }}>
            <div style={{
                padding: '0 20px 24px 20px',
                borderBottom: '0.5px solid rgba(0, 0, 0, 0.06)',
                marginBottom: '16px',
            }}>
                <h2 style={{
                    fontSize: '17px',
                    fontWeight: '600',
                    color: '#1d1d1f',
                    margin: '0 0 4px 0',
                    letterSpacing: '-0.01em',
                }}>
                    Workflow Progress
                </h2>
                <p style={{
                    fontSize: '13px',
                    color: '#86868b',
                    margin: 0,
                    lineHeight: '1.3',
                }}>
                    Complete each stage to generate your project artifacts
                </p>
            </div>

            <nav style={{
                padding: '0 8px',
            }}>
                {STAGES.map((stage, idx) => (
                    <button
                        key={stage}
                        disabled={!visitedPages[idx]}
                        onClick={() => visitedPages[idx] && setPage(idx)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '8px 12px',
                            borderRadius: '6px',
                            border: 'none',
                            background: page === idx
                                ? 'rgba(0, 122, 255, 0.08)'
                                : 'transparent',
                            color: page === idx
                                ? '#007AFF'
                                : visitedPages[idx]
                                    ? '#1d1d1f'
                                    : '#86868b',
                            fontSize: '14px',
                            fontWeight: page === idx ? '500' : '400',
                            cursor: visitedPages[idx] ? 'pointer' : 'default',
                            transition: 'all 0.15s ease',
                            textAlign: 'left',
                            width: '100%',
                            position: 'relative',
                            outline: 'none',
                            marginBottom: '2px',
                        }}
                        onMouseEnter={(e) => {
                            if (visitedPages[idx] && page !== idx) {
                                e.target.style.background = 'rgba(0, 0, 0, 0.04)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (visitedPages[idx] && page !== idx) {
                                e.target.style.background = 'transparent';
                            }
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            width: '100%',
                        }}>
                            <div style={{
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                background: page === idx
                                    ? '#007AFF'
                                    : visitedPages[idx]
                                        ? '#34C759'
                                        : '#e5e7eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                fontWeight: '600',
                                color: page === idx ? '#ffffff' : visitedPages[idx] ? '#ffffff' : '#9ca3af',
                                flexShrink: 0,
                            }}>
                                {visitedPages[idx] ? '✓' : idx + 1}
                            </div>
                            <span style={{
                                flex: 1,
                                lineHeight: '1.2',
                            }}>
                                {stage}
                            </span>
                        </div>
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default AppleSidebar; 