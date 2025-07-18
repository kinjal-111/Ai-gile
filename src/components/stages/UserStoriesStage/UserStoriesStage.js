import React, { useRef } from 'react';
import './UserStoriesStage.css';

const UserStoriesStage = ({ workflowData, updateWorkflowData, setIsLoading }) => {
    const { htmlContent, userStoriesFile } = workflowData;
    const fileInputRef = useRef();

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

    // Download .doc file with HTML content
    const handleDownloadDoc = () => {
        const htmlContent = workflowData.htmlContent || '';
        const blob = new Blob([htmlContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'user_stories.doc';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // Upload handler for .docx file
    const handleUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setIsLoading(true);
        try {
            const { readDocxFile } = await import('../../../helper');
            const text = await readDocxFile(file);
            updateWorkflowData({
                htmlContent: text,
                userStoriesFile: file
            });
        } catch (err) {
            alert('Failed to read .docx file');
        } finally {
            setIsLoading(false);
        }
    };

    // Refresh handler
    const handleRefresh = async () => {
        if (!workflowData.userStoriesFile) return;
        setIsLoading(true);
        try {
            const { readDocxFile } = await import('../../../helper');
            const text = await readDocxFile(workflowData.userStoriesFile);
            updateWorkflowData({
                htmlContent: text
            });
        } catch (err) {
            alert('Failed to refresh user stories from file');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: '16px',
                paddingTop: '32px',
            }}>
                <h2 style={{ flex: '0 0 auto' }}>User Stories</h2>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                }}>
                    <button
                        style={{
                            background: htmlContent ? 'rgb(0, 92, 62)' : '#9CA3AF',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            fontWeight: '600',
                            cursor: htmlContent ? 'pointer' : 'not-allowed',
                            transition: 'background 0.2s',
                        }}
                        onClick={handleDownloadDoc}
                        disabled={!htmlContent}
                    >
                        Download User Stories
                    </button>
                    <input
                        type="file"
                        accept=".docx"
                        style={{ display: 'none' }}
                        ref={fileInputRef}
                        onChange={handleUpload}
                    />
                    <button
                        style={{
                            background: '#f3f4f6',
                            color: '#374151',
                            border: '1px solid #e5e7eb',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.02)',
                            cursor: 'pointer',
                            marginBottom: 0,
                            display: 'flex',
                            alignItems: 'center',
                            fontWeight: '600',
                            transition: 'background 0.2s',
                        }}
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    >
                        Upload User Stories
                    </button>
                    <button
                        style={{
                            background: !userStoriesFile ? '#9CA3AF' : '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: !userStoriesFile ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                            fontWeight: '600'
                        }}
                        onClick={handleRefresh}
                        disabled={!userStoriesFile}
                    >
                        Refresh
                    </button>
                </div>
            </div>
            {renderHtmlContent()}
        </div>
    );
};

export default UserStoriesStage; 