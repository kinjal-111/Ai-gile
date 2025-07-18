import React from 'react';
import DataToggle from './DataToggle';

const COLORS = {
    light: '#73B695',
    text: '#1d1d1f',
    white: '#ffffff',
    dark: '#005C3E',
};

const Header = ({ isDummy, setIsDummy }) => {
    return (
        <header
            style={{
                width: '100%',
                height: '64px',
                background: COLORS.light,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 32px 0 150px', // left padding to align with sidebar logo
                boxSizing: 'border-box',
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 100,
                borderBottom: `1.5px solid #007A3E`,
                boxShadow: '0 2px 8px 0 rgba(0, 92, 62, 0.06)',
            }}
        >
            {/* App Name */}
            <div style={{
                fontWeight: 700,
                fontSize: '1.7rem',
                color: COLORS.dark,
                letterSpacing: '-0.5px',
                fontFamily: 'inherit',
            }}>
                AI-gile: Intelligent Agile Planning Assistant
            </div>
            {/* Data Source Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <DataToggle isDummy={isDummy} setIsDummy={setIsDummy} />
                <button
                    style={{
                        background: COLORS.dark,
                        color: COLORS.white,
                        border: 'none',
                        borderRadius: '6px',
                        padding: '8px 22px',
                        fontWeight: 600,
                        fontSize: '15px',
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px 0 rgba(0, 92, 62, 0.10)',
                        transition: 'background 0.18s',
                    }}
                >
                    Login
                </button>
            </div>
        </header>
    );
};

export default Header; 