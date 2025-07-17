import React, { useState } from 'react';

const COLORS = {
    sidebar: '#005C3E',      // Sidebar background
    active: '#73B695',       // Active pill
    hover: 'rgba(115,182,149,0.18)', // Hover pill
    text: '#ffffff',         // White text
    faded: 'rgba(255,255,255,0.5)',  // Faded for locked
    muted: '#E5E7EB',        // Muted for locked circle
};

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
    // Track hovered pill for hover effect
    const [hoveredIdx, setHoveredIdx] = useState(null);

    return (
        <div style={{
            width: '270px',
            background: COLORS.sidebar,
            borderRight: `1.5px solid ${COLORS.sidebar}`,
            padding: '0',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            overflowY: 'auto',
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
            boxShadow: '2px 0 16px 0 rgba(0, 92, 62, 0.08)',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* Logo/Brand */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '32px 0 24px 0',
                borderBottom: `1.5px solid ${COLORS.sidebar}`,
                background: COLORS.sidebar,
            }}>
                <img
                    src={process.env.PUBLIC_URL + '/countrylogo.png'}
                    alt="Country Financial Logo"
                    style={{
                        width: '170px',
                        height: 'auto',
                        display: 'block',
                        marginBottom: '2px',
                        objectFit: 'contain',
                        marginLeft: 0,
                    }}
                />
            </div>

            {/* Unified Progress, Navigation, and Footer */}
            <div style={{
                background: COLORS.sidebar,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 0,
            }}>
                <div style={{ padding: '8px 18px 0 28px' }}>
                    <h2 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: COLORS.text,
                        margin: '0 0 4px 0',
                        letterSpacing: '-0.01em',
                    }}>
                        Workflow Progress
                    </h2>
                    <p style={{
                        fontSize: '13px',
                        color: COLORS.text,
                        margin: 0,
                        lineHeight: '1.3',
                        marginBottom: '32px',
                    }}>
                        Complete each stage to generate your project artifacts
                    </p>
                    <nav style={{
                        padding: 0,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                    }}>
                        {STAGES.map((stage, idx) => {
                            const isActive = page === idx;
                            const isVisited = visitedPages[idx];
                            const isLocked = !isVisited;
                            // Pill background logic
                            let pillBg = 'transparent';
                            if (isActive) pillBg = COLORS.active;
                            else if (hoveredIdx === idx && !isLocked) pillBg = COLORS.hover;
                            // Text color logic
                            let textColor = isLocked ? COLORS.faded : COLORS.text;
                            let fontWeight = isActive ? 700 : 500;
                            // Checkmark circle logic
                            let circleBg = isActive ? COLORS.text : isVisited ? COLORS.sidebar : COLORS.muted;
                            let circleColor = isActive ? COLORS.active : isVisited ? COLORS.text : COLORS.faded;
                            let circleBorder = isActive ? `2px solid ${COLORS.active}` : 'none';
                            let circleShadow = isActive ? '0 2px 8px 0 rgba(115, 182, 149, 0.18)' : 'none';
                            let cursor = isLocked ? 'not-allowed' : 'pointer';
                            let opacity = isLocked ? 0.7 : 1;
                            return (
                                <button
                                    key={stage}
                                    disabled={isLocked}
                                    aria-disabled={isLocked}
                                    onClick={() => isVisited && setPage(idx)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '0',
                                        border: 'none',
                                        background: 'transparent',
                                        width: '100%',
                                        outline: 'none',
                                        cursor,
                                        opacity,
                                    }}
                                    onMouseEnter={() => setHoveredIdx(idx)}
                                    onMouseLeave={() => setHoveredIdx(null)}
                                >
                                    <div style={{
                                        background: pillBg,
                                        borderRadius: '999px',
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '10px 18px',
                                        transition: 'background 0.18s',
                                    }}>
                                        {/* Progress Indicator */}
                                        <div style={{
                                            background: circleBg,
                                            color: circleColor,
                                            width: '28px',
                                            height: '28px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '16px',
                                            fontWeight: 700,
                                            marginRight: '14px',
                                            border: circleBorder,
                                            boxShadow: circleShadow,
                                            flexShrink: 0,
                                            transition: 'background 0.18s, color 0.18s',
                                        }}>
                                            {isActive ? (
                                                <span style={{ fontSize: '18px' }}>✓</span>
                                            ) : (
                                                <img
                                                    src={process.env.PUBLIC_URL + '/' + (
                                                        stage === 'Project Requirements' ? 'pr.png' :
                                                            stage === 'Epics and Features' ? 'EF.png' :
                                                                stage === 'Database Design' ? 'db.png' :
                                                                    stage === 'User Stories' ? 'US.png' :
                                                                        stage === 'Technical Design Document' ? 'TDDfinal.png' :
                                                                            stage === 'Screen Mockups' ? 'screens.png' :
                                                                                stage === 'Project Summary' ? 'memo-pad.png' :
                                                                                    'flowchart.png')
                                                    }
                                                    alt="Stage Icon"
                                                    style={{ width: 18, height: 18, opacity: isLocked ? 0.5 : 1 }}
                                                />
                                            )}
                                        </div>
                                        <span style={{
                                            flex: 1,
                                            color: textColor,
                                            fontWeight,
                                            fontSize: '15px',
                                            lineHeight: '1.2',
                                            textAlign: 'left',
                                            transition: 'color 0.18s',
                                        }}>
                                            {stage}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </nav>
                </div>
                {/* Footer */}
                <div style={{
                    padding: '18px 0 10px 0',
                    textAlign: 'center',
                    fontSize: '12px',
                    color: COLORS.text,
                    background: COLORS.sidebar,
                }}>
                    © {new Date().getFullYear()} Country Financial
                </div>
            </div>
        </div>
    );
};

export default AppleSidebar; 