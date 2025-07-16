// Dummy data service for consistent testing
export const getDummyResponse = (prompt) => {
    switch (prompt) {
        case "rfp_analyzer":
            return `{
    "epics":[
        {
            "Epic":"Restaurant Discovery & Ordering",
            "Features":[
                "Smart Restaurant Search: Implement location-based restaurant discovery with real-time filtering by cuisine, rating, and delivery time.",
                "Menu Management System: Enable restaurants to manage comprehensive menus with categories, pricing, and availability.",
                "Real-time Order Tracking: Provide customers with live order status updates including preparation, pickup, and delivery tracking.",
                "Secure Payment Processing: Integrate multiple payment gateways with PCI compliance for safe transaction processing."
            ]
        },
        {
            "Epic":"User Account Management",
            "Features":[
                "User Registration & Authentication: Implement secure user registration with email verification and multi-factor authentication.",
                "Profile Management: Allow users to manage personal information, delivery addresses, and payment methods.",
                "Order History & Favorites: Enable users to view past orders, save favorite restaurants, and reorder with one-click functionality.",
                "Notification System: Provide real-time notifications for order updates, promotions, and delivery status."
            ]
        },
        {
            "Epic":"Delivery Partner Management",
            "Features":[
                "Partner Onboarding: Streamline delivery partner registration with background verification and training modules.",
                "Route Optimization: Implement intelligent routing algorithms to minimize delivery time and fuel consumption.",
                "Earnings Dashboard: Provide delivery partners with real-time earnings tracking and payment processing.",
                "Performance Analytics: Track delivery metrics including ratings, completion rates, and customer feedback."
            ]
        },
        {
            "Epic":"Restaurant Partner Portal",
            "Features":[
                "Order Management Dashboard: Provide real-time order notifications, preparation time management, and order status updates.",
                "Menu & Pricing Control: Enable restaurants to update menus, pricing, and availability in real-time with bulk editing capabilities.",
                "Analytics & Reporting: Generate comprehensive reports on sales, popular items, customer feedback, and performance metrics.",
                "Customer Communication: Facilitate direct communication between restaurants and customers for order clarifications."
            ]
        },
        {
            "Epic":"Quality Assurance & Support",
            "Features":[
                "Customer Support System: Implement multi-channel support including chat, email, and phone with ticket tracking.",
                "Quality Monitoring: Monitor order accuracy, delivery times, and customer satisfaction with automated alerts.",
                "Dispute Resolution: Provide automated dispute handling for order issues with escalation workflows.",
                "Feedback Management: Collect and analyze customer feedback to improve service quality and restaurant performance."
            ]
        }
    ]
}`;
        case "data_analyzer":
            return `@startuml
skinparam class {
    BackgroundColor White
    ArrowColor Black
    BorderColor Black
}

entity "User" as USR {
    * user_id
    --
    email
    password_hash
    phone_number
    created_date
    status
}

entity "Restaurant" as RES {
    * restaurant_id
    --
    name
    cuisine_type
    address
    phone_number
    rating
    delivery_radius
    status
}

entity "Order" as ORD {
    * order_id
    --
    user_id
    restaurant_id
    total_amount
    delivery_address
    order_status
    created_date
}

entity "Payment" as PAY {
    * payment_id
    --
    order_id
    amount
    payment_method
    transaction_id
    status
}

entity "DeliveryPartner" as DEL {
    * partner_id
    --
    name
    phone_number
    vehicle_type
    current_location
    status
    earnings_balance
}

entity "SupportTicket" as SUP {
    * ticket_id
    --
    user_id
    order_id
    issue_type
    description
    status
    created_date
}

entity "Feedback" as FED {
    * feedback_id
    --
    user_id
    order_id
    restaurant_id
    rating
    comment
    created_date
}

USR ||--o{ ORD
RES ||--o{ ORD
ORD ||--|| PAY
ORD ||--o| DEL
USR ||--o{ SUP
USR ||--o{ FED
RES ||--o{ FED
ORD ||--o{ FED

@enduml`;
        case "epics":
            return `<html>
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
    <div class="title">Implement Smart Restaurant Search System</div>
    <div class="persona">
        As a hungry customer,<br> I want to search for restaurants based on my location and preferences,<br> So that I can quickly find relevant dining options that match my needs.
    </div>
    <div class="description">
        The smart search system will help users discover restaurants efficiently by combining location data, user preferences, and real-time availability.
    </div>
    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN the user is on the home screen<br> WHEN they enable location services<br> THEN nearby restaurants within 5km radius are displayed<br><br> 
        2. GIVEN the user has entered search criteria<br> WHEN they apply filters for cuisine and price range<br> THEN results update in real-time within 1 second
    </div>
    <div class="metadata">
        <div class="metadata-item">Story Points: 8</div>
        <div class="metadata-item">Priority: High</div>
        <div class="metadata-item">Epic Link: Restaurant Discovery & Ordering</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Enable Real-time Order Tracking</div>
    <div class="persona">
        As an active customer,<br> I want to track my order's status and delivery partner's location in real-time,<br> So that I can know exactly when my food will arrive.
    </div>
    <div class="description">
        Real-time tracking provides transparency and reduces customer anxiety about order status. This feature will significantly improve customer satisfaction and reduce support inquiries about order status.
    </div>
    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a customer has placed an order<br> WHEN they view the order status<br> THEN they see live updates for order preparation, pickup, and delivery<br><br> 
        2. GIVEN the order is out for delivery<br> WHEN customer opens tracking view<br> THEN they see delivery partner's location updating every 30 seconds<br><br>
        3. GIVEN the delivery is in progress<br> WHEN delivery partner's location changes<br> THEN ETA updates automatically based on current traffic conditions
    </div>
    <div class="metadata">
        <div class="metadata-item">Story Points: 13</div>
        <div class="metadata-item">Priority: Highest</div>
        <div class="metadata-item">Epic Link: Restaurant Discovery & Ordering</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Implement Delivery Partner Onboarding System</div>
    <div class="persona">
        As a delivery partner,<br> I want to complete a streamlined onboarding process,<br> So that I can start accepting deliveries quickly and efficiently.
    </div>
    <div class="description">
        The onboarding system will streamline the registration process for delivery partners, ensuring all necessary verifications and training are completed before they can start accepting orders.
    </div>
    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a potential delivery partner wants to register<br> WHEN they submit their application<br> THEN background verification is initiated automatically<br><br>
        2. GIVEN background verification is complete<br> WHEN partner completes required training modules<br> THEN their account is activated for order acceptance<br><br>
        3. GIVEN a partner's account is activated<br> WHEN they log in for the first time<br> THEN they see a welcome tutorial and safety guidelines
    </div>
    <div class="metadata">
        <div class="metadata-item">Story Points: 5</div>
        <div class="metadata-item">Priority: Medium</div>
        <div class="metadata-item">Epic Link: Delivery Partner Management</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Create Restaurant Partner Dashboard</div>
    <div class="persona">
        As a restaurant owner,<br> I want to manage my orders and menu through a comprehensive dashboard,<br> So that I can efficiently handle operations and maximize sales.
    </div>
    <div class="description">
        The restaurant partner dashboard will provide real-time order management, menu control, and analytics to help restaurant owners optimize their operations and improve customer satisfaction.
    </div>
    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a restaurant receives a new order<br> WHEN the order notification appears<br> THEN restaurant can accept/reject within 2 minutes<br><br>
        2. GIVEN restaurant wants to update menu items<br> WHEN they make changes in the dashboard<br> THEN updates are reflected immediately across all platforms<br><br>
        3. GIVEN restaurant wants to view performance metrics<br> WHEN they access analytics section<br> THEN they see detailed reports on sales, ratings, and popular items
    </div>
    <div class="metadata">
        <div class="metadata-item">Story Points: 8</div>
        <div class="metadata-item">Priority: High</div>
        <div class="metadata-item">Epic Link: Restaurant Partner Portal</div>
    </div>
</div>

<div class="user-story">
    <div class="title">Implement Customer Support Ticket System</div>
    <div class="persona">
        As a customer experiencing an issue,<br> I want to easily create and track support tickets,<br> So that my problems are resolved quickly and efficiently.
    </div>
    <div class="description">
        The support ticket system will provide customers with multiple channels to report issues and track their resolution status, ensuring high customer satisfaction and quick problem resolution.
    </div>
    <div class="section-header">Acceptance Criteria:</div>
    <div class="acceptance-criteria">
        1. GIVEN a customer encounters an issue<br> WHEN they submit a support ticket<br> THEN they receive immediate confirmation with ticket number<br><br>
        2. GIVEN a support ticket is created<br> WHEN customer checks status<br> THEN they see real-time updates on resolution progress<br><br>
        3. GIVEN a ticket is resolved<br> WHEN customer receives resolution<br> THEN they can rate the support experience and provide feedback
    </div>
    <div class="metadata">
        <div class="metadata-item">Story Points: 5</div>
        <div class="metadata-item">Priority: Medium</div>
        <div class="metadata-item">Epic Link: Quality Assurance & Support</div>
    </div>
    </div>
</html>`;
        case "technical_design":
            return `<html>
<head>
<title>Technical Design Document - Food Delivery Platform</title>
<style>
    body { 
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
        line-height: 1.6;
        margin: 0;
        padding: 0;
        color: #1d1d1f;
        background-color: #ffffff;
    }
    h1 { 
        color: #1d1d1f;
        font-size: 32px;
        font-weight: 700;
        margin-bottom: 24px;
        letter-spacing: -0.02em;
        line-height: 1.2;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        padding-bottom: 16px;
    }
    h2 { 
        color: #1d1d1f;
        font-size: 24px;
        font-weight: 600;
        margin-top: 40px;
        margin-bottom: 16px;
        letter-spacing: -0.01em;
        line-height: 1.3;
    }
    h3 { 
        color: #1d1d1f;
        font-size: 18px;
        font-weight: 600;
        margin-top: 24px;
        margin-bottom: 12px;
        letter-spacing: -0.01em;
        line-height: 1.4;
    }
    p {
        font-size: 15px;
        line-height: 1.6;
        color: #1d1d1f;
        margin-bottom: 16px;
    }
    ul, ol {
        font-size: 15px;
        line-height: 1.6;
        color: #1d1d1f;
        margin-bottom: 16px;
        padding-left: 24px;
    }
    li {
        margin-bottom: 8px;
    }
    table {
        border-collapse: collapse;
        width: 100%;
        margin: 20px 0;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
        font-size: 14px;
        line-height: 1.4;
    }
    th, td {
        border: 0.5px solid rgba(0, 0, 0, 0.1);
        padding: 12px 16px;
        text-align: left;
        vertical-align: top;
    }
    th {
        background-color: #f5f5f7;
        font-weight: 600;
        font-size: 13px;
        color: #1d1d1f;
        letter-spacing: -0.01em;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    tr:nth-child(even) {
        background-color: #fafafa;
    }
    tr:hover {
        background-color: rgba(0, 122, 255, 0.02);
    }
    .metadata {
        background: rgba(0, 122, 255, 0.05);
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 32px;
        border-left: 3px solid #007AFF;
        font-size: 14px;
        line-height: 1.5;
        color: #1d1d1f;
    }
    .metadata strong {
        color: #007AFF;
        font-weight: 600;
    }
    .code-block {
        background: #f5f5f7;
        padding: 16px;
        border-radius: 6px;
        font-family: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
        font-size: 13px;
        line-height: 1.5;
        color: #1d1d1f;
        border-left: 3px solid #34C759;
        white-space: pre-wrap;
        overflow-x: auto;
    }
    .plantuml {
        background: #f5f5f7;
        border: 0.5px solid rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        padding: 20px;
        margin: 20px 0;
        text-align: center;
        font-size: 14px;
        color: #86868b;
    }
    .section {
        margin-bottom: 40px;
        padding-bottom: 24px;
        border-bottom: 0.5px solid rgba(0, 0, 0, 0.06);
    }
    .section:last-child {
        border-bottom: none;
    }
    .highlight {
        background-color: rgba(255, 193, 7, 0.1);
        padding: 16px;
        border-radius: 6px;
        border-left: 3px solid #FFC107;
        font-size: 14px;
        line-height: 1.5;
        color: #1d1d1f;
        margin: 20px 0;
    }
    .highlight strong {
        color: #FF8F00;
        font-weight: 600;
    }
</style>
</head>
<body>
<h1>Technical Design Document - Food Delivery Platform</h1>

<div class="metadata">
    <strong>Version:</strong> 2.0<br>
    <strong>Last Updated:</strong> December 2024<br>
    <strong>Status:</strong> Draft<br>
    <strong>Classification:</strong> Internal<br>
    <strong>Scope:</strong> Complete food delivery ecosystem with partner management and support systems
</div>

<div class="section">
    <h2>1. Executive Summary</h2>
    <p>This document outlines the technical architecture for a comprehensive food delivery platform that enables customers to discover restaurants, place orders, track deliveries in real-time, and provides robust support for delivery partners and restaurant owners. The platform integrates advanced features including real-time tracking, partner management, and quality assurance systems.</p>
</div>

<div class="section">
    <h2>2. Scope and User Story Mapping</h2>
    
    <h3>2.1 In Scope Features</h3>
    <ul>
        <li><strong>Customer Experience:</strong> Smart restaurant search, real-time order tracking, secure payments</li>
        <li><strong>Partner Management:</strong> Delivery partner onboarding, restaurant dashboard, performance analytics</li>
        <li><strong>Quality Assurance:</strong> Support ticket system, feedback management, dispute resolution</li>
        <li><strong>Real-time Operations:</strong> Live order updates, GPS tracking, instant notifications</li>
    </ul>

    <h3>2.2 User Story Mapping</h3>
    <table>
        <tr>
            <th>Story ID</th>
            <th>User Story</th>
            <th>Technical Components</th>
            <th>Priority</th>
            <th>Story Points</th>
        </tr>
        <tr>
            <td>US-001</td>
            <td>Smart Restaurant Search System</td>
            <td>Search API, Location Service, Filter Engine, Cache</td>
            <td>High</td>
            <td>8</td>
        </tr>
        <tr>
            <td>US-002</td>
            <td>Real-time Order Tracking</td>
            <td>WebSocket Service, GPS Tracking, Notification Service</td>
            <td>Highest</td>
            <td>13</td>
        </tr>
        <tr>
            <td>US-003</td>
            <td>Delivery Partner Onboarding</td>
            <td>Partner Service, Verification API, Training Module</td>
            <td>Medium</td>
            <td>5</td>
        </tr>
        <tr>
            <td>US-004</td>
            <td>Restaurant Partner Dashboard</td>
            <td>Dashboard Service, Real-time Updates, Analytics Engine</td>
            <td>High</td>
            <td>8</td>
        </tr>
        <tr>
            <td>US-005</td>
            <td>Customer Support Ticket System</td>
            <td>Support Service, Ticket Management, Chat Integration</td>
            <td>Medium</td>
            <td>5</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>3. System Architecture</h2>

    <h3>3.1 Architecture Overview</h3>
    <p>The system follows a microservices architecture with event-driven communication patterns, ensuring scalability, fault tolerance, and maintainability.</p>
    
    <h3>3.2 Core Microservices</h3>
    <table>
        <tr>
            <th>Service</th>
            <th>Technology</th>
            <th>Primary Responsibilities</th>
            <th>Key Features</th>
        </tr>
        <tr>
            <td>API Gateway</td>
            <td>Kong/Envoy</td>
            <td>Request routing, authentication, rate limiting</td>
            <td>Load balancing, circuit breaker, API versioning</td>
        </tr>
        <tr>
            <td>User Service</td>
            <td>Node.js/Express</td>
            <td>User management, authentication, profiles</td>
            <td>JWT tokens, OAuth2, MFA, role-based access</td>
        </tr>
        <tr>
            <td>Restaurant Service</td>
            <td>Spring Boot</td>
            <td>Restaurant data, menu management, ratings</td>
            <td>Menu CRUD, real-time updates, analytics</td>
        </tr>
        <tr>
            <td>Order Service</td>
            <td>Node.js/Express</td>
            <td>Order lifecycle, status management</td>
            <td>State machine, event sourcing, saga pattern</td>
        </tr>
        <tr>
            <td>Payment Service</td>
            <td>Spring Boot</td>
            <td>Payment processing, refunds, settlements</td>
            <td>PCI compliance, multiple gateways, fraud detection</td>
        </tr>
        <tr>
            <td>Delivery Service</td>
            <td>Go</td>
            <td>Partner management, route optimization</td>
            <td>GPS tracking, route algorithms, earnings calculation</td>
        </tr>
        <tr>
            <td>Support Service</td>
            <td>Python/Django</td>
            <td>Ticket management, customer support</td>
            <td>Multi-channel support, escalation workflows</td>
        </tr>
        <tr>
            <td>Notification Service</td>
            <td>Node.js</td>
            <td>Real-time notifications, messaging</td>
            <td>WebSocket, push notifications, email/SMS</td>
        </tr>
    </table>

    <h3>3.3 Technology Stack</h3>
    <table>
        <tr>
            <th>Layer</th>
            <th>Technology</th>
            <th>Justification</th>
        </tr>
        <tr>
            <td>Frontend</td>
            <td>React Native + React.js</td>
            <td>Cross-platform mobile development, web dashboard</td>
        </tr>
        <tr>
            <td>Backend</td>
            <td>Polyglot (Node.js, Spring Boot, Go, Python)</td>
            <td>Best tool for each service, team expertise</td>
        </tr>
        <tr>
            <td>Database</td>
            <td>PostgreSQL + Redis + MongoDB</td>
            <td>ACID compliance, caching, document storage</td>
        </tr>
        <tr>
            <td>Message Queue</td>
            <td>Apache Kafka + RabbitMQ</td>
            <td>Event streaming, reliable message processing</td>
        </tr>
        <tr>
            <td>Search</td>
            <td>Elasticsearch</td>
            <td>Advanced search capabilities, geospatial queries</td>
        </tr>
        <tr>
            <td>Monitoring</td>
            <td>Prometheus + Grafana</td>
            <td>Metrics collection, visualization, alerting</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>4. Data Architecture</h2>

    <h3>4.1 Database Design</h3>
    <p>The system uses a polyglot persistence approach with different databases optimized for specific use cases:</p>
    <ul>
        <li><strong>PostgreSQL:</strong> Primary transactional data (users, orders, payments)</li>
        <li><strong>Redis:</strong> Caching, session management, real-time data</li>
        <li><strong>MongoDB:</strong> Document storage (menu items, support tickets)</li>
        <li><strong>Elasticsearch:</strong> Search and analytics</li>
    </ul>

    <h3>4.2 Key Data Models</h3>
    <div class="code-block">
User Entity:
- user_id (Primary Key)
- email, password_hash, phone_number
- created_date, status
- profile_data (JSON)

Order Entity:
- order_id (Primary Key)
- user_id, restaurant_id, delivery_partner_id
- total_amount, delivery_address
- order_status, created_date
- items (JSON array)

DeliveryPartner Entity:
- partner_id (Primary Key)
- name, phone_number, vehicle_type
- current_location (GPS coordinates)
- status, earnings_balance
- verification_status

SupportTicket Entity:
- ticket_id (Primary Key)
- user_id, order_id, issue_type
- description, status, created_date
- assigned_agent, resolution_time
    </div>
</div>

<div class="section">
    <h2>5. API Design</h2>

    <h3>5.1 RESTful APIs</h3>
    <div class="code-block">
Authentication:
POST /api/v1/auth/login
POST /api/v1/auth/register
POST /api/v1/auth/refresh

Restaurant Search:
GET /api/v1/restaurants/search?location=&cuisine=&rating=
GET /api/v1/restaurants/{id}/menu

Order Management:
POST /api/v1/orders
GET /api/v1/orders/{id}
PUT /api/v1/orders/{id}/status

Real-time Tracking:
GET /api/v1/orders/{id}/tracking
WebSocket: /ws/tracking/{order_id}

Partner Management:
POST /api/v1/partners/onboard
GET /api/v1/partners/{id}/earnings
PUT /api/v1/partners/{id}/location

Support System:
POST /api/v1/support/tickets
GET /api/v1/support/tickets/{id}
PUT /api/v1/support/tickets/{id}/status
    </div>

    <h3>5.2 WebSocket Events</h3>
    <div class="code-block">
Order Updates:
- order.status.changed
- order.location.updated
- order.eta.updated

Partner Updates:
- partner.location.updated
- partner.status.changed

Restaurant Updates:
- restaurant.menu.updated
- restaurant.status.changed
    </div>
</div>

<div class="section">
    <h2>6. Security Design</h2>
    
    <h3>6.1 Authentication & Authorization</h3>
    <ul>
        <li><strong>JWT-based Authentication:</strong> Stateless tokens with refresh mechanism</li>
        <li><strong>OAuth 2.0 Integration:</strong> Social login support (Google, Facebook)</li>
        <li><strong>Multi-factor Authentication:</strong> SMS/Email verification for sensitive operations</li>
        <li><strong>Role-based Access Control:</strong> Customer, Partner, Restaurant, Admin roles</li>
    </ul>

    <h3>6.2 Data Protection</h3>
    <ul>
        <li><strong>PCI DSS Compliance:</strong> Secure payment processing</li>
        <li><strong>Data Encryption:</strong> AES-256 for data at rest, TLS 1.3 for data in transit</li>
        <li><strong>GDPR Compliance:</strong> Data privacy and user consent management</li>
        <li><strong>Audit Logging:</strong> Comprehensive activity tracking</li>
    </ul>
</div>

<div class="section">
    <h2>7. Performance & Scalability</h2>
    
    <h3>7.1 Performance Requirements</h3>
    <table>
        <tr>
            <th>Metric</th>
            <th>Target</th>
            <th>Measurement</th>
        </tr>
        <tr>
            <td>API Response Time</td>
            <td>&lt; 200ms (95th percentile)</td>
            <td>Application monitoring</td>
        </tr>
        <tr>
            <td>Search Response</td>
            <td>&lt; 100ms</td>
            <td>Elasticsearch monitoring</td>
        </tr>
        <tr>
            <td>Real-time Updates</td>
            <td>&lt; 500ms</td>
            <td>WebSocket latency</td>
        </tr>
        <tr>
            <td>System Uptime</td>
            <td>99.9%</td>
            <td>Infrastructure monitoring</td>
        </tr>
    </table>

    <h3>7.2 Scalability Strategy</h3>
    <ul>
        <li><strong>Horizontal Scaling:</strong> Auto-scaling groups for all services</li>
        <li><strong>Database Sharding:</strong> Geographic and functional partitioning</li>
        <li><strong>CDN Integration:</strong> Global content delivery</li>
        <li><strong>Load Balancing:</strong> Multi-region deployment</li>
    </ul>
</div>

<div class="section">
    <h2>8. Monitoring & Observability</h2>
    
    <h3>8.1 Monitoring Stack</h3>
    <ul>
        <li><strong>Metrics:</strong> Prometheus for time-series data</li>
        <li><strong>Logging:</strong> ELK Stack (Elasticsearch, Logstash, Kibana)</li>
        <li><strong>Tracing:</strong> Jaeger for distributed tracing</li>
        <li><strong>Alerting:</strong> Grafana AlertManager</li>
    </ul>

    <h3>8.2 Key Metrics</h3>
    <ul>
        <li><strong>Business Metrics:</strong> Orders per minute, revenue, customer satisfaction</li>
        <li><strong>Technical Metrics:</strong> Response time, error rate, throughput</li>
        <li><strong>Infrastructure Metrics:</strong> CPU, memory, disk usage</li>
    </ul>
</div>

<div class="section">
    <h2>9. Deployment & DevOps</h2>
    
    <h3>9.1 Infrastructure</h3>
    <ul>
        <li><strong>Containerization:</strong> Docker for all services</li>
        <li><strong>Orchestration:</strong> Kubernetes for container management</li>
        <li><strong>CI/CD:</strong> GitLab CI with automated testing and deployment</li>
        <li><strong>Infrastructure as Code:</strong> Terraform for provisioning</li>
    </ul>

    <h3>9.2 Deployment Strategy</h3>
    <ul>
        <li><strong>Blue-Green Deployment:</strong> Zero-downtime releases</li>
        <li><strong>Canary Releases:</strong> Gradual rollout for risk mitigation</li>
        <li><strong>Feature Flags:</strong> Dynamic feature toggling</li>
    </ul>
</div>

<div class="section">
    <h2>10. Risk Assessment & Mitigation</h2>
    <table>
        <tr>
            <th>Risk</th>
            <th>Impact</th>
            <th>Likelihood</th>
            <th>Mitigation Strategy</th>
        </tr>
        <tr>
            <td>Payment System Failure</td>
            <td>High</td>
            <td>Medium</td>
            <td>Multiple payment gateways, circuit breakers</td>
        </tr>
        <tr>
            <td>GPS Tracking Issues</td>
            <td>Medium</td>
            <td>Low</td>
            <td>Fallback location services, manual updates</td>
        </tr>
        <tr>
            <td>Partner Onboarding Delays</td>
            <td>Medium</td>
            <td>Medium</td>
            <td>Automated verification, parallel processing</td>
        </tr>
        <tr>
            <td>Support System Overload</td>
            <td>Medium</td>
            <td>Low</td>
            <td>Auto-scaling, queue management</td>
        </tr>
    </table>
</div>

<div class="section">
    <h2>11. Implementation Timeline</h2>
    <table>
        <tr>
            <th>Phase</th>
            <th>Duration</th>
            <th>Deliverables</th>
        </tr>
        <tr>
            <td>Phase 1: Core Platform</td>
            <td>8 weeks</td>
            <td>User auth, restaurant search, basic ordering</td>
        </tr>
        <tr>
            <td>Phase 2: Real-time Features</td>
            <td>6 weeks</td>
            <td>Order tracking, notifications, WebSocket</td>
        </tr>
        <tr>
            <td>Phase 3: Partner Management</td>
            <td>6 weeks</td>
            <td>Partner onboarding, restaurant dashboard</td>
        </tr>
        <tr>
            <td>Phase 4: Support & Quality</td>
            <td>4 weeks</td>
            <td>Support system, feedback management</td>
        </tr>
    </table>
</div>

<div class="highlight">
    <strong>Note:</strong> This technical design document is based on the comprehensive user stories and enhanced data model. The architecture supports all identified user personas including customers, delivery partners, restaurant owners, and support staff.
    </div>
</body>
</html>`;
        case "screen_mockup":
            return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        .food-delivery-app {
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
            background-color: #ffffff;
            color: #1d1d1f;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            position: relative;
            border-radius: 16px;
            overflow: hidden;
            width: 100%;
            box-sizing: border-box;
        }
        
        .food-delivery-app .header {
            background: #007AFF;
            color: white;
            padding: 16px;
            position: sticky;
            top: 0;
            z-index: 100;
        }
        
        .food-delivery-app .header h1 {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 12px;
        }
        
        .food-delivery-app .search-bar {
            background: white;
            border-radius: 8px;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .food-delivery-app .search-bar input {
            border: none;
            outline: none;
            flex: 1;
            margin-left: 8px;
            font-size: 16px;
            color: #1d1d1f;
        }
        
        .food-delivery-app .categories {
            padding: 16px;
            overflow-x: auto;
            white-space: nowrap;
            background: #f8f9fa;
        }
        
        .food-delivery-app .category-pill {
            display: inline-block;
            background: white;
            padding: 8px 16px;
            border-radius: 8px;
            margin-right: 8px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s;
            border: 1px solid #e0e0e0;
            color: #6b7280;
        }
        
        .food-delivery-app .category-pill.active {
            background: #007AFF;
            color: white;
            border-color: #007AFF;
        }
        
        .food-delivery-app .content-section {
            padding: 16px;
        }
        
        .food-delivery-app .content-card {
            background: white;
            border-radius: 8px;
            margin-bottom: 16px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border: 1px solid #f0f0f0;
        }
        
        .food-delivery-app .card-image {
            width: 100%;
            height: 200px;
            background: #007AFF;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 24px;
            position: relative;
        }
        
        .food-delivery-app .card-info {
            padding: 16px;
        }
        
        .food-delivery-app .card-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 8px;
            color: #1d1d1f;
        }
        
        .food-delivery-app .card-meta {
            display: flex;
            align-items: center;
            margin-bottom: 8px;
            font-size: 14px;
            color: #6b7280;
        }
        
        .food-delivery-app .rating {
            color: #FFD700;
            margin-right: 8px;
        }
        
        .food-delivery-app .card-details {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 14px;
            color: #6b7280;
        }
        
        .food-delivery-app .mockup-bottom-nav {
            position: relative;
            bottom: 0;
            left: 0;
            right: 0;
            background: white;
            border-top: 1px solid #e0e0e0;
            display: flex;
            justify-content: space-around;
            padding: 12px 0;
            box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
            margin-top: 20px;
        }
        
        .food-delivery-app .mockup-nav-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 12px;
            color: #6b7280;
            cursor: pointer;
            transition: color 0.2s;
            position: relative;
        }
        
        .food-delivery-app .mockup-nav-item.active {
            color: #007AFF;
        }
        
        .food-delivery-app .mockup-nav-item i {
            font-size: 20px;
            margin-bottom: 4px;
        }
        
        .food-delivery-app .floating-action {
            position: absolute;
            bottom: 80px;
            right: 16px;
            background: #007AFF;
            color: white;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
            cursor: pointer;
            transition: transform 0.2s;
        }
        
        .food-delivery-app .floating-action:hover {
            transform: scale(1.1);
        }
        
        .food-delivery-app .status-card {
            background: #e8f5e8;
            border: 1px solid #4caf50;
            border-radius: 8px;
            padding: 12px;
            margin: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        
        .food-delivery-app .status-info {
            flex: 1;
        }
        
        .food-delivery-app .status-title {
            font-weight: 600;
            color: #2e7d32;
            margin-bottom: 4px;
        }
        
        .food-delivery-app .status-details {
            font-size: 14px;
            color: #666;
        }
        
        .food-delivery-app .status-button {
            background: #4caf50;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 14px;
            cursor: pointer;
        }
        
        .food-delivery-app .feature-badge {
            position: absolute;
            top: 8px;
            right: 8px;
            background: #ff5722;
            color: white;
            padding: 4px 8px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
        }
        
        .food-delivery-app .mockup-notification-badge {
            background: #ff5722;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            position: absolute;
            top: -5px;
            right: -5px;
        }
    </style>
</head>
<body>
    <div class="food-delivery-app">
        <div class="header">
            <h1>Food Delivery Platform</h1>
            <div class="search-bar">
                <i class="fas fa-search" style="color: #6b7280;"></i>
                <input type="text" placeholder="Search restaurants, cuisines...">
            </div>
        </div>
        
        <div class="categories">
            <div class="category-pill active">All</div>
            <div class="category-pill">Pizza</div>
            <div class="category-pill">Burgers</div>
            <div class="category-pill">Sushi</div>
            <div class="category-pill">Desserts</div>
            <div class="category-pill">Drinks</div>
        </div>
        
        <div class="status-card">
            <div class="status-info">
                <div class="status-title">Order #FD12345 - In Progress</div>
                <div class="status-details">Estimated delivery: 15-20 minutes</div>
            </div>
            <button class="status-button">
                <i class="fas fa-eye"></i> Track
            </button>
        </div>
        
        <div class="content-section">
            <div class="content-card">
                <div class="card-image">
                    <i class="fas fa-pizza-slice"></i>
                    <div class="feature-badge">Popular</div>
                </div>
                <div class="card-info">
                    <div class="card-title">Pizza Palace</div>
                    <div class="card-meta">
                        <span class="rating">★★★★★</span>
                        <span>4.8 (1,234 reviews)</span>
                    </div>
                    <div class="card-details">
                        <span>Italian • Pizza</span>
                        <span>20-30 min</span>
                    </div>
                </div>
            </div>
            
            <div class="content-card">
                <div class="card-image">
                    <i class="fas fa-hamburger"></i>
                </div>
                <div class="card-info">
                    <div class="card-title">Burger House</div>
                    <div class="card-meta">
                        <span class="rating">★★★★☆</span>
                        <span>4.5 (856 reviews)</span>
                    </div>
                    <div class="card-details">
                        <span>American • Burgers</span>
                        <span>15-25 min</span>
                    </div>
                </div>
            </div>
            
            <div class="content-card">
                <div class="card-image">
                    <i class="fas fa-fish"></i>
                </div>
                <div class="card-info">
                    <div class="card-title">Sushi Express</div>
                    <div class="card-meta">
                        <span class="rating">★★★★★</span>
                        <span>4.9 (2,101 reviews)</span>
                    </div>
                    <div class="card-details">
                        <span>Japanese • Sushi</span>
                        <span>25-35 min</span>
                    </div>
                </div>
            </div>
            
            <div class="content-card">
                <div class="card-image">
                    <i class="fas fa-ice-cream"></i>
                </div>
                <div class="card-info">
                    <div class="card-title">Sweet Treats</div>
                    <div class="card-meta">
                        <span class="rating">★★★★☆</span>
                        <span>4.6 (567 reviews)</span>
                    </div>
                    <div class="card-details">
                        <span>Desserts • Ice Cream</span>
                        <span>10-20 min</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="floating-action">
            <i class="fas fa-plus"></i>
        </div>
        
        <div class="mockup-bottom-nav">
            <div class="mockup-nav-item active">
                <i class="fas fa-home"></i>
                <span>Home</span>
            </div>
            <div class="mockup-nav-item">
                <i class="fas fa-search"></i>
                <span>Search</span>
            </div>
            <div class="mockup-nav-item">
                <i class="fas fa-list"></i>
                <span>Orders</span>
                <div class="mockup-notification-badge">3</div>
            </div>
            <div class="mockup-nav-item">
                <i class="fas fa-headset"></i>
                <span>Support</span>
            </div>
            <div class="mockup-nav-item">
                <i class="fas fa-user"></i>
                <span>Account</span>
            </div>
        </div>
    </div>
    
    <script>
        document.querySelectorAll('.food-delivery-app .category-pill').forEach(pill => {
            pill.addEventListener('click', function() {
                document.querySelectorAll('.food-delivery-app .category-pill').forEach(p => p.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        document.querySelector('.food-delivery-app .status-button').addEventListener('click', function() {
            alert('Opening order tracking...');
        });
        
        document.querySelector('.food-delivery-app .floating-action').addEventListener('click', function() {
            alert('Quick order feature coming soon!');
        });
    </script>
</body>
</html>`;
        default:
            throw new Error(`Unknown prompt type: ${prompt}`);
    }
}; 