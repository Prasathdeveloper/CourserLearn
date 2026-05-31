/**
 * CodeLearn Academy - Main JavaScript
 * Pure ES6 | Course Data | localStorage | UI Logic
 */

/* ============================================
   CONSTANTS & CONFIGURATION
   ============================================ */
const STORAGE_KEYS = {
  theme: 'cla_theme',
  reservations: 'cla_reservations',
  progress: 'cla_progress',
  completed: 'cla_completed',
  wishlist: 'cla_wishlist',
  reviews: 'cla_reviews',
  recent: 'cla_recent',
  viewedTabs: 'cla_viewed_tabs'
};

const CATEGORIES = [
  'Beginner Languages',
  'Mobile Development Languages',
  'System Programming Languages',
  'Data Science & Analytics',
  'Database Languages',
  'Web Technologies',
  'Functional Programming Languages',
  'Scripting Languages',
  'Legacy & Enterprise Languages',
  'Emerging Languages'
];

const STUDY_TABS = ['introduction', 'history', 'features', 'syntax', 'samples', 'interview', 'roadmap'];

const TESTIMONIALS = [
  { name: 'Priya Sharma', course: 'Python', text: 'CodeLearn Academy made learning Python incredibly affordable. The study portal with interview questions helped me land my first developer job!', stars: 5 },
  { name: 'Arjun Mehta', course: 'Rust', text: 'The Rust course at just ₹9 is unbeatable. Sample programs and syntax examples are clear and practical. Highly recommended for systems programming.', stars: 5 },
  { name: 'Sneha Reddy', course: 'JavaScript', text: 'I reserved JavaScript and TypeScript courses here. The learning roadmap kept me on track, and progress tracking motivated me daily.', stars: 4 },
  { name: 'Rahul Verma', course: 'SQL', text: 'Best platform for database languages! The study notes download feature is a game-changer for offline revision before interviews.', stars: 5 }
];

const FAQ_DATA = [
  { q: 'How do I enroll and pay for a course?', a: 'Students who wish to enroll can pay the course fee using the QR code or UPI ID prasathseenivasan1234-1@oksbi on the Enrollment page. After payment, complete the reservation form to access the Study Portal.' },
  { q: 'Where is my enrollment data stored?', a: 'Reservations, reviews, and contact messages are saved securely in Firebase Firestore cloud database. Your learning progress and wishlist sync to the cloud when you enroll with your Gmail address.' },
  { q: 'How much do courses cost?', a: 'All programming courses at CodeLearn Academy are priced at ₹10 or less. Fees range from ₹3 for HTML/CSS to ₹9 for advanced languages like Rust and Swift.' },
  { q: 'How do I reserve a course?', a: 'Navigate to the Reserve section, fill in your name, email, phone number, select your desired course, and submit the reservation form. Your reservation is saved locally and appears in your Dashboard.' },
  { q: 'What is included in the Study Portal?', a: 'Each course includes Introduction, History, Features, Syntax Examples, Sample Programs, Interview Questions, and a Learning Roadmap. You can also download study notes and track your progress.' },
  { q: 'How does progress tracking work?', a: 'As you explore each study module tab, your progress increases automatically. Complete all 7 modules to reach 100% and earn a course completion certificate.' },
  { q: 'Can I switch between dark and light mode?', a: 'Yes! Click the sun/moon icon in the header to toggle themes. Your preference is saved automatically using local storage.' },
  { q: 'Are certificates provided?', a: 'Yes. When you complete 100% of a course in the Study Portal, a downloadable certificate becomes available in your Dashboard.' }
];

/* Course icons and short descriptions for cards */
const COURSE_ICONS = {
  c: '⚙️', cpp: '🔧', java: '☕', python: '🐍', javascript: '💛', typescript: '🔷',
  php: '🐘', csharp: '🎯', vbnet: '🪟', kotlin: '🤖', swift: '🍎', dart: '🎯',
  rust: '🦀', go: '🔵', zig: '⚡', ada: '🛡️', assembly: '🔩',
  r: '📊', matlab: '📈', julia: '🔬', sas: '📉',
  sql: '🗄️', plsql: '🗃️', tsql: '💾', html: '🌐', css: '🎨',
  haskell: 'λ', lisp: '📝', scheme: '📐', clojure: '🍀', erlang: '📡', elixir: '💧',
  fsharp: '🔹', ocaml: '🐫', perl: '🐪', lua: '🌙', bash: '🖥️', powershell: '⚡',
  tcl: '🔤', cobol: '🏦', fortran: '🔢', pascal: '📚', delphi: '🖼️', abap: '🏢',
  crystal: '💎', nim: '👑', vlang: '✌️', mojo: '🔥', ruby: '💎'
};

function getCourseIcon(course) {
  return COURSE_ICONS[course.id] || '💻';
}

function getCourseDescription(course) {
  const intro = course.study?.introduction || '';
  return intro.length > 120 ? intro.slice(0, 117) + '...' : intro;
}

/* ============================================
   STUDY CONTENT HELPERS
   ============================================ */
function createStudy(opts) {
  const n = opts.name;
  return {
    introduction: opts.introduction || `${n} is a powerful programming language widely used in software development. This course covers fundamentals through advanced concepts, preparing you for real-world projects and technical interviews.`,
    history: opts.history || `${n} has evolved significantly since its creation, gaining adoption across industries for its unique strengths in ${opts.domain || 'software development'}. Understanding its history helps appreciate design decisions and best practices.`,
    features: opts.features || [
      `Strong ecosystem and community support for ${n}`,
      'Clear syntax suitable for learning and production code',
      'Cross-platform compatibility and tooling',
      'Industry-relevant libraries and frameworks',
      'Active job market demand for ${n} developers'.replace('${n}', n)
    ],
    syntax: opts.syntax || [
      { title: 'Hello World', code: opts.helloWorld || `// Hello World in ${n}\nprint("Hello, World!")` },
      { title: 'Variables & Output', code: opts.variables || `// Variables\nlet message = "Learning ${n}";\nprint(message);` }
    ],
    samples: opts.samples || [
      { title: 'Sum of Two Numbers', code: opts.sample1 || `// Add two numbers\nfunction add(a, b) {\n  return a + b;\n}\nprint(add(5, 3));` }
    ],
    interview: opts.interview || [
      { q: `What is ${n} primarily used for?`, a: opts.iq1 || `${n} is used for ${opts.domain || 'building software applications'} across various domains including web, systems, and enterprise development.` },
      { q: `What are the key advantages of ${n}?`, a: opts.ia1 || `Key advantages include readability, performance characteristics suited to its domain, strong tooling, and a large developer community.` },
      { q: `How do you debug ${n} programs?`, a: opts.ia2 || `Use IDE debuggers, logging/print statements, linters, unit tests, and official documentation. Break problems into smaller testable units.` }
    ],
    roadmap: opts.roadmap || [
      `Week 1-2: ${n} basics — syntax, data types, control flow`,
      `Week 3-4: Functions, modules, and error handling`,
      `Week 5-6: Projects and best practices`,
      `Week 7-8: Interview prep and capstone project`
    ]
  };
}

