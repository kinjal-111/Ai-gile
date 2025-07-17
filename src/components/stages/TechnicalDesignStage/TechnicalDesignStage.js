import React from 'react';
import './TechnicalDesignStage.css';

const TechnicalDesignStage = ({ workflowData }) => {
    const { additionalHtmlContent } = workflowData;

    // Helper function to safely render HTML content
    const renderHtmlContent = () => {
        if (!additionalHtmlContent || additionalHtmlContent.trim() === '') {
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
                        <p>No technical design available.</p>
                        <p>Please go back to the previous stage and generate technical design first.</p>
                    </div>
                </div>
            );
        }

        // Validate that the content contains valid HTML
        const hasValidHtml = additionalHtmlContent.includes('<html') ||
            additionalHtmlContent.includes('<div') ||
            additionalHtmlContent.includes('<style') ||
            additionalHtmlContent.includes('<h1') ||
            additionalHtmlContent.includes('<h2');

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
                        <p>Invalid technical design format detected.</p>
                        <p>Please regenerate the technical design.</p>
                    </div>
                </div>
            );
        }

        return (
            <div
                className="html-content"
                dangerouslySetInnerHTML={{ __html: additionalHtmlContent }}
            />
        );
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <h2>Technical Design Document</h2>
            {renderHtmlContent()}
        </div>
    );
};

export default TechnicalDesignStage; 