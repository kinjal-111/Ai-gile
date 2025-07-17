const SCREEN_MOCKUP_PROMPT = `Generate a high-fidelity HTML mockup for the application described in the technical design document. Create a single HTML file with COMPLETE CSS ISOLATION that will NEVER conflict with any parent container.

CRITICAL ISOLATION REQUIREMENTS:
- Use a unique container class to namespace all styles
- All CSS selectors must be prefixed with the container class
- Use specific class names that won't conflict with parent styles
- Avoid generic class names like .header, .nav, .button - use specific names like .mockup-header, .mockup-nav, .mockup-button

the below code is just an example and is not to be used in the actual deployment
CSS Structure (MANDATORY):
.food-delivery-app {
    /* Main container with unique namespace */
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
    /* All child elements prefixed with container class */
    background: #007AFF;
    color: white;
    padding: 16px;
    position: sticky;
    top: 0;
    z-index: 100;
}

/* Continue with all other elements using .food-delivery-app prefix */
the example code ends here

Design System:
- Colors: Primary (#007AFF), Secondary (#6b7280), Background (#ffffff), Text (#1d1d1f)
- Typography: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif
- Spacing: 16px base, 8px increments
- Border radius: 8px for cards, 12px for containers
- Shadows: 0 2px 8px rgba(0,0,0,0.1) for cards

Required Components:
1. Header: Search bar, title, action buttons
2. Content Cards: Image/icon, title, description, metadata
3. Navigation: Context-appropriate items with icons (use .mockup-bottom-nav, .mockup-nav-item)
4. Interactive Elements: Hover states, transitions
5. Status indicators and badges

Key Isolation Techniques:
- Use .food-delivery-app as the main container class
- Prefix all child selectors with .food-delivery-app
- Use specific class names like .mockup-bottom-nav instead of .bottom-nav
- Include Font Awesome for icons
- Add interactive JavaScript with proper class targeting

Output Format:
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        /* All styles prefixed with .food-delivery-app */
        .food-delivery-app {
            /* Main container styles */
        }
        
        .food-delivery-app .header {
            /* Header styles */
        }
        
        /* Continue with all other elements */
    </style>
</head>
<body>
    <div class="food-delivery-app">
        <!-- Mockup content with proper class names -->
    </div>
    
    <script>
        /* Interactive JavaScript with proper class targeting */
        document.querySelectorAll('.food-delivery-app .category-pill').forEach(pill => {
            pill.addEventListener('click', function() {
                document.querySelectorAll('.food-delivery-app .category-pill').forEach(p => p.classList.remove('active'));
                this.classList.add('active');
            });
        });
    </script>
</body>
</html>

CRITICAL: Use the .food-delivery-app container class and prefix all CSS selectors. Use specific class names that won't conflict with parent styles. Generate only the HTML output.`;

export default SCREEN_MOCKUP_PROMPT;
