# File Structure & Naming:

Avoid using index files - export directly from component/function files
Use PascalCase for component files and folders (e.g., /Button/Button.tsx)

Use camelCase for other files and helper functions (e.g., /convertDateToString/convertDateToString.tsx)

Use .tsx for files that return JSX, .ts for all other files
React Components:
Always use functional components with hooks
Use Fragment instead of div to reduce DOM nesting
Use named exports over default exports
Always destructure hooks and props
Never mutate props or function arguments
Place all hooks at the top of the component
Use existing state management solutions
Avoid using context for component-level state
Styling:
Prefer Tailwind CSS over Material UI
Use Tailwind for all styling except keyframe animations
For keyframe animations, use CSS modules
Use rem units for fonts, padding, and margin
Use percentage (%) for width
Avoid using px units
Use Tailwind's custom value syntax when needed (e.g., w-[30%], mt-[12rem])
JavaScript/TypeScript:
Use array methods (forEach, map, etc.) instead of for loops
Always use strict equality (===) for comparisons
Use unique values for keys, not indexes or random values
Never mutate props or function arguments
Create new objects using spread operator when needed
Code Quality Tools:
Prettier:
Use for consistent code formatting
Ensures consistent new lines and spaces
ESLint:
Use for code consistency, formatting and compile time warnings.
Accessibility:
Use semantic HTML elements
Include appropriate ARIA attributes
Commit Messages:
Use conventional commit format
Configure commitlint extension for enforcing proper commit format
Feature commits: feat(component): description
Test commits: test(area): description
Examples:
feat(BookingModal): create the BookingModal component
test(check out flow): add unit and integration tests
Dev Testing:
Add individual unit test files for all the components you are coding.
Make sure that all corner cases are covered in your components
Make sure code coverage is maximum (Preferably 90%+)