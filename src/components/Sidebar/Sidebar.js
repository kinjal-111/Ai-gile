import React from 'react';
import './Sidebar.css';

const Sidebar = ({ page, setPage, visitedPages }) => {
    return (
        <div className="sidebar">
            <h2>Workflow Progress</h2>
            {visitedPages[0] && (
                <p className={page === 0 ? "active" : ""} onClick={() => setPage(0)}>
                    Project Requirements
                </p>
            )}
            {visitedPages[1] && (
                <p className={page === 1 ? "active" : ""} onClick={() => setPage(1)}>
                    Epics and Features
                </p>
            )}
            {visitedPages[2] && (
                <p className={page === 2 ? "active" : ""} onClick={() => setPage(2)}>
                    Database Design
                </p>
            )}
            {visitedPages[3] && (
                <p className={page === 3 ? "active" : ""} onClick={() => setPage(3)}>
                    User Stories
                </p>
            )}
            {visitedPages[4] && (
                <p className={page === 4 ? "active" : ""} onClick={() => setPage(4)}>
                    Technical Design Document
                </p>
            )}
            {visitedPages[5] && (
                <p className={page === 5 ? "active" : ""} onClick={() => setPage(5)}>
                    Screen Mockups
                </p>
            )}
            {visitedPages[6] && (
                <p className={page === 6 ? "active" : ""} onClick={() => setPage(6)}>
                    Project Summary - Artifacts Generated
                </p>
            )}
        </div>
    );
};

export default Sidebar; 