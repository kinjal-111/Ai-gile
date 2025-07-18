import React from 'react';
import './FooterNavigation.css';

const FooterNavigation = ({
    page,
    totalPages,
    onPrev,
    onNext,
    isGenerating,
    canGoNext,
    nextLabel
}) => {
    return (
        <div className="footer-navigation-container" style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            left: '8vh',
            bottom: '6vh',
            zIndex: 9999, // Increase z-index to ensure it stays on top
            pointerEvents: 'none', // allow content below to be clickable except for the buttons
        }}>
            <footer style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '12px 24px',
                minHeight: 0,
                height: '64px',
                boxSizing: 'border-box',
                userSelect: 'none',
                width: 'auto',
                background: 'transparent',
                pointerEvents: 'auto', // allow buttons to be clickable
                boxShadow: 'none',
            }}>
                <div style={{
                    maxWidth: '700px',
                    margin: '0 auto',
                    width: '100%',
                    display: 'flex',
                    gap: '32px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxSizing: 'border-box',
                    flexWrap: 'nowrap',
                    padding: '0',
                }}>
                    {page > 0 ? (
                        <button
                            onClick={onPrev}
                            disabled={isGenerating}
                            style={{
                                background: 'rgba(142, 142, 147, 0.12)',
                                color: '#1d1d1f',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '10px 16px',
                                fontSize: '15px',
                                fontWeight: '500',
                                cursor: isGenerating ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                                boxShadow: 'none',
                                outline: 'none',
                                opacity: isGenerating ? 0.5 : 1,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                flexShrink: 0,
                                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                            }}
                            onMouseEnter={(e) => {
                                if (!isGenerating) {
                                    e.target.style.background = 'rgba(142, 142, 147, 0.18)';
                                    e.target.style.transform = 'scale(1.02)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isGenerating) {
                                    e.target.style.background = 'rgba(142, 142, 147, 0.12)';
                                    e.target.style.transform = 'scale(1)';
                                }
                            }}
                        >
                            ← Previous
                        </button>
                    ) : <div style={{ width: '80px', flexShrink: 0 }} />}

                    <span style={{
                        color: '#86868b',
                        fontSize: '15px',
                        fontWeight: '500',
                        letterSpacing: 0.2,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        flexShrink: 0,
                        minWidth: '60px',
                        textAlign: 'center',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                    }}>
                        {page + 1} of {totalPages}
                    </span>

                    <button
                        onClick={onNext}
                        disabled={!canGoNext || isGenerating}
                        style={{
                            background: canGoNext ? '#005C3E' : 'rgba(142, 142, 147, 0.12)',
                            color: canGoNext ? '#ffffff' : '#86868b',
                            border: 'none',
                            borderRadius: '999px',
                            padding: '18px 36px',
                            fontSize: '18px',
                            fontWeight: '700',
                            cursor: canGoNext ? 'pointer' : 'not-allowed',
                            transition: 'all 0.18s cubic-bezier(.4,0,.2,1)',
                            boxShadow: canGoNext ? '0 4px 16px rgba(0, 92, 62, 0.18)' : 'none',
                            outline: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            opacity: isGenerating ? 0.7 : 1,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            flexShrink: 0,
                            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                        }}
                        onMouseEnter={(e) => {
                            if (canGoNext && !isGenerating) {
                                e.target.style.background = '#007A3E';
                                e.target.style.transform = 'scale(1.04)';
                                e.target.style.boxShadow = '0 8px 24px rgba(115, 182, 149, 0.25)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (canGoNext && !isGenerating) {
                                e.target.style.background = '#005C3E';
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 4px 16px rgba(0, 92, 62, 0.18)';
                            }
                        }}
                    >
                        {isGenerating && (
                            <span className="loader" style={{
                                width: 20,
                                height: 20,
                                border: '2.5px solid rgba(255, 255, 255, 0.3)',
                                borderTop: '2.5px solid #ffffff',
                                borderRadius: '50%',
                                display: 'inline-block',
                                animation: 'spin 1s linear infinite'
                            }} />
                        )}
                        {nextLabel}
                    </button>
                </div>
                <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            footer button:focus {
              outline: none;
            }
            footer button:active {
              transform: scale(0.98) !important;
            }
          `}</style>
            </footer>
        </div>
    );
};

export default FooterNavigation; 