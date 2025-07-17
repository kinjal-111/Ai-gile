import React from 'react';

const FinalReportStage = ({ workflowData, updateWorkflowData, setIsLoading }) => {
    const { umlUrl, htmlContent, additionalHtmlContent, additionalHtmlContent1, rfd } = workflowData;

    // Helper function to safely render HTML content
    const renderHtmlContent = (content, fallbackMessage) => {
        if (!content || content.trim() === '') {
            return (
                <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: 'white',
                    fontStyle: 'italic'
                }}>
                    {fallbackMessage}
                </div>
            );
        }
        return (
            <div
                dangerouslySetInnerHTML={{ __html: content }}
                style={{ width: '100%' }}
            />
        );
    };

    // Helper function to render epics data
    const renderEpicsData = () => {
        if (!rfd) {
            return (
                <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: 'white',
                    fontStyle: 'italic'
                }}>
                    No epics and features data available
                </div>
            );
        }

        try {
            const data = typeof rfd === "string" ? JSON.parse(rfd) : rfd;
            if (!data || !Array.isArray(data.epics)) {
                throw new Error("Invalid data structure");
            }

            const tableData = [];
            data.epics.forEach((epic) => {
                epic.Features.forEach((feature, index) => {
                    if (index === 0) {
                        tableData.push({
                            Epic: epic.Epic,
                            Feature: feature,
                            RowSpan: epic.Features.length,
                        });
                    } else {
                        tableData.push({
                            Epic: "",
                            Feature: feature,
                            RowSpan: null,
                        });
                    }
                });
            });

            return (
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse'
                }}>
                    <thead>
                        <tr>
                            <th style={{
                                textAlign: 'left',
                                padding: '8px',
                                borderBottom: '2px solid #E5E7EB'
                            }}>Epic</th>
                            <th style={{
                                textAlign: 'left',
                                padding: '8px',
                                borderBottom: '2px solid #E5E7EB'
                            }}>Features</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((row, index) => (
                            <tr key={index}>
                                {row.Epic && <td style={{
                                    padding: '8px',
                                    borderBottom: '1px solid #E5E7EB'
                                }} rowSpan={row.RowSpan}>{row.Epic}</td>}
                                <td style={{
                                    padding: '8px',
                                    borderBottom: '1px solid #E5E7EB'
                                }}>{row.Feature}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        } catch (error) {
            console.error("Error rendering epics data:", error);
            return (
                <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: '#ef4444',
                    fontStyle: 'italic'
                }}>
                    Error displaying epics and features data
                </div>
            );
        }
    };

    return (
        <div style={{
            maxHeight: 'calc(100vh - 260px)',
            overflowY: 'inherit',
            padding: '24px',
            background: 'transparent',
            width: '100%',
            overflowX: 'hidden',
            
        }}>
            <h1 style={{
                fontSize: '28px',
                fontWeight: '600',
                color: '#1A1A1A',
                marginBottom: '32px',
                textAlign: 'center'
            }}>
                Project Summary - Artifacts Generated
            </h1>

            {/* Epics and Features */}
            <div
                style={{
                    marginBottom: '32px',
                    padding: '4px 32px 32px 32px', // further reduced top padding for all cards
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    borderLeft: '5px solid #73B695',
                    boxShadow: '0 2px 12px 0 rgba(60,60,60,0.07)',
                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), transform 0.18s cubic-bezier(.4,0,.2,1), border-left 0.18s cubic-bezier(.4,0,.2,1)',
                    cursor: 'default',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(60,60,60,0.13)';
                    e.currentTarget.style.transform = 'scale(1.012)';
                    e.currentTarget.style.borderLeft = '5px solid #005C3E';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(60,60,60,0.07)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderLeft = '5px solid #73B695';
                }}
            >
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '16px'
                }}>
                    Epics and Features
                </h2>
                <div style={{
                    maxHeight: '300px',
                    overflow: 'auto',
                    padding: '16px',
                    background: 'white',
                    borderRadius: '6px'
                }}>
                    {renderEpicsData()}
                </div>
            </div>

            {/* Database Design */}
            <div
                style={{
                    marginBottom: '32px',
                    padding: '4px 32px 32px 32px', // further reduced top padding for all cards
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    borderLeft: '5px solid #73B695',
                    boxShadow: '0 2px 12px 0 rgba(60,60,60,0.07)',
                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), transform 0.18s cubic-bezier(.4,0,.2,1), border-left 0.18s cubic-bezier(.4,0,.2,1)',
                    cursor: 'default',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(60,60,60,0.13)';
                    e.currentTarget.style.transform = 'scale(1.012)';
                    e.currentTarget.style.borderLeft = '5px solid #005C3E';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(60,60,60,0.07)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderLeft = '5px solid #73B695';
                }}
            >
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '16px'
                }}>
                    Database Design
                </h2>
                <div style={{
                    maxHeight: '400px',
                    overflow: 'auto',
                    padding: '24px 16px 16px 16px', // top padding only
                    background: 'white',
                    borderRadius: '6px'
                }}>
                    {umlUrl ? (
                        <img
                            src={umlUrl}
                            alt="Database Schema"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                height: 'auto',
                                display: 'block',
                                margin: '0 auto' // center horizontally
                            }}
                        />
                    ) : (
                        <div style={{ color: '#86868b', textAlign: 'center' }}>No database design available</div>
                    )}
                </div>
            </div>

            {/* User Stories */}
            <div
                style={{
                    marginBottom: '32px',
                    padding: '4px 32px 32px 32px', // further reduced top padding for all cards
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    borderLeft: '5px solid #73B695',
                    boxShadow: '0 2px 12px 0 rgba(60,60,60,0.07)',
                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), transform 0.18s cubic-bezier(.4,0,.2,1), border-left 0.18s cubic-bezier(.4,0,.2,1)',
                    cursor: 'default',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(60,60,60,0.13)';
                    e.currentTarget.style.transform = 'scale(1.012)';
                    e.currentTarget.style.borderLeft = '5px solid #005C3E';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(60,60,60,0.07)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderLeft = '5px solid #73B695';
                }}
            >
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '16px'
                }}>
                    User Stories
                </h2>
                <div style={{
                    maxHeight: '300px',
                    overflow: 'auto',
                    padding: '16px',
                    background: 'white',
                    borderRadius: '6px'
                }}>
                    {renderHtmlContent(htmlContent, 'No user stories available')}
                </div>
            </div>

            {/* Technical Design */}
            <div
                style={{
                    marginBottom: '32px',
                    padding: '4px 32px 32px 32px', // further reduced top padding for all cards
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    borderLeft: '5px solid #73B695',
                    boxShadow: '0 2px 12px 0 rgba(60,60,60,0.07)',
                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), transform 0.18s cubic-bezier(.4,0,.2,1), border-left 0.18s cubic-bezier(.4,0,.2,1)',
                    cursor: 'default',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(60,60,60,0.13)';
                    e.currentTarget.style.transform = 'scale(1.012)';
                    e.currentTarget.style.borderLeft = '5px solid #005C3E';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(60,60,60,0.07)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderLeft = '5px solid #73B695';
                }}
            >
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '16px'
                }}>
                    Technical Design Document
                </h2>
                <div style={{
                    maxHeight: '300px',
                    overflow: 'auto',
                    padding: '16px',
                    background: 'white',
                    borderRadius: '6px'
                }}>
                    {renderHtmlContent(additionalHtmlContent, 'No technical design available')}
                </div>
            </div>

            {/* Screen Mockups */}
            <div
                style={{
                    marginBottom: '32px',
                    padding: '4px 32px 32px 32px', // further reduced top padding for all cards
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    borderLeft: '5px solid #73B695',
                    boxShadow: '0 2px 12px 0 rgba(60,60,60,0.07)',
                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), transform 0.18s cubic-bezier(.4,0,.2,1), border-left 0.18s cubic-bezier(.4,0,.2,1)',
                    cursor: 'default',
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(60,60,60,0.13)';
                    e.currentTarget.style.transform = 'scale(1.012)';
                    e.currentTarget.style.borderLeft = '5px solid #005C3E';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(60,60,60,0.07)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.borderLeft = '5px solid #73B695';
                }}
            >
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '16px'
                }}>
                    Screen Mockups
                </h2>
                <div style={{
                    maxHeight: '400px',
                    overflow: 'auto',
                    padding: '16px',
                    background: 'white',
                    borderRadius: '6px'
                }}>
                    {renderHtmlContent(additionalHtmlContent1, 'No screen mockups available')}
                </div>
            </div>
        </div>
    );
};

export default FinalReportStage;