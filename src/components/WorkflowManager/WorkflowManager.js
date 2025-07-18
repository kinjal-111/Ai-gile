import React, { useState } from 'react';
import { generateUmlUrl, readExcelFile, readTextFile, readPdfFile } from '../../helper';
import { loader } from '../../components/Loader';
import { getAIResponse } from '../../services/aiService';
import { getDummyResponse } from '../../services/dummyDataService';
import AppleSidebar from '../AppleSidebar';
import FooterNavigation from '../FooterNavigation/FooterNavigation';
import ProgressBar from '../ProgressBar/ProgressBar';
import StageContainer from '../StageContainer';
import './WorkflowManager.css';

const TOTAL_PAGES = 7;

const WorkflowManager = ({ isDummy }) => {
    const [page, setPage] = useState(0);
    const [visitedPages, setVisitedPages] = useState([
        true, false, false, false, false, false, false, false
    ]);

    // Shared state for all stages
    const [workflowData, setWorkflowData] = useState({
        txtFile: null,
        excelFile: null,
        plantUMLCode: `@startuml\nactor User\nUser -> System : Uploads Project Requirements\nSystem -> User : Provides Workflow Steps\n@enduml`,
        htmlContent: "", // Remove default value to ensure generation triggers
        additionalHtmlContent: "", // Remove default value
        additionalHtmlContent1: "", // Remove default value
        assistantResponse: "",
        umlUrl: "",
        rfd: "",
    });

    // Add a new state to hold the unified text content
    const [inputTextContent, setInputTextContent] = useState("");

    // Helper function to validate and clean AI responses
    const validateAndCleanResponse = (response, promptType) => {
        if (!response || typeof response !== 'string') {
            console.error(`Invalid response for ${promptType}:`, response);
            return null;
        }

        let cleanedResponse = response.trim();

        if (promptType === 'rfp_analyzer') {
            try {
                JSON.parse(cleanedResponse);
            } catch (error) {
                console.error(`Invalid JSON response for ${promptType}:`, error);
                const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    try {
                        JSON.parse(jsonMatch[0]);
                        cleanedResponse = jsonMatch[0];
                    } catch (e) {
                        console.error(`Could not extract valid JSON from response:`, e);
                        return null;
                    }
                } else {
                    return null;
                }
            }
        }
        // Handle PlantUML code cleanup
        else if (promptType === 'data_analyzer') {
            const plantumlMatch = cleanedResponse.match(/@startuml[\s\S]*?@enduml/);
            if (plantumlMatch) {
                cleanedResponse = plantumlMatch[0];
            } else {
                console.warn(`No valid PlantUML diagram found in response for ${promptType}`);
                return null;
            }
        }
        else if (promptType === 'epics' || promptType === 'technical_design' || promptType === 'screen_mockup') {
            // Accept if starts with <!DOCTYPE html>, <html>, <style>, <div>, etc.
            const htmlStartMatch = cleanedResponse.match(/^(\s*<!DOCTYPE html>|<html>|<style>|<div>)/i);
            if (htmlStartMatch) {
                // Accept as is
                return cleanedResponse;
            }
            // Fallback: try to extract main HTML block
            const htmlBlockMatch = cleanedResponse.match(/(\s*<!DOCTYPE html>[\s\S]*<\/html>)|(<html[\s\S]*<\/html>)|(<style[\s\S]*<\/style>)|(<div[\s\S]*<\/div>)/i);
            if (htmlBlockMatch) {
                cleanedResponse = htmlBlockMatch[0];
            } else {
                console.warn(`No valid HTML block found in response for ${promptType}`);
                return null;
            }
        }

        return cleanedResponse;
    };

    // Utility to clean up extra spaces and double whitespaces
    const cleanText = (text) => {
        // Replace multiple spaces/tabs/newlines with a single space or newline
        return text
            .replace(/[ \t]+/g, ' ')      // collapse multiple spaces/tabs to one space
            .replace(/\n{2,}/g, '\n')     // collapse multiple newlines to one newline
            .replace(/ +\n/g, '\n')       // remove trailing spaces before newline
            .replace(/\n +/g, '\n')       // remove leading spaces after newline
            .trim();
    };

    // File upload handler for "Upload Requirements File"
    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        let textContent = "";
        if (file.type === "text/plain") {
            textContent = await readTextFile(file);
        } else if (
            file.type === "application/pdf" ||
            file.name.toLowerCase().endsWith(".pdf")
        ) {
            textContent = await readPdfFile(file);
        } else if (
            file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
            file.name.toLowerCase().endsWith(".xlsx")
        ) {
            textContent = await readExcelFile(file);
        } else if (
            file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
            file.name.toLowerCase().endsWith(".docx")
        ) {
            // Dynamically import and use readDocxFile
            const { readDocxFile } = await import('../../helper');
            textContent = await readDocxFile(file);
        } else {
            alert("Unsupported file type. Please upload a .txt, .pdf, .xlsx, or .docx file.");
            return;
        }

        // Clean up the text to reduce tokens
        const cleanedText = cleanText(textContent);

        // Format the text for GPT input
        const formattedText = `--- File: ${file.name} ---\n${cleanedText}\n--- End of File ---\n`;

        console.log("File content ready for GPT:", formattedText);

        setInputTextContent(formattedText);
        setWorkflowData(prev => ({
            ...prev,
            txtFile: file, // Keep reference if needed
            inputTextContent: formattedText // Store for GPT input
        }));
    };

    // Generation logic for each stage
    const handleGenerateAndContinue = async () => {
        // Set loader time based on page
        let rtime = 2000;
        if (page === 0) rtime = 3000;
        else if (page === 1) rtime = 5000;
        else if (page === 2) rtime = 6000;
        else if (page === 3) rtime = 6000;
        else if (page === 4) rtime = 6000;

        loader.show();
        try {
            await new Promise(resolve => setTimeout(resolve, rtime));
            if (isDummy) {
                // Always set all previous and next dummy data up to the NEXT stage (for all stages)
                let newData = {};
                const nextPage = page + 1;
                console.log('Dummy mode: Setting data for next page:', nextPage);

                if (nextPage >= 0) {
                    newData.rfd = getDummyResponse('rfp_analyzer');
                }
                if (nextPage >= 1) {
                    newData.plantUMLCode = getDummyResponse('data_analyzer');
                    newData.umlUrl = generateUmlUrl(newData.plantUMLCode);
                }
                if (nextPage >= 2) {
                    newData.htmlContent = getDummyResponse('epics'); // User Stories stage expects htmlContent
                    console.log('Setting User Stories data:', newData.htmlContent.substring(0, 100) + '...');
                }
                if (nextPage >= 3) {
                    newData.additionalHtmlContent = getDummyResponse('technical_design'); // Technical Design stage expects additionalHtmlContent
                }
                if (nextPage >= 4) {
                    newData.additionalHtmlContent1 = getDummyResponse('screen_mockup'); // Screen Mockups stage expects additionalHtmlContent1
                }
                // For Final Report, ensure all fields are set as expected
                if (nextPage >= 5) {
                    // No new dummy data, but ensure all fields are set for summary
                    newData.htmlContent = newData.htmlContent || getDummyResponse('epics');
                    newData.additionalHtmlContent = newData.additionalHtmlContent || getDummyResponse('technical_design');
                    newData.additionalHtmlContent1 = newData.additionalHtmlContent1 || getDummyResponse('screen_mockup');
                }
                console.log('Final newData to be set:', Object.keys(newData));
                setWorkflowData(prev => ({ ...prev, ...newData }));
            } else {
                // AI mode - generate content based on current page
                let response;
                let newData = {};

                if (page === 0) {
                    // Generate Epics & Features
                    let fileContent;
                    if (inputTextContent) {
                        fileContent = inputTextContent;
                    } else if (workflowData.txtFile) {
                        fileContent = await readTextFile(workflowData.txtFile);
                    } else {
                        fileContent = "Sample project requirements for a food delivery platform";
                    }
                    response = await getAIResponse(fileContent, "rfp_analyzer");
                    const cleanedResponse = validateAndCleanResponse(response, 'rfp_analyzer');
                    if (cleanedResponse) {
                        newData.rfd = cleanedResponse;
                    } else {
                        throw new Error("Failed to generate valid epics and features data");
                    }
                } else if (page === 1) {
                    // Generate Database Design
                    let fileContent;
                    if (workflowData.excelFile) {
                        fileContent = await readExcelFile(workflowData.excelFile);
                    } else {
                        fileContent = workflowData.rfd || "Sample epics and features data";
                    }
                    debugger
                    response = await getAIResponse(fileContent, "data_analyzer");
                    const cleanedResponse = validateAndCleanResponse(response, 'data_analyzer');
                    if (cleanedResponse) {
                        newData.plantUMLCode = cleanedResponse;
                        newData.umlUrl = generateUmlUrl(cleanedResponse);
                    } else {
                        throw new Error("Failed to generate valid database design");
                    }
                } else if (page === 2) {
                    // Generate User Stories
                    const fileContent = workflowData.rfd + workflowData.plantUMLCode;
                    response = await getAIResponse(fileContent, "epics");
                    const cleanedResponse = validateAndCleanResponse(response, 'epics');
                    if (cleanedResponse) {
                        newData.htmlContent = cleanedResponse;
                    } else {
                        throw new Error("Failed to generate valid user stories");
                    }
                } else if (page === 3) {
                    // Generate Technical Design
                    response = await getAIResponse(workflowData.htmlContent, "technical_design");
                    const cleanedResponse = validateAndCleanResponse(response, 'technical_design');
                    if (cleanedResponse) {
                        newData.additionalHtmlContent = cleanedResponse;
                    } else {
                        throw new Error("Failed to generate valid technical design");
                    }
                } else if (page === 4) {
                    // Generate Screen Mockups
                    const screenMockupInput = workflowData.additionalHtmlContent + "\n" + workflowData.htmlContent;
                    console.log('Screen Mockup input:', screenMockupInput);
                    response = await getAIResponse(screenMockupInput, "screen_mockup");
                    const cleanedResponse = validateAndCleanResponse(response, 'screen_mockup');
                    if (cleanedResponse) {
                        newData.additionalHtmlContent1 = cleanedResponse;
                    } else {
                        throw new Error("Failed to generate valid screen mockups");
                    }
                }

                if (Object.keys(newData).length > 0) {
                    setWorkflowData(prev => ({ ...prev, ...newData }));
                }
            }
            // Wait a tick to ensure state is set before navigating
            await new Promise(resolve => setTimeout(resolve, 0));
            // After generation, move to next page
            setPage(prevPage => {
                const nextPage = prevPage + 1;
                setVisitedPages(prevVisited => {
                    const newVisited = [...prevVisited];
                    newVisited[nextPage] = true;
                    return newVisited;
                });
                return nextPage;
            });
        } catch (err) {
            console.error("Error generating artifact:", err);
            alert(`Error generating artifact: ${err.message}. Please try again.`);
        } finally {
            loader.hide();
        }
    };

    const handlePrev = () => {
        setPage(prevPage => Math.max(prevPage - 1, 0));
    };

    const handleNext = () => {
        setPage(prevPage => {
            const nextPage = prevPage + 1;
            setVisitedPages(prevVisited => {
                const newVisited = [...prevVisited];
                newVisited[nextPage] = true;
                return newVisited;
            });
            return nextPage;
        });
    };

    // Logic for button label and enabling/disabling
    let canGoNext = false;
    let nextLabel = 'Next';
    if (page === 0) {
        canGoNext = !!workflowData.txtFile || isDummy;
        nextLabel = 'Generate Epics & Features';
    } else if (page === 1) {
        canGoNext = !!workflowData.rfd || isDummy;
        nextLabel = 'Generate Database Design';
    } else if (page === 2) {
        canGoNext = !!workflowData.plantUMLCode || isDummy;
        nextLabel = 'Generate User Stories';
    } else if (page === 3) {
        canGoNext = !!workflowData.htmlContent || isDummy;
        nextLabel = 'Generate Technical Design';
    } else if (page === 4) {
        canGoNext = !!workflowData.additionalHtmlContent || isDummy;
        nextLabel = 'Generate Screen Mockups';
    } else if (page === 5) {
        canGoNext = !!workflowData.additionalHtmlContent1 || isDummy;
        nextLabel = 'Continue to Summary';
    } else if (page === 6) {
        canGoNext = true;
        nextLabel = 'Finish';
    }

    // For stages that require generation, Next always triggers generation for pages 0-4
    const onNext = () => {
        console.log('onNext called - page:', page, 'isDummy:', isDummy);
        console.log('Current workflowData:', {
            rfd: !!workflowData.rfd,
            plantUMLCode: !!workflowData.plantUMLCode,
            htmlContent: !!workflowData.htmlContent,
            additionalHtmlContent: !!workflowData.additionalHtmlContent,
            additionalHtmlContent1: !!workflowData.additionalHtmlContent1
        });

        if (page >= 0 && page <= 4) {
            // Always trigger generation for pages 0-4
            handleGenerateAndContinue();
        } else {
            // For summary/finish pages, just go to next
            handleNext();
        }
    };

    const updateWorkflowData = (updates) => {
        setWorkflowData(prev => ({ ...prev, ...updates }));
    };

    return (
        <>
            <ProgressBar page={page} />
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                height: '100vh',
                width: '100vw',
                overflow: 'hidden',
            }}>
                <AppleSidebar page={page} setPage={setPage} visitedPages={visitedPages} />
                <div className="content" style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '40px',
                    paddingBottom: '100px', // Padding to account for footer
                    overflowY: 'auto',
                    height: '100vh',
                    boxSizing: 'border-box',
                    marginLeft: '260px', // Ensure content starts after sidebar
                }}>
                    <StageContainer
                        page={page}
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        handleFileUpload={handleFileUpload}
                    />
                </div>
            </div>
            <FooterNavigation
                page={page}
                totalPages={TOTAL_PAGES}
                onPrev={handlePrev}
                onNext={onNext}
                isGenerating={false}
                canGoNext={canGoNext}
                nextLabel={nextLabel}
            />
        </>
    );
};

export default WorkflowManager;