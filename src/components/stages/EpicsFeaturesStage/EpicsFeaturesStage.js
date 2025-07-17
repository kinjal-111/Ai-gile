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
        <div className="screen screen--wide-table" style={{ position: 'relative', maxHeight: 'calc(100vh - 220px)', overflowY: 'auto' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: '16px',
                paddingTop: '32px',
            }}>
                <h2>Epics and Features</h2>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center',
                }}>
                    <button
                        onClick={downloadExcelFile}
                        disabled={flattenedDataForExcel.length === 0}
                        style={{
                            background: flattenedDataForExcel.length === 0 ? '#9CA3AF' : 'rgb(0, 92, 62)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 16px',
                            boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                            cursor: flattenedDataForExcel.length === 0 ? 'not-allowed' : 'pointer',
                            fontWeight: '600',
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
                        fontWeight: '600',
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
                            fontWeight: '600',
                            transition: 'background 0.2s',
                        }}
                    >
                        Refresh
                    </button>
                </div>
            </div>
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
            <div className="table-scroll-wrapper" style={{ marginTop: 0, width: '100%' }}>
                {flattenedDataForTable.length > 0 ? (
                    <table className="table table-bordered" style={{ width: '100%' }}>
                        <thead>
                            <tr>
                                <th style={{ width: '30%' }}>Epic</th>
                                <th>Features</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flattenedDataForTable.map((row, index) => (
                                <tr key={index}>
                                    {row.Epic && <td rowSpan={row.RowSpan}>{row.Epic}</td>}
                                    <td>{row.Feature}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '200px',
                        textAlign: 'center'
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
    );
};

export default EpicsFeaturesStage; 