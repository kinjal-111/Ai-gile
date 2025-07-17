// Dummy data service for consistent testing
export const getDummyResponse = (prompt) => {
    switch (prompt) {
        case "rfp_analyzer":
            return `
{
    "epics": [
        {
            "Epic": "Claims Reserving Automation",
            "Features": [
                "API Reserve Integration: Automatically set reserves using DEA API for personal auto claims to ensure consistency and accuracy.",
                "Reserve Refresh Schedule: Implement daily batch updates to refresh model reserves every 30 days until claim closure for better reserve tracking.",
                "Eroding Reserve Adjustments: Enable modeled reserves to erode with payments, ensuring reserve accuracy over time.",
                "Invalid Reserve Handling: Notify adjusters to manually create case reserves when API or average reserve lookup fails, maintaining operational integrity.",
                "Reserve Override Capability: Allow adjusters to override modeled reserves with case reserves when sufficient claim information is available.",
                "Override Tracking Dashboard: Develop KPIs to monitor overridden reserve values for accountability and performance evaluation.",
                "Bulk Reserve Update API: Facilitate efficient batch processing of multiple exposures using a bulk update API."
            ]
        },
        {
            "Epic": "Claims Center Functionality Enhancements",
            "Features": [
                "Case Reserve Transition Rules: Define guidelines for transitioning reserves from average to case after 90 days or when thresholds are exceeded.",
                "Partial Payment Reserve Adjustments: Ensure reserves are increased before partial payments are made to prevent reserve underestimation.",
                "Final Payment Reserve Closure: Automate reserve closure and adjustment to zero for final payments, streamlining claim resolution.",
                "VIN Service Integration: Retrieve vehicle-specific reserve data using VIN lookup to improve reserve accuracy.",
                "Downstream System Compatibility: Update mainframe stat edits and reporting processes to accommodate the new reserve type.",
                "Typelist Expansion: Add 'Modeled Reserve' type to ReserveSourceType typelist for clear reserve identification.",
                "Error Handling Mechanisms: Implement fallback processes for invalid or missing reserve data to minimize disruptions."
            ]
        },
        {
            "Epic": "Model Validation and Monitoring",
            "Features": [
                "Metric Evaluation Framework: Establish AUC and error metrics to evaluate the model's accuracy and reliability.",
                "Business Validation Process: Collaborate with Corporate Actuary to review predictions against open claims for validation.",
                "Daily Monitoring Reports: Generate daily feature and prediction reports for open claims to ensure model stability.",
                "Hold-out Test Data Evaluation: Validate the model using a separate dataset to ensure robust predictive performance.",
                "Lift Charts Development: Create visualizations to assess model effectiveness in predicting reserve values.",
                "Prediction Spot Checks: Conduct manual reviews of predictions to identify discrepancies and improve model reliability.",
                "Open Claims Prediction Export: Export prediction results into spreadsheets for detailed business review and adjustments."
            ]
        },
        {
            "Epic": "Claims Adjuster Training and Enablement",
            "Features": [
                "Reserve Adjustment Guidelines: Provide adjusters with clear rules for transitioning reserves to case or custom amounts.",
                "Policy Limit Awareness Training: Educate adjusters on identifying claims that may exceed policy limits early.",
                "Eroding Reserve Overview: Train adjusters on the logic and benefits of modeled reserve erosion for accurate claim tracking.",
                "Override Documentation Standards: Ensure adjusters document reasons for reserve overrides to maintain accountability.",
                "Process Update Awareness: Familiarize adjusters with new workflows for reserve handling and model integration.",
                "Dashboard Utilization Training: Train adjusters on interpreting KPIs for overridden reserves to enhance decision-making.",
                "Reserve Type Recognition: Help adjusters identify reserve types and understand implications on claim processing."
            ]
        },
        {
            "Epic": "API and Middleware Development",
            "Features": [
                "Mulesoft API Integration: Build an API endpoint to facilitate reserve setting and batch updates for Claims Center.",
                "Schema Definition Compliance: Ensure API schema aligns with Claims Reserve API-Mulesoft interface requirements.",
                "OpenAPI Spec Implementation: Develop APIs using OpenAPI standards for seamless integration and scalability.",
                "Sync with DEA Systems: Establish synchronization protocols for bulk updates between CC and DEA systems.",
                "Clustered API Calls: Optimize bulk processing by reducing API call volumes through clustering mechanisms.",
                "Error Handling in Middleware: Implement robust error handling in Mule API to manage invalid reserve responses effectively.",
                "Reserve Source Field Updates: Add a new field to capture reserve source types and adjust downstream logic accordingly."
            ]
        },
        {
            "Epic": "Downstream Impact Management",
            "Features": [
                "Mainframe Compatibility Assessment: Analyze and update mainframe modules to accommodate new reserve types.",
                "Curation Logic Updates: Modify existing curation logic to handle 'Modeled Reserve' values without breaking functionality.",
                "Field Impact Analysis: Identify and update all fields impacted by reserve type changes to maintain processing accuracy.",
                "Default Value Adjustments: Ensure default logic handles 'Modeled Reserve' correctly without disrupting existing workflows.",
                "Error Code Rectification: Address errors in online CICS screens to improve user experience and reporting accuracy.",
                "Collaboration with DEA Teams: Engage DEA to align on reserve type changes and downstream impacts.",
                "Field Validation Rules: Implement validation rules for the new ReserveSourceType field to ensure data integrity."
            ]
        },
        {
            "Epic": "Claims Reserving Analytics",
            "Features": [
                "Data Lake Integration: Ensure reserve type data flows correctly into the data lake for advanced analytics.",
                "Custom Reporting Enhancements: Develop reports to track reserve adjustments and overrides for business insights.",
                "Predictive Model Analysis: Use analytics to refine predictive models and improve reserve accuracy.",
                "Claim Reserve Trend Monitoring: Analyze trends in reserve changes to identify patterns and opportunities for improvement.",
                "Actuary Collaboration Framework: Provide actuaries with access to model predictions and metrics for continuous validation.",
                "Reserve Adjustment Insights: Deliver actionable insights on reserve adjustments to improve claim outcomes.",
                "Historical Data Analysis: Leverage historical claims data to train and validate reserve prediction models."
            ]
        },
        {
            "Epic": "Policy Holder Experience Improvements",
            "Features": [
                "Accurate Reserve Allocations: Ensure reserves are set accurately to minimize disputes and improve customer satisfaction.",
                "Transparent Claims Handling: Provide policyholders with clarity on reserve adjustments and claim outcomes.",
                "Timely Claim Resolutions: Automate reserve updates to expedite claims processing and closure.",
                "Policy Limit Notifications: Alert policyholders when claims approach their policy limits for proactive communication.",
                "Improved Adjuster Efficiency: Enable faster reserve setting and adjustments to reduce claim handling times.",
                "Consistent Claims Outcomes: Use predictive modeling to ensure equitable and consistent reserve allocations.",
                "Enhanced Communication Channels: Develop tools to keep policyholders informed about claim progress and reserve updates."
            ]
        },
        {
            "Epic": "System Stability and Compliance",
            "Features": [
                "Reserve Name Consistency: Standardize reserve naming conventions to ensure alignment across systems.",
                "Boolean Field Logic Updates: Replace existing boolean logic with ReserveSourceType field for improved clarity.",
                "System-Wide Impact Analysis: Conduct thorough reviews to identify and mitigate system-wide impacts of reserve changes.",
                "Compliance with PCI Standards: Ensure all reserve-related processes align with PCI compliance requirements.",
                "Error Mitigation Strategies: Develop contingency plans for handling errors in reserve calculations and updates.",
                "System Monitoring Tools: Implement monitoring tools to track reserve changes and system performance.",
                "Cross-System Data Validation: Establish checks to ensure reserve data accuracy across integrated systems."
            ]
        }
    ]
}
`;
        case "data_analyzer":
            return `@startuml
skinparam class {
    BackgroundColor White
    ArrowColor Black
    BorderColor Black
}

' Core Entities
entity "Claim" as CLM {
    * claim_id: UUID
    --
    claim_status: String
    creation_date: Date
    closure_date: Date
    policy_id: UUID
}

entity "Reserve" as RSV {
    * reserve_id: UUID
    --
    reserve_amount: Decimal
    reserve_source_type: String
    last_updated: DateTime
    reserve_status: String
}

entity "Payment" as PAY {
    * payment_id: UUID
    --
    payment_amount: Decimal
    payment_date: Date
    payment_type: String
    claim_id: UUID
}

entity "Adjuster" as ADJ {
    * adjuster_id: UUID
    --
    name: String
    email: String
    role: String
    region: String
}

entity "ReservingModel" as MOD {
    * model_id: UUID
    --
    model_name: String
    model_version: String
    accuracy: Decimal
    last_trained_date: Date
    status: String
}

entity "APIRequest" as API {
    * request_id: UUID
    --
    request_type: String
    request_status: String
    created_date: DateTime
    response_time: Integer
}

entity "Override" as OVR {
    * override_id: UUID
    --
    reason: String
    override_date: Date
    approved_by: String
    override_status: String
}

entity "VINLookup" as VIN {
    * vin_id: UUID
    --
    vin_number: String
    vehicle_type: String
    reserve_amount: Decimal
    lookup_date: Date
}

' Junction Tables for Relationships
entity "ClaimReserve" as CLM_RSV {
    * claim_reserve_id: UUID
    --
    claim_id: UUID
    reserve_id: UUID
    association_date: Date
}

entity "AdjusterClaim" as ADJ_CLM {
    * adjuster_claim_id: UUID
    --
    adjuster_id: UUID
    claim_id: UUID
    assignment_date: Date
}

' Relationships
CLM ||--o{ CLM_RSV
RSV ||--o{ CLM_RSV
CLM ||--o{ PAY
ADJ ||--o{ ADJ_CLM
CLM ||--o{ ADJ_CLM
RSV ||--|| MOD
RSV ||--|| OVR
RSV ||--o{ VIN
API }o--|| RSV

@enduml`;
        case "epics":
            return `
<style>
    .user-story {
        background-color: #ffffff;
        border: 0.5px solid rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 24px;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .title {
        color: #1d1d1f;
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 16px;
        letter-spacing: -0.01em;
        line-height: 1.3;
    }

    .persona {
        background-color: rgba(0, 122, 255, 0.05);
        padding: 16px;
        border-radius: 6px;
        margin-bottom: 20px;
        border-left: 3px solid #007AFF;
        font-size: 15px;
        line-height: 1.5;
        color: #1d1d1f;
    }

    .description {
        margin: 20px 0;
        line-height: 1.5;
        font-size: 15px;
        color: #1d1d1f;
    }

    .section-header {
        color: #1d1d1f;
        font-weight: 600;
        margin: 20px 0 12px 0;
        font-size: 16px;
        letter-spacing: -0.01em;
    }

    .acceptance-criteria {
        background-color: #f5f5f7;
        padding: 16px;
        border-radius: 6px;
        border-left: 3px solid #34C759;
        font-size: 14px;
        line-height: 1.4;
        color: #1d1d1f;
    }

    .metadata {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 12px;
        margin-top: 20px;
    }

    .metadata-item {
        background-color: #f5f5f7;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 13px;
        color: #1d1d1f;
        font-weight: 500;
    }
</style>

<div class="user-story">
    <div class="title">Integrate DEA API for Reserve Setting</div>
    <div class="persona">
        As a claims adjuster,<br> I want reserves to be automatically set using the DEA API,<br> So that I can ensure consistency and accuracy in reserve calculations.
    </div>

    <div class="description">
        This feature leverages DEA API to automate reserve setting for personal auto claims, ensuring reserve accuracy and reducing manual errors. It enhances consistency across claims processing workflows.
    </div>

    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a personal auto claim is created<br> WHEN the DEA API is triggered<br> THEN the reserve is automatically set based on the DEA model prediction<br><br> 
        2. GIVEN the DEA API call fails<br> WHEN an error occurs<br> THEN a fallback mechanism sets an average reserve value<br><br> 
        3. GIVEN the reserve is set successfully<br> WHEN the adjuster reviews the claim<br> THEN the reserve amount is visible in the claim details.
    </div>

    <div class="metadata">
        <div class="metadata-item">Story Points: 8</div>
        <div class="metadata-item">Priority: High</div>
        <div class="metadata-item">Epic Link: Claims Reserving Automation</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Implement Reserve Refresh Scheduling</div>
    <div class="persona">
        As a claims administrator,<br> I want reserves to refresh every 30 days until claim closure,<br> So that reserves remain aligned with updated claim data.
    </div>

    <div class="description">
        This feature ensures reserves are recalculated and refreshed daily for active claims, improving reserve accuracy over time. It helps track reserve changes throughout the claim lifecycle.
    </div>

    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a claim is active<br> WHEN the 30-day period elapses<br> THEN the reserve is refreshed automatically based on the latest model data<br><br> 
        2. GIVEN a claim is closed<br> WHEN the reserve refresh job runs<br> THEN the claim is excluded from the refresh process<br><br> 
        3. GIVEN a daily reserve refresh job is scheduled<br> WHEN the batch job executes<br> THEN all eligible claims are updated within 24 hours.
    </div>

    <div class="metadata">
        <div class="metadata-item">Story Points: 5</div>
        <div class="metadata-item">Priority: Medium</div>
        <div class="metadata-item">Epic Link: Claims Reserving Automation</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Enable Reserve Erosion with Payments</div>
    <div class="persona">
        As a claims adjuster,<br> I want reserves to erode with payments made on claims,<br> So that reserve accuracy is maintained throughout the claim lifecycle.
    </div>

    <div class="description">
        This feature adjusts the modeled reserve amounts dynamically as payments are made, ensuring that reserves reflect the remaining liabilities accurately. It minimizes reserve overestimations.
    </div>

    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a payment is made on a claim<br> WHEN the payment is processed<br> THEN the reserve amount is reduced by the payment amount<br><br> 
        2. GIVEN the reserve reaches zero<br> WHEN payments exceed the modeled reserve<br> THEN no further reserve adjustment occurs<br><br> 
        3. GIVEN a claim has multiple exposures<br> WHEN payments apply to specific exposures<br> THEN reserves erode only for those exposures.
    </div>

    <div class="metadata">
        <div class="metadata-item">Story Points: 8</div>
        <div class="metadata-item">Priority: High</div>
        <div class="metadata-item">Epic Link: Claims Reserving Automation</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Notify Adjusters for Invalid Reserves</div>
    <div class="persona">
        As a claims adjuster,<br> I want to be notified when the reserve calculation fails,<br> So that I can create case reserves manually to maintain workflow integrity.
    </div>

    <div class="description">
        This feature ensures adjusters are informed promptly when API or average reserve calculations fail, allowing them to intervene manually to set reserves. It prevents gaps in claim processing.
    </div>

    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN an API call fails for reserve calculation<br> WHEN a claim is created<br> THEN an error notification is sent to the assigned adjuster<br><br> 
        2. GIVEN no average reserve is available<br> WHEN the reserve calculation fails<br> THEN a default reserve value is not set, and the adjuster is notified<br><br> 
        3. GIVEN an adjuster receives a notification<br> WHEN they access the claim<br> THEN they can manually create a case reserve.
    </div>

    <div class="metadata">
        <div class="metadata-item">Story Points: 5</div>
        <div class="metadata-item">Priority: High</div>
        <div class="metadata-item">Epic Link: Claims Reserving Automation</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Allow Reserve Overrides by Adjusters</div>
    <div class="persona">
        As a claims adjuster,<br> I want to override modeled reserves with case reserves,<br> So that I can account for unique claim scenarios with sufficient information.
    </div>

    <div class="description">
        This feature allows adjusters to manually override modeled reserves when they have enough claim-specific details. Override capabilities ensure flexibility in reserve handling for complex claims.
    </div>

    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a modeled reserve is set<br> WHEN an adjuster overrides it<br> THEN the new reserve value is stored as a case reserve<br><br> 
        2. GIVEN an override is performed<br> WHEN the claim data changes<br> THEN the case reserve remains unchanged unless re-overridden<br><br> 
        3. GIVEN an override is logged<br> WHEN analytics are run<br> THEN the override reason and timestamp appear in the dashboard.
    </div>

    <div class="metadata">
        <div class="metadata-item">Story Points: 8</div>
        <div class="metadata-item">Priority: Medium</div>
        <div class="metadata-item">Epic Link: Claims Reserving Automation</div>
    </div>
</div>`;
        case "technical_design":
            return `<html>
<head>
    <title>Technical Design Document</title>
    <style>
        .tdd-body {
            margin: 32px;
            padding: 32px 48px;
            background-color: #f8fafc;
            color: #1d1d1f;
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
            line-height: 1.7;
            border-radius: 12px;
            box-shadow: 0 2px 16px rgba(0,0,0,0.04);
            font-weight: 300;
            border: 0.5px solid rgba(0, 0, 0, 0.1);
        }
        h2.tdd-h2 {
            font-size: 24px;
            font-weight: 500;
            margin-bottom: 8px;
            padding-bottom: 2px;
        }
        h3.tdd-h3 {
            font-size: 20px;
            font-weight: 400;
            margin-bottom: 6px;
        }
        section.tdd-section {
            margin-bottom: 20px;
            padding-top: 4px;
            padding-bottom: 4px;
            border-bottom: 1px solid #e0e0e0;
            font-weight: 400;
        }
        table.tdd-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
            font-weight: 400;
        }
        table.tdd-table th {
            background-color: #f5f5f7;
            padding: 8px;
            text-align: left;
            font-weight: 500;
        }
        table.tdd-table td {
            padding: 8px;
            border-bottom: 1px solid #e0e0e0;
            font-weight: 400;
        }
        table.tdd-table tr:nth-child(even) {
            background-color: #fbfbfb;
        }
        div.tdd-metadata {
            background-color: #f9f9f9;
            padding: 16px;
            border-left: 4px solid #007AFF;
            border-radius: 6px;
            margin: 12px 0;
            font-weight: 400;
        }
        div.tdd-highlight {
            background-color: #fffbe6;
            border-left: 4px solid #ffd700;
            padding: 16px;
            margin: 12px 0;
            border-radius: 6px;
            font-weight: 400;
        }
        code.tdd-code-block {
            font-family: "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
            background-color: #f5f5f7;
            border-left: 3px solid #007AFF;
            padding: 8px;
            display: block;
            margin-bottom: 12px;
            font-weight: 400;
        }
        .tdd-risk-high {
            background-color: #ffe6e6;
            color: #c00;
            font-weight: 400;
            padding: 10px;
            border-left: 4px solid #c00;
            border-radius: 6px;
        }
        .tdd-risk-medium {
            background-color: #fff5e6;
            color: #e65c00;
            font-weight: 400;
            padding: 10px;
            border-left: 4px solid #e65c00;
            border-radius: 6px;
        }
        .tdd-risk-low {
            background-color: #e6ffe6;
            color: #008000;
            font-weight: 400;
            padding: 10px;
            border-left: 4px solid #008000;
            border-radius: 6px;
        }
        .tdd-section ul {
            padding-left: 24px;
            margin-bottom: 0;
            font-weight: 400;
        }
        .tdd-section ul li {
            margin-bottom: 6px;
            padding-left: 4px;
            position: relative;
            font-weight: 400;
        }
    </style>
</head>
<body class="tdd-body">
    <h2 class="tdd-h2">Executive Summary</h2>
    <section class="tdd-section">
        The Claims Reserving API integration project aims to modernize reserve-setting processes in claims management. By automating reserve calculations, introducing fallback mechanisms, and ensuring dynamic updates, the solution enhances efficiency, accuracy, and compliance with financial protocols. This document outlines the technical design for implementing these features, emphasizing system architecture, security, and performance considerations.
        <br><br>
        <strong>Business Impact:</strong> The automation of reserve calculations will reduce manual errors, speed up claim processing, and improve financial forecasting. Fallback mechanisms ensure business continuity, while dynamic updates keep reserves aligned with real-time claim activity.
        <br><br>
        <strong>Stakeholders:</strong> Claims adjusters, finance teams, IT operations, and compliance officers will benefit from improved workflows and data integrity.
        <br><br>
        <strong>Additional Context:</strong> The project is expected to set a new standard for claims management, leveraging advanced analytics and cloud-native technologies to deliver scalable, resilient, and auditable solutions. Early engagement with stakeholders and iterative feedback will be critical to success.
    </section>
    <h2 class="tdd-h2">Scope</h2>
    <section class="tdd-section">
        The scope of this project includes:
        <ul>
            <li>Incorporating the Claims Reserving API to automate reserve settings for personal auto claims.
                <br>
                <em>Details:</em> Integration will cover all new and existing personal auto claims, ensuring reserves are set based on standardized API logic. The API will be extensible for future product lines.
            </li>
            <li>Establishing fallback mechanisms for handling API failures and notifying adjusters.
                <br>
                <em>Details:</em> Fallback logic will trigger reserve creation using historical data and notify adjusters via email and dashboard alerts. All fallback events will be logged for compliance.
            </li>
            <li>Automating periodic reserve refreshes for open claims.
                <br>
                <em>Details:</em> Scheduler will run nightly to update reserves for all open claims, ensuring accuracy as claim details evolve. The refresh process will include validation checks and audit trails.
            </li>
            <li>Implementing dynamic reserve erosion tracking based on claim payments.
                <br>
                <em>Details:</em> Payments processed against claims will automatically reduce reserve amounts, with audit logs for compliance. Erosion logic will be configurable for different claim types.
            </li>
            <li>Providing analytics dashboards for managers and finance teams.
                <br>
                <em>Details:</em> Dashboards will visualize reserve trends, override frequency, and compliance metrics.
            </li>
        </ul>
        Out of scope are enhancements beyond the claims system and changes to core payment processing workflows unrelated to reserves.
        <br><br>
        <strong>Exclusions:</strong> The project does not include changes to third-party claims, subrogation, or litigation workflows. Integration with external payment processors is not planned for this phase.
    </section>
    <h2 class="tdd-h2">User Story Mapping</h2>
    <section class="tdd-section">
        The following user stories guide the design:
        <ul>
            <li><strong>Integrate Claims Reserving API:</strong> Automates reserve estimation to reduce manual workload and improve accuracy.
                <br>
                <em>Acceptance Criteria:</em> Reserve is set automatically for every new claim; manual override is logged. API errors are handled gracefully.
            </li>
            <li><strong>Fallback Reserve Creation:</strong> Ensures workflow continuity by creating fallback reserves during API failures.
                <br>
                <em>Acceptance Criteria:</em> Adjuster receives notification within 1 minute of fallback reserve creation. Fallback events are visible in the dashboard.
            </li>
            <li><strong>Automate Reserve Refresh:</strong> Periodically refreshes reserves to maintain consistency with claim evolutions.
                <br>
                <em>Acceptance Criteria:</em> All open claims have reserves refreshed nightly; changes are auditable. Refresh failures are reported to IT operations.
            </li>
            <li><strong>Handle Reserve Erosion Dynamically:</strong> Dynamically adjusts reserves as claims payments are processed.
                <br>
                <em>Acceptance Criteria:</em> Reserve is reduced immediately upon payment posting; adjuster dashboard reflects updated amount. Erosion logic is tested for edge cases.
            </li>
            <li><strong>Analytics Dashboard:</strong> Managers can view reserve trends, override frequency, and compliance status.
                <br>
                <em>Acceptance Criteria:</em> Dashboards update in real time and support export to Excel.
            </li>
        </ul>
        <br>
        <strong>User Personas:</strong> Claims adjusters, supervisors, finance analysts, IT operations, compliance officers.
    </section>
    <h2 class="tdd-h2">System Architecture</h2>
    <section class="tdd-section">
        The architecture comprises:
        <ul>
            <li><strong>MuleSoft Integration Layer:</strong> Acts as the intermediary between the claims system and the Claims Reserving API.
                <br>
                <em>Details:</em> Handles API requests, response parsing, error handling, and logging. Supports retry logic and circuit breaker patterns.
            </li>
            <li><strong>Claims Management System:</strong> Hosts the reserve logic, workflows, and user interfaces for claims adjusters.
                <br>
                <em>Details:</em> Integrates with backend services for reserve updates and displays reserve status in the UI. Includes role-based access and audit logging.
            </li>
            <li><strong>API Gateway:</strong> Ensures secure and efficient communication with the Claims Reserving API.
                <br>
                <em>Details:</em> Implements rate limiting, authentication, and monitoring for all API traffic. API Gateway logs are integrated with SIEM tools.
            </li>
            <li><strong>Analytics Dashboard:</strong> Provides real-time visualization of reserves, overrides, and compliance metrics.
                <br>
                <em>Details:</em> Built with React and D3.js for interactive charts.
            </li>
            <li><strong>Notification Service:</strong> Sends alerts for errors, fallbacks, and compliance events.
                <br>
                <em>Details:</em> Integrates with email and Slack for multi-channel notifications.
            </li>
        </ul>
        <br>
        <strong>Data Flow:</strong> Claim data is sent to MuleSoft, which calls the API and updates the claims system with reserve results. Fallback logic is triggered on API errors. All data changes are logged for audit and compliance.
        <br><br>
        <strong>Scalability:</strong> Architecture supports horizontal scaling for high transaction volumes. All services are containerized and orchestrated via Kubernetes.
        <br><br>
        <strong>Resilience:</strong> Automated failover and backup strategies are in place to ensure business continuity.
    </section>
    <h2 class="tdd-h2">Technology Stack</h2>
    <section class="tdd-section">
        The technology stack includes:
        <ul>
            <li><strong>MuleSoft ESB:</strong> For API orchestration and integration.
                <br>
                <em>Details:</em> MuleSoft flows manage API calls, error handling, and data transformation. Supports integration with legacy systems.
            </li>
            <li><strong>Java and Spring Boot:</strong> For backend services and business logic.
                <br>
                <em>Details:</em> Reserve calculation, fallback logic, and scheduler are implemented as Spring Boot microservices. Includes REST and GraphQL endpoints.
            </li>
            <li><strong>PostgreSQL:</strong> As the database for storing reserve data.
                <br>
                <em>Details:</em> Tables for claims, reserves, payments, and audit logs; optimized for transactional integrity. Database is encrypted and backed up nightly.
            </li>
            <li><strong>Angular:</strong> For the claims adjuster interface.
                <br>
                <em>Details:</em> UI displays reserve status, notifications, and audit history; supports manual overrides. Responsive design for mobile and desktop.
            </li>
            <li><strong>React & D3.js:</strong> For analytics dashboards.
                <br>
                <em>Details:</em> Interactive charts and export features for managers and finance teams.
            </li>
            <li><strong>AWS Cloud:</strong> For hosting, scaling, and resilience.
                <br>
                <em>Details:</em> Services deployed on AWS ECS, RDS, S3, and Lambda. Monitoring via CloudWatch and GuardDuty.
            </li>
        </ul>
        <br>
        <strong>DevOps:</strong> CI/CD pipeline with automated testing and deployment to AWS ECS. Infrastructure as code managed via Terraform.
    </section>
    <h2 class="tdd-h2">Detailed Design</h2>
    <section class="tdd-section">
        <h3 class="tdd-h3">Data Model</h3>
        <p>The data model includes entities for claims, reserves, payments, and API responses. Key attributes include:</p>
        <ul>
            <li><strong>Claim:</strong> ID, claimant details, status.
                <br>
                <em>Additional:</em> Incident date, policy number, adjuster ID, claim type, loss description.
            </li>
            <li><strong>Reserve:</strong> Amount, last updated, associated claim ID.
                <br>
                <em>Additional:</em> Reserve type (indemnity, expense), source (API/manual/fallback), currency, confidence score.
            </li>
            <li><strong>Payment:</strong> Amount, date, associated claim ID.
                <br>
                <em>Additional:</em> Payment type, transaction ID, posted by, payment method.
            </li>
            <li><strong>API Response:</strong> Reserve amount, status, timestamp.
                <br>
                <em>Additional:</em> Error code, fallback triggered flag, response time, API version.
            </li>
        </ul>
        <h3 class="tdd-h3">API Specifications</h3>
        <p>The Claims Reserving API provides endpoints for reserve calculations. Key specifications:</p>
        <ul>
            <li><strong>POST /calculate-reserve:</strong> Submits claim data and returns reserve estimates.
                <br>
                <em>Request:</em> Claim ID, claimant details, incident info, claim type, loss description.
                <br>
                <em>Response:</em> Reserve amount, confidence score, calculation details, error code.
            </li>
            <li><strong>GET /reserve-status:</strong> Retrieves the status of reserve calculations.
                <br>
                <em>Request:</em> Claim ID.
                <br>
                <em>Response:</em> Status (pending, completed, error), last updated, API version.
            </li>
            <li><strong>GET /audit-log:</strong> Returns audit logs for reserve changes and fallbacks.
                <br>
                <em>Request:</em> Claim ID, date range.
                <br>
                <em>Response:</em> List of changes, user, timestamp, action type.
            </li>
        </ul>
        <h3 class="tdd-h3">Component Design</h3>
        <p>The system's components include:</p>
        <ul>
            <li><strong>Reserve Service:</strong> Handles reserve calculations and updates.
                <br>
                <em>Details:</em> Invokes API, applies fallback logic, updates database, triggers notifications.
            </li>
            <li><strong>Notification Service:</strong> Alerts adjusters of fallback reserves and errors.
                <br>
                <em>Details:</em> Sends emails, dashboard alerts, and logs notifications. Integrates with Slack and SMS.
            </li>
            <li><strong>Scheduler:</strong> Automates periodic reserve refreshes.
                <br>
                <em>Details:</em> Runs nightly jobs, triggers API calls for open claims, updates reserves, logs results.
            </li>
            <li><strong>Audit Logging Service:</strong> Tracks all reserve changes, fallbacks, and user actions.
                <br>
                <em>Details:</em> Provides audit logs for compliance and reporting.
            </li>
            <li><strong>Analytics Dashboard:</strong> Visualizes reserve trends, override frequency, and compliance metrics.
                <br>
                <em>Details:</em> Supports filtering, export, and real-time updates.
            </li>
        </ul>
        <div class="tdd-metadata">
            <strong>Note:</strong> All components are designed for modularity and scalability, supporting future enhancements and integrations.
        </div>
    </section>
    <h2 class="tdd-h2">Security</h2>
    <section class="tdd-section">
        <p>Security measures include:</p>
        <ul>
            <li>OAuth 2.0 for API authentication.
                <br>
                <em>Details:</em> Access tokens are managed securely; token refresh logic is implemented. All API endpoints require authentication.
            </li>
            <li>Encryption of reserve data in transit and at rest.
                <br>
                <em>Details:</em> TLS for API calls; AWS KMS for database encryption. Sensitive fields are masked in logs.
            </li>
            <li>Role-based access control for claims adjusters and administrators.
                <br>
                <em>Details:</em> Permissions managed via IAM; audit trails for all access. Admins can manage roles and permissions.
            </li>
            <li>Regular security audits and penetration testing.
                <br>
                <em>Details:</em> Third-party audits are scheduled quarterly. Vulnerability scans are automated.
            </li>
        </ul>
        <div class="tdd-metadata">
            <strong>Compliance:</strong> Solution adheres to GDPR, SOC2, and internal audit requirements.
        </div>
    </section>
    <h2 class="tdd-h2">Performance</h2>
    <section class="tdd-section">
        <p>Performance goals include:</p>
        <ul>
            <li>API response time under 2 seconds for reserve calculations.
                <br>
                <em>Details:</em> Load testing with simulated claim volumes; caching for frequent queries. Performance metrics are tracked in dashboards.
            </li>
            <li>System scalability to handle up to 1000 concurrent reserve updates.
                <br>
                <em>Details:</em> Horizontal scaling of MuleSoft and backend services; database connection pooling. Autoscaling policies are configured.
            </li>
            <li>Fallback reserve creation within 1 second of API failure detection.
                <br>
                <em>Details:</em> Asynchronous error handling and notification logic. Fallback events are logged and reported.
            </li>
            <li>Real-time dashboard updates for managers and finance teams.
                <br>
                <em>Details:</em> Dashboards refresh automatically and support drill-down analytics.
            </li>
        </ul>
        <div class="tdd-metadata">
            <strong>Monitoring:</strong> Real-time dashboards track API latency, system throughput, and error rates. Alerts are sent for performance degradation.
        </div>
    </section>
    <h2 class="tdd-h2">Implementation</h2>
    <section class="tdd-section">
        <h3 class="tdd-h3">Implementation Roadmap</h3>
        <ul>
            <li>
                <strong>Project Setup:</strong>
                <ul>
                    <li>Establish code repositories and configure CI/CD pipelines.</li>
                    <li>Set up development, staging, and production environments in AWS.</li>
                    <li>Define project milestones and deliverables with stakeholders.</li>
                </ul>
            </li>
            <li>
                <strong>Backend Development:</strong>
                <ul>
                    <li>Develop Spring Boot microservices for reserve calculation, fallback logic, and periodic refresh.</li>
                    <li>Implement RESTful and GraphQL APIs for claims, reserves, payments, and audit logging.</li>
                    <li>Integrate MuleSoft ESB for orchestrating API calls and error handling.</li>
                    <li>Write automated tests for all backend components.</li>
                </ul>
            </li>
            <li>
                <strong>Frontend Development:</strong>
                <ul>
                    <li>Build Angular-based UI for claims adjusters and supervisors.</li>
                    <li>Develop React/D3.js dashboards for managers and finance teams.</li>
                    <li>Implement dashboards for reserve status, notifications, and audit history.</li>
                    <li>Enable manual override workflows with justification capture.</li>
                </ul>
            </li>
            <li>
                <strong>Machine Learning Integration:</strong>
                <ul>
                    <li>Deploy predictive models for reserve estimation on AWS SageMaker.</li>
                    <li>Integrate model endpoints with backend services for real-time predictions.</li>
                    <li>Monitor model accuracy and retrain as needed.</li>
                </ul>
            </li>
            <li>
                <strong>Database Design:</strong>
                <ul>
                    <li>Design and migrate PostgreSQL schema for claims, reserves, payments, and audit logs.</li>
                    <li>Implement data encryption and backup strategies.</li>
                    <li>Optimize queries for performance and scalability.</li>
                </ul>
            </li>
            <li>
                <strong>Security & Compliance:</strong>
                <ul>
                    <li>Configure OAuth 2.0 authentication and role-based access control.</li>
                    <li>Ensure GDPR and SOC2 compliance through audit trails and data protection.</li>
                    <li>Conduct regular security audits and vulnerability scans.</li>
                </ul>
            </li>
            <li>
                <strong>Testing & Quality Assurance:</strong>
                <ul>
                    <li>Write unit, integration, and performance tests for all components.</li>
                    <li>Conduct user acceptance testing with adjusters and finance teams.</li>
                    <li>Automate regression testing for future releases.</li>
                </ul>
            </li>
            <li>
                <strong>Deployment & Monitoring:</strong>
                <ul>
                    <li>Automate deployments using AWS ECS and Jenkins pipelines.</li>
                    <li>Set up real-time monitoring dashboards for API health, latency, and throughput.</li>
                    <li>Implement alerting for failures and performance bottlenecks.</li>
                    <li>Document deployment and rollback procedures.</li>
                </ul>
            </li>
            <li>
                <strong>Documentation & Training:</strong>
                <ul>
                    <li>Prepare technical documentation for APIs, workflows, and data models.</li>
                    <li>Conduct training sessions for claims adjusters and supervisors.</li>
                    <li>Provide onboarding materials for new users.</li>
                </ul>
            </li>
        </ul>
        <div class="tdd-highlight">
            <strong>Note:</strong> Each phase includes feedback loops with stakeholders to ensure requirements are met and risks are mitigated. Progress is tracked via project management tools and regular status meetings.
        </div>
    </section>
</body>
</html>`;
        case "screen_mockup":
            return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Claims Reserve Management Mockup</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Isolated container styles */
        .mockup-isolated-container {
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
            color: #1d1d1f;
            line-height: 1.6;
            background-color: #f5f5f7;
            padding: 20px;
        }

        .mockup-isolated-container .app-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 16px 24px;
            margin-bottom: 20px;
        }

        .mockup-isolated-container .app-header .app-title {
            font-size: 24px;
            font-weight: 600;
        }

        .mockup-isolated-container .app-header .profile-area {
            display: flex;
            align-items: center;
        }

        .mockup-isolated-container .app-header .profile-area .profile-name {
            margin-right: 12px;
            font-size: 16px;
            font-weight: 500;
        }

        .mockup-isolated-container .sidebar {
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 16px;
            width: 250px;
            flex-shrink: 0;
        }

        .mockup-isolated-container .sidebar ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .mockup-isolated-container .sidebar ul li {
            margin-bottom: 16px;
        }

        .mockup-isolated-container .sidebar ul li a {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: #1d1d1f;
            font-size: 16px;
            font-weight: 500;
        }

        .mockup-isolated-container .sidebar ul li a i {
            margin-right: 12px;
            font-size: 18px;
        }

        .mockup-isolated-container .content {
            flex-grow: 1;
            padding: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .mockup-isolated-container .dashboard-section {
            margin-bottom: 40px;
        }

        .mockup-isolated-container .dashboard-section .section-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 16px;
        }

        .mockup-isolated-container .dashboard-section .card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
            padding: 16px;
            margin-bottom: 20px;
        }

        .mockup-isolated-container .dashboard-section .card .card-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .mockup-isolated-container .dashboard-section .card .card-value {
            font-size: 24px;
            font-weight: 700;
            color: #007AFF;
        }

        .mockup-isolated-container .table-container {
            overflow-x: auto;
            margin-top: 20px;
        }

        .mockup-isolated-container .table-container table {
            width: 100%;
            border-collapse: collapse;
        }

        .mockup-isolated-container .table-container table th,
        .mockup-isolated-container .table-container table td {
            text-align: left;
            padding: 12px;
            border: 1px solid #e5e5e5;
        }

        .mockup-isolated-container .table-container table th {
            background-color: #f5f5f7;
            font-weight: 600;
        }

        .mockup-isolated-container .table-container table tr:hover {
            background-color: #f9f9f9;
        }

        .mockup-isolated-container .button-primary {
            background-color: #007AFF;
            color: white;
            border: none;
            border-radius: 8px;
            padding: 12px 20px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s;
        }

        .mockup-isolated-container .button-primary:hover {
            background-color: #005BBB;
        }

        .mockup-isolated-container .status-indicator {
            display: inline-block;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            margin-right: 8px;
        }

        .mockup-isolated-container .status-indicator.success {
            background-color: #34C759;
        }

        .mockup-isolated-container .status-indicator.warning {
            background-color: #FFD60A;
        }

        .mockup-isolated-container .status-indicator.error {
            background-color: #FF3B30;
        }
    </style>
