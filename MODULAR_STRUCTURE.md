# Modular Structure

This document explains the new modular structure of the SDLC Accelerate application, which allows you to work on each stage (prompt) separately.

## Architecture Overview

The application has been refactored from a monolithic `App.js` into a modular component-based architecture:

```
src/
├── App.js                          # Main app entry point
├── components/
│   ├── WorkflowManager.js          # Main workflow orchestrator
│   ├── ProgressBar.js              # Progress indicator
│   ├── Sidebar.js                  # Navigation sidebar
│   ├── StageContainer.js           # Stage router
│   └── stages/                     # Individual stage components
│       ├── ProjectRequirementsStage.js
│       ├── EpicsFeaturesStage.js
│       ├── DatabaseDesignStage.js
│       ├── UserStoriesStage.js
│       ├── TechnicalDesignStage.js
│       ├── ScreenMockupsStage.js
│       └── FinalReportStage.js
├── services/
│   └── aiService.js                # AI service integration
├── prompts/                        # Prompt templates
│   ├── rfp_analyzer.js
│   ├── data_analyzer.js
│   ├── epics.js
│   ├── technical_design.js
│   └── screen_mockup.js
└── helper.js                       # Utility functions
```

## Improved UX Flow

The application now follows a more intuitive workflow:

1. **Current Stage**: Shows the artifact from the previous stage
2. **Generate Button**: Creates the artifact for the NEXT stage
3. **Visual Feedback**: Button changes to show completion status
4. **Navigation**: User can then proceed to see the generated artifact

This design makes much more sense because:
- You can see what you're working with (current artifact)
- You generate what you need for the next step
- Clear visual feedback on completion
- Logical progression through the workflow

## How to Work on Each Stage Separately

### 1. Project Requirements Stage (`ProjectRequirementsStage.js`)
- **Purpose**: Handles file upload and displays uploaded requirements
- **Generates**: Epics and Features for the next stage
- **Prompt**: Uses `rfp_analyzer` prompt
- **Key Features**:
  - File upload interface with immediate content display
  - Requirements preview
  - Generate button that creates epics & features
  - Visual completion feedback
- **To Modify**: Edit the component logic, UI, or the `rfp_analyzer.js` prompt

### 2. Epics and Features Stage (`EpicsFeaturesStage.js`)
- **Purpose**: Displays epics and features data from previous stage
- **Generates**: Database design for the next stage
- **Prompt**: Uses `data_analyzer` prompt
- **Key Features**:
  - Data table display of epics and features
  - Excel file upload (optional)
  - Excel export functionality
  - Generate button that creates database design
  - Visual completion feedback
- **To Modify**: Edit the component logic, table display, or the `data_analyzer.js` prompt

### 3. Database Design Stage (`DatabaseDesignStage.js`)
- **Purpose**: Shows UML diagram and PlantUML code from previous stage
- **Generates**: User stories for the next stage
- **Prompt**: Uses `epics` prompt
- **Key Features**:
  - PlantUML code editor
  - Real-time UML diagram preview
  - Generate button that creates user stories
  - Visual completion feedback
- **To Modify**: Edit the UML generation logic, editor interface, or the `epics.js` prompt

### 4. User Stories Stage (`UserStoriesStage.js`)
- **Purpose**: Displays user stories from previous stage
- **Generates**: Technical design for the next stage
- **Prompt**: Uses `technical_design` prompt
- **Key Features**:
  - User stories display
  - Generate button that creates technical design
  - Visual completion feedback
- **To Modify**: Edit the user stories display logic or the `technical_design.js` prompt

### 5. Technical Design Stage (`TechnicalDesignStage.js`)
- **Purpose**: Shows technical design document from previous stage
- **Generates**: Screen mockups for the next stage
- **Prompt**: Uses `screen_mockup` prompt
- **Key Features**:
  - Technical design document display
  - Generate button that creates screen mockups
  - Visual completion feedback
- **To Modify**: Edit the technical design display logic or the `screen_mockup.js` prompt

### 6. Screen Mockups Stage (`ScreenMockupsStage.js`)
- **Purpose**: Displays screen mockups from previous stage
- **Generates**: Nothing (final generation stage)
- **Key Features**:
  - Screen mockups display
  - Completion message
  - Ready for final summary
- **To Modify**: Edit the mockup display logic

### 7. Final Report Stage (`FinalReportStage.js`)
- **Purpose**: Shows comprehensive project summary
- **Key Features**:
  - All artifacts display
  - Summary view
  - No generation (display only)
- **To Modify**: Edit the summary layout and display logic

## Working with Prompts

Each stage uses specific prompts located in the `src/prompts/` directory:

- `rfp_analyzer.js` - Analyzes project requirements to create epics & features
- `data_analyzer.js` - Processes epics & features to create database design
- `epics.js` - Generates user stories from database design
- `technical_design.js` - Creates technical design from user stories
- `screen_mockup.js` - Generates screen mockups from technical design

To modify a prompt:
1. Navigate to the appropriate prompt file in `src/prompts/`
2. Edit the prompt template
3. Test the changes by running the application

## State Management

The application uses a centralized state management approach:

- **WorkflowManager**: Manages the overall workflow state
- **workflowData**: Contains all shared data between stages
- **updateWorkflowData**: Function to update shared state
- **setIsLoading**: Function to control loading states

## Adding New Stages

To add a new stage:

1. Create a new component in `src/components/stages/`
2. Add the stage to `StageContainer.js`
3. Update the navigation in `Sidebar.js`
4. Update the progress calculation in `ProgressBar.js`
5. Add any necessary prompts to `src/prompts/`

## Benefits of This Structure

1. **Separation of Concerns**: Each stage is isolated and can be developed independently
2. **Maintainability**: Easier to find and fix issues in specific stages
3. **Scalability**: Easy to add new stages or modify existing ones
4. **Testing**: Each component can be tested in isolation
5. **Collaboration**: Multiple developers can work on different stages simultaneously
6. **Intuitive UX**: Clear workflow progression with visual feedback
7. **Logical Flow**: Each stage shows current work and generates next step

## Development Workflow

1. **Identify the stage** you want to work on
2. **Navigate to the component** in `src/components/stages/`
3. **Make your changes** to the component logic, UI, or prompts
4. **Test the changes** by running the application
5. **Iterate** until the stage works as expected

## UX Improvements Made

- **Clear Purpose**: Each stage shows what it's displaying and what it's generating
- **Visual Feedback**: Buttons change color and text when generation is complete
- **Logical Flow**: Generate for next stage, then navigate to see results
- **Error Handling**: Clear messages when previous stage data is missing
- **Completion States**: Visual indicators when ready to proceed

This modular structure makes it much easier to work on specific parts of the application without affecting other stages, while providing a much more intuitive user experience. 