/* Rich study content for flagship courses */
const FLAGSHIP_STUDIES = {
  python: createStudy({
    name: 'Python',
    domain: 'web development, data science, automation, and AI',
    introduction: 'Python is a high-level, interpreted language known for readability and versatility. Created by Guido van Rossum, it powers everything from web apps to machine learning pipelines. This course takes you from variables to building real projects.',
    history: 'Python was created in 1991 by Guido van Rossum at CWI in the Netherlands. Named after Monty Python, it emphasizes code readability with significant whitespace. Python 2 sunset in 2020; Python 3 is the current standard with continuous improvements.',
    features: ['Easy-to-read syntax ideal for beginners', 'Huge standard library and PyPI packages', 'Dominant in data science, ML, and AI', 'Django and Flask for web development', 'Cross-platform with excellent tooling', 'Strong community and documentation'],
    helloWorld: 'print("Hello, World!")',
    variables: 'name = "CodeLearn"\nage = 25\nprint(f"{name} student, age {age}")',
    syntax: [
      { title: 'Hello World', code: 'print("Hello, World!")' },
      { title: 'List Comprehension', code: 'squares = [x**2 for x in range(10)]\nprint(squares)' },
      { title: 'Function Definition', code: 'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Python"))' }
    ],
    samples: [
      { title: 'Fibonacci Sequence', code: 'def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        print(a, end=" ")\n        a, b = b, a + b\n\nfib(10)' },
      { title: 'File Reader', code: 'with open("data.txt", "r") as f:\n    content = f.read()\n    print(content)' }
    ],
    interview: [
      { q: 'What is the difference between list and tuple?', a: 'Lists are mutable (can be changed after creation) while tuples are immutable. Tuples use parentheses () and lists use square brackets [].' },
      { q: 'What are Python decorators?', a: 'Decorators are functions that modify the behavior of other functions or methods. They use @syntax and are commonly used for logging, authentication, and caching.' },
      { q: 'Explain GIL in Python.', a: 'The Global Interpreter Lock allows only one thread to execute Python bytecode at a time in CPython, affecting CPU-bound multithreading but not I/O-bound tasks.' },
      { q: 'What is list comprehension?', a: 'A concise way to create lists: [expression for item in iterable if condition]. Example: [x*2 for x in range(5)] produces [0,2,4,6,8].' },
      { q: 'Difference between == and is?', a: '== compares values for equality; is compares object identity (same memory location). Use == for value comparison, is for None checks.' }
    ],
    roadmap: ['Week 1: Variables, types, operators, strings', 'Week 2: Control flow, loops, functions', 'Week 3: Lists, dicts, sets, file I/O', 'Week 4: OOP — classes, inheritance', 'Week 5: Modules, packages, virtual envs', 'Week 6: Web basics with Flask or APIs', 'Week 7: Data handling with pandas intro', 'Week 8: Capstone project & interview prep']
  }),
  javascript: createStudy({
    name: 'JavaScript',
    domain: 'web development, both frontend and backend',
    introduction: 'JavaScript is the language of the web, running in every browser and on servers via Node.js. It enables interactive UIs, full-stack apps, and modern frameworks like React and Vue. Essential for any web developer.',
    history: 'Created by Brendan Eich at Netscape in 1995 in just 10 days. Originally named Mocha, then LiveScript, finally JavaScript. ES6 (2015) brought classes, modules, arrow functions, and transformed the language.',
    features: ['Runs natively in all browsers', 'Node.js enables server-side JS', 'Event-driven and asynchronous', 'Huge npm ecosystem', 'Powers React, Vue, Angular', 'JSON-native data handling'],
    helloWorld: 'console.log("Hello, World!");',
    variables: 'const name = "CodeLearn";\nlet count = 0;\ncount++;\nconsole.log(name, count);',
    syntax: [
      { title: 'Hello World', code: 'console.log("Hello, World!");' },
      { title: 'Arrow Function', code: 'const add = (a, b) => a + b;\nconsole.log(add(3, 4));' },
      { title: 'Async/Await', code: 'async function fetchData() {\n  const res = await fetch("/api");\n  const data = await res.json();\n  return data;\n}' }
    ],
    samples: [
      { title: 'DOM Manipulation', code: 'document.getElementById("btn")\n  .addEventListener("click", () => {\n    alert("Hello from JS!");\n  });' },
      { title: 'Array Methods', code: 'const nums = [1, 2, 3, 4];\nconst doubled = nums.map(n => n * 2);\nconst sum = nums.reduce((a, b) => a + b, 0);' }
    ],
    interview: [
      { q: 'What is the difference between var, let, and const?', a: 'var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned; let can. Prefer const by default.' },
      { q: 'Explain closures in JavaScript.', a: 'A closure is a function that retains access to variables from its outer lexical scope even after the outer function has returned.' },
      { q: 'What is the event loop?', a: 'JS is single-threaded. The event loop handles async callbacks by pushing them to the task/microtask queues after the call stack is empty.' },
      { q: '== vs ===?', a: '== performs type coercion before comparison; === checks strict equality without coercion. Always prefer ===.' },
      { q: 'What is hoisting?', a: 'Variable and function declarations are moved to the top of their scope during compilation, though let/const are in temporal dead zone until initialized.' }
    ],
    roadmap: ['Week 1: Syntax, variables, operators', 'Week 2: Functions, scope, closures', 'Week 3: DOM, events, forms', 'Week 4: Async JS, promises, fetch', 'Week 5: ES6+ features deep dive', 'Week 6: Node.js basics', 'Week 7: Framework intro (React/Vue)', 'Week 8: Full-stack mini project']
  }),
  java: createStudy({
    name: 'Java',
    domain: 'enterprise applications, Android, and backend systems',
    introduction: 'Java is a class-based, object-oriented language designed for portability via the JVM. It dominates enterprise software, Android development, and large-scale backend systems with strong typing and mature ecosystems.',
    history: 'Developed by James Gosling at Sun Microsystems in 1995. "Write Once, Run Anywhere" via the Java Virtual Machine made it enterprise standard. Oracle acquired Sun in 2010; OpenJDK is the reference implementation.',
    features: ['Platform independent via JVM', 'Strong static typing', 'Rich enterprise frameworks (Spring)', 'Android app development', 'Multithreading built-in', 'Garbage collection'],
    helloWorld: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}',
    syntax: [
      { title: 'Hello World', code: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}' },
      { title: 'Class & Object', code: 'class Person {\n  String name;\n  Person(String n) { name = n; }\n  void greet() { System.out.println("Hi, " + name); }\n}' },
      { title: 'Collections', code: 'List<String> list = new ArrayList<>();\nlist.add("Java");\nlist.forEach(System.out::println);' }
    ],
    samples: [
      { title: 'Factorial', code: 'public static int factorial(int n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}' },
      { title: 'Interface Example', code: 'interface Drawable {\n  void draw();\n}\nclass Circle implements Drawable {\n  public void draw() { System.out.println("Drawing circle"); }\n}' }
    ],
    interview: [
      { q: 'JDK vs JRE vs JVM?', a: 'JVM executes bytecode; JRE = JVM + libraries to run apps; JDK = JRE + development tools (compiler, debugger).' },
      { q: 'What is polymorphism?', a: 'Ability of objects to take multiple forms — compile-time (method overloading) and runtime (method overriding).' },
      { q: 'String vs StringBuilder?', a: 'String is immutable; StringBuilder is mutable and efficient for repeated concatenation in loops.' },
      { q: 'What are Java streams?', a: 'Functional-style API for processing collections: filter, map, reduce operations on data sequences.' },
      { q: 'Explain garbage collection.', a: 'Automatic memory management reclaims heap memory from objects no longer referenced, reducing memory leaks.' }
    ],
    roadmap: ['Week 1: Syntax, OOP basics', 'Week 2: Inheritance, interfaces', 'Week 3: Collections framework', 'Week 4: Exception handling, I/O', 'Week 5: Multithreading', 'Week 6: JDBC and databases', 'Week 7: Spring Boot intro', 'Week 8: Enterprise project']
  }),
  rust: createStudy({
    name: 'Rust',
    domain: 'systems programming with memory safety',
    introduction: 'Rust is a systems language focusing on safety, speed, and concurrency without a garbage collector. Its ownership model prevents data races at compile time, making it ideal for OS, embedded, and performance-critical software.',
    history: 'Started as a Mozilla personal project by Graydon Hoare in 2006. Version 1.0 released in 2015. Rust has topped Stack Overflow most-loved language surveys and is used in Firefox, Linux kernel, and cloud infrastructure.',
    features: ['Memory safety without GC', 'Zero-cost abstractions', 'Fearless concurrency', 'Cargo package manager', 'Excellent error messages', 'WebAssembly support'],
    helloWorld: 'fn main() {\n    println!("Hello, World!");\n}',
    syntax: [
      { title: 'Hello World', code: 'fn main() {\n    println!("Hello, World!");\n}' },
      { title: 'Ownership', code: 'let s1 = String::from("hello");\nlet s2 = s1; // s1 moved to s2\n// println!("{}", s1); // Error!' },
      { title: 'Pattern Matching', code: 'match value {\n    1 => println!("one"),\n    2 => println!("two"),\n    _ => println!("other"),\n}' }
    ],
    samples: [
      { title: 'Safe Vector Sum', code: 'fn sum(nums: &[i32]) -> i32 {\n    nums.iter().sum()\n}\n\nfn main() {\n    let v = vec![1, 2, 3];\n    println!("{}", sum(&v));\n}' },
      { title: 'Result Handling', code: 'fn divide(a: f64, b: f64) -> Result<f64, String> {\n    if b == 0.0 { Err("Division by zero".into()) }\n    else { Ok(a / b) }\n}' }
    ],
    interview: [
      { q: 'What is ownership in Rust?', a: 'Each value has one owner. When owner goes out of scope, value is dropped. Ownership transfers on assignment (move semantics).' },
      { q: 'Borrowing vs ownership?', a: 'Borrowing (&T) allows temporary access without taking ownership. Mutable borrow (&mut T) allows one writer or many readers.' },
      { q: 'What is a lifetime?', a: 'Lifetimes ensure references are valid for as long as they are used, preventing dangling references at compile time.' },
      { q: 'Send vs Sync traits?', a: 'Send: safe to transfer between threads. Sync: safe to share references between threads (&T is Send if T is Sync).' },
      { q: 'Why no null in Rust?', a: 'Rust uses Option<T> (Some/None) instead of null pointers, forcing explicit null handling at compile time.' }
    ],
    roadmap: ['Week 1: Variables, ownership basics', 'Week 2: Structs, enums, match', 'Week 3: Error handling, Result', 'Week 4: Collections, iterators', 'Week 5: Lifetimes, borrowing deep dive', 'Week 6: Traits and generics', 'Week 7: Concurrency, async', 'Week 8: Systems project with Cargo']
  }),
  html: createStudy({
    name: 'HTML',
    domain: 'structuring web content',
    introduction: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It defines the structure and semantic meaning of content using elements and tags, forming the foundation of every website.',
    history: 'Created by Tim Berners-Lee in 1991 at CERN. HTML5 (2014) added semantic elements, multimedia support, and APIs. It evolved from simple document markup to the rich web platform foundation we use today.',
    features: ['Semantic elements (header, nav, article)', 'Accessibility with ARIA attributes', 'Forms and input validation', 'Multimedia embedding (audio, video)', 'SEO-friendly structure', 'Works with CSS and JavaScript'],
    helloWorld: '<!DOCTYPE html>\n<html>\n<head><title>Page</title></head>\n<body>\n  <h1>Hello, World!</h1>\n</body>\n</html>',
    syntax: [
      { title: 'Basic Structure', code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello!</h1>\n</body>\n</html>' },
      { title: 'Semantic Layout', code: '<header>Site Header</header>\n<nav>Navigation</nav>\n<main>\n  <article>Content</article>\n</main>\n<footer>Footer</footer>' },
      { title: 'Form Elements', code: '<form action="/submit" method="post">\n  <label>Name: <input type="text" required></label>\n  <button type="submit">Send</button>\n</form>' }
    ],
    samples: [
      { title: 'Course Card', code: '<div class="card">\n  <h2>Python Course</h2>\n  <p>Fee: ₹9</p>\n  <a href="#reserve">Reserve Now</a>\n</div>' },
      { title: 'Accessible Image', code: '<figure>\n  <img src="logo.png" alt="CodeLearn Academy Logo">\n  <figcaption>Our platform logo</figcaption>\n</figure>' }
    ],
    interview: [
      { q: 'What is semantic HTML?', a: 'Using meaningful tags (header, nav, main, article, section, footer) instead of generic divs to convey content structure and improve accessibility/SEO.' },
      { q: 'Difference between div and span?', a: 'div is block-level (starts new line); span is inline (flows with text). Both are generic containers without semantic meaning.' },
      { q: 'What are data attributes?', a: 'Custom attributes like data-id="123" store extra info on elements, accessible via JavaScript element.dataset.id.' },
      { q: 'How does HTML5 differ from HTML4?', a: 'HTML5 adds semantic elements, native audio/video, canvas, local storage APIs, and simplified doctype without needing a DTD.' },
      { q: 'What is the purpose of alt attribute?', a: 'Provides alternative text for images, critical for screen readers and when images fail to load, improving accessibility.' }
    ],
    roadmap: ['Week 1: Document structure, headings, paragraphs', 'Week 2: Links, images, lists', 'Week 3: Tables and forms', 'Week 4: Semantic HTML5 elements', 'Week 5: Accessibility best practices', 'Week 6: Meta tags and SEO basics', 'Week 7: Embedding media', 'Week 8: Build a complete landing page']
  }),
  css: createStudy({
    name: 'CSS',
    domain: 'styling and layout for the web',
    introduction: 'CSS (Cascading Style Sheets) controls the presentation of HTML documents — colors, layouts, typography, animations, and responsive design. Modern CSS with Grid and Flexbox enables sophisticated UIs without frameworks.',
    history: 'First proposed by Håkon Wium Lie in 1994. CSS1 (1996), CSS2 (1998), CSS3 modular specs brought flexbox, grid, animations, and custom properties. It separates content from presentation.',
    features: ['Flexbox and CSS Grid layouts', 'CSS custom properties (variables)', 'Media queries for responsiveness', 'Transitions and animations', 'Pseudo-classes and pseudo-elements', 'Modern selectors'],
    helloWorld: 'body {\n  font-family: sans-serif;\n  color: #333;\n}\n\nh1 {\n  color: #6366f1;\n}',
    syntax: [
      { title: 'Basic Styling', code: 'body {\n  font-family: "Inter", sans-serif;\n  margin: 0;\n  background: #f8fafc;\n}\n\nh1 { color: #6366f1; }' },
      { title: 'Flexbox Center', code: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}' },
      { title: 'CSS Grid', code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem;\n}' }
    ],
    samples: [
      { title: 'Card Component', code: '.card {\n  background: white;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 4px 6px rgba(0,0,0,0.1);\n  transition: transform 0.3s;\n}\n.card:hover { transform: translateY(-4px); }' },
      { title: 'Dark Mode Toggle', code: '[data-theme="dark"] {\n  --bg: #0f172a;\n  --text: #f1f5f9;\n}\nbody {\n  background: var(--bg);\n  color: var(--text);\n}' }
    ],
    interview: [
      { q: 'Flexbox vs Grid?', a: 'Flexbox is one-dimensional (row OR column); Grid is two-dimensional (rows AND columns). Use flex for components, grid for page layouts.' },
      { q: 'What is specificity?', a: 'CSS rule priority: inline > IDs > classes/attributes > elements. More specific selectors override less specific ones.' },
      { q: 'What is the box model?', a: 'Every element has content, padding, border, and margin. box-sizing: border-box includes padding/border in width calculations.' },
      { q: 'Explain z-index.', a: 'Controls stacking order of positioned elements. Higher z-index appears on top. Only works on positioned elements (not static).' },
      { q: 'What are CSS variables?', a: 'Custom properties defined with --name: value in :root, used with var(--name). Enable theming and reusable values.' }
    ],
    roadmap: ['Week 1: Selectors, colors, typography', 'Week 2: Box model, display properties', 'Week 3: Flexbox mastery', 'Week 4: CSS Grid layouts', 'Week 5: Responsive design & media queries', 'Week 6: Animations and transitions', 'Week 7: CSS variables and architecture', 'Week 8: Build a responsive dashboard UI']
  }),
  sql: createStudy({
    name: 'SQL',
    domain: 'relational database management',
    introduction: 'SQL (Structured Query Language) is the standard language for managing relational databases. Used to query, insert, update, and delete data in systems like PostgreSQL, MySQL, SQLite, and Oracle.',
    history: 'Developed at IBM in the 1970s by Donald Chamberlin and Raymond Boyce (SEQUEL, later SQL). Became ANSI standard in 1986. Remains essential despite NoSQL rise due to ACID guarantees and relational model power.',
    features: ['Standardized across database systems', 'Powerful JOIN operations', 'Aggregation and analytics functions', 'Transaction support (ACID)', 'Index optimization', 'Views and stored procedures'],
    helloWorld: 'SELECT \'Hello, World!\' AS greeting;',
    syntax: [
      { title: 'SELECT Query', code: 'SELECT name, fee\nFROM courses\nWHERE fee <= 10\nORDER BY fee ASC;' },
      { title: 'JOIN Tables', code: 'SELECT s.name, c.title\nFROM students s\nJOIN enrollments e ON s.id = e.student_id\nJOIN courses c ON e.course_id = c.id;' },
      { title: 'Aggregate', code: 'SELECT category, COUNT(*) AS total, AVG(fee) AS avg_fee\nFROM courses\nGROUP BY category\nHAVING COUNT(*) > 2;' }
    ],
    samples: [
      { title: 'Create & Insert', code: 'CREATE TABLE reservations (\n  id INT PRIMARY KEY,\n  name VARCHAR(100),\n  course_id INT,\n  created_at TIMESTAMP\n);\n\nINSERT INTO reservations VALUES (1, \'Priya\', 5, NOW());' },
      { title: 'Update & Delete', code: 'UPDATE courses SET fee = 9 WHERE name = \'Python\';\nDELETE FROM reservations WHERE id = 1;' }
    ],
    interview: [
      { q: 'INNER vs LEFT JOIN?', a: 'INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from left table plus matches from right (NULL if no match).' },
      { q: 'What is normalization?', a: 'Organizing data to reduce redundancy. Normal forms (1NF, 2NF, 3NF) eliminate duplicate data and ensure data integrity.' },
      { q: 'Clustered vs non-clustered index?', a: 'Clustered index determines physical row order (one per table). Non-clustered creates separate structure pointing to rows.' },
      { q: 'What is a transaction?', a: 'A unit of work with ACID properties: Atomicity, Consistency, Isolation, Durability. COMMIT saves; ROLLBACK undoes.' },
      { q: 'HAVING vs WHERE?', a: 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY aggregation.' }
    ],
    roadmap: ['Week 1: SELECT, WHERE, ORDER BY', 'Week 2: INSERT, UPDATE, DELETE', 'Week 3: JOINs (INNER, LEFT, RIGHT)', 'Week 4: Aggregations, GROUP BY', 'Week 5: Subqueries and CTEs', 'Week 6: Indexes and optimization', 'Week 7: Transactions and constraints', 'Week 8: Database design project']
  }),
  go: createStudy({
    name: 'Go',
    domain: 'cloud infrastructure and concurrent systems',
    introduction: 'Go (Golang) is Google\'s statically typed language designed for simplicity, efficiency, and built-in concurrency. Widely used in cloud services, DevOps tooling, and microservices at companies like Google, Uber, and Docker.',
    history: 'Created by Robert Griesemer, Rob Pike, and Ken Thompson at Google in 2009. Open-sourced in 2012. Designed as a modern alternative to C++ for infrastructure, emphasizing fast compilation and goroutines.',
    features: ['Built-in concurrency with goroutines', 'Fast compilation and execution', 'Simple syntax, small language spec', 'Static typing with type inference', 'Excellent standard library', 'Cross-compilation to any platform'],
    helloWorld: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}',
    syntax: [
      { title: 'Hello World', code: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}' },
      { title: 'Goroutine', code: 'go func() {\n    fmt.Println("Running concurrently")\n}()\n\ntime.Sleep(time.Second)' },
      { title: 'Struct & Methods', code: 'type Course struct {\n    Name string\n    Fee  int\n}\n\nfunc (c Course) Display() {\n    fmt.Printf("%s: ₹%d\\n", c.Name, c.Fee)\n}' }
    ],
    samples: [
      { title: 'HTTP Server', code: 'http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintf(w, "Hello from Go!")\n})\nhttp.ListenAndServe(":8080", nil)' },
      { title: 'Channel Communication', code: 'ch := make(chan int)\ngo func() { ch <- 42 }()\nresult := <-ch\nfmt.Println(result)' }
    ],
    interview: [
      { q: 'What are goroutines?', a: 'Lightweight threads managed by Go runtime. Start with go keyword. Much cheaper than OS threads — thousands can run concurrently.' },
      { q: 'What are channels?', a: 'Typed conduits for goroutines to communicate safely. ch := make(chan Type). Send with ch <- val, receive with val := <-ch.' },
      { q: 'What is defer?', a: 'Defers function execution until surrounding function returns. Used for cleanup (closing files, unlocking mutexes). Executes LIFO.' },
      { q: 'Interface in Go?', a: 'Implicit implementation — types satisfy interfaces by implementing methods. Enables polymorphism without inheritance.' },
      { q: 'Error handling in Go?', a: 'Functions return (result, error). Check if err != nil immediately. No exceptions; explicit error values.' }
    ],
    roadmap: ['Week 1: Syntax, types, functions', 'Week 2: Structs, methods, interfaces', 'Week 3: Slices, maps, pointers', 'Week 4: Goroutines and channels', 'Week 5: Error handling, packages', 'Week 6: HTTP servers, net/http', 'Week 7: Testing, modules', 'Week 8: Microservice project']
  })
};

