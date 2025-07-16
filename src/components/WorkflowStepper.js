import React from 'react';

const STAGES = [
    'Requirements',
    'Epics',
    'Database',
    'Stories',
    'Technical',
    'Mockups',
    'Summary'
];

const WorkflowStepper = ({ page, setPage, visitedPages }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '40px',
            padding: '20px 0',
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                width: '100%',
                maxWidth: '400px',
            }}>
                {STAGES.map((label, idx) => (
                    <React.Fragment key={label}>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            flex: 1,
                            position: 'relative',
                        }}>
                            <div
                                onClick={() => visitedPages[idx] && setPage(idx)}
                                style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: page === idx
                                        ? '#007AFF'
                                        : visitedPages[idx]
                                            ? '#007AFF'
                                            : '#E5E7EB',
                                    cursor: visitedPages[idx] ? 'pointer' : 'default',
                                    transition: 'all 0.2s ease',
                                    marginBottom: '8px',
                                }}
                            />
                            <span style={{
                                fontSize: '10px',
                                color: page === idx ? '#007AFF' : '#9CA3AF',
                                fontWeight: page === idx ? '500' : '400',
                                textAlign: 'center',
                                whiteSpace: 'nowrap',
                                transition: 'color 0.2s ease',
                            }}>
                                {label}
                            </span>
                        </div>
                        {idx < STAGES.length - 1 && (
                            <div style={{
                                position: 'absolute',
                                left: `${(idx + 1) * (100 / STAGES.length)}%`,
                                top: '4px',
                                width: `${100 / STAGES.length - 8}%`,
                                height: '1px',
                                background: idx < page ? '#007AFF' : '#E5E7EB',
                                transform: 'translateX(-50%)',
                                transition: 'background 0.2s ease',
                            }} />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default WorkflowStepper; 