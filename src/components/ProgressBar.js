import React from 'react';

const ProgressBar = ({ page }) => {
    const totalPages = 7; // 0-based index, so 7 pages (0-6)
    const progressPercentage = (page / (totalPages - 1)) * 100;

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