</head>
<body>
<div class="mockup-isolated-container">
    <header class="app-header">
        <div class="app-title">Claims Reserve Management</div>
        <div class="profile-area">
            <div class="profile-name">John Doe</div>
            <i class="fas fa-user-circle" style="font-size: 24px; color: #007AFF;"></i>
        </div>
    </header>

    <div style="display: flex; gap: 20px;">
        <aside class="sidebar">
            <ul>
                <li><a href="#"><i class="fas fa-home"></i> Dashboard</a></li>
                <li><a href="#"><i class="fas fa-file-alt"></i> Claims</a></li>
                <li><a href="#"><i class="fas fa-chart-line"></i> Analytics</a></li>
                <li><a href="#"><i class="fas fa-users"></i> Users</a></li>
                <li><a href="#"><i class="fas fa-cog"></i> Settings</a></li>
            </ul>
        </aside>

        <main class="content">
            <section class="dashboard-section">
                <div class="section-title">Overview</div>
                <div class="card">
                    <div class="card-title">Open Claims</div>
                    <div class="card-value">1,024</div>
                </div>
                <div class="card">
                    <div class="card-title">Reserve Overrides</div>
                    <div class="card-value">128</div>
                </div>
            </section>

            <section class="dashboard-section">
                <div class="section-title">Recent Activity</div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Claim ID</th>
                                <th>Status</th>
                                <th>Reserve Amount</th>
                                <th>Adjuster</th>
                                <th>Last Updated</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#12345</td>
                                <td>
                                    <span class="status-indicator success"></span> Open
                                </td>
                                <td>$10,000</td>
                                <td>John Doe</td>
                                <td>Oct 10, 2023</td>
                            </tr>
                            <tr>
                                <td>#12346</td>
                                <td>
                                    <span class="status-indicator warning"></span> Pending
                                </td>
                                <td>$8,000</td>
                                <td>Jane Smith</td>
                                <td>Oct 12, 2023</td>
                            </tr>
                            <tr>
                                <td>#12347</td>
                                <td>
                                    <span class="status-indicator error"></span> Closed
                                </td>
                                <td>$12,000</td>
                                <td>John Doe</td>
                                <td>Oct 8, 2023</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section class="dashboard-section">
                <div class="section-title">Reserve Actions</div>
                <button class="button-primary">Create New Reserve</button>
            </section>
        </main>
    </div>
