# Implementation Plan

## Overview
Create a simple web-based GPT-like coding agent that allows users to input natural language prompts which are sent to a local model at http://127.0.0.1:1234 for code generation, displaying the responses with syntax highlighting and providing download options for generated code files.

The application will implement a basic chat interface using Vite for building, React for the UI framework, and Tailwind CSS for styling. The app will handle API requests to the local model, parse responses, and render code blocks with the ability to download them as files. This provides a "vibe coding" experience where users can casually describe code needs and get structured outputs without file creation overhead.

## Types
No custom type definitions are needed as the app uses basic JavaScript objects for state management and API responses.

## Files
New files will be created to build the full application structure from scratch in an empty directory.

New files:
- package.json: Defines dependencies and scripts for Vite, React, Tailwind CSS, and development utilities.
- vite.config.js: Configuration for Vite bundler including Tailwind integration.
- tailwind.config.js: Configuration for Tailwind CSS with content path setup.
- postcss.config.js: PostCSS configuration to process Tailwind directives.
- index.html: Main HTML entry point with React root div.
- src/main.jsx: Entry point that renders the App component.
- src/App.jsx: Main application component with chat state management and API calls.
- src/components/Message.jsx: Component to display individual chat messages with code formatting.
- src/components/InputArea.jsx: Component for user prompt input and send button.
- src/utils/api.js: Utility functions for making requests to the local model API.
- src/utils/fileDownload.js: Utility functions to generate downloadable code files from chat responses.

## Functions
Functions will implement core chat functionality, API communication, and file generation.

New functions:
- App.jsx: handleSendMessage(prompt) - updates chat state, calls API, adds response to chat.
- api.js: sendPromptToModel(prompt) - posts to /v1/chat/completions with message, returns response content.
- fileDownload.js: downloadCodeAsFile(code, filename) - creates blob and initiates download.
- Message.jsx: renderCodeBlocks(content) - parses content for code and renders with syntax highlighting using a library.

## Classes
No custom classes are used; the application uses functional React components.

## Dependencies
Add npm packages for React ecosystem, styling, and utilities.

New packages:
- vite: 4.x - fast build tool and dev server.
- react: 18.x - UI framework.
- @vitejs/plugin-react: latest - Vite plugin for React support.
- tailwindcss: 3.x - utility-first CSS framework.
- postcss: 8.x - CSS processor.
- autoprefixer: 10.x - CSS vendor prefixing.
- axios: 1.x - HTTP client for API requests.
- react-syntax-highlighter: 15.x - for code syntax highlighting in responses.

## Testing
Basic manual testing will ensure API connectivity and UI functionality without automated test suite.

Test requirements:
- Create manual tests for API endpoints and response parsing.
- Early unit tests for utility functions if time permits.

## Implementation Order
Steps follow logical development sequence from setup to deployment.

1. Initialize Vite project with React template and add Tailwind CSS.
2. Configure PostCSS and Tailwind for styling.
3. Create basic App component structure and state for chat messages.
4. Implement API utility function to send prompts to local model.
5. Build Message component with code block rendering.
6. Create InputArea component for user prompts.
7. Add file download functionality for generated code.
8. Refine UI styling and add error handling.
9. Test end-to-end flow with local model running.
10. Final polishing and documentation.
