import React from 'react';

const DataToggle = ({ isDummy, setIsDummy }) => {
    const handleToggle = () => {
        setIsDummy(!isDummy);
    };

    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            background: 'white',
            padding: '3px 10px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px'
        }}>
            <span style={{ color: '#666' }}>Data Source:</span>
            <button
                onClick={handleToggle}
                style={{
                    background: isDummy ? '#FF3008' : '#4CAF50',
                    color: 'white',
                    border: 'none',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '500',
                    transition: 'background 0.2s'
                }}
            >
                {isDummy ? 'Dummy Data' : 'OpenAI'}
            </button>
        </div>
    );
};

export default DataToggle; 