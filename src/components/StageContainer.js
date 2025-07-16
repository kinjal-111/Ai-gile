import React from 'react';
import DatabaseDesignStage from './stages/DatabaseDesignStage';
import EpicsFeaturesStage from './stages/EpicsFeaturesStage';
import FinalReportStage from './stages/FinalReportStage';
import ProjectRequirementsStage from './stages/ProjectRequirementsStage';
import ScreenMockupsStage from './stages/ScreenMockupsStage';
import TechnicalDesignStage from './stages/TechnicalDesignStage';
import UserStoriesStage from './stages/UserStoriesStage';

const StageContainer = ({ page, workflowData, updateWorkflowData, setIsLoading }) => {
    const renderStage = () => {
        switch (page) {
            case 0:
                return (
                    <ProjectRequirementsStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 1:
                return (
                    <EpicsFeaturesStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 2:
                return (
                    <DatabaseDesignStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 3:
                return (
                    <UserStoriesStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 4:
                return (
                    <TechnicalDesignStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 5:
                return (
                    <ScreenMockupsStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            case 6:
                return (
                    <FinalReportStage
                        workflowData={workflowData}
                        updateWorkflowData={updateWorkflowData}
                        setIsLoading={setIsLoading}
                    />
                );
            default:
                return <div>Unknown stage</div>;
        }
    };

    return renderStage();
};

export default StageContainer; 