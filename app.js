/**
 * Cardify - Flashcard Quiz Application
 * Core Logic & State Management
 */

// --- DEFAULT FLASHCARDS ---
const DEFAULT_CARDS = [
  // --- WEB DEVELOPMENT (1-20) ---
  {
    id: "default-1",
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language. It is the standard markup language for documents designed to be displayed in a web browser.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-2",
    question: "What is the purpose of the Doctype declaration in HTML?",
    answer: "The <!DOCTYPE html> declaration is an instruction to the web browser about what version of HTML the page is written in. It ensures the page is rendered in 'standards mode' rather than 'quirks mode'.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-3",
    question: "Explain the difference between cookies, localStorage, and sessionStorage.",
    answer: "Cookies are sent with HTTP requests and have small capacity (~4KB). localStorage stores data persistently with no expiration date (~5MB). sessionStorage stores data only for the duration of the page session (wiped when tab is closed).",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-4",
    question: "What is CORS (Cross-Origin Resource Sharing)?",
    answer: "CORS is a browser security mechanism that uses HTTP headers to tell browsers to give a web application running at one origin access to selected resources from a different origin.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-5",
    question: "What is the Critical Rendering Path (CRP)?",
    answer: "CRP is the sequence of steps the browser goes through to convert HTML, CSS, and JS into pixels on the screen: DOM creation, CSSOM creation, Render Tree generation, Layout, and Paint.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-6",
    question: "What is the difference between Server-Side Rendering (SSR) and Client-Side Rendering (CSR)?",
    answer: "SSR generates the full HTML on the server for each request, offering faster initial load and better SEO. CSR downloads a minimal HTML page and JS bundle, which builds the DOM dynamically in the user's browser.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-7",
    question: "What are semantic HTML elements?",
    answer: "Semantic elements (like <article>, <section>, <nav>, <header>) clearly describe their meaning to both the browser and the developer. They improve SEO and accessibility (screen readers).",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-8",
    question: "What is the purpose of the 'alt' attribute on image tags?",
    answer: "It provides a text description of the image for screen readers used by visually impaired users, and serves as fallback text if the image fails to load, boosting web accessibility.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-9",
    question: "Explain the difference between HTTP GET and POST methods.",
    answer: "GET requests data from a specified resource and appends data to the URL (visible and cached). POST sends data to a server to create/update a resource, containing data in the request body (more secure, no size limits).",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-10",
    question: "What are WebSockets and how do they differ from HTTP?",
    answer: "WebSockets provide a persistent, full-duplex TCP connection between client and server, allowing real-time bi-directional data flow. HTTP is a request-response protocol, which is uni-directional and stateless.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-11",
    question: "What does SEO stand for and name three web development practices to improve it.",
    answer: "Search Engine Optimization. Practices include using semantic HTML tags, providing descriptive meta tags (title/description), configuring clean URLs, and optimizing page load speeds.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-12",
    question: "What is a Progressive Web App (PWA)?",
    answer: "A PWA is a type of application software delivered through the web, built using common web technologies. It can work offline, support push notifications, and feel like a native app when installed.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-13",
    question: "What do HTTP status codes in the 400 and 500 range indicate?",
    answer: "400-range codes represent Client Errors (e.g., 400 Bad Request, 404 Not Found), meaning the request has bad syntax or cannot be fulfilled. 500-range codes represent Server Errors (e.g., 500 Internal Server Error).",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-14",
    question: "What is the DOM (Document Object Model)?",
    answer: "The DOM is a programming interface for web documents. It represents the page structure as a tree of objects, allowing languages like JavaScript to programmatically read and modify content, structure, and style.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-15",
    question: "What does the 'meta viewport' tag do in HTML?",
    answer: "It controls the layout viewport dimensions on mobile browsers. Setting `<meta name='viewport' content='width=device-width, initial-scale=1.0'>` ensures responsive sizing on mobile devices.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-16",
    question: "What is SVG (Scalable Vector Graphics)?",
    answer: "SVG is an XML-based vector image format for two-dimensional graphics. Unlike PNG or JPEG, SVGs scale infinitely without losing resolution or pixelating, making them perfect for icons and logos.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-17",
    question: "Explain the concept of Web Accessibility (a11y).",
    answer: "It refers to the design and development of websites that everyone, including people with physical, sensory, cognitive, or situational disabilities, can perceive, understand, navigate, and interact with.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-18",
    question: "What is DNS (Domain Name System)?",
    answer: "DNS is the phonebook of the Internet. It translates human-readable domain names (like google.com) into computer-readable IP addresses (like 142.250.190.46) so browsers can load internet resources.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-19",
    question: "What is the difference between a URL and a URI?",
    answer: "A URI (Uniform Resource Identifier) is an identifier for a resource. A URL (Uniform Resource Locator) is a specific type of URI that also provides the location of the resource (e.g., protocol + domain + path).",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-20",
    question: "What is HTTP/2 multiplexing?",
    answer: "Multiplexing allows a browser to send and receive multiple HTTP requests and responses concurrently over a single TCP connection, eliminating the head-of-line blocking problem found in HTTP/1.1.",
    category: "Web Development",
    mastered: false,
    reviews: 0
  },
  // --- JAVASCRIPT (21-40) ---
  {
    id: "default-21",
    question: "What is the difference between 'let' and 'var' in JavaScript?",
    answer: "'let' is block-scoped and does not undergo variable hoisting in the same way, whereas 'var' is function-scoped. 'let' prevents duplicate declarations in the same scope.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-22",
    question: "What are the six primitive data types in JavaScript?",
    answer: "String, Number, Boolean, Null, Undefined, and Symbol. (BigInt is also a primitive added in newer ES versions). Objects are non-primitive.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-23",
    question: "What is a closure in JavaScript?",
    answer: "A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). It allows an inner function to access the scope of its outer function even after the outer function has returned.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-24",
    question: "Explain event delegation in JavaScript.",
    answer: "Event delegation is a pattern of attaching a single event listener to a parent element rather than multiple listeners to individual child elements. It leverages event bubbling to handle events triggered by children.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-25",
    question: "What is the difference between double equals (==) and triple equals (===)?",
    answer: "`==` performs loose equality comparison, performing type coercion if types differ before comparing values. `===` performs strict equality comparison, requiring both the value and type to be identical.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-26",
    question: "What is a Promise in JavaScript and what are its three states?",
    answer: "A Promise is an object representing the eventual completion or failure of an asynchronous operation. Its three states are: Pending (still executing), Fulfilled (completed successfully), and Rejected (encountered an error).",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-27",
    question: "How does the 'this' keyword behave in Arrow Functions compared to Regular Functions?",
    answer: "Regular functions define `this` dynamically based on how they are called. Arrow functions do not have their own `this` binding; they inherit `this` lexically from their enclosing scope.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-28",
    question: "What is prototypal inheritance in JavaScript?",
    answer: "It is a language feature where objects inherit properties and methods directly from other objects through their prototype chain, rather than through class blueprints like in classical inheritance models.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-29",
    question: "What is the Event Loop in JavaScript?",
    answer: "The Event Loop is a mechanism that allows JS to run asynchronous tasks. It monitors the Call Stack and the Callback Queue; if the Call Stack is empty, it pushes the first task from the queue onto the stack for execution.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-30",
    question: "Explain the difference between 'null' and 'undefined'.",
    answer: "`undefined` means a variable has been declared but has not yet been assigned a value. `null` is an assignment value representing the intentional absence of any object value.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-31",
    question: "What is hoisting in JavaScript?",
    answer: "Hoisting is JS's default behavior of moving declarations to the top of the current scope before execution. Function declarations and `var` variables are hoisted, but `let` and `const` remain in the temporal dead zone.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-32",
    question: "What is the purpose of 'use strict' in JavaScript?",
    answer: "It enables Strict Mode, which enforces stricter parsing and error handling. It prevents accidental global variables, throws errors on silent failures, and blocks unsafe syntax.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-33",
    question: "What is the difference between Map and WeakMap?",
    answer: "A Map holds keys of any data type and prevents garbage collection of its keys. A WeakMap holds only objects as keys, does not prevent garbage collection (allowing memory cleanup), and is not enumerable.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-34",
    question: "What is destructuring assignment in ES6?",
    answer: "It is a syntax that allows unpacking values from arrays, or properties from objects, directly into distinct variables. For example: `const { name, age } = user;`.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-35",
    question: "What are template literals in JavaScript?",
    answer: "Template literals are string literals wrapped in backticks (`` ` ``). They allow multi-line strings, string interpolation using `${expression}`, and tagged templates for customized string formatting.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-36",
    question: "Explain the difference between debouncing and throttling.",
    answer: "Debouncing delays invoking a function until a certain amount of idle time has elapsed since the last call. Throttling limits the execution of a function to once every specified time interval.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-37",
    question: "What are ES Modules (ESM) and how do they differ from CommonJS?",
    answer: "ESM uses `import` and `export` statements and is loaded asynchronously at runtime. CommonJS uses `require()` and `module.exports` and is loaded synchronously, mainly used in Node.js environments.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-38",
    question: "What is the spread syntax (...) in JavaScript?",
    answer: "The spread syntax allows an iterable (like an array or object) to be expanded in places where zero or more arguments or elements are expected. For example: `[...arr1, ...arr2]` merges two arrays.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-39",
    question: "What is a callback function?",
    answer: "A callback function is a function passed as an argument to another function, which is then invoked inside the outer function to complete some action or handle an asynchronous result.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-40",
    question: "What is the difference between JSON.parse() and JSON.stringify()?",
    answer: "`JSON.parse()` takes a JSON-formatted string and converts it into a JavaScript object. `JSON.stringify()` takes a JavaScript object or value and converts it into a JSON-formatted string.",
    category: "JavaScript",
    mastered: false,
    reviews: 0
  },
  // --- CSS DESIGN (41-60) ---
  {
    id: "default-41",
    question: "Explain the CSS property 'backdrop-filter'.",
    answer: "It applies graphical effects—such as blurring or color shifting—to the area behind an element. It is key for implementing frosted-glass (glassmorphism) designs.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-42",
    question: "What is the CSS Box Model?",
    answer: "The Box Model describes the rectangular boxes generated for elements in document layouts. It consists of the content area, padding (clears space around content), border, and margin (clears space outside border).",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-43",
    question: "What is the difference between Flexbox and CSS Grid layout?",
    answer: "Flexbox is designed for one-dimensional layouts (either a single row or column). CSS Grid is designed for two-dimensional layouts, aligning items in both rows and columns simultaneously.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-44",
    question: "What is CSS specificity and how is it calculated?",
    answer: "Specificity is a weight applied to a CSS rule that determines which style rules are applied by the browser. It is calculated based on: inline styles (1000), IDs (100), classes/attributes/pseudo-classes (10), and elements/pseudo-elements (1).",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-45",
    question: "Explain the difference between CSS transitions and CSS animations.",
    answer: "CSS Transitions smoothly interpolate property changes between an initial state and a target state (requires a trigger like hover). CSS Animations can run automatically, loop, and follow complex timelines using @keyframes.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-46",
    question: "What are CSS Custom Properties (Variables) and their benefits?",
    answer: "CSS Variables are custom properties defined using `--var-name: value;` and accessed via `var(--var-name)`. They allow easy theme switching, dynamic value modifications via JS, and global design token reusability.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-47",
    question: "What is the difference between absolute, relative, fixed, and sticky positioning?",
    answer: "Relative positions an element relative to its normal flow. Absolute positions it relative to its nearest positioned ancestor. Fixed positions it relative to the viewport. Sticky behaves like relative until a scroll threshold is met, then acts as fixed.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-48",
    question: "What is Responsive Design and how do Media Queries work?",
    answer: "Responsive Design makes web pages render well on all devices/screen sizes. Media Queries apply different CSS styles based on device characteristics (like `max-width`, `min-width`, orientation, or resolution).",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-49",
    question: "What is the difference between 'em' and 'rem' units in CSS?",
    answer: "`em` is relative to the font-size of the element's parent (or the element itself for layout properties). `rem` (root em) is relative to the font-size of the root element (usually the <html> tag, which defaults to 16px).",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-50",
    question: "Explain the difference between display: none and visibility: hidden.",
    answer: "`display: none` completely removes the element from the document layout flow, taking up no space. `visibility: hidden` hides the element visually, but it still occupies its original layout space.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-51",
    question: "What is CSS stacking context and how does z-index work?",
    answer: "A stacking context is a three-dimensional categorization of HTML elements along the z-axis relative to the user. `z-index` only works on positioned elements (relative, absolute, fixed, sticky) and defines depth order.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-52",
    question: "What is the purpose of a CSS reset or normalize stylesheet?",
    answer: "Browsers have differing default stylesheet values (user-agent styles). CSS Resets remove all default styles (zeroing margins/paddings). Normalize.css retains useful defaults but standardizes inconsistencies across browsers.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-53",
    question: "What is the BEM methodology in CSS?",
    answer: "BEM (Block, Element, Modifier) is a naming convention standard for CSS classes. It divides styles into independent blocks (e.g. `card`), child elements (`card__title`), and variations (`card__title--large`), making CSS scalable.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-54",
    question: "In Flexbox, what is the difference between justify-content and align-items?",
    answer: "`justify-content` aligns flex items along the main axis (usually horizontal). `align-items` aligns flex items along the cross axis (usually vertical).",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-55",
    question: "What is CSS Grid template areas?",
    answer: "It is a property that allows you to name grid areas using string identifiers (e.g. 'header header' 'sidebar content') to form a visual template representation of your webpage layout, simplifying alignment.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-56",
    question: "What is glassmorphism in CSS design?",
    answer: "Glassmorphism is a UI design trend featuring a frosted-glass look. It uses translucent backgrounds, subtle borders, shadows, and the `backdrop-filter: blur()` property to create a layered, modern layout.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-57",
    question: "What is the difference between a pseudo-class and a pseudo-element?",
    answer: "A pseudo-class (e.g., `:hover`, `:focus`, `:nth-child`) targets elements based on their state or relationship. A pseudo-element (e.g., `::before`, `::after`, `::placeholder`) style specific parts of an element's content.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-58",
    question: "What does 'box-sizing: border-box' do?",
    answer: "It changes how the width and height of elements are calculated. With `border-box`, any padding and borders are included within the element's specified width/height, preventing layouts from breaking due to sizing inflation.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-59",
    question: "What is the mobile-first design philosophy?",
    answer: "It is a design strategy where styling is built for mobile devices first (using smaller screen layouts) and then scaled up for larger screens using min-width media queries. This ensures highly efficient, lightweight mobile layouts.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-60",
    question: "What is the aspect-ratio CSS property?",
    answer: "It allows setting a preferred aspect ratio for elements (like `aspect-ratio: 16 / 9` or `1 / 1`), helping maintain proportional height and width without hardcoding both dimensions, preventing layout layout shifts.",
    category: "CSS Design",
    mastered: false,
    reviews: 0
  },
  // --- GENERAL TECH (61-80) ---
  {
    id: "default-61",
    question: "What is an API (Application Programming Interface)?",
    answer: "An API is a set of defined rules that enable different software applications to communicate with each other. It acts as an intermediary, delivering requests and returning responses.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-62",
    question: "What is Git and why is it used?",
    answer: "Git is a distributed version control system. It tracks code modifications over time, allows multiple developers to collaborate on the same codebase simultaneously, and supports reverting changes to earlier states.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-63",
    question: "Explain the difference between SQL and NoSQL databases.",
    answer: "SQL databases are relational, table-based, and require structured schemas (e.g., MySQL, PostgreSQL). NoSQL databases are non-relational, schema-less, and store data in formats like documents, key-values, or graphs (e.g., MongoDB).",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-64",
    question: "What is Docker and what is a container?",
    answer: "Docker is a platform for running applications in isolated environments. A container is a lightweight, standalone, executable package that includes everything needed to run an application (code, runtime, tools, libraries).",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-65",
    question: "What is Cloud Computing and name three major public cloud providers.",
    answer: "Cloud computing is the on-demand delivery of IT resources (servers, databases, storage) over the Internet with pay-as-you-go pricing. The top providers are Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP).",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-66",
    question: "What is the difference between Symmetric and Asymmetric encryption?",
    answer: "Symmetric encryption uses a single shared key for both encryption and decryption. Asymmetric encryption uses a mathematically linked key pair: a public key for encryption and a private key for decryption.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-67",
    question: "What is MVC (Model-View-Controller) architecture?",
    answer: "MVC is a software design pattern. Model manages data and business logic, View displays layout and user interface elements, and Controller handles user inputs and mediates between Model and View.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-68",
    question: "What does CI/CD stand for and what is its goal?",
    answer: "Continuous Integration & Continuous Deployment. The goal is to automate code building, testing, and deployment processes so that teams can deliver high-quality software updates rapidly and reliably.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-69",
    question: "What is a RESTful API?",
    answer: "A RESTful API is an API architectural style that adheres to REST constraints (client-server, stateless, cacheable, uniform interface). It represents resources using URIs and manipulates them using HTTP verbs (GET, POST, PUT, DELETE).",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-70",
    question: "What is GraphQL and how does it compare to REST APIs?",
    answer: "GraphQL is a query language for APIs. Unlike REST APIs, which return rigid data structures from specific endpoints, GraphQL lets clients request exactly the fields they need in a single round-trip query.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-71",
    question: "Explain what a Content Delivery Network (CDN) is.",
    answer: "A CDN is a geographically distributed group of servers that caches static assets (images, stylesheets, scripts) close to users. This reduces latency, speeds up page load times, and minimizes source server load.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-72",
    question: "What is the purpose of an SSL/TLS Certificate?",
    answer: "An SSL/TLS certificate authenticates the identity of a website and enables an encrypted cryptographic connection (HTTPS) between the web server and the browser, protecting sensitive user transaction data.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-73",
    question: "What is the difference between IPv4 and IPv6?",
    answer: "IPv4 uses a 32-bit address format (e.g. 192.168.1.1), supporting ~4.3 billion unique IP addresses. IPv6 uses a 128-bit hexadecimal address format, supporting an virtually infinite number of unique IP addresses.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-74",
    question: "What is the Agile methodology in software development?",
    answer: "Agile is an iterative, team-centric approach to software development focused on continuous feedback, small incremental releases (sprints), adaptive planning, and rapid responses to changing requirements.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-75",
    question: "What is cache memory and why is it used?",
    answer: "Cache is a high-speed, temporary storage layer. It stores copies of frequently accessed data so that future requests for that data can be served much faster than reading from original disk storage.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-76",
    question: "What is the difference between Git merge and Git rebase?",
    answer: "`git merge` combines branches by creating a new merge commit, preserving the complete historical branching context. `git rebase` rewrites the commit history by applying commits on top of the base branch, producing a linear commit timeline.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-77",
    question: "What does a Load Balancer do?",
    answer: "A load balancer distributes incoming network traffic dynamically across a group of backend servers. This prevents individual servers from becoming overloaded, increases application availability, and ensures uptime.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-78",
    question: "What is the principle of least privilege (PoLP) in security?",
    answer: "It is a cybersecurity design practice stating that users, programs, and accounts should be granted only the minimum access privileges necessary to complete their required tasks, minimizing security damage if compromised.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-79",
    question: "Explain the OAuth 2.0 authorization framework.",
    answer: "OAuth 2.0 is an industry-standard protocol for authorization. It allows users to grant third-party websites limited access to their resources on another service (like logging into a site using a Google account) without sharing passwords.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  },
  {
    id: "default-80",
    question: "What is open-source software (OSS)?",
    answer: "OSS is software with source code that anyone can inspect, modify, enhance, and distribute. It promotes collaborative development, transparency, and public code sharing under licenses like MIT, Apache, or GPL.",
    category: "General Tech",
    mastered: false,
    reviews: 0
  }
];

// --- APPLICATION STATE ---
let cards = [];
let currentIndex = 0;
let isFlipped = false;
let activeCategory = "all";
let editCardId = null;
let sessionReviewCount = 0;

// --- DOM ELEMENT REFERENCES ---
const el = {
  // Navigation & Header
  categoryFilter: document.getElementById("category-filter"),
  addCardBtn: document.getElementById("add-card-btn"),
  themeToggle: document.getElementById("theme-toggle"),
  
  // Stats Panel
  statsTotal: document.getElementById("stats-total"),
  statsMastered: document.getElementById("stats-mastered"),
  statsReview: document.getElementById("stats-review"),
  progressFill: document.getElementById("progress-fill"),
  progressPercent: document.getElementById("progress-percent"),
  
  // Workspaces
  emptyState: document.getElementById("empty-state"),
  emptyAddBtn: document.getElementById("empty-add-btn"),
  cardDisplayArea: document.getElementById("card-display-area"),
  
  // Card Components
  flashcardContainer: document.getElementById("flashcard-container"),
  flashcard: document.getElementById("flashcard"),
  questionText: document.getElementById("question-text"),
  answerText: document.getElementById("answer-text"),
  cardFrontTag: document.getElementById("card-front-tag"),
  cardBackTag: document.getElementById("card-back-tag"),
  
  // Card Control Systems
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  cardIndex: document.getElementById("card-index"),
  flipBtn: document.getElementById("flip-btn"),
  quizFeedbackGroup: document.getElementById("quiz-feedback-group"),
  feedbackRetry: document.getElementById("feedback-retry"),
  feedbackMastered: document.getElementById("feedback-mastered"),
  
  // Editing Tools
  editBtn: document.getElementById("edit-btn"),
  deleteBtn: document.getElementById("delete-btn"),
  
  // Modals
  cardModal: document.getElementById("card-modal"),
  modalTitle: document.getElementById("modal-title"),
  modalCloseX: document.getElementById("modal-close-x"),
  modalCancelBtn: document.getElementById("modal-cancel-btn"),
  cardForm: document.getElementById("card-form"),
  formErrorMsg: document.getElementById("form-error-msg"),
  
  // Form Fields
  cardCategoryInput: document.getElementById("card-category-input"),
  cardQuestionInput: document.getElementById("card-question-input"),
  cardAnswerInput: document.getElementById("card-answer-input"),
  categoriesDatalist: document.getElementById("categories-datalist")
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadData();
  renderFilters();
  render();
  registerEvents();
  
  // Create icons using Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// --- THEME MANAGEMENT ---
function initTheme() {
  const savedTheme = localStorage.getItem("cardify-theme") || "dark";
  document.body.className = savedTheme === "dark" ? "dark-theme" : "light-theme";
}

function toggleTheme() {
  const isDark = document.body.classList.contains("dark-theme");
  const nextTheme = isDark ? "light-theme" : "dark-theme";
  document.body.className = nextTheme;
  localStorage.setItem("cardify-theme", nextTheme === "dark-theme" ? "dark" : "light");
}

// --- DATA PERSISTENCE ---
function loadData() {
  const stored = localStorage.getItem("cardify-cards");
  if (stored) {
    try {
      cards = JSON.parse(stored);
      
      // Auto-migration: Check if any new default cards are missing from the library, and append them
      let updated = false;
      DEFAULT_CARDS.forEach(defaultCard => {
        if (!cards.some(c => c.id === defaultCard.id)) {
          cards.push({ ...defaultCard });
          updated = true;
        }
      });
      
      if (updated) {
        saveCards();
      }
    } catch (e) {
      console.error("Error parsing stored cards, loading defaults instead.", e);
      cards = [...DEFAULT_CARDS];
    }
  } else {
    cards = [...DEFAULT_CARDS];
    localStorage.setItem("cardify-cards", JSON.stringify(cards));
  }
}

function saveCards() {
  localStorage.setItem("cardify-cards", JSON.stringify(cards));
}

// --- STATE QUERIES ---
function getFilteredCards() {
  if (activeCategory === "all") {
    return cards;
  }
  return cards.filter(card => card.category.toLowerCase() === activeCategory.toLowerCase());
}

function getAllCategories() {
  const set = new Set();
  cards.forEach(card => {
    if (card.category) {
      set.add(card.category.trim());
    }
  });
  return Array.from(set).sort();
}

// --- RENDER DOM CONTROLS ---
function renderFilters() {
  const currentSelection = el.categoryFilter.value;
  const categories = getAllCategories();
  
  // 1. Rebuild dropdown deck options
  let filterHtml = `<option value="all">All Cards (${cards.length})</option>`;
  categories.forEach(cat => {
    const count = cards.filter(c => c.category.toLowerCase() === cat.toLowerCase()).length;
    filterHtml += `<option value="${cat.toLowerCase()}">${cat} (${count})</option>`;
  });
  el.categoryFilter.innerHTML = filterHtml;
  
  // Restore selection if it still exists
  if (categories.map(c => c.toLowerCase()).includes(currentSelection) || currentSelection === "all") {
    el.categoryFilter.value = currentSelection;
    activeCategory = currentSelection;
  } else {
    el.categoryFilter.value = "all";
    activeCategory = "all";
  }

  // 2. Rebuild modal datalist suggestions
  let datalistHtml = "";
  categories.forEach(cat => {
    datalistHtml += `<option value="${cat}"></option>`;
  });
  el.categoriesDatalist.innerHTML = datalistHtml;
}

function updateStats() {
  const totalCards = cards.length;
  const masteredCount = cards.filter(c => c.mastered).length;
  const reviewCount = totalCards - masteredCount;
  
  // Update numbers
  el.statsTotal.textContent = sessionReviewCount;
  el.statsMastered.textContent = masteredCount;
  el.statsReview.textContent = reviewCount;
  
  // Update progress fill
  const progressPercent = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;
  el.progressPercent.textContent = `${progressPercent}%`;
  el.progressFill.style.width = `${progressPercent}%`;
}

function render() {
  const filtered = getFilteredCards();
  updateStats();
  
  if (filtered.length === 0) {
    el.cardDisplayArea.classList.add("hidden");
    el.emptyState.classList.remove("hidden");
    return;
  }
  
  el.emptyState.classList.add("hidden");
  el.cardDisplayArea.classList.remove("hidden");
  
  // Verify array bounds
  if (currentIndex >= filtered.length) {
    currentIndex = Math.max(0, filtered.length - 1);
  }
  
  const card = filtered[currentIndex];
  
  // Render content safely to avoid XSS but preserve spacing
  el.questionText.textContent = card.question;
  el.answerText.textContent = card.answer;
  
  // Badges/Tags
  const displayCategory = card.category || "General";
  el.cardFrontTag.textContent = displayCategory;
  el.cardBackTag.textContent = displayCategory;
  
  // Index indicator
  el.cardIndex.textContent = `${currentIndex + 1} / ${filtered.length}`;
  
  // Disable navigation buttons if at extremes
  el.prevBtn.disabled = currentIndex === 0;
  el.nextBtn.disabled = currentIndex === filtered.length - 1;
  
  // Sync Flip UI orientation state
  if (isFlipped) {
    el.flashcard.classList.add("flipped");
    el.flipBtn.innerHTML = `<i data-lucide="eye-off"></i> <span>Show Question</span>`;
    el.quizFeedbackGroup.classList.remove("hidden");
  } else {
    el.flashcard.classList.remove("flipped");
    el.flipBtn.innerHTML = `<i data-lucide="eye"></i> <span>Show Answer</span>`;
    el.quizFeedbackGroup.classList.add("hidden");
  }
  
  // Re-create icons inside dynamically rendered components
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// --- FLIPPING LOGIC ---
function toggleFlip() {
  isFlipped = !isFlipped;
  render();
}

function resetFlip() {
  isFlipped = false;
  render();
}

// --- CARD ITERATION ---
function navigateDeck(direction) {
  const filtered = getFilteredCards();
  if (filtered.length === 0) return;
  
  if (direction === "next" && currentIndex < filtered.length - 1) {
    currentIndex++;
    resetFlip();
  } else if (direction === "prev" && currentIndex > 0) {
    currentIndex--;
    resetFlip();
  }
}

// --- FAMILIARITY SCORE TRACKING ---
function rateFamiliarity(mastered) {
  const filtered = getFilteredCards();
  if (filtered.length === 0) return;
  
  const currentCard = filtered[currentIndex];
  
  // Update card statistics
  const dbCard = cards.find(c => c.id === currentCard.id);
  if (dbCard) {
    dbCard.mastered = mastered;
    dbCard.reviews = (dbCard.reviews || 0) + 1;
    saveCards();
    
    // Track session review activity
    sessionReviewCount++;
  }
  
  // Auto-advance deck to next card if available to facilitate seamless learning
  if (currentIndex < filtered.length - 1) {
    setTimeout(() => {
      navigateDeck("next");
    }, 450);
  } else {
    // End of deck, stay on card but update stats display
    render();
  }
}

// --- CARD CRUD (MODAL WORKFLOW) ---
function openModal(isEdit = false) {
  el.formErrorMsg.classList.add("hidden");
  el.formErrorMsg.textContent = "";
  
  if (isEdit) {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    const card = filtered[currentIndex];
    
    editCardId = card.id;
    el.modalTitle.textContent = "Edit Flashcard";
    el.cardQuestionInput.value = card.question;
    el.cardAnswerInput.value = card.answer;
    el.cardCategoryInput.value = card.category;
  } else {
    editCardId = null;
    el.modalTitle.textContent = "Create Flashcard";
    el.cardForm.reset();
    
    // Auto-populate with active category if not "all"
    if (activeCategory !== "all") {
      // Find matching case format
      const matchedCat = cards.find(c => c.category.toLowerCase() === activeCategory.toLowerCase());
      el.cardCategoryInput.value = matchedCat ? matchedCat.category : activeCategory;
    }
  }
  
  el.cardModal.classList.add("open");
  el.cardModal.setAttribute("aria-hidden", "false");
  el.cardCategoryInput.focus();
}

function closeModal() {
  el.cardModal.classList.remove("open");
  el.cardModal.setAttribute("aria-hidden", "true");
  editCardId = null;
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  const question = el.cardQuestionInput.value.trim();
  const answer = el.cardAnswerInput.value.trim();
  const category = el.cardCategoryInput.value.trim();
  
  // Validate Fields
  if (!question || !answer || !category) {
    el.formErrorMsg.textContent = "All fields (Deck, Question, and Answer) are required.";
    el.formErrorMsg.classList.remove("hidden");
    return;
  }
  
  if (editCardId) {
    // EDIT MODE
    const cardIndex = cards.findIndex(c => c.id === editCardId);
    if (cardIndex !== -1) {
      cards[cardIndex].question = question;
      cards[cardIndex].answer = answer;
      cards[cardIndex].category = category;
    }
  } else {
    // CREATE MODE
    const newCard = {
      id: "card-" + Date.now().toString(),
      question: question,
      answer: answer,
      category: category,
      mastered: false,
      reviews: 0
    };
    cards.push(newCard);
    
    // Set active category filter to the deck of the newly created card
    activeCategory = category.toLowerCase();
    
    // Find index of the newly added card in the filtered list
    const filtered = cards.filter(c => c.category.toLowerCase() === activeCategory);
    currentIndex = filtered.length - 1;
  }
  
  saveCards();
  renderFilters();
  
  // Update selector value
  el.categoryFilter.value = activeCategory;
  
  closeModal();
  resetFlip();
}

function handleDeleteCard() {
  const filtered = getFilteredCards();
  if (filtered.length === 0) return;
  
  const cardToDelete = filtered[currentIndex];
  
  if (confirm(`Are you sure you want to delete this card?\n\n"${cardToDelete.question.substring(0, 40)}..."`)) {
    // Remove from main list
    cards = cards.filter(c => c.id !== cardToDelete.id);
    saveCards();
    
    // Re-render categories dropdown
    renderFilters();
    
    // Adjust current index bounds
    const nextFiltered = getFilteredCards();
    if (currentIndex >= nextFiltered.length) {
      currentIndex = Math.max(0, nextFiltered.length - 1);
    }
    
    resetFlip();
  }
}

// --- EVENT REGISTER ROUTINE ---
function registerEvents() {
  // Flip Interactions
  el.flashcardContainer.addEventListener("click", toggleFlip);
  el.flipBtn.addEventListener("click", toggleFlip);
  
  // Deck Navigation
  el.prevBtn.addEventListener("click", () => navigateDeck("prev"));
  el.nextBtn.addEventListener("click", () => navigateDeck("next"));
  
  // Familiarity Scoring
  el.feedbackRetry.addEventListener("click", (e) => {
    e.stopPropagation();
    rateFamiliarity(false);
  });
  el.feedbackMastered.addEventListener("click", (e) => {
    e.stopPropagation();
    rateFamiliarity(true);
  });
  
  // Deck Category Filter
  el.categoryFilter.addEventListener("change", (e) => {
    activeCategory = e.target.value;
    currentIndex = 0;
    resetFlip();
  });
  
  // Modals Overlay & Closes
  el.addCardBtn.addEventListener("click", () => openModal(false));
  el.emptyAddBtn.addEventListener("click", () => openModal(false));
  el.modalCloseX.addEventListener("click", closeModal);
  el.modalCancelBtn.addEventListener("click", closeModal);
  
  // Close modal when clicking background overlay
  el.cardModal.addEventListener("click", (e) => {
    if (e.target === el.cardModal) {
      closeModal();
    }
  });
  
  // Editing Operations
  el.editBtn.addEventListener("click", () => openModal(true));
  el.deleteBtn.addEventListener("click", handleDeleteCard);
  
  // Form submission
  el.cardForm.addEventListener("submit", handleFormSubmit);
  
  // Theme Switching
  el.themeToggle.addEventListener("click", toggleTheme);
  
  // Keyboard Shortcuts Bindings (Space to Flip, Arrows to Navigate)
  document.addEventListener("keydown", (e) => {
    // Ignore keypresses if user is typing in forms/modals
    if (document.activeElement.tagName === "INPUT" || 
        document.activeElement.tagName === "TEXTAREA" ||
        document.activeElement.tagName === "SELECT") {
      return;
    }
    
    const key = e.key;
    if (key === " " || key === "Spacebar") {
      e.preventDefault();
      toggleFlip();
    } else if (key === "ArrowLeft") {
      navigateDeck("prev");
    } else if (key === "ArrowRight") {
      navigateDeck("next");
    }
  });
}
