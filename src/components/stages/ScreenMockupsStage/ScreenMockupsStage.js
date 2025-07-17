import React from 'react';
import './ScreenMockupsStage.css';

const ScreenMockupsStage = ({ workflowData }) => {
    const { additionalHtmlContent1 } = workflowData;

    console.log('ScreenMockupsStage - additionalHtmlContent1:', additionalHtmlContent1);

    // Helper function to safely render HTML content
    const renderHtmlContent = () => {
        if (!additionalHtmlContent1 || additionalHtmlContent1.trim() === '') {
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
                        <p>No screen mockups available.</p>
                        <p>Please go back to the previous stage and generate screen mockups first.</p>
                    </div>
                </div>
            );
        }

        // Validate that the content contains valid HTML
        const hasValidHtml = additionalHtmlContent1.includes('<html') ||
            additionalHtmlContent1.includes('<div') ||
            additionalHtmlContent1.includes('<style') ||
            additionalHtmlContent1.includes('<!DOCTYPE html');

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
                        <p>Invalid screen mockup format detected.</p>
                        <p>Please regenerate the screen mockups.</p>
                    </div>
                </div>
            );
        }

        // Check if the content has the proper CSS isolation
        const hasProperIsolation = additionalHtmlContent1.includes('.food-delivery-app') ||
            additionalHtmlContent1.includes('mockup-iframe-container') ||
            additionalHtmlContent1.includes('mockup-bottom-nav');

        if (!hasProperIsolation) {
            console.warn('Screen mockup may not have proper CSS isolation');
        }

        return (
            <div
                className="html-content"
                dangerouslySetInnerHTML={{ __html: additionalHtmlContent1 }}
            />
        );
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <h2>Screen Mockups</h2>
            {renderHtmlContent()}
        </div>
    );
};

export default ScreenMockupsStage; 