</div>
</body>
</html>

<!DOCTYPE html>
<html lang="en">
 
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Claims Reserve Management</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Base Styles */
        body {
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f6f9;
            color: #1d1d1f;
        }
 
        * {
            box-sizing: border-box;
        }
 
        a {
            text-decoration: none;
            color: inherit;
        }
 
        /* Layout */
        header-a {
            background: #ffffff;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
            padding: 20px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-radius: 12px;
            max-width: 97%;
            margin: 20px;
        }
 
        .container {
            display: flex;
            max-width: 97%;
            margin: 20px;
            gap: 20px;
        }
 
        aside {
            width: 240px;
            background: #ffffff;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            border-radius: 12px;
            padding: 20px;
        }
 
        aside ul {
            list-style: none;
            padding: 0;
        }
 
        aside ul li {
            margin-bottom: 12px;
        }
 
        aside ul li a {
            font-size: 16px;
            font-weight: 500;
            padding: 10px;
            display: block;
            border-radius: 8px;
            transition: background-color 0.2s;
        }
 
        aside ul li a:hover {
            background: #eef5ff;
            color: #007aff;
        }
 
        main {
            flex-grow: 1;
            background: #ffffff;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            border-radius: 12px;
            padding: 20px;
        }
 
        /* Dashboard Header */
        .dashboard-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
 
        .dashboard-header h1 {
            font-size: 24px;
            font-weight: 700;
        }
 
        .user-greeting {
            font-size: 16px;
            color: #555;
        }
 
        /* Cards */
        .dashboard-cards {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            margin-bottom: 30px;
        }
 
        .card {
            flex: 1;
            background: #ffffff;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            text-align: center;
            transition: transform 0.2s, box-shadow 0.2s;
        }
 
        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
 
        .card h2 {
            font-size: 20px;
            margin-bottom: 8px;
            color: #007aff;
        }
 
        .card p {
            font-size: 14px;
            color: #666;
        }
 
        /* Table */
        .table-container {
            margin-top: 20px;
            overflow-x: auto;
            border-radius: 12px;
        }
 
        table {
            width: 100%;
            border-collapse: collapse;
            background: #fff;
            border-radius: 12px;
            overflow: hidden;
        }
 
        table th, table td {
            text-align: left;
            padding: 12px;
            border-bottom: 1px solid #f0f0f0;
        }
 
        table th {
            background: #f8f8f9;
            font-weight: 600;
        }
 
        table tbody tr:hover {
            background: rgba(0, 122, 255, 0.05);
        }
 
        /* Notification */
        .notification {
            background: #ffefc0;
            padding: 16px;
            border: 1px solid #ffd700;
            border-radius: 8px;
            display: flex;
            align-items: center;
            margin-top: 20px;
        }
 
        .notification i {
            font-size: 20px;
            margin-right: 12px;
            color: #997600;
        }
    </style>
