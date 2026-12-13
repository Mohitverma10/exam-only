(window.EXAM=window.EXAM||{}).fsd={m:14,units:[
[
{q:'Explain the client-server model and the working of HTTP and HTTPS.',
h:'Client-server definition → request-response flow diagram → HTTP methods + status codes → HTTPS kaise secure → HTTP vs HTTPS table → conclusion.',
a:[['h','Introduction'],['p','In the **client-server model**, the client (like a browser or mobile app) asks for data, and the server sends it back. **HTTP** (HyperText Transfer Protocol) is the set of rules they use to talk. **HTTPS** is the secure version of HTTP.'],
['g',{t:'flow',n:[['Browser','client'],['DNS','name → IP address'],['HTTP request','GET /home'],['Server','processes'],['Response','HTML / JSON'],['Browser','shows the page']]}],
['h','How it works'],['o',['The user types a URL in the browser.','DNS changes the website name into an IP address.','The browser sends an HTTP request to the server.','The server processes the request (reads the database if needed).','The server sends back a response (HTML, JSON, image).','The browser shows the page.']],
['h','HTTP methods'],['l',['**GET:** read data.','**POST:** create new data.','**PUT:** replace data.','**PATCH:** update part of the data.','**DELETE:** remove data.']],
['h','Status codes'],['l',['**200 OK:** success.','**201 Created:** new data made.','**301:** page moved.','**400 Bad Request:** wrong request.','**401 Unauthorized:** login needed.','**404 Not Found:** page not found.','**500 Internal Server Error:** problem on the server.']],
['h','HTTPS'],['p','HTTPS = HTTP + TLS encryption. The data is locked (encrypted), so nobody in the middle can read it. A certificate proves that the website is real. The browser shows a lock icon.'],
['t',[['Basis','HTTP','HTTPS'],['Security','Not encrypted','Encrypted with TLS'],['Port','80','443'],['Certificate','Not needed','SSL/TLS certificate needed'],['Use','Simple public pages','Login, payments, all modern sites']]],
['h','Conclusion'],['p','The client-server model with HTTP is the base of the web. HTTPS keeps this communication safe.']]},
{q:'Differentiate frontend, backend and full stack development. Compare MERN, MEAN, LAMP and Django stacks.',
h:'3 parts ka layer diagram → frontend/backend/full stack table → 4 stacks ka table → dev tools (Git, npm) → conclusion.',
a:[['h','Introduction'],['p','A website has three parts: the **frontend** (what users see), the **backend** (the logic on the server) and the **database** (where data is stored). A **full stack developer** builds all three.'],
['g',{t:'layers',n:[['Frontend','HTML, CSS, JavaScript, React'],['Backend','Node.js, Express, Django'],['Database','MySQL, MongoDB']]}],
['t',[['Basis','Frontend','Backend','Full stack'],['Meaning','Part users see and click','Logic on the server','Both + database'],['Languages','HTML, CSS, JavaScript','Node.js, Python, PHP, Java','All of these'],['Tools','React, Angular','Express, Django','MERN, MEAN, LAMP'],['Work','Design, layout, buttons','Login, APIs, saving data','Complete app']]],
['h','Software stacks'],['t',[['Stack','Parts','Language','Database'],['MERN','MongoDB, Express, React, Node.js','JavaScript','MongoDB (NoSQL)'],['MEAN','MongoDB, Express, Angular, Node.js','JavaScript / TypeScript','MongoDB (NoSQL)'],['LAMP','Linux, Apache, MySQL, PHP','PHP','MySQL (SQL)'],['Django','Python, Django, PostgreSQL or SQLite','Python','SQL']]],
['h','Development tools'],['l',['**Git:** saves every version of the code.','**GitHub:** online place to keep Git projects and work in a team.','**VS Code:** code editor.','**Node.js and npm:** run JavaScript on the server and install packages.']],
['h','Conclusion'],['p','Frontend and backend have different jobs, and a stack is a ready set of tools to build both. MERN is popular because it uses JavaScript everywhere.']]}
],
[
{q:'Explain HTML5 semantic tags and forms. How does CSS3 make a web page responsive?',
h:'HTML5 intro → semantic layout diagram → semantic tags → form inputs + code → box model → Flexbox vs Grid → media query code → conclusion.',
a:[['h','Introduction'],['p','**HTML5** builds the structure of a web page. **CSS3** controls how it looks. Together they make pages that are clear, easy to use and work on every screen size.'],
['g',{t:'layers',n:['header','nav',{r:[['main','section, article'],'aside']},'footer'],cap:'Semantic HTML5 page layout'}],
['h','Semantic tags'],['l',['**header:** top part of the page.','**nav:** menu links.','**main:** main content.','**section / article:** groups of content; an article can stand alone (like a blog post).','**aside:** side content.','**footer:** bottom part.','**Benefits:** easy to read code, better for Google search (SEO) and for screen readers.']],
['h','HTML5 forms'],['l',['New input types: email, date, number, range, color.','Checks without JavaScript: required, pattern, min, max.','Multimedia: audio and video tags with controls; canvas and svg for drawing.']],
['c',`<form>
  <label>Email <input type="email" name="email" required></label>
  <label>Date of birth <input type="date" name="dob"></label>
  <button type="submit">Register</button>
</form>`],
['h','CSS3 and responsive design'],['l',['**Box model:** content → padding → border → margin.','**Flexbox:** arranges items in one line (row or column); good for menus.','**Grid:** arranges items in rows and columns; good for page layouts.','**Responsive design:** the page changes its layout for phone, tablet and laptop.','**How:** relative units (%, rem, vw), flexible images, media queries, mobile-first design.']],
['g',{t:'nest',n:['Margin','Border','Padding','Content'],cap:'CSS box model'}],
['c',`.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 600px) {
  .cards { grid-template-columns: 1fr; }   /* one column on phones */
}`],
['h','Conclusion'],['p','Semantic HTML5 gives a clean structure, and CSS3 tools like Flexbox, Grid and media queries make the page responsive.']]},
{q:'Explain ES6 features, promises and async/await in JavaScript with examples.',
h:'JS intro → ES6 features list → DOM ek line → promise states diagram → promise + async/await code → event loop → conclusion.',
a:[['h','Introduction'],['p','**JavaScript** is the programming language of the web. **ES6** (2015) and later versions added many features that make code shorter and easier. **Promises** and **async/await** help to handle work that takes time, like loading data.'],
['h','Important ES6 features'],['l',['**let and const:** better ways to make variables (const cannot be changed).','**Arrow functions:** short functions: (a, b) => a + b.','**Template literals:** strings with values inside, using backticks.','**Destructuring:** take values out of objects and arrays easily.','**Spread and rest (...):** copy or collect values.','**Classes:** a clean way to make objects.','**Modules:** import and export code between files.','**Promises:** handle async work.']],
['h','DOM'],['p','The **DOM** is the tree of the web page. JavaScript can read and change it using getElementById, querySelector, textContent and addEventListener.'],
['g',{t:'tree',c:'Promise: pending',n:[['Fulfilled','.then(result)'],['Rejected','.catch(error)']]}],
['h','Promises'],['p','A **promise** is an object that will give a result in the future. It has three states: **pending** (waiting), **fulfilled** (success) and **rejected** (failed). We use .then() for success and .catch() for errors.'],
['h','async/await'],['p','**async/await** is an easier way to write promise code. An async function always returns a promise. **await** waits until the promise is finished. Errors are caught with try/catch.'],
['c',`async function loadUsers() {
  try {
    const res = await fetch('/api/users');
    const users = await res.json();
    console.log(users);
  } catch (err) {
    console.error('Failed', err);
  }
}`],
['h','Event loop'],['p','JavaScript runs on one thread. Slow work (timers, network calls) goes to the browser’s Web APIs, and when it is done, its callback waits in a queue. The **event loop** runs it when the main work is free.'],
['h','Conclusion'],['p','ES6 features make JavaScript cleaner, and promises with async/await make slow tasks easy to handle without freezing the page.']]}
],
[
{q:'Explain React components, JSX, props and state with an example.',
h:'React intro → component tree diagram → JSX, components, props, state → virtual DOM → counter code → props vs state table → conclusion.',
a:[['h','Introduction'],['p','**React** is a JavaScript library (made by Meta) for building user interfaces. It breaks the page into small, reusable parts called **components**, like Lego blocks.'],
['g',{t:'tree',c:'App',n:[['Navbar','props: user'],['ProductList','state: products'],['ProductCard','props: name, price'],['Footer','']]}],
['h','Main ideas'],['l',['**Component:** a function that returns JSX; it can be reused many times.','**JSX:** HTML-like code written inside JavaScript.','**Props:** data passed from a parent component to a child; read-only, like function arguments.','**State:** data that belongs to a component and can change (useState). When state changes, React updates the screen.','**Virtual DOM:** React keeps a copy of the page in memory and updates only the parts that changed. This makes it fast.']],
['c',`import { useState } from 'react';
function Counter({ label }) {            // label is a prop
  const [count, setCount] = useState(0); // count is state
  return (
    <button onClick={() => setCount(count + 1)}>
      {label}: {count}
    </button>
  );
}
export default function App() {
  return <Counter label="Votes" />;
}`],
['t',[['Basis','Props','State'],['Comes from','Parent component','Inside the component'],['Can change?','No (read-only)','Yes, with setState / useState'],['Use','Pass data down','Remember changing data'],['Example','label="Votes"','count = 0, 1, 2…']]],
['h','Conclusion'],['p','Components, JSX, props and state are the base of React. They make UIs reusable, fast and easy to manage.']]},
{q:'What are React hooks? Explain useState, useEffect and routing in React.',
h:'Hooks definition → render-effect cycle diagram → useState, useEffect (+ dependency array) → other hooks + rules → React Router + code → UI/UX ek line → conclusion.',
a:[['h','Introduction'],['p','**Hooks** are special functions that let React function components use state and other React features. They start with "use", like useState and useEffect.'],
['g',{t:'cycle',n:[['Render','show JSX'],['useEffect','fetch data'],['setState','data arrives'],['Re-render','new UI']]}],
['h','useState'],['p','Adds state to a component: const [value, setValue] = useState(start). Calling setValue changes the value and re-renders the component.'],
['h','useEffect'],['p','Runs side work after the component renders, like loading data, timers or changing the page title. The **dependency array** decides when it runs: [] = only once; [x] = whenever x changes; no array = after every render.'],
['h','Other hooks and rules'],['l',['**useContext:** share data without passing props at every level.','**useRef:** keep a value or reach a DOM element.','**useMemo:** remember a costly result.','**Rules:** call hooks only at the top level of a component, and only inside React functions.']],
['h','Routing in React'],['p','**React Router** shows different pages (like /home and /about) without reloading the website. Main parts: BrowserRouter, Routes, Route, Link, useParams and useNavigate.'],
['c',`import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
export default function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link> <Link to="/about">About</Link>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`],
['h','UI/UX principles'],['p','Keep it simple and consistent, show clear feedback, make it accessible and responsive.'],
['h','Conclusion'],['p','Hooks make function components powerful, and React Router turns a React app into a fast multi-page app.']]}
],
[
{q:'Explain Node.js architecture: modules and the event-driven, non-blocking model.',
h:'Node intro → event loop cycle diagram → single thread + non-blocking (waiter example) → modules (CommonJS, ES) + core modules → EventEmitter → kahan use → conclusion.',
a:[['h','Introduction'],['p','**Node.js** lets JavaScript run on the server (outside the browser). It is built on Chrome’s V8 engine and is used to make fast web servers and APIs.'],
['g',{t:'cycle',n:[['Request arrives','event'],['Event loop','handles it'],['Slow I/O','runs in background'],['Callback','result ready'],['Response','sent back']]}],
['h','Event-driven, non-blocking model'],['l',['Node.js uses **one main thread**.','Slow work (reading files, database, network) does **not block** the thread. It runs in the background.','When the slow work finishes, an **event** puts its callback in a queue.','The **event loop** runs the callback and sends the response.','**Example:** one waiter takes an order, gives it to the kitchen and serves the next customer. When food is ready, he brings it.','So one Node.js server can handle thousands of users at the same time.']],
['h','Modules'],['l',['**CommonJS:** require() to import and module.exports to export.','**ES modules:** import and export.','**Core modules:** fs (files), http (server), path, events, os.','**npm packages:** extra modules installed with npm (like express).']],
['c',`// math.js
module.exports.add = (a, b) => a + b;

// app.js
const { add } = require('./math');
const http = require('http');
http.createServer((req, res) => res.end('Sum: ' + add(2, 3))).listen(3000);`],
['h','EventEmitter'],['p','The events module lets you create your own events with emit() and listen to them with on().'],
['h','Good for'],['p','APIs, real-time apps like chat, and streaming. It is not the best choice for heavy CPU work.'],
['h','Conclusion'],['p','The event-driven, non-blocking model makes Node.js fast and light, and modules keep its code organised.']]},
{q:'What is middleware in Express? Explain how to build a RESTful API with Express.',
h:'Express intro → middleware flow diagram → middleware types → REST principles → CRUD routes table → API code → error handling + security → conclusion.',
a:[['h','Introduction'],['p','**Express.js** is a small Node.js framework that makes it easy to build web servers and APIs. **Middleware** are functions that run between the request and the response, like check-posts.'],
['g',{t:'flow',n:[['Request',''],['express.json()','read body'],['Auth middleware','login check'],['Route handler','GET /students'],['Response','JSON + status']]}],
['h','Middleware'],['l',['A middleware function gets (req, res, next).','It can read or change the request, send a response, or call next() to pass to the next middleware.','**Uses:** reading JSON (express.json()), logging, checking login, handling errors.','**Error middleware** has four inputs: (err, req, res, next).']],
['h','REST principles'],['l',['Everything is a **resource** with a URL, like /students.','Use **HTTP methods** for actions: GET, POST, PUT, DELETE.','Each request is **independent** (stateless).','Send data as **JSON** with the right **status code**.']],
['t',[['Action','Method','URL','Status'],['Get all students','GET','/students','200'],['Add a student','POST','/students','201'],['Update a student','PUT','/students/1','200'],['Delete a student','DELETE','/students/1','204']]],
['c',`const express = require('express');
const app = express();
app.use(express.json());                 // middleware
let students = [{ id: 1, name: 'Rahul' }];

app.get('/students', (req, res) => res.json(students));
app.post('/students', (req, res) => {
  const s = { id: students.length + 1, name: req.body.name };
  students.push(s);
  res.status(201).json(s);
});
app.delete('/students/:id', (req, res) => {
  students = students.filter(s => s.id !== Number(req.params.id));
  res.sendStatus(204);
});
app.listen(3000);`],
['h','Error handling and security'],['l',['Send proper error codes (4xx for user mistakes, 5xx for server problems).','Check all input data.','Hash passwords (bcrypt) and use JWT or sessions for login.','Use helmet, CORS rules and rate limiting.','Keep secrets in environment variables.']],
['h','Conclusion'],['p','Middleware makes Express flexible, and REST rules make APIs clean and easy to use.']]}
],
[
{q:'Explain keys and constraints in MySQL and CRUD operations with examples.',
h:'Database intro → two tables diagram (PK, FK) → types of keys → constraints → CRUD with SQL → conclusion.',
a:[['h','Introduction'],['p','**MySQL** is a relational database that stores data in tables (rows and columns). **Keys** and **constraints** are rules that keep the data unique and correct.'],
['g',{t:'vs',c:[['students','id (PRIMARY KEY)','name NOT NULL','email UNIQUE'],['marks','id (PRIMARY KEY)','student_id (FOREIGN KEY → students.id)','score CHECK ≥ 0']],cap:'marks.student_id is a foreign key that points to students.id'}],
['h','Types of keys'],['l',['**Primary key:** a unique ID for each row; cannot be empty (like roll number).','**Foreign key:** a column that points to the primary key of another table; it links two tables.','**Candidate key:** any column that could be a primary key.','**Composite key:** a key made of two or more columns.','**Unique key:** values must be different, but one empty value is allowed.']],
['h','Constraints'],['l',['**NOT NULL:** the value cannot be empty.','**UNIQUE:** no repeated values.','**PRIMARY KEY:** unique and not null.','**FOREIGN KEY:** must match a value in the other table.','**CHECK:** the value must follow a rule (e.g., score ≥ 0).','**DEFAULT:** a value used when none is given.']],
['h','CRUD operations'],['t',[['Operation','SQL command','Meaning'],['Create','INSERT INTO','Add new rows'],['Read','SELECT … FROM … WHERE','Get data'],['Update','UPDATE … SET … WHERE','Change data'],['Delete','DELETE FROM … WHERE','Remove rows']]],
['c',`CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(80) UNIQUE
);
INSERT INTO students (name, email) VALUES ('Rahul', 'r@x.com');
SELECT * FROM students WHERE id = 1;
UPDATE students SET name = 'Rahul K' WHERE id = 1;
DELETE FROM students WHERE id = 1;`],
['h','Conclusion'],['p','Keys and constraints keep the database correct, and CRUD commands let the app create, read, update and delete data.']]},
{q:'Explain the types of SQL joins and transactions (ACID). How is a database connected to a Node.js backend?',
h:'Joins Venn diagram → 4 joins + SQL → transaction definition → ACID table → bank example code → Node + mysql2 code → conclusion.',
a:[['h','Introduction'],['p','A **join** combines rows from two or more tables using a common column. A **transaction** is a group of SQL steps that run as one unit: either all happen or none happen.'],
['g',{t:'joins',cap:'The shaded part shows which rows come in the result.'}],
['h','Types of joins'],['l',['**INNER JOIN:** only rows that match in both tables.','**LEFT JOIN:** all rows of the left table, plus matching rows from the right.','**RIGHT JOIN:** all rows of the right table, plus matching rows from the left.','**FULL JOIN:** all rows from both tables (in MySQL, done with UNION of LEFT and RIGHT JOIN).']],
['c',`SELECT s.name, m.score
FROM students s
INNER JOIN marks m ON m.student_id = s.id;`],
['h','Transactions and ACID'],['t',[['Property','Meaning'],['Atomicity','All steps happen, or none happen'],['Consistency','Data stays correct before and after'],['Isolation','Transactions do not disturb each other'],['Durability','Saved changes are not lost, even after a crash']]],
['c',`START TRANSACTION;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;      -- or ROLLBACK; if something fails`],
['h','Connecting MySQL to Node.js'],['o',['Install the package: npm install mysql2.','Create a connection pool with the host, user, password and database.','Run queries with ? placeholders (safe from SQL injection).','Use the results in Express routes.']],
['c',`const mysql = require('mysql2/promise');
const pool = mysql.createPool({ host: 'localhost', user: 'root', database: 'college' });

app.get('/students/:id', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
  res.json(rows);
});`],
['h','Conclusion'],['p','Joins bring related data together, transactions keep data safe, and a connection pool links the database to the Node.js backend.']]}
]
]};
