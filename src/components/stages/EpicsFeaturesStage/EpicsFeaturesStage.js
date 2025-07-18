import * as FileSaver from "file-saver";
import React, { useEffect, useState } from 'react';
import * as XLSX from "xlsx";
import './EpicsFeaturesStage.css';

const EpicsFeaturesStage = ({ workflowData, updateWorkflowData }) => {
    const { excelFile, rfd } = workflowData;
    const [flattenedDataForTable, setFlattenedDataForTable] = useState([]);
    const [flattenedDataForExcel, setFlattenedDataForExcel] = useState([]);
    const [uploadError, setUploadError] = useState("");
    const [dataError, setDataError] = useState("");

    useEffect(() => {
        if (!rfd || rfd.trim() === "") {
            setFlattenedDataForTable([]);
            setFlattenedDataForExcel([]);
            setDataError("");
            return;
        }

        let data;
        try {
            // Handle both string and object formats
            data = typeof rfd === "string" ? JSON.parse(rfd) : rfd;
        } catch (error) {
            console.error("Invalid JSON data", error);
            setDataError("Invalid data format. Please regenerate the epics and features.");
            setFlattenedDataForTable([]);
            setFlattenedDataForExcel([]);
            return;
        }

        // Validate data structure
        if (!data || !Array.isArray(data.epics)) {
            console.error("Data is not in the expected format. Expected 'data.epics' to be an array.");
            setDataError("Data structure is invalid. Please regenerate the epics and features.");
            setFlattenedDataForTable([]);
            setFlattenedDataForExcel([]);
            return;
        }

        // Validate each epic has required fields
        const isValidEpic = (epic) => {
            return epic &&
                typeof epic.Epic === 'string' &&
                Array.isArray(epic.Features) &&
                epic.Features.length > 0 &&
                epic.Features.every(feature => typeof feature === 'string');
        };

        if (!data.epics.every(isValidEpic)) {
            console.error("One or more epics have invalid structure");
            setDataError("Some epics have invalid structure. Please regenerate the epics and features.");
            setFlattenedDataForTable([]);
            setFlattenedDataForExcel([]);
            return;
        }

        setDataError(""); // Clear any previous errors

        const tableData = [];
        const excelData = [];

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
                excelData.push({
                    Epic: index === 0 ? epic.Epic : "",
                    Feature: feature,
                });
            });
        });

        setFlattenedDataForTable(tableData);
        setFlattenedDataForExcel(excelData);
    }, [rfd]);

    const handleFileChange = (e) => {
        setUploadError("");
        const file = e.target.files[0];
        if (file && file.name.endsWith('.xlsx')) {
            updateWorkflowData({ excelFile: file });
        } else {
            setUploadError("Please upload a valid .xlsx file.");
        }
    };

    const downloadExcelFile = () => {
        if (flattenedDataForExcel.length === 0) {
            setUploadError("No data available to download.");
            return;
        }

        try {
            const worksheet = XLSX.utils.json_to_sheet(flattenedDataForExcel);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

            const excelBuffer = XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array",
            });
            const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
            FileSaver.saveAs(blob, "grouped_epics_data.xlsx");
        } catch (error) {
            console.error("Error downloading Excel file:", error);
            setUploadError("Error downloading file. Please try again.");
        }
    };

    // Parse uploaded Excel and update table
    const handleRefreshFromExcel = () => {
        setUploadError("");
        if (!excelFile) {
            setUploadError("Please upload an Excel file first.");
            return;
        }
        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: "binary" });
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                const data = XLSX.utils.sheet_to_json(ws);

                // Group by Epic
                const epicsMap = {};
                data.forEach(row => {
                    if (row.Epic && row.Epic.trim() !== "") {
                        if (!epicsMap[row.Epic]) {
                            epicsMap[row.Epic] = [];
                        }
                        epicsMap[row.Epic].push(row.Feature);
                    } else if (Object.keys(epicsMap).length > 0) {
                        // Add feature to last epic if Epic cell is empty
                        const lastEpic = Object.keys(epicsMap)[Object.keys(epicsMap).length - 1];
                        epicsMap[lastEpic].push(row.Feature);
                    }
                });
                const epicsArr = Object.entries(epicsMap).map(([Epic, Features]) => ({ Epic, Features }));
                const newRfd = { epics: epicsArr };
                updateWorkflowData({ rfd: JSON.stringify(newRfd) });
            } catch (error) {
                console.error("Error parsing Excel file:", error);
                setUploadError("Error parsing Excel file. Please check the file format.");
            }
        };
        reader.readAsBinaryString(excelFile);
    };

    return (
        <>
            <div style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                background: 'transparent',
                padding: '24px 0 0 0',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <h2 style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#1A1A1A',
                    marginBottom: '32px',
                    textAlign: 'center'
                }}>Epics and Features</h2>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                    paddingRight: '16px',
                }}>
                    <button
                        onClick={downloadExcelFile}
                        disabled={flattenedDataForExcel.length === 0}
                        style={{
                            background: flattenedDataForExcel.length === 0 ? 'rgb(0, 92, 62)' : '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: flattenedDataForExcel.length === 0 ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                        }}
                    >
                        Download as Excel
                    </button>
                    <label style={{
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
                    }}>
                        <input
                            type="file"
                            accept=".xlsx"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />
                        Upload Excel
                    </label>
                    <button
                        onClick={handleRefreshFromExcel}
                        disabled={!excelFile}
                        style={{
                            background: !excelFile ? '#9CA3AF' : '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: !excelFile ? 'not-allowed' : 'pointer',
                            transition: 'background 0.2s',
                            marginRight: '8px',
                        }}
                    >
                        Refresh
                    </button>
                </div>
            </div>
            <div className="screen screen--wide-table" style={{ position: 'relative', maxHeight: 'calc(100vh - 400px)', overflowY: 'auto', overflowX: 'hidden', background: '#FFFFFF', padding: '32px 0' }}>
                {excelFile && (
                    <div className="small-text" style={{ color: '#059669', marginBottom: '8px', marginTop: '-8px' }}>
                        File uploaded: {excelFile.name}
                    </div>
                )}
                {uploadError && (
                    <div className="small-text" style={{ color: '#ef4444', marginBottom: '8px' }}>{uploadError}</div>
                )}
                {dataError && (
                    <div className="small-text" style={{ color: '#ef4444', marginBottom: '8px' }}>{dataError}</div>
                )}
                <div style={{
                    marginTop: 0,
                    width: '100%',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '32px',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    padding: '0 32px',
                    overflowY: 'auto',
                }}>
                    {flattenedDataForTable.length > 0 && rfd ? (() => {
                        // Group features by Epic
                        let data = typeof rfd === "string" ? JSON.parse(rfd) : rfd;
                        return data.epics.map((epic, idx) => (
                            <div
                                key={epic.Epic + idx}
                                style={{
                                    background: '#F7F9FC',
                                    borderRadius: '10px',
                                    boxShadow: '0 4px 16px 0 rgba(60, 60, 60, 0.16)',
                                    borderLeft: '6px solid #73B695',
                                    width: 380,
                                    minWidth: 280,
                                    maxWidth: 420,
                                    flex: '1 1 380px',
                                    padding: '32px 32px 28px 32px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '22px',
                                    transition: 'box-shadow 0.22s cubic-bezier(.4,0,.2,1), border 0.2s, overflow 0.2s',
                                    position: 'relative',
                                    alignItems: 'flex-start',
                                    cursor: 'default',
                                    boxSizing: 'border-box',
                                    overflowY: 'hidden',
                                    maxHeight: '400px',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.boxShadow = '0 12px 32px 0 rgba(60, 60, 60, 0.22)';
                                    e.currentTarget.style.borderLeft = '6px solid #005C3E';
                                    e.currentTarget.style.overflowY = 'auto';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.boxShadow = '0 4px 16px 0 rgba(60, 60, 60, 0.16)';
                                    e.currentTarget.style.borderLeft = '6px solid #73B695';
                                    e.currentTarget.style.overflowY = 'hidden';
                                }}
                            >
                                <div style={{
                                    fontWeight: 800,
                                    fontSize: '1.35rem',
                                    color: '#005C3E',
                                    marginBottom: '0',
                                    letterSpacing: '-0.5px',
                                    fontFamily: 'inherit',
                                    lineHeight: 1.2,
                                }}>{epic.Epic}</div>
                                <div style={{
                                    width: '100%',
                                    height: '1px',
                                    background: '#F0F3F7',
                                    margin: '0',
                                    borderRadius: '2px',
                                }} />
                                <ul style={{
                                    listStyle: 'none',
                                    padding: 0,
                                    margin: 0,
                                    width: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '18px',
                                }}>
                                    {epic.Features.map((feature, fidx) => (
                                        <li key={fidx} style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '12px',
                                            fontSize: '15.5px',
                                            color: '#1d1d1f',
                                            fontWeight: 500,
                                            lineHeight: 1.5,
                                        }}>
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: 22,
                                                height: 22,
                                                borderRadius: '50%',
                                                background: '#E6F4ED',
                                                color: '#007A3E',
                                                fontSize: '15px',
                                                fontWeight: 700,
                                                flexShrink: 0,
                                                marginTop: '2px',
                                            }}>
                                                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M5 10.5L9 14.5L15 7.5" stroke="#007A3E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <span style={{
                                                wordBreak: 'break-word',
                                                whiteSpace: 'normal',
                                                flex: 1,
                                            }}>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ));
                    })() : (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '200px',
                            textAlign: 'center',
                            width: '100%'
                        }}>
                            <div>
                                <p className="small-text" style={{ color: '#86868b', marginBottom: '8px' }}>
                                    {dataError ? 'Data format error detected.' : 'No epics and features data available.'}
                                </p>
                                <p className="small-text" style={{ color: '#86868b' }}>
                                    Please go back to the previous stage and generate epics & features first.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default EpicsFeaturesStage;