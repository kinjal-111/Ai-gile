import React from 'react';

const DataToggle = ({ isDummy, setIsDummy }) => {
    const handleToggle = () => {
        setIsDummy(!isDummy);
    };

    return (
        <div style={{
            position: 'fixed',
            display: 'none',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            padding: '8px 20px', // <-- updated padding
            borderRadius: '8px',
            // display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px'
        }}>
            <span style={{ color: '#666' }}>Data Source:</span>
            <button
                onClick={handleToggle}
                style={{
                    background: isDummy ? '#FF3008' : 'rgb(0, 92, 62)',
                    color: 'white',
                    border: 'none',
                    padding: '8px 18px', // <-- updated padding
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '600',
                    boxShadow: isDummy ? '0 2px 8px rgba(255,48,8,0.15)' : '0 2px 8px rgba(0,92,62,0.15)',
                    borderBottom: isDummy ? '2px solid #FF3008' : '2px solid rgb(0, 92, 62)',
                    transition: 'background 0.2s, box-shadow 0.2s'
                }}
            >
                {isDummy ? 'Dummy Data' : 'OpenAI'}
            </button>
        </div>
    );
};

export default DataToggle;