/* ============================================
   COURSES DATASET (48 unique courses)
   ============================================ */
const COURSES = [
  { id: 'c', name: 'C', categories: ['Beginner Languages'], fee: 5, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.6, featured: false,
    study: createStudy({ name: 'C', domain: 'systems programming and embedded development',
      helloWorld: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}',
      variables: 'int age = 25;\nfloat price = 9.99;\nchar grade = \'A\';\nprintf("%d %.2f %c", age, price, grade);',
      history: 'C was developed by Dennis Ritchie at Bell Labs in 1972. It became the foundation for Unix and influenced nearly every modern language including C++, Java, and Python.' }) },
  { id: 'cpp', name: 'C++', categories: ['Beginner Languages'], fee: 6, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.5, featured: false,
    study: createStudy({ name: 'C++', domain: 'game development, systems, and high-performance computing',
      helloWorld: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}',
      history: 'Created by Bjarne Stroustrup at Bell Labs in 1985 as "C with Classes". Evolved into a multi-paradigm language supporting OOP, templates, and STL.' }) },
  { id: 'java', name: 'Java', categories: ['Beginner Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Intermediate', rating: 4.7, featured: true,
    study: FLAGSHIP_STUDIES.java },
  { id: 'python', name: 'Python', categories: ['Beginner Languages'], fee: 9, duration: '8 weeks', durationWeeks: 8, difficulty: 'Beginner', rating: 4.8, featured: true,
    study: FLAGSHIP_STUDIES.python },
  { id: 'javascript', name: 'JavaScript', categories: ['Beginner Languages', 'Web Technologies'], fee: 7, duration: '8 weeks', durationWeeks: 8, difficulty: 'Beginner', rating: 4.8, featured: true,
    study: FLAGSHIP_STUDIES.javascript },
  { id: 'typescript', name: 'TypeScript', categories: ['Beginner Languages', 'Web Technologies'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.7, featured: false,
    study: createStudy({ name: 'TypeScript', domain: 'typed JavaScript for large-scale applications',
      helloWorld: 'const greeting: string = "Hello, World!";\nconsole.log(greeting);',
      variables: 'interface Course {\n  name: string;\n  fee: number;\n}\n\nconst course: Course = { name: "TS", fee: 8 };',
      history: 'Developed by Microsoft, released in 2012. Adds static typing to JavaScript, compiling to plain JS. Now widely adopted in Angular, React, and Node.js projects.' }) },
  { id: 'php', name: 'PHP', categories: ['Beginner Languages'], fee: 5, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.3, featured: false,
    study: createStudy({ name: 'PHP', domain: 'server-side web development',
      helloWorld: '<?php\necho "Hello, World!";\n?>',
      history: 'Created by Rasmus Lerdorf in 1994. Powers WordPress, Laravel, and much of the web. PHP 8 brought JIT compilation and modern language features.' }) },
  { id: 'csharp', name: 'C#', categories: ['Beginner Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Intermediate', rating: 4.6, featured: false,
    study: createStudy({ name: 'C#', domain: '.NET applications, games with Unity, and enterprise software',
      helloWorld: 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, World!");\n    }\n}',
      history: 'Developed by Microsoft, announced in 2000. Part of .NET ecosystem. Modern C# supports async/await, LINQ, and cross-platform via .NET Core.' }) },
  { id: 'vbnet', name: 'Visual Basic .NET', categories: ['Beginner Languages'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Beginner', rating: 4.2, featured: false,
    study: createStudy({ name: 'Visual Basic .NET', domain: 'Windows applications and .NET development',
      helloWorld: 'Module Program\n    Sub Main()\n        Console.WriteLine("Hello, World!")\n    End Sub\nEnd Module',
      history: 'Evolved from classic VB, VB.NET launched with .NET in 2002. Event-driven syntax familiar to Windows developers, fully integrated with .NET Framework.' }) },
  { id: 'kotlin', name: 'Kotlin', categories: ['Mobile Development Languages'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.7, featured: false,
    study: createStudy({ name: 'Kotlin', domain: 'Android development and JVM backend',
      helloWorld: 'fun main() {\n    println("Hello, World!")\n}',
      history: 'Developed by JetBrains, open-sourced in 2011. Google endorsed Kotlin for Android in 2017. Interoperable with Java, concise syntax, null safety built-in.' }) },
  { id: 'swift', name: 'Swift', categories: ['Mobile Development Languages'], fee: 9, duration: '10 weeks', durationWeeks: 10, difficulty: 'Intermediate', rating: 4.7, featured: false,
    study: createStudy({ name: 'Swift', domain: 'iOS, macOS, and Apple ecosystem development',
      helloWorld: 'print("Hello, World!")',
      variables: 'let name = "CodeLearn"\nvar count = 0\ncount += 1\nprint("\\(name): \\(count)")',
      history: 'Introduced by Apple at WWDC 2014, replacing Objective-C for iOS development. Open-sourced in 2015. Modern, safe, and fast with ARC memory management.' }) },
  { id: 'dart', name: 'Dart', categories: ['Mobile Development Languages'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.5, featured: false,
    study: createStudy({ name: 'Dart', domain: 'Flutter cross-platform mobile development',
      helloWorld: 'void main() {\n  print("Hello, World!");\n}',
      history: 'Created by Google, unveiled in 2011. Powers Flutter framework for building natively compiled apps for mobile, web, and desktop from a single codebase.' }) },
  { id: 'rust', name: 'Rust', categories: ['System Programming Languages'], fee: 9, duration: '12 weeks', durationWeeks: 12, difficulty: 'Advanced', rating: 4.9, featured: true,
    study: FLAGSHIP_STUDIES.rust },
  { id: 'go', name: 'Go', categories: ['System Programming Languages'], fee: 9, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.7, featured: true,
    study: FLAGSHIP_STUDIES.go },
  { id: 'zig', name: 'Zig', categories: ['System Programming Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.4, featured: false,
    study: createStudy({ name: 'Zig', domain: 'systems programming as a C alternative',
      helloWorld: 'const std = @import("std");\n\npub fn main() void {\n    std.debug.print("Hello, World!\\n", .{});\n}',
      history: 'Created by Andrew Kelley, first released in 2016. Aims to improve upon C with compile-time execution, no hidden control flow, and manual memory management.' }) },
  { id: 'ada', name: 'Ada', categories: ['System Programming Languages'], fee: 6, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.3, featured: false,
    study: createStudy({ name: 'Ada', domain: 'safety-critical and embedded systems',
      helloWorld: 'with Ada.Text_IO;\nprocedure Hello is\nbegin\n   Ada.Text_IO.Put_Line("Hello, World!");\nend Hello;',
      history: 'Named after Ada Lovelace, developed by the US DoD in the 1970s-80s. Used in avionics, aerospace, and defense where reliability is paramount.' }) },
  { id: 'assembly', name: 'Assembly Language', categories: ['System Programming Languages'], fee: 5, duration: '12 weeks', durationWeeks: 12, difficulty: 'Advanced', rating: 4.4, featured: false,
    study: createStudy({ name: 'Assembly Language', domain: 'low-level hardware programming and reverse engineering',
      helloWorld: '; NASM x86 Linux\nsection .data\n    msg db "Hello, World!", 0xa\nsection .text\n    global _start\n_start:\n    mov eax, 4\n    int 0x80',
      history: 'Assembly directly corresponds to machine instructions. Each CPU architecture (x86, ARM, RISC-V) has its own assembly dialect. Essential for OS kernels and embedded firmware.' }) },
  { id: 'r', name: 'R Programming', categories: ['Data Science & Analytics'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.5, featured: false,
    study: createStudy({ name: 'R Programming', domain: 'statistical computing and data visualization',
      helloWorld: 'print("Hello, World!")',
      variables: 'name <- "CodeLearn"\nvalues <- c(1, 2, 3, 4, 5)\nmean(values)',
      history: 'Created by Ross Ihaka and Robert Gentleman at Auckland in 1993. Dominant in academia and statistics with ggplot2, dplyr, and CRAN package ecosystem.' }) },
  { id: 'matlab', name: 'MATLAB', categories: ['Data Science & Analytics'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Intermediate', rating: 4.4, featured: false,
    study: createStudy({ name: 'MATLAB', domain: 'numerical computing and engineering simulations',
      helloWorld: 'disp("Hello, World!")',
      history: 'Developed by Cleve Moler in the late 1970s at University of New Mexico. Matrix-based language widely used in engineering, signal processing, and control systems.' }) },
  { id: 'julia', name: 'Julia', categories: ['Data Science & Analytics'], fee: 9, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.6, featured: false,
    study: createStudy({ name: 'Julia', domain: 'high-performance scientific computing',
      helloWorld: 'println("Hello, World!")',
      history: 'Created at MIT, first released in 2012. Designed for numerical analysis with Python-like syntax and C-like performance via LLVM compilation.' }) },
  { id: 'sas', name: 'SAS', categories: ['Data Science & Analytics'], fee: 7, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.3, featured: false,
    study: createStudy({ name: 'SAS', domain: 'enterprise analytics and clinical trials',
      helloWorld: 'data _null_;\n  put "Hello, World!";\nrun;',
      history: 'Statistical Analysis System founded at North Carolina State University in 1966. Industry standard in pharma, banking, and government for regulated data analysis.' }) },
  { id: 'sql', name: 'SQL', categories: ['Database Languages'], fee: 5, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.8, featured: true,
    study: FLAGSHIP_STUDIES.sql },
  { id: 'plsql', name: 'PL/SQL', categories: ['Database Languages'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.4, featured: false,
    study: createStudy({ name: 'PL/SQL', domain: 'Oracle database procedural programming',
      helloWorld: 'BEGIN\n  DBMS_OUTPUT.PUT_LINE(\'Hello, World!\');\nEND;\n/',
      history: 'Oracle\'s procedural extension to SQL, introduced in 1992. Adds loops, conditions, and exception handling inside Oracle Database for enterprise applications.' }) },
  { id: 'tsql', name: 'T-SQL', categories: ['Database Languages'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.4, featured: false,
    study: createStudy({ name: 'T-SQL', domain: 'Microsoft SQL Server programming',
      helloWorld: 'PRINT \'Hello, World!\';',
      history: 'Transact-SQL is Microsoft\'s extension to SQL used in SQL Server and Azure SQL. Adds variables, control flow, and stored procedures for enterprise data platforms.' }) },
  { id: 'html', name: 'HTML', categories: ['Web Technologies'], fee: 3, duration: '4 weeks', durationWeeks: 4, difficulty: 'Beginner', rating: 4.9, featured: true,
    study: FLAGSHIP_STUDIES.html },
  { id: 'css', name: 'CSS', categories: ['Web Technologies'], fee: 3, duration: '4 weeks', durationWeeks: 4, difficulty: 'Beginner', rating: 4.8, featured: true,
    study: FLAGSHIP_STUDIES.css },
  { id: 'haskell', name: 'Haskell', categories: ['Functional Programming Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.5, featured: false,
    study: createStudy({ name: 'Haskell', domain: 'pure functional programming and academic research',
      helloWorld: 'main = putStrLn "Hello, World!"',
      history: 'Named after Haskell Curry, standardized in 1990. A purely functional language with lazy evaluation, strong static typing, and influential type system design.' }) },
  { id: 'lisp', name: 'Lisp', categories: ['Functional Programming Languages'], fee: 7, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.4, featured: false,
    study: createStudy({ name: 'Lisp', domain: 'AI research and symbolic computation',
      helloWorld: '(format t "Hello, World!~%")',
      history: 'Created by John McCarthy in 1958 — one of the oldest programming languages. Parentheses-based syntax, homoiconicity, and macro systems influenced many languages.' }) },
  { id: 'scheme', name: 'Scheme', categories: ['Functional Programming Languages'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Advanced', rating: 4.3, featured: false,
    study: createStudy({ name: 'Scheme', domain: 'education and minimalist functional programming',
      helloWorld: '(display "Hello, World!")\n(newline)',
      history: 'A minimalist dialect of Lisp developed in the 1970s. Used in SICP (Structure and Interpretation of Computer Programs) and academic CS curricula worldwide.' }) },
  { id: 'clojure', name: 'Clojure', categories: ['Functional Programming Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.5, featured: false,
    study: createStudy({ name: 'Clojure', domain: 'JVM functional programming and concurrent systems',
      helloWorld: '(println "Hello, World!")',
      history: 'Created by Rich Hickey, released in 2007. A modern Lisp on the JVM emphasizing immutability, persistent data structures, and software transactional memory.' }) },
  { id: 'erlang', name: 'Erlang', categories: ['Functional Programming Languages'], fee: 7, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.4, featured: false,
    study: createStudy({ name: 'Erlang', domain: 'telecom and fault-tolerant distributed systems',
      helloWorld: '-module(hello).\n-export([start/0]).\nstart() -> io:format("Hello, World!~n").',
      history: 'Developed at Ericsson in 1986 for telecom switches. Designed for concurrency, fault tolerance, and hot code swapping — powers WhatsApp messaging backend.' }) },
  { id: 'elixir', name: 'Elixir', categories: ['Functional Programming Languages'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.6, featured: false,
    study: createStudy({ name: 'Elixir', domain: 'scalable web applications on the BEAM VM',
      helloWorld: 'IO.puts("Hello, World!")',
      history: 'Created by José Valim in 2011, runs on Erlang VM (BEAM). Combines Ruby-like syntax with Erlang\'s concurrency model. Powers Phoenix web framework and LiveView.' }) },
  { id: 'fsharp', name: 'F#', categories: ['Functional Programming Languages'], fee: 7, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.5, featured: false,
    study: createStudy({ name: 'F#', domain: '.NET functional programming and data science',
      helloWorld: 'printfn "Hello, World!"',
      history: 'Developed by Microsoft Research, released in 2005. A functional-first language for .NET with type inference, pattern matching, and async workflows.' }) },
  { id: 'ocaml', name: 'OCaml', categories: ['Functional Programming Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.4, featured: false,
    study: createStudy({ name: 'OCaml', domain: 'compiler writing and formal verification',
      helloWorld: 'print_endline "Hello, World!"',
      history: 'Objective Caml emerged in 1996 from ML family. Used in financial systems, the Coq proof assistant, and Facebook\'s Flow type checker infrastructure.' }) },
  { id: 'perl', name: 'Perl', categories: ['Scripting Languages'], fee: 6, duration: '6 weeks', durationWeeks: 6, difficulty: 'Intermediate', rating: 4.2, featured: false,
    study: createStudy({ name: 'Perl', domain: 'text processing, system administration, and bioinformatics',
      helloWorld: 'print "Hello, World!\\n";',
      history: 'Created by Larry Wall in 1987. "Practical Extraction and Report Language" — legendary for regex, CPAN modules, and powering early web (CGI scripts).' }) },
  { id: 'ruby', name: 'Ruby', categories: ['Scripting Languages'], fee: 7, duration: '8 weeks', durationWeeks: 8, difficulty: 'Beginner', rating: 4.7, featured: true,
    study: createStudy({ name: 'Ruby', domain: 'web development with Rails and elegant scripting',
      helloWorld: 'puts "Hello, World!"',
      variables: 'name = "CodeLearn"\nputs "Welcome to #{name}!"',
      history: 'Created by Yukihiro Matsumoto (Matz) in 1995. Designed for programmer happiness with elegant syntax. Powers Ruby on Rails, one of the most influential web frameworks.',
      features: ['Elegant, readable syntax', 'Ruby on Rails web framework', 'Everything is an object', 'Rich gem ecosystem', 'Great for startups and APIs', 'Strong metaprogramming support'],
      interview: [
        { q: 'What is Ruby on Rails?', a: 'A full-stack web framework following convention over configuration. It accelerated web development with MVC architecture, ActiveRecord ORM, and scaffolding.' },
        { q: 'Symbols vs Strings in Ruby?', a: 'Symbols (:name) are immutable and reused in memory; strings are mutable. Symbols are used as hash keys and identifiers; strings for user data.' },
        { q: 'What are Ruby blocks?', a: 'Anonymous chunks of code passed to methods with do/end or {} syntax. Used for iteration, callbacks, and DSL patterns.' }
      ] }) },
  { id: 'lua', name: 'Lua', categories: ['Scripting Languages'], fee: 6, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.5, featured: false,
    study: createStudy({ name: 'Lua', domain: 'game scripting and embedded systems',
      helloWorld: 'print("Hello, World!")',
      history: 'Created at PUC-Rio, Brazil in 1993. Lightweight embeddable scripting language used in Roblox, World of Warcraft addons, Redis, and Nginx (OpenResty).' }) },
  { id: 'bash', name: 'Bash Shell Scripting', categories: ['Scripting Languages'], fee: 5, duration: '4 weeks', durationWeeks: 4, difficulty: 'Beginner', rating: 4.6, featured: false,
    study: createStudy({ name: 'Bash Shell Scripting', domain: 'Linux/Unix automation and DevOps',
      helloWorld: '#!/bin/bash\necho "Hello, World!"',
      variables: '#!/bin/bash\nNAME="CodeLearn"\necho "Welcome to $NAME"',
      history: 'Bourne Again SHell by Brian Fox for GNU in 1989. Default shell on most Linux systems. Essential for automation, cron jobs, and DevOps pipelines.' }) },
  { id: 'powershell', name: 'PowerShell', categories: ['Scripting Languages'], fee: 5, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.5, featured: false,
    study: createStudy({ name: 'PowerShell', domain: 'Windows automation and cloud management',
      helloWorld: 'Write-Output "Hello, World!"',
      history: 'Developed by Microsoft, released in 2006. Object-oriented shell built on .NET. Cross-platform since PowerShell Core (2016), managing Azure and Windows infrastructure.' }) },
  { id: 'tcl', name: 'Tcl', categories: ['Scripting Languages'], fee: 5, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.1, featured: false,
    study: createStudy({ name: 'Tcl', domain: 'embedded scripting and EDA tools',
      helloWorld: 'puts "Hello, World!"',
      history: 'Tool Command Language by John Ousterhout in 1988. Known for simplicity and embeddability. Used in Tk GUI toolkit, Cisco IOS, and EDA industry tools.' }) },
  { id: 'cobol', name: 'COBOL', categories: ['Legacy & Enterprise Languages'], fee: 5, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.0, featured: false,
    study: createStudy({ name: 'COBOL', domain: 'mainframe banking and government systems',
      helloWorld: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HELLO.\n       PROCEDURE DIVISION.\n           DISPLAY "Hello, World!".\n           STOP RUN.',
      history: 'COBOL (Common Business-Oriented Language) standardized in 1960. Still processes 90%+ of ATM transactions and runs on mainframes in finance and government.' }) },
  { id: 'fortran', name: 'Fortran', categories: ['Legacy & Enterprise Languages'], fee: 5, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.2, featured: false,
    study: createStudy({ name: 'Fortran', domain: 'scientific computing and HPC',
      helloWorld: 'program hello\n  print *, "Hello, World!"\nend program hello',
      history: 'FORmula TRANslation — first high-level language, IBM 1957. Still dominant in climate modeling, computational physics, and supercomputing (Fortran 2018 standard).' }) },
  { id: 'pascal', name: 'Pascal', categories: ['Legacy & Enterprise Languages'], fee: 5, duration: '6 weeks', durationWeeks: 6, difficulty: 'Beginner', rating: 4.1, featured: false,
    study: createStudy({ name: 'Pascal', domain: 'education and structured programming',
      helloWorld: 'program Hello;\nbegin\n  writeln(\'Hello, World!\');\nend.',
      history: 'Created by Niklaus Wirth in 1970, named after Blaise Pascal. Designed for teaching structured programming. Influenced Delphi and early Apple development.' }) },
  { id: 'delphi', name: 'Delphi', categories: ['Legacy & Enterprise Languages'], fee: 6, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.2, featured: false,
    study: createStudy({ name: 'Delphi', domain: 'Windows desktop application development',
      helloWorld: 'program Hello;\nbegin\n  WriteLn(\'Hello, World!\');\nend.',
      history: 'Borland\'s Object Pascal IDE, released 1995. Rapid Application Development for Windows with visual form designer. Now Embarcadero Delphi with cross-platform support.' }) },
  { id: 'abap', name: 'ABAP', categories: ['Legacy & Enterprise Languages'], fee: 8, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.3, featured: false,
    study: createStudy({ name: 'ABAP', domain: 'SAP enterprise resource planning customization',
      helloWorld: 'REPORT zhello.\nSTART-OF-SELECTION.\n  WRITE: \'Hello, World!\'.',
      history: 'Advanced Business Application Programming — SAP\'s proprietary language since 1980s. Powers customizations in SAP ERP systems used by Fortune 500 companies worldwide.' }) },
  { id: 'crystal', name: 'Crystal', categories: ['Emerging Languages'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.4, featured: false,
    study: createStudy({ name: 'Crystal', domain: 'Ruby-like syntax with compiled performance',
      helloWorld: 'puts "Hello, World!"',
      history: 'Created by Ary Borenszweig, first released 2014. Statically typed Ruby-like language compiling to efficient native code via LLVM.' }) },
  { id: 'nim', name: 'Nim', categories: ['Emerging Languages'], fee: 8, duration: '8 weeks', durationWeeks: 8, difficulty: 'Intermediate', rating: 4.4, featured: false,
    study: createStudy({ name: 'Nim', domain: 'efficient systems and metaprogramming',
      helloWorld: 'echo "Hello, World!"',
      history: 'Formerly Nimrod, created by Andreas Rumpf in 2008. Compiles to C/C++/JS with Python-like syntax, powerful macro system, and zero-overhead abstractions.' }) },
  { id: 'vlang', name: 'V Language', categories: ['Emerging Languages'], fee: 8, duration: '6 weeks', durationWeeks: 6, difficulty: 'Intermediate', rating: 4.3, featured: false,
    study: createStudy({ name: 'V Language', domain: 'simple systems programming with fast compilation',
      helloWorld: 'fn main() {\n    println(\'Hello, World!\')\n}',
      history: 'Created by Alexander Medvednikov in 2019. Aims for simplicity like Go, with C-like performance, fast compilation (~1M lines/sec), and built-in hot reload.' }) },
  { id: 'mojo', name: 'Mojo', categories: ['Emerging Languages'], fee: 9, duration: '10 weeks', durationWeeks: 10, difficulty: 'Advanced', rating: 4.5, featured: false,
    study: createStudy({ name: 'Mojo', domain: 'AI/ML performance programming',
      helloWorld: 'fn main():\n    print("Hello, World!")',
      history: 'Developed by Modular Inc., announced 2023. Superset of Python designed for AI infrastructure with SIMD, parallelism, and C-level performance while keeping Python syntax.' }) }
];

/* ============================================
   STORAGE (Firebase + localStorage cache)
   ============================================ */
let _reservationsCache = null;
let _reviewsCache = null;

function getJSON(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getReservations() {
  return _reservationsCache ?? getJSON(STORAGE_KEYS.reservations, []);
}

async function loadReservationsFromFirebase() {
  try {
    if (typeof FirebaseDB !== 'undefined' && FirebaseDB.isReady()) {
      const remote = await FirebaseDB.fetchReservations();
      _reservationsCache = remote;
      setJSON(STORAGE_KEYS.reservations, remote);
      return;
    }
  } catch (err) {
    console.warn('Could not load reservations from Firebase:', err);
  }
  _reservationsCache = getJSON(STORAGE_KEYS.reservations, []);
}

async function addReservation(reservation) {
  const item = {
    ...reservation,
    id: Date.now(),
    date: new Date().toISOString()
  };

  if (typeof FirebaseDB !== 'undefined' && FirebaseDB.isReady()) {
    const firebaseId = await FirebaseDB.saveReservation(item);
    item.firebaseId = firebaseId;
    item.id = firebaseId;
    await syncUserDataToFirebase(reservation.email);
  }

  const list = getReservations();
  list.unshift(item);
  _reservationsCache = list;
  setJSON(STORAGE_KEYS.reservations, list);
}

async function syncUserDataToFirebase(email) {
  if (!email || typeof FirebaseDB === 'undefined' || !FirebaseDB.isReady()) return;
  try {
    await FirebaseDB.saveUserData(email, {
      progress: getProgress(),
      completed: getCompleted(),
      wishlist: getWishlist(),
      recent: getRecent(),
      viewedTabs: getViewedTabs()
    });
    sessionStorage.setItem('cla_user_email', email.toLowerCase().trim());
  } catch (err) {
    console.warn('Could not sync user data to Firebase:', err);
  }
}

async function loadUserDataFromFirebase(email) {
  if (!email || typeof FirebaseDB === 'undefined' || !FirebaseDB.isReady()) return;
  try {
    const data = await FirebaseDB.fetchUserData(email);
    if (!data) return;
    if (data.progress) setJSON(STORAGE_KEYS.progress, data.progress);
    if (data.completed) setJSON(STORAGE_KEYS.completed, data.completed);
    if (data.wishlist) setJSON(STORAGE_KEYS.wishlist, data.wishlist);
    if (data.recent) setJSON(STORAGE_KEYS.recent, data.recent);
    if (data.viewedTabs) setJSON(STORAGE_KEYS.viewedTabs, data.viewedTabs);
  } catch (err) {
    console.warn('Could not load user data from Firebase:', err);
  }
}

function getWishlist() {
  return getJSON(STORAGE_KEYS.wishlist, []);
}

function toggleWishlist(courseId) {
  let list = getWishlist();
  if (list.includes(courseId)) {
    list = list.filter(id => id !== courseId);
  } else {
    list.push(courseId);
  }
  setJSON(STORAGE_KEYS.wishlist, list);
  const email = sessionStorage.getItem('cla_user_email');
  if (email) syncUserDataToFirebase(email);
  return list.includes(courseId);
}

function isWishlisted(courseId) {
  return getWishlist().includes(courseId);
}

function getProgress() {
  return getJSON(STORAGE_KEYS.progress, {});
}

function getViewedTabs() {
  return getJSON(STORAGE_KEYS.viewedTabs, {});
}

function getCompleted() {
  return getJSON(STORAGE_KEYS.completed, []);
}

function getReviews() {
  return _reviewsCache ?? getJSON(STORAGE_KEYS.reviews, {});
}

async function loadReviewsFromFirebase() {
  try {
    if (typeof FirebaseDB !== 'undefined' && FirebaseDB.isReady()) {
      const remote = await FirebaseDB.fetchAllReviews();
      _reviewsCache = remote;
      setJSON(STORAGE_KEYS.reviews, remote);
      return;
    }
  } catch (err) {
    console.warn('Could not load reviews from Firebase:', err);
  }
  _reviewsCache = getJSON(STORAGE_KEYS.reviews, {});
}

async function addReview(courseId, review) {
  const entry = { ...review, date: new Date().toISOString() };

  if (typeof FirebaseDB !== 'undefined' && FirebaseDB.isReady()) {
    await FirebaseDB.saveReview(courseId, entry);
  }

  const all = getReviews();
  if (!all[courseId]) all[courseId] = [];
  all[courseId].unshift(entry);
  _reviewsCache = all;
  setJSON(STORAGE_KEYS.reviews, all);
}

function getRecent() {
  return getJSON(STORAGE_KEYS.recent, []);
}

function trackRecent(courseId) {
  let recent = getRecent().filter(id => id !== courseId);
  recent.unshift(courseId);
  recent = recent.slice(0, 5);
  setJSON(STORAGE_KEYS.recent, recent);
}

function markTabViewed(courseId, tab) {
  const viewed = getViewedTabs();
  if (!viewed[courseId]) viewed[courseId] = [];
  if (!viewed[courseId].includes(tab)) {
    viewed[courseId].push(tab);
    setJSON(STORAGE_KEYS.viewedTabs, viewed);
  }
  updateCourseProgress(courseId);
}

function updateCourseProgress(courseId) {
  const viewed = getViewedTabs()[courseId] || [];
  const percent = Math.round((viewed.length / STUDY_TABS.length) * 100);
  const progress = getProgress();
  progress[courseId] = percent;
  setJSON(STORAGE_KEYS.progress, progress);
  if (percent >= 100) {
    const completed = getCompleted();
    if (!completed.includes(courseId)) {
      completed.push(courseId);
      setJSON(STORAGE_KEYS.completed, completed);
      showToast(`Congratulations! You completed ${getCourseById(courseId)?.name}!`, 'success');
    }
  }
  const email = sessionStorage.getItem('cla_user_email');
  if (email) syncUserDataToFirebase(email);
  return percent;
}

function getCourseById(id) {
  return COURSES.find(c => c.id === id);
}

function getCourseRating(course) {
  const userReviews = getReviews()[course.id] || [];
  if (userReviews.length === 0) return course.rating;
  const avg = userReviews.reduce((s, r) => s + r.rating, 0) / userReviews.length;
  return Math.round(((course.rating + avg) / 2) * 10) / 10;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/* ============================================
   UI UTILITIES
   ============================================ */
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================
   COURSE CARD RENDERING
   ============================================ */
function createCourseCard(course, index = 0) {
  const rating = getCourseRating(course);
  const wishlisted = isWishlisted(course.id);
  const icon = getCourseIcon(course);
  const desc = getCourseDescription(course);
  const card = document.createElement('article');
  card.className = 'course-card';
  card.style.animationDelay = `${(index % 12) * 0.05}s`;
  card.innerHTML = `
    <div class="course-card-top">
      <div class="course-icon" aria-hidden="true">${icon}</div>
      <div class="course-card-header">
        <h3 class="course-name">${escapeHtml(course.name)}</h3>
        <span class="course-fee">₹${course.fee}</span>
      </div>
    </div>
    <p class="course-desc">${escapeHtml(desc)}</p>
    <div class="course-badges">
      ${course.categories.map(c => `<span class="badge">${escapeHtml(c)}</span>`).join('')}
      <span class="badge badge-difficulty">${escapeHtml(course.difficulty)}</span>
    </div>
    <div class="course-meta">
      <span>⏱ ${escapeHtml(course.duration)}</span>
      <span class="course-rating"><span class="stars">${renderStars(rating)}</span> ${rating}</span>
    </div>
    <div class="course-actions">
      <button class="btn btn-primary btn-sm btn-reserve" data-course="${course.id}">Enroll Now</button>
      <button class="btn btn-wishlist btn-sm ${wishlisted ? 'active' : ''}" data-wishlist="${course.id}" aria-label="Add to wishlist">♥</button>
    </div>
  `;
  return card;
}

function renderCourseGrid(containerId, courses) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = '';
  courses.forEach((course, i) => grid.appendChild(createCourseCard(course, i)));
  attachCardListeners(grid);
}

function attachCardListeners(container) {
  container.querySelectorAll('.btn-reserve').forEach(btn => {
    btn.addEventListener('click', () => {
      const courseId = btn.dataset.course;
      preSelectCourse(courseId);
      document.getElementById('enrollment').scrollIntoView({ behavior: 'smooth' });
    });
  });
  container.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', () => {
      const active = toggleWishlist(btn.dataset.wishlist);
      btn.classList.toggle('active', active);
      renderDashboard();
      showToast(active ? 'Added to wishlist!' : 'Removed from wishlist');
    });
  });
}

/* ============================================
   CATALOG: SEARCH, FILTER, SORT
   ============================================ */
function getFilteredCourses() {
  const search = document.getElementById('courseSearch')?.value.toLowerCase().trim() || '';
  const category = document.getElementById('categoryFilter')?.value || '';
  const sort = document.getElementById('sortSelect')?.value || 'name-asc';

  let filtered = COURSES.filter(course => {
    const matchSearch = course.name.toLowerCase().includes(search);
    const matchCategory = !category || course.categories.includes(category);
    return matchSearch && matchCategory;
  });

  filtered.sort((a, b) => {
    switch (sort) {
      case 'fee-asc': return a.fee - b.fee;
      case 'fee-desc': return b.fee - a.fee;
      case 'rating-desc': return getCourseRating(b) - getCourseRating(a);
      case 'duration-asc': return a.durationWeeks - b.durationWeeks;
      case 'duration-desc': return b.durationWeeks - a.durationWeeks;
      default: return a.name.localeCompare(b.name);
    }
  });

  return filtered;
}

function renderCatalog() {
  const filtered = getFilteredCourses();
  renderCourseGrid('course-grid', filtered);
  const countEl = document.getElementById('catalog-count');
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${COURSES.length} courses`;
  }
}

function populateCategoryFilter() {
  const select = document.getElementById('categoryFilter');
  if (!select) return;
  CATEGORIES.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function populateCourseSelects() {
  const selects = [document.getElementById('resCourse'), document.getElementById('studyCourseSelect')];
  selects.forEach(select => {
    if (!select) return;
    const isStudy = select.id === 'studyCourseSelect';
    if (!isStudy) {
      select.innerHTML = '<option value="">Choose a course...</option>';
    } else {
      select.innerHTML = '';
    }
    COURSES.forEach(course => {
      const opt = document.createElement('option');
      opt.value = course.id;
      opt.textContent = `${course.name} — ₹${course.fee}`;
      select.appendChild(opt);
    });
  });
}

function preSelectCourse(courseId) {
  const select = document.getElementById('resCourse');
  if (select) select.value = courseId;
}

function renderFeatured() {
  const featured = COURSES.filter(c => c.featured);
  renderCourseGrid('featured-grid', featured);
}

/* ============================================
   RESERVATION FORM
   ============================================ */
function validateEmail(email) {
  return /^[a-zA-Z0-9][a-zA-Z0-9._-]*@gmail\.com$/i.test(email.trim());
}

function getEmailValidationError(email) {
  if (!email.trim()) return 'Email is required';
  if (!validateEmail(email)) {
    return 'Only Gmail addresses are accepted (e.g. prasathsenivsan1234@gmail.com)';
  }
  return '';
}

function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''));
}

async function handleReservationSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const email = document.getElementById('resEmail').value.trim();
  const phone = document.getElementById('resPhone').value.trim().replace(/\s/g, '');
  const courseId = document.getElementById('resCourse').value;

  let valid = true;
  const setError = (id, msg) => {
    document.getElementById(id).textContent = msg;
    if (msg) valid = false;
  };

  setError('resNameError', name.length < 2 ? 'Name must be at least 2 characters' : '');
  setError('resEmailError', getEmailValidationError(email));
  setError('resPhoneError', !validatePhone(phone) ? 'Enter a valid 10-digit Indian mobile number' : '');
  setError('resCourseError', !courseId ? 'Please select a course' : '');

  if (!valid) return;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';
  }

  try {
    await addReservation({ name, email, phone, courseId });
    await loadUserDataFromFirebase(email);
    e.target.reset();
    showToast('Reservation saved to database successfully!', 'success');
    renderDashboard();
    updateStatsStudents();
    renderCatalog();
  } catch (err) {
    console.error('Reservation save failed:', err);
    showToast('Failed to save reservation. Check your connection and try again.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Reservation';
    }
  }
}

/* ============================================
   STUDY PORTAL
   ============================================ */
let currentStudyCourse = COURSES[0]?.id || 'python';
let currentStudyTab = 'introduction';
let selectedReviewRating = 0;

function renderStudyContent() {
  const course = getCourseById(currentStudyCourse);
  if (!course) return;

  trackRecent(currentStudyCourse);
  markTabViewed(currentStudyCourse, currentStudyTab);

  const content = document.getElementById('studyContent');
  const study = course.study;
  let html = '';

  switch (currentStudyTab) {
    case 'introduction':
      html = `<h3>Introduction to ${escapeHtml(course.name)}</h3><p>${escapeHtml(study.introduction)}</p>`;
      break;
    case 'history':
      html = `<h3>History of ${escapeHtml(course.name)}</h3><p>${escapeHtml(study.history)}</p>`;
      break;
    case 'features':
      html = `<h3>Key Features</h3><ul>${study.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`;
      break;
    case 'syntax':
      html = `<h3>Syntax Examples</h3>${study.syntax.map(s => `
        <div class="code-block-title">${escapeHtml(s.title)}</div>
        <pre class="code-block"><code>${escapeHtml(s.code)}</code></pre>
      `).join('')}`;
      break;
    case 'samples':
      html = `<h3>Sample Programs</h3>${study.samples.map(s => `
        <div class="code-block-title">${escapeHtml(s.title)}</div>
        <pre class="code-block"><code>${escapeHtml(s.code)}</code></pre>
      `).join('')}`;
      break;
    case 'interview':
      html = `<h3>Interview Questions</h3>${study.interview.map(i => `
        <div class="interview-item">
          <strong>Q: ${escapeHtml(i.q)}</strong>
          <p>A: ${escapeHtml(i.a)}</p>
        </div>
      `).join('')}`;
      break;
    case 'roadmap':
      html = `<h3>Learning Roadmap</h3><ol>${study.roadmap.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ol>`;
      break;
  }

  content.innerHTML = html;
  updateStudyProgressUI();
  renderReviews(course);
}

function updateStudyProgressUI() {
  const percent = updateCourseProgress(currentStudyCourse);
  const bar = document.getElementById('studyProgressBar');
  const text = document.getElementById('studyProgressText');
  if (bar) bar.style.width = `${percent}%`;
  if (text) text.textContent = `${percent}%`;
}

function switchStudyTab(tab) {
  currentStudyTab = tab;
  document.querySelectorAll('.study-tab').forEach(t => {
    const active = t.dataset.tab === tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active);
  });
  renderStudyContent();
}

function downloadStudyNotes() {
  const course = getCourseById(currentStudyCourse);
  if (!course) return;
  const s = course.study;
  let notes = `CodeLearn Academy - ${course.name} Study Notes\n${'='.repeat(50)}\n\n`;
  notes += `INTRODUCTION\n${s.introduction}\n\n`;
  notes += `HISTORY\n${s.history}\n\n`;
  notes += `FEATURES\n${s.features.map(f => `• ${f}`).join('\n')}\n\n`;
  notes += `SYNTAX EXAMPLES\n${s.syntax.map(x => `\n--- ${x.title} ---\n${x.code}`).join('\n')}\n\n`;
  notes += `SAMPLE PROGRAMS\n${s.samples.map(x => `\n--- ${x.title} ---\n${x.code}`).join('\n')}\n\n`;
  notes += `INTERVIEW Q&A\n${s.interview.map(i => `Q: ${i.q}\nA: ${i.a}`).join('\n\n')}\n\n`;
  notes += `LEARNING ROADMAP\n${s.roadmap.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n`;

  const blob = new Blob([notes], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${course.name.replace(/\s+/g, '-')}-notes.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Study notes downloaded!');
}

function renderReviews(course) {
  const container = document.getElementById('reviewsDisplay');
  const userReviews = getReviews()[course.id] || [];
  const rating = getCourseRating(course);

  if (userReviews.length === 0) {
    container.innerHTML = `<p class="dashboard-empty">No reviews yet. Average rating: ${rating} ${renderStars(rating)}</p>`;
    return;
  }

  container.innerHTML = userReviews.map(r => `
    <div class="review-item">
      <div class="review-item-header">
        <span class="review-item-name">${escapeHtml(r.user)}</span>
        <span class="review-item-stars">${renderStars(r.rating)}</span>
      </div>
      <p class="review-item-text">${escapeHtml(r.text)}</p>
    </div>
  `).join('');
}

async function handleReviewSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('reviewName').value.trim();
  const text = document.getElementById('reviewText').value.trim();
  if (!name || !text || selectedReviewRating === 0) {
    showToast('Please fill all fields and select a rating', 'error');
    return;
  }

  try {
    await addReview(currentStudyCourse, { user: name, rating: selectedReviewRating, text });
    e.target.reset();
    selectedReviewRating = 0;
    document.querySelectorAll('#starRatingInput button').forEach(b => b.classList.remove('active'));
    renderReviews(getCourseById(currentStudyCourse));
    renderCatalog();
    showToast('Review saved to database!');
  } catch (err) {
    console.error('Review save failed:', err);
    showToast('Failed to save review. Please try again.', 'error');
  }
}

/* ============================================
   DASHBOARD
   ============================================ */
function renderDashboard() {
  const reservations = getReservations();
  const wishlist = getWishlist();
  const completed = getCompleted();
  const progress = getProgress();
  const recent = getRecent();

  document.getElementById('dashTotalReservations').textContent = reservations.length;
  document.getElementById('dashWishlistCount').textContent = wishlist.length;
  document.getElementById('dashCompletedCount').textContent = completed.length;

  const reservedList = document.getElementById('reservedList');
  if (reservations.length === 0) {
    reservedList.innerHTML = '<p class="dashboard-empty">No reservations yet. Reserve a course to get started!</p>';
  } else {
    reservedList.innerHTML = reservations.slice().reverse().map(r => {
      const course = getCourseById(r.courseId);
      const date = new Date(r.date).toLocaleDateString('en-IN');
      return `<div class="dashboard-list-item">
        <span>${escapeHtml(course?.name || r.courseId)} — ₹${course?.fee || '?'}</span>
        <span>${date}</span>
      </div>`;
    }).join('');
  }

  const recentList = document.getElementById('recentList');
  if (recent.length === 0) {
    recentList.innerHTML = '<p class="dashboard-empty">No recently viewed courses.</p>';
  } else {
    recentList.innerHTML = recent.map(id => {
      const course = getCourseById(id);
      return `<div class="dashboard-list-item">
        <span>${escapeHtml(course?.name || id)}</span>
        <button class="btn btn-sm btn-outline btn-study-link" data-study="${id}">Study</button>
      </div>`;
    }).join('');
    recentList.querySelectorAll('.btn-study-link').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStudyCourse = btn.dataset.study;
        document.getElementById('studyCourseSelect').value = currentStudyCourse;
        renderStudyContent();
        document.getElementById('study').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  const progressList = document.getElementById('progressList');
  const progressEntries = Object.entries(progress).filter(([, p]) => p > 0);
  if (progressEntries.length === 0) {
    progressList.innerHTML = '<p class="dashboard-empty">Start studying in the Study Portal to track progress.</p>';
  } else {
    progressList.innerHTML = progressEntries.map(([id, pct]) => {
      const course = getCourseById(id);
      return `<div class="progress-list-item">
        <div class="progress-list-header">
          <span>${escapeHtml(course?.name || id)}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join('');
  }

  const certList = document.getElementById('certificatesList');
  if (completed.length === 0) {
    certList.innerHTML = '<p class="dashboard-empty">Complete 100% of a course to earn a certificate.</p>';
  } else {
    certList.innerHTML = completed.map(id => {
      const course = getCourseById(id);
      return `<div class="certificate-item">
        <span>🏆 ${escapeHtml(course?.name || id)} — Completion Certificate</span>
        <button class="btn btn-sm btn-primary btn-cert" data-cert="${id}">View Certificate</button>
      </div>`;
    }).join('');
    certList.querySelectorAll('.btn-cert').forEach(btn => {
      btn.addEventListener('click', () => showCertificate(btn.dataset.cert));
    });
  }
}

function showCertificate(courseId) {
  const course = getCourseById(courseId);
  if (!course) return;
  const reservations = getReservations();
  const studentName = reservations.length > 0 ? reservations[reservations.length - 1].name : 'Dedicated Learner';
  const template = document.getElementById('certificateTemplate');
  template.innerHTML = `
    <h2>CodeLearn Academy</h2>
    <p>Certificate of Completion</p>
    <p class="cert-title">This certifies that</p>
    <p class="cert-name">${escapeHtml(studentName)}</p>
    <p>has successfully completed the course</p>
    <p class="cert-course">${escapeHtml(course.name)}</p>
    <p class="cert-date">Issued on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  `;
  document.getElementById('certificateModal').classList.add('open');
  document.getElementById('certificateModal').setAttribute('aria-hidden', 'false');
}

/* ============================================
   TESTIMONIALS & FAQ
   ============================================ */
function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
      <p class="testimonial-author">${escapeHtml(t.name)}</p>
      <p class="testimonial-course">${escapeHtml(t.course)} Student</p>
    </div>
  `).join('');
}

function renderFAQ() {
  const accordion = document.getElementById('faqAccordion');
  accordion.innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item" data-index="${i}">
      <button class="faq-question" aria-expanded="false">${escapeHtml(item.q)}</button>
      <div class="faq-answer"><p>${escapeHtml(item.a)}</p></div>
    </div>
  `).join('');

  accordion.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      accordion.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ============================================
   CONTACT FORM
   ============================================ */
async function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  let valid = true;
  const setError = (id, msg) => {
    document.getElementById(id).textContent = msg;
    if (msg) valid = false;
  };

  setError('contactNameError', name.length < 2 ? 'Name must be at least 2 characters' : '');
  setError('contactEmailError', getEmailValidationError(email));
  setError('contactMessageError', message.length < 10 ? 'Message must be at least 10 characters' : '');

  if (!valid) return;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  try {
    if (typeof FirebaseDB !== 'undefined' && FirebaseDB.isReady()) {
      await FirebaseDB.saveContactMessage({ name, email, message });
    }
    e.target.reset();
    showToast('Message sent and saved! We will get back to you soon.', 'success');
  } catch (err) {
    console.error('Contact save failed:', err);
    showToast('Failed to send message. Please try again.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  }
}

/* ============================================
   THEME, NAV, SCROLL, LOADER
   ============================================ */
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_KEYS.theme, next);
}

function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 600);
  });
}

function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const animateCounter = el => {
    const target = parseFloat(el.dataset.target);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 2000;
    const start = performance.now();

    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = isDecimal ? target.toFixed(1) : target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(animateCounter);
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

function updateStatsStudents() {
  const count = getReservations().length;
  const el = document.getElementById('stat-students');
  if (el) {
    el.dataset.target = count;
    el.textContent = count;
  }
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

function initCertificateModal() {
  const modal = document.getElementById('certificateModal');
  modal.querySelector('.modal-overlay').addEventListener('click', () => closeModal());
  modal.querySelector('.modal-close').addEventListener('click', () => closeModal());
  document.getElementById('printCertificate').addEventListener('click', () => window.print());

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function initStarRating() {
  document.querySelectorAll('#starRatingInput button').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedReviewRating = parseInt(btn.dataset.rating);
      document.querySelectorAll('#starRatingInput button').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.rating) <= selectedReviewRating);
      });
    });
  });
}

function initCopyUpi() {
  const btn = document.getElementById('copyUpiBtn');
  const upiId = 'prasathseenivasan1234-1@oksbi';
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      showToast('UPI ID copied to clipboard!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = upiId;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('UPI ID copied to clipboard!');
    }
  });
}

function updateCourseCounts() {
  const count = COURSES.length;
  document.querySelectorAll('[data-target="48"]').forEach(el => {
    el.dataset.target = count;
  });
  const catalogSub = document.querySelector('#catalog .section-subtitle');
  if (catalogSub) catalogSub.textContent = `Explore ${count} programming languages and technologies`;
}

async function initFirebaseAndData() {
  if (typeof FirebaseDB !== 'undefined') {
    FirebaseDB.init();
    await Promise.all([
      loadReservationsFromFirebase(),
      loadReviewsFromFirebase()
    ]);
    const savedEmail = sessionStorage.getItem('cla_user_email');
    if (savedEmail) await loadUserDataFromFirebase(savedEmail);
  } else {
    _reservationsCache = getJSON(STORAGE_KEYS.reservations, []);
    _reviewsCache = getJSON(STORAGE_KEYS.reviews, {});
  }
}

/* ============================================
   INITIALIZATION
   ============================================ */
async function init() {
  initTheme();
  initLoader();
  initHamburger();
  initSmoothScroll();
  initBackToTop();
  initActiveNav();
  initCertificateModal();
  initStarRating();
  initCopyUpi();
  updateCourseCounts();

  await initFirebaseAndData();

  initAnimatedCounters();

  populateCategoryFilter();
  populateCourseSelects();
  renderFeatured();
  renderCatalog();
  renderTestimonials();
  renderFAQ();
  renderDashboard();
  updateStatsStudents();

  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('courseSearch').addEventListener('input', debounce(renderCatalog, 200));
  document.getElementById('categoryFilter').addEventListener('change', renderCatalog);
  document.getElementById('sortSelect').addEventListener('change', renderCatalog);
  document.getElementById('reservationForm').addEventListener('submit', handleReservationSubmit);
  document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
  document.getElementById('reviewForm').addEventListener('submit', handleReviewSubmit);
  document.getElementById('downloadNotesBtn').addEventListener('click', downloadStudyNotes);

  document.getElementById('studyCourseSelect').addEventListener('change', e => {
    currentStudyCourse = e.target.value;
    currentStudyTab = 'introduction';
    document.querySelectorAll('.study-tab').forEach((t, i) => {
      t.classList.toggle('active', i === 0);
      t.setAttribute('aria-selected', i === 0);
    });
    renderStudyContent();
  });

  document.querySelectorAll('.study-tab').forEach(tab => {
    tab.addEventListener('click', () => switchStudyTab(tab.dataset.tab));
  });

  currentStudyCourse = document.getElementById('studyCourseSelect').value;
  renderStudyContent();

  const hash = window.location.hash;
  if (hash.includes('course=')) {
    const courseId = hash.split('course=')[1];
    preSelectCourse(courseId);
  }
}

document.addEventListener('DOMContentLoaded', init);
