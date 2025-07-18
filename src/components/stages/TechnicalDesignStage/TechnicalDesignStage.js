import React, { useRef } from 'react';
import './TechnicalDesignStage.css';

const TechnicalDesignStage = ({ workflowData, updateWorkflowData, setIsLoading }) => {
    const { additionalHtmlContent, technicalDesignFile } = workflowData;
    const fileInputRef = useRef();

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
            additionalHtmlContent.includes('<h2') || 
            additionalHtmlContent.includes('<DOCTYPE');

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

    // Download .doc file with HTML content
    const handleDownloadDoc = () => {
        const htmlContent = workflowData.additionalHtmlContent || '';
        const blob = new Blob([htmlContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'technical_design.doc';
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
                additionalHtmlContent: text,
                technicalDesignFile: file
            });
        } catch (err) {
            alert('Failed to read .docx file');
        } finally {
            setIsLoading(false);
        }
    };

    // Refresh handler
    const handleRefresh = async () => {
        if (!workflowData.technicalDesignFile) return;
        setIsLoading(true);
        try {
            const { readDocxFile } = await import('../../../helper');
            const text = await readDocxFile(workflowData.technicalDesignFile);
            updateWorkflowData({
                additionalHtmlContent: text
            });
        } catch (err) {
            alert('Failed to refresh technical design from file');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: '16px',
                paddingTop: '32px',
            }}>
                <h2 style={{ flex: '0 0 auto' }}>Technical Design Document</h2>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                }}>
                    <button
                        style={{
                            background: additionalHtmlContent ? 'rgb(0, 92, 62)' : '#9CA3AF',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            fontWeight: '600',
                            cursor: additionalHtmlContent ? 'pointer' : 'not-allowed',
                            transition: 'background 0.2s',
                        }}
                        onClick={handleDownloadDoc}
                        disabled={!additionalHtmlContent}
                    >
                        Download Technical Design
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
                        Upload Technical Design
                    </button>
                    <button
                        style={{
                            background: !technicalDesignFile ? '#9CA3AF' : '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: !technicalDesignFile ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                            fontWeight: '600'
                        }}
                        onClick={handleRefresh}
                        disabled={!technicalDesignFile}
                    >
                        Refresh
                    </button>
                </div>
            </div>
            {renderHtmlContent()}
        </div>
    );
};

export default TechnicalDesignStage;