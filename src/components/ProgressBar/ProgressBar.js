import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ page }) => {
    const progressPercentage = ((page + 1) / 6) * 100 + 4.4;

    return (
        <div className="progress-bar-container">
            <div
                className="progress-bar"
                style={{ width: `${progressPercentage}%` }}
            />
        </div>
    );
};

export default ProgressBar; 