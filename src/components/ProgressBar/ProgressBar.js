import React from 'react';
import './ProgressBar.css';

const LIGHT_GREEN = '#73B695';
const HARVEY_BG = '#e5e7eb';
const HARVEY_SIZE = 28;

const ProgressBar = ({ page }) => {
    const totalStages = 7;
    const progress = (page + 1) / totalStages;
    const progressPercentage = progress * 100;
    const angle = progress * 360;

    return (
        <div className="progress-bar-container" style={{ position: 'relative' }}>
            <div
                className="progress-bar"
                style={{ width: `${progressPercentage}%`, backgroundColor: LIGHT_GREEN }}
            />
        </div>
    );
};

export default ProgressBar; 