</head>
<body>
    
    <header-a>
        <div>Claims Reserve Management</div>
        <div class="user-greeting">Welcome, Alex</div>
    </header-a>
    <div class="container">
        <aside>
            <ul>
                <li><a href="#"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                <li><a href="#"><i class="fas fa-folder"></i> Claims</a></li>
                <li><a href="#"><i class="fas fa-chart-line"></i> Analytics</a></li>
                <li><a href="#"><i class="fas fa-bell"></i> Notifications</a></li>
                <li><a href="#"><i class="fas fa-user"></i> Profile</a></li>
            </ul>
        </aside>
        <main>
            <div class="dashboard-header">
                <h1>Overview</h1>
            </div>
            <div class="dashboard-cards">
                <div class="card">
                    <h2>1,204</h2>
                    <p>Total Open Claims</p>
                </div>
                <div class="card">
                    <h2>320</h2>
                    <p>Overrides Logged</p>
                </div>
                <div class="card">
                    <h2>15</h2>
                    <p>API Errors</p>
                </div>
            </div>
 
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Claim ID</th>
                            <th>Status</th>
                            <th>Reserve</th>
                            <th>Adjuster</th>
                            <th>Last Updated</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#10234</td>
                            <td>Open</td>
                            <td>$15,000</td>
                            <td>Alex Brown</td>
                            <td>Oct 15, 2023</td>
                        </tr>
                        <tr>
                            <td>#10235</td>
                            <td>Pending</td>
                            <td>$8,000</td>
                            <td>Jane Doe</td>
                            <td>Oct 14, 2023</td>
                        </tr>
                    </tbody>
                </table>
            </div>
 
            <div class="notification">
                <i class="fas fa-exclamation-circle"></i>
                <span>There are 3 API errors that require your attention. Please take action.</span>
            </div>
        </main>
    </div>
</body>
</html>`;
        default:
            throw new Error(`Unknown prompt type: ${prompt}`);
    }
}; 