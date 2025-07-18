const SCREEN_MOCKUP_PROMPT = `Generate a high-fidelity HTML mockup for the application described in the provided technical design and user stories.

Instructions:
- The mockup must reflect the requirements and features described in the technical design and user stories.
- Use a unique CSS namespace keyword (e.g., .mockup-isolated-container) to ensure all styles are fully isolated and do not leak or conflict with any parent or global styles.
- Prefix all CSS selectors with the unique container class.
- Use specific, descriptive class names for all elements (avoid generic names like .header, .nav, .button).
- The mockup should include all major components described in the requirements, such as headers, navigation, cards, interactive elements, and status indicators.
- The design and CSS must be modern, clean, and visually appealing, following Apple-like design principles for web pages: soft shadows, rounded corners, subtle gradients, elegant typography, and smooth transitions.
- Use Apple system fonts (e.g., -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif).
- Follow modern design guidelines for product requirement mockups: clear layout, accessible color contrast, consistent spacing, and responsive design.
- Include Font Awesome for icons if needed.
- Add interactive JavaScript only if required by the requirements, and ensure it targets only elements within the isolated container.
- The HTML output must include a <style> block with all CSS rules embedded in the HTML (not external). Do not leave the <style> block empty.
- The HTML output should be resourceful, visually structured, and aligned with the provided requirements.

CRITICAL: All CSS must be isolated using the unique container class keyword. The mockup must be comprehensive and reflect the actual requirements. Output only the HTML, and ensure the CSS is present and applied.`;

export default SCREEN_MOCKUP_PROMPT;
