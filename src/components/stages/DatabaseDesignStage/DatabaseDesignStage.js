import React, { useEffect, useRef, useState } from 'react';
import { generateUmlUrl } from '../../../helper';

const DatabaseDesignStage = ({ workflowData, updateWorkflowData, setIsLoading }) => {
    const { plantUMLCode, umlUrl, plantUMLFile } = workflowData;
    const [zoomLevel, setZoomLevel] = useState(1);
    const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [validationError, setValidationError] = useState('');
    const containerRef = useRef(null);
    const fileInputRef = useRef();

    // Validate PlantUML code when it changes
    useEffect(() => {
        if (plantUMLCode) {
            validatePlantUMLCode(plantUMLCode);
        } else {
            setValidationError('');
        }
    }, [plantUMLCode]);

    const validatePlantUMLCode = (code) => {
        if (!code || typeof code !== 'string') {
            setValidationError('Invalid PlantUML code format');
            return false;
        }

        const trimmedCode = code.trim();
        if (trimmedCode === '') {
            setValidationError('PlantUML code cannot be empty');
            return false;
        }

        // Check for basic PlantUML structure
        if (!trimmedCode.includes('@startuml') || !trimmedCode.includes('@enduml')) {
            setValidationError('PlantUML code must contain @startuml and @enduml tags');
            return false;
        }

        // Check for basic entity definitions
        if (!trimmedCode.includes('entity') && !trimmedCode.includes('class')) {
            setValidationError('PlantUML code should contain entity or class definitions');
            return false;
        }

        setValidationError('');
        return true;
    };

    const handleCodeChange = (e) => {
        const newCode = e.target.value;
        updateWorkflowData({ plantUMLCode: newCode });

        // Only generate URL if code is valid
        if (validatePlantUMLCode(newCode)) {
            try {
                generateUmlUrl(newCode, (url) => {
                    if (url) {
                        updateWorkflowData({ umlUrl: url });
                    } else {
                        console.error('Failed to generate UML URL');
                    }
                });
            } catch (error) {
                console.error('Error generating UML URL:', error);
            }
        }
    };

    const handleZoomIn = () => {
        setZoomLevel(prev => Math.min(prev + 0.2, 3));
    };

    const handleZoomOut = () => {
        setZoomLevel(prev => Math.max(prev - 0.2, 0.3));
    };

    const handleZoomReset = () => {
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
    };

    const handleMouseDown = (e) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({
                x: e.clientX - panPosition.x,
                y: e.clientY - panPosition.y
            });
        }
    };

    const handleMouseMove = (e) => {
        if (isDragging && zoomLevel > 1) {
            const newX = e.clientX - dragStart.x;
            const newY = e.clientY - dragStart.y;
            setPanPosition({ x: newX, y: newY });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    // Download PlantUML code as .txt
    const handleDownloadTxt = () => {
        const code = workflowData.plantUMLCode || '';
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'plantuml.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // Upload handler for .txt file
    const handleUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setIsLoading && setIsLoading(true);
        try {
            const text = await file.text();
            updateWorkflowData({
                plantUMLCode: text,
                plantUMLFile: file
            });
        } catch (err) {
            alert('Failed to read .txt file');
        } finally {
            setIsLoading && setIsLoading(false);
        }
    };

    // Refresh handler
    const handleRefresh = async () => {
        if (!workflowData.plantUMLFile) return;
        setIsLoading && setIsLoading(true);
        try {
            const text = await workflowData.plantUMLFile.text();
            updateWorkflowData({
                plantUMLCode: text
            });
        } catch (err) {
            alert('Failed to refresh PlantUML code from file');
        } finally {
            setIsLoading && setIsLoading(false);
        }
    };

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: '16px',
                paddingTop: '32px',
            }}>
                <h2 style={{ flex: '0 0 auto' }}>Database Design</h2>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                }}>
                    <button
                        style={{
                            background: plantUMLCode ? 'rgb(0, 92, 62)' : '#9CA3AF',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            fontWeight: '600',
                            cursor: plantUMLCode ? 'pointer' : 'not-allowed',
                            transition: 'background 0.2s',
                        }}
                        onClick={handleDownloadTxt}
                        disabled={!plantUMLCode}
                    >
                        Download PlantUML
                    </button>
                    <input
                        type="file"
                        accept=".txt"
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
                        Upload PlantUML
                    </button>
                    <button
                        style={{
                            background: !plantUMLFile ? '#9CA3AF' : '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: !plantUMLFile ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                            fontWeight: '600'
                        }}
                        onClick={handleRefresh}
                        disabled={!plantUMLFile}
                    >
                        Refresh
                    </button>
                </div>
            </div>

            <div style={{
                display: 'flex',
                width: '100%',
                height: 'calc(100vh - 2vh - 64px - 6vh - 100px)',
                gap: '32px',
                flex: 1
            }}>
                {/* Left side - PlantUML Code */}
                <div style={{
                    width: '30%',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                }}>
                    <h3 style={{
                        marginBottom: '16px'
                    }}>
                        PlantUML Code
                    </h3>
                    {validationError && (
                        <div style={{
                            background: '#fef2f2',
                            border: '1px solid #fecaca',
                            borderRadius: '6px',
                            padding: '12px',
                            marginBottom: '16px',
                            color: '#dc2626',
                            fontSize: '14px'
                        }}>
                            {validationError}
                        </div>
                    )}
                    <div style={{
                        flex: 1,
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        borderRadius: '8px',
                        backgroundColor: '#ffffff',
                        overflow: 'hidden'
                    }}>
                        <textarea
                            value={plantUMLCode}
                            onChange={handleCodeChange}
                            style={{
                                width: '100%',
                                height: '100%',
                                resize: 'none',
                                padding: '16px',
                                border: 'none',
                                backgroundColor: 'transparent',
                                outline: 'none',
                                boxSizing: 'border-box',
                                fontFamily: 'monospace',
                                fontSize: '14px',
                                lineHeight: '1.4'
                            }}
                            placeholder="Enter PlantUML code here..."
                        />
                    </div>
                </div>

                {/* Right side - UML Diagram */}
                <div style={{
                    width: '70%',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                }}>
                    <h3 style={{
                        marginBottom: '16px'
                    }}>
                        Generated UML Diagram
                    </h3>

                    <div style={{
                        flex: 1,
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        borderRadius: '8px',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        {umlUrl && !validationError ? (
                            <div
                                ref={containerRef}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    padding: '16px',
                                    cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
                                    userSelect: 'none'
                                }}
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseLeave}
                            >
                                <img
                                    src={umlUrl}
                                    alt="PlantUML Diagram"
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        width: 'auto',
                                        height: 'auto',
                                        borderRadius: '4px',
                                        transform: `scale(${zoomLevel}) translate(${panPosition.x / zoomLevel}px, ${panPosition.y / zoomLevel}px)`,
                                        transition: isDragging ? 'none' : 'transform 0.2s ease',
                                        pointerEvents: 'none'
                                    }}
                                    onError={(e) => {
                                        console.error('Failed to load UML diagram image');
                                        e.target.style.display = 'none';
                                    }}
                                />
                            </div>
                        ) : (
                            <div style={{
                                color: '#86868b',
                                textAlign: 'center',
                                padding: '40px'
                            }}>
                                <p className="small-text">
                                    {validationError
                                        ? 'Please fix the PlantUML code errors above'
                                        : 'UML diagram will appear here after you modify the code above'
                                    }
                                </p>
                            </div>
                        )}

                        {/* Apple-style Zoom Controls - Bottom Right */}
                        {umlUrl && !validationError && (
                            <div style={{
                                position: 'absolute',
                                bottom: '16px',
                                right: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                zIndex: 10
                            }}>
                                <button
                                    onClick={handleZoomIn}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        border: 'none',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        backdropFilter: 'blur(10px)',
                                        color: '#374151',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                                        e.target.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                                        e.target.style.transform = 'scale(1)';
                                    }}
                                >
                                    +
                                </button>
                                <button
                                    onClick={handleZoomReset}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        border: 'none',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        backdropFilter: 'blur(10px)',
                                        color: '#374151',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                                        e.target.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                                        e.target.style.transform = 'scale(1)';
                                    }}
                                >
                                    1:1
                                </button>
                                <button
                                    onClick={handleZoomOut}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        border: 'none',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        backdropFilter: 'blur(10px)',
                                        color: '#374151',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                                        e.target.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                                        e.target.style.transform = 'scale(1)';
                                    }}
                                >
                                    −
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DatabaseDesignStage;