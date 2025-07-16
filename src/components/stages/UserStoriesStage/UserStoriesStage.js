import React from 'react';
import './UserStoriesStage.css';

const UserStoriesStage = ({ workflowData }) => {
    const { htmlContent } = workflowData;

    // Helper function to safely render HTML content
    const renderHtmlContent = () => {
        if (!htmlContent || htmlContent.trim() === '') {
            return (
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '200px',
                    fontSize: '16px',
                    color: '#666',
                    textAlign: 'center'
                }}>
                    <div>
                        <p>No user stories available.</p>
                        <p>Please go back to the previous stage and generate user stories first.</p>
                    </div>
                </div>
            );
        }

        // Validate that the content contains valid HTML
        const hasValidHtml = htmlContent.includes('<html') ||
            htmlContent.includes('<div') ||
            htmlContent.includes('<style');

        if (!hasValidHtml) {
            return (
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '200px',
                    fontSize: '16px',
                    color: '#ef4444',
                    textAlign: 'center'
                }}>
                    <div>
                        <p>Invalid user stories format detected.</p>
                        <p>Please regenerate the user stories.</p>
                    </div>
                </div>
            );
        }

        return (
            <div
                className="html-content"
                style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto' }}
                dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
        );
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', display: 'flex', flexDirection: 'column', height: 'calc(100% - 100px)' }}>
            <h2 style={{ flex: '0 0 auto' }}>User Stories</h2>
            {renderHtmlContent()}
        </div>
    );
};

export default UserStoriesStage; 