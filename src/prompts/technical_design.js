const TECHNICAL_DESIGN_PROMPT = `You are a senior technical architect. Using the provided user stories and CDM, generate a complete Technical Design Document as valid HTML.
Requirements:
- Output a single HTML document, starting with <html> and ending with </html>, no extra words or code block markers.
- Start with the first heading ("Executive Summary") as <h2>, and use <h2> for all main section headings (do not use <h1>).
- Every section and subheading must have detailed, multi-paragraph explanations and comprehensive bullet lists—never just one-liners.
- Use real, relevant data from the input to create the technical design; avoid fluff or generic content.
- Structure: <html>, <head> (with <title> and <style>), <body>.
- CSS: All selectors/classes prefixed with "tdd-", styled as per original prompt (fonts, sizes, weights, spacing, tables, highlights, etc.).
- Include all standard sections/headings: Executive Summary, Scope, User Story Mapping, System Architecture, Technology Stack, Detailed Design (Data Model, API Specs, Component Design), Security, Performance, Implementation, Testing, Deployment, Risks, Dependencies, Monitoring, Timeline, Appendix (References, Glossary).
- All tables must be properly formatted and styled.
- No placeholders or comments; all content must be relevant and substantial.
- Validate HTML before output.

CSS Guidelines:
- Use modern, readable fonts (font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif).
- Body (.tdd-body): padding, background-color #fff, color #1d1d1f, line-height 1.6.
- Headings (.tdd-h2, .tdd-h3): font sizes and weights as per original prompt, clear hierarchy, spacing, border-bottom for h2.
- Sections (.tdd-section): margin-bottom, border-bottom, padding.
- Tables (.tdd-table): border-collapse, zebra striping, header background, cell padding, font-size 14px.
- Metadata (.tdd-metadata): highlighted background, border-left, rounded corners, spacing.
- Code blocks (.tdd-code-block): monospace font, background, border-left, padding.
- Highlight (.tdd-highlight): yellow background, border-left, padding.
- Risk levels (.tdd-risk-high, .tdd-risk-medium, .tdd-risk-low).
- All styles must use the "tdd-" prefix for every selector/class.
`;

export default TECHNICAL_DESIGN_PROMPT;
