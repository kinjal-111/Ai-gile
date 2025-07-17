import React, { useEffect, useRef, useState } from 'react';
import { generateUmlUrl } from '../../../helper';

const DatabaseDesignStage = ({ workflowData, updateWorkflowData }) => {
    const { plantUMLCode, umlUrl } = workflowData;
    const [zoomLevel, setZoomLevel] = useState(1);
    const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [validationError, setValidationError] = useState('');
    const containerRef = useRef(null);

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

    return (
        <div className="screen" style={{ width: '100%', overflowX: 'hidden', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <h2>Database Design</h2>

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