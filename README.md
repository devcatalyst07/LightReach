# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

<!-- Explanation of Web Application -->

Key Features

Dashboard: Create and configure surveys with customizable frequency
Projects: View all saved surveys with search functionality
Alerts: Real-time notifications when surveys are created
Members: User profile with survey statistics
Settings: Theme customization (Light/Dark/System)
Responsive Design: Fully optimized for mobile, tablet, and desktop

Assumptions Made

Survey Questions: Mock questions are used for demonstration. In production, these would come from the QuestionsPanel component.
User Authentication: Single user context assumed. No login/logout functionality implemented.
Data Persistence: Survey data is stored in React state (in-memory). In production, this would use a backend API/database.
Survey Responses: Response count is set to 0 as no actual survey distribution/collection system is implemented.
Theme Toggle: Theme selection is stored in state but not persisted. Actual dark mode styling would require CSS implementation.
Navigation: React Router is used with hash-based routing for simplicity.

Design Decisions

Survey Frequency Cost: Always displays "$200/month" for "Weekly" runs as a placeholder. Dynamic pricing calculation would be needed for other frequencies.
Alert Timestamps: Notifications show full date/time format for clarity.
Mobile Navigation: Sidebar converts to horizontal icon-only menu on mobile for space efficiency.
Form Validation: Survey name is required to enable the "Finish & save" button (trimmed whitespace check).

What I'd Improve With More Time
Functionality

Backend Integration: Connect to REST API for data persistence
Real Question Management: Allow users to add/edit/ questions dynamically
Survey Distribution: Implement survey sending and response collection
Advanced Filtering: Add date range, status, and frequency filters in Projects
Bulk Actions: Select multiple surveys for batch operations
Export/Import: CSV/JSON export for survey data

User Experience

Dark Mode Implementation: Full CSS theme switching with localStorage persistence
Search Optimization: Debounced search with highlighted results
Pagination: Handle large survey lists efficiently
Toast Notifications: Non-blocking notifications instead of modal
Keyboard Shortcuts: Quick navigation and actions
Undo/Redo: For survey edits and deletions

Technical

TypeScript Strictness: Eliminate any types with proper interfaces
State Management: Implement Redux/Zustand for complex state
Unit Tests: Jest/React Testing Library for components
E2E Tests: Cypress/Playwright for user flows
Accessibility: ARIA labels, keyboard navigation, screen reader support
Performance: React.memo, useMemo, useCallback optimizations
Error Handling: Global error boundaries and user-friendly error messages

Design

Loading States: Skeletons for async operations
Empty States: Better illustrations and CTAs
Animations: Smooth transitions and micro-interactions
Charts/Analytics: Visual survey response data
Multi-language: i18n support

Technologies Used

React 18 with TypeScript
React Router for navigation
Lucide React for icons
Tailwind CSS for styling (utility classes)
Create React App as build tool