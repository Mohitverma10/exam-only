(window.SUBJECTS=window.SUBJECTS||[]).push({
id:'fsd',elective:true,code:'BCA 504 A',name:'Full Stack Development',short:'Full Stack',marks:'70 external + 30 internal · 3 credits',rank:5,
why:'Elective A. Website ka front se back tak: HTML, React, Node, MySQL.',
intro:'Full stack = website ke teen hisse: jo dikhta hai (frontend), jo peeche kaam karta hai (backend), aur jahan data rehta hai (database). Exam me chhote code snippets (HTML form, React counter, Express route, SQL join) aur diagrams (client-server, REST) se marks pakke hote hain.',
first:['Client-server + HTTP methods and status codes (Unit 1)','MERN / MEAN / LAMP stacks (Unit 1)','React: components, props, state, hooks (Unit 3)','Express middleware + REST API (Unit 4)','SQL joins, keys, transactions (Unit 5)','Promises + async/await (Unit 2)'],
units:[
{t:'Introduction to full stack',topics:[
{t:'Web basics, client-server model, HTTP aur HTTPS',
s:'Tum browser me site kholte ho to browser (**client**) server se page maangta hai, server bhejta hai. Restaurant ke waiter jaisa: order (request) gaya, khana (response) aaya. **HTTP** = is baatcheet ke rules. **HTTPS** = HTTP + encryption (TLS), isliye address bar me taala dikhta hai; beech me koi padh nahi sakta.',
g:{t:'flow',n:[['Browser','client'],['DNS','naam → IP address'],['HTTP request','GET /home'],['Server','process'],['Response','HTML / JSON'],['Browser','page dikhata hai']]},
e:['**Client-server model:** clients request resources; servers process requests and send responses.','**HTTP methods:** GET (read), POST (create), PUT (replace), PATCH (update part), DELETE (remove).','**Status codes:** 200 OK, 201 Created, 301 Moved, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Server Error.','**HTTP is stateless:** each request is independent; cookies and sessions add state.','**HTTPS:** HTTP over TLS; encrypts data, verifies the server with a certificate; port 443 (HTTP uses 80).']},
{t:'Frontend vs backend vs full stack, aur software stacks',
s:'**Frontend** = jo user ko dikhta hai (buttons, page) — HTML, CSS, JavaScript, React. **Backend** = peeche ka dimaag (login check, data save) — Node, Express, Django. **Database** = data ka godown — MySQL, MongoDB. **Full stack developer** teeno banata hai. Stack = technologies ka combo, jaise MERN.',
g:[{t:'layers',n:[['Frontend','HTML, CSS, JS, React'],['Backend','Node.js, Express, Django'],['Database','MySQL, MongoDB']]},{t:'grid',cols:2,n:[['LAMP','Linux, Apache, MySQL, PHP'],['MERN','MongoDB, Express, React, Node'],['MEAN','MongoDB, Express, Angular, Node'],['Django stack','Python, Django, PostgreSQL']]}],
e:['**Frontend:** user interface in the browser; HTML (structure), CSS (style), JavaScript (behaviour), frameworks like React.','**Backend:** server-side logic, APIs, authentication, database access; Node.js, Express, Django, PHP.','**Full stack:** building frontend, backend and database together.','**Stacks:** LAMP (Linux, Apache, MySQL, PHP), MERN (MongoDB, Express, React, Node), MEAN (MongoDB, Express, Angular, Node), Django (Python, Django, PostgreSQL or SQLite).']},
{t:'Development setup: Git, GitHub, VS Code, Node.js, npm',
s:'**Git** = code ki time machine: har badlav ka version save, galti ho to purane pe wapas. **GitHub** = online jagah jahan git projects rakhte aur team ke saath kaam karte hain. **VS Code** = code editor. **Node.js** = JavaScript ko browser ke bahar chalana. **npm** = packages (ready-made code) install karne ka tool.',
g:{t:'flow',n:[['Working folder','files badlo'],['git add','staging'],['git commit','local repo me save'],['git push','GitHub (remote)']]},
e:['**Version control:** tracks changes, allows rollback, supports team collaboration (Git is distributed).','**Common Git commands:** git init, git clone, git status, git add, git commit -m, git push, git pull, git branch, git switch, git merge.','**GitHub:** hosting for Git repositories; pull requests, issues, collaboration.','**Package managers:** npm (Node), pip (Python); npm init creates package.json; npm install adds dependencies.']}
]},
{t:'Frontend development',topics:[
{t:'HTML5: semantic tags, forms, multimedia',
s:'HTML page ka dhaancha hai. **Semantic tags** (header, nav, main, footer) batate hain kaunsa hissa kya hai, jisse Google aur screen readers samajh sakein. HTML5 forms me naye input types aaye (email, date, number) aur validation (required). Audio-video seedha tag se chalta hai.',
g:{t:'layers',n:['header','nav',{r:[['main','section, article'],'aside']},'footer'],cap:'Semantic HTML5 page layout.'},
e:['**Semantic tags:** header, nav, main, section, article, aside, footer, figure; improve accessibility and SEO.','**Forms:** form, input types (text, email, password, number, date, checkbox, radio), select, textarea, button; attributes required, placeholder, pattern, min, max.','**Multimedia:** audio and video tags with controls; canvas and svg for graphics.'],
code:`<form>
  <label>Email <input type="email" name="email" required></label>
  <label>Date of birth <input type="date" name="dob"></label>
  <button type="submit">Register</button>
</form>
<video src="intro.mp4" controls width="320"></video>`},
{t:'CSS3: box model, Flexbox, Grid, responsive design',
s:'CSS page ko sundar banata hai. Har element ek dibba hai (**box model**): andar content, uske bahar padding, phir border, phir margin. **Flexbox** = ek line (row ya column) me cheezein set karna. **Grid** = rows aur columns dono me layout. **Responsive** = phone aur laptop dono pe sahi dikhe (media queries).',
g:[{t:'nest',n:['Margin','Border','Padding','Content'],cap:'Box model: bahar se andar.'},{t:'vs',c:[['Flexbox','One dimension','Row or column','Navbars, centring'],['Grid','Two dimensions','Rows and columns','Page layouts, galleries']]}],
e:['**Box model:** content, padding, border, margin; box-sizing: border-box includes padding and border in width.','**Flexbox:** display: flex; justify-content, align-items, flex-direction, flex-wrap, gap.','**Grid:** display: grid; grid-template-columns, grid-template-rows, gap, grid-area.','**Responsive design:** fluid widths, relative units (%, rem, vw), flexible images, media queries, mobile-first approach.'],
code:`.nav { display: flex; justify-content: space-between; align-items: center; }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 600px) {
  .cards { grid-template-columns: 1fr; }
}`},
{t:'JavaScript basics aur DOM manipulation',
s:'JavaScript page ko zinda karta hai: button dabao to kuch ho. **DOM** = page ka tree jisme har tag ek node hai; JS is tree ko padh aur badal sakta hai. Variables: let (badal sakte), const (fixed), var (purana, avoid karo).',
g:{t:'tree',c:'document → html',n:[['head','title, meta'],['body','h1, p, button']]},
e:['**Variables:** let (block-scoped, changeable), const (block-scoped, constant), var (function-scoped, old).','**Data types:** string, number, boolean, null, undefined, bigint, symbol, and object (arrays, functions).','**Operators:** arithmetic, comparison (== vs ===), logical, assignment; **loops:** for, while, do-while, for...of, for...in.','**DOM manipulation:** getElementById, querySelector, textContent, innerHTML, classList, createElement, appendChild, addEventListener.'],
code:`const btn = document.querySelector('#btn');
const out = document.querySelector('#count');
let count = 0;
btn.addEventListener('click', () => {
  count++;
  out.textContent = count;
});`},
{t:'ES6+, events, promises aur async/await',
s:'**ES6** ne JS me naye features diye: arrow functions, template strings, destructuring, classes, modules. **Promise** = "baad me jawab dunga" ka wada: pehle pending, phir ya to fulfilled (.then) ya rejected (.catch). **async/await** promise ko seedhi line me likhne ka aasan tareeka.',
g:{t:'tree',c:'Promise: pending',n:[['Fulfilled','.then(result)'],['Rejected','.catch(error)']]},
e:['**ES6+ features:** let/const, arrow functions, template literals, default parameters, destructuring, spread/rest, classes, modules (import/export), promises.','**Events:** click, submit, input, keydown, load; event object, event bubbling, preventDefault().','**Promise:** represents a future value; states pending, fulfilled, rejected; .then(), .catch(), .finally(), Promise.all().','**async/await:** async functions return promises; await pauses until the promise settles; use try/catch for errors.','**Event loop:** call stack, Web APIs, callback queue; lets single-threaded JS handle async tasks.'],
code:`async function loadUsers() {
  try {
    const res = await fetch('/api/users');
    const users = await res.json();
    console.log(users);
  } catch (err) {
    console.error('Failed', err);
  }
}`}
]},
{t:'React.js',topics:[
{t:'JSX, components, props aur state',
s:'React = UI ko Lego blocks (**components**) me todna: Navbar, ProductCard, Footer alag-alag. **JSX** = JavaScript ke andar HTML jaisa likhna. **Props** = parent se child ko diya gaya data (read-only, function arguments jaisa). **State** = component ki apni yaad jo badal sakti hai; state badli to React screen khud update karta hai (virtual DOM).',
g:{t:'tree',c:'App',n:[['Navbar','props: user'],['ProductList','state: products'],['ProductCard','props: name, price'],['Footer','']]},
e:['**React:** a JavaScript library by Meta for building component-based user interfaces.','**JSX:** HTML-like syntax in JavaScript, compiled to React.createElement calls.','**Components:** reusable functions that return JSX.','**Props:** read-only inputs passed from parent to child.','**State:** data owned by a component that changes over time (useState); updating state re-renders the component.','**Virtual DOM:** React compares a virtual copy and updates only changed parts of the real DOM.'],
code:`import { useState } from 'react';
function Counter({ label }) {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {label}: {count}
    </button>
  );
}
export default function App() {
  return <Counter label="Votes" />;
}`},
{t:'React hooks, events, routing aur UI/UX',
s:'**Hooks** = function components me special powers. **useState** = state rakhna. **useEffect** = render ke baad side-effect (jaise API se data laana). **React Router** = bina page reload kiye alag pages (/home, /about). Achhe UI/UX ke rules: simple, consistent, clear feedback, phone pe bhi sahi.',
g:{t:'cycle',n:[['Render','JSX dikhao'],['useEffect','data fetch'],['setState','data aaya'],['Re-render','naya UI']]},
e:['**useState:** const [value, setValue] = useState(initial).','**useEffect:** runs side effects after render; dependency array controls when it runs ([] means once).','**Other hooks:** useContext, useRef, useMemo; rules: call hooks only at the top level of components.','**Event handling:** onClick, onChange, onSubmit with camelCase names and function handlers.','**Routing:** React Router: BrowserRouter, Routes, Route, Link, useParams, useNavigate.','**UI/UX principles:** simplicity, consistency, visual hierarchy, feedback, accessibility, responsive design.']}
]},
{t:'Backend development',topics:[
{t:'Node.js: modules aur event-driven architecture',
s:'**Node.js** = JavaScript ko server pe chalana. Ye **single-threaded** hai par **non-blocking**: ek hi waiter, par order lekar agle customer ke paas chala jaata hai; khana ready hone pe (event) serve karta hai. Isse ek server hazaron requests sambhal leta hai. Code ko files (**modules**) me baanto aur require/import se jodo.',
g:{t:'cycle',n:[['Request aayi','event'],['Event loop','handle'],['Slow I/O','background me'],['Callback','result ready'],['Response','bhej do']]},
e:['**Node.js:** a JavaScript runtime built on Chrome’s V8 engine for server-side apps.','**Event-driven, non-blocking I/O:** the event loop handles many connections; slow I/O runs in the background and callbacks run when done.','**Modules:** CommonJS (require, module.exports) and ES modules (import, export); core modules: fs, http, path, events, os.','**EventEmitter:** emit and listen to custom events.','**Good for:** APIs, real-time apps (chat), streaming; not ideal for heavy CPU tasks.']},
{t:'Express.js: middleware, routing aur REST API',
s:'**Express** Node pe server banana aasan karta hai. **Middleware** = request aur response ke beech checkposts: JSON padhna, login check, logging. **REST API** = resources ko URL + HTTP method se sambhalna: GET /students (sab lo), POST /students (naya banao), PUT /students/1 (update), DELETE /students/1 (hatao).',
g:{t:'flow',n:[['Request',''],['express.json()','body padho'],['Auth middleware','login check'],['Route handler','GET /students'],['Response','JSON + status']]},
e:['**Express:** minimal Node.js web framework for routing and middleware.','**Middleware:** functions (req, res, next) that run in order; used for parsing, logging, authentication, errors.','**Routing:** app.get, app.post, app.put, app.delete with paths and route parameters (/students/:id).','**REST principles:** resource-based URLs, HTTP methods, stateless requests, JSON responses, proper status codes.','**Error handling:** error middleware with (err, req, res, next); return 4xx/5xx codes.','**Security:** validate input, hash passwords (bcrypt), JWT or sessions for auth, helmet, CORS rules, rate limiting, secrets in environment variables.'],
code:`const express = require('express');
const app = express();
app.use(express.json());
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
app.listen(3000);`}
]},
{t:'Database management',topics:[
{t:'MySQL: keys, constraints aur CRUD',
s:'Table = Excel sheet. **Primary key** = har row ki unique pehchaan (roll no.). **Foreign key** = doosri table ki primary key ka reference (marks table me student_id). **Constraints** = rules jaise NOT NULL, UNIQUE. **CRUD** = Create (INSERT), Read (SELECT), Update, Delete.',
g:{t:'vs',c:[['students','id (PRIMARY KEY)','name NOT NULL','email UNIQUE'],['marks','id (PRIMARY KEY)','student_id (FOREIGN KEY → students.id)','subject, score CHECK ≥ 0']],cap:'marks.student_id foreign key hai jo students.id ko point karti hai.'},
e:['**Keys:** primary key (unique, not null), foreign key (references another table), candidate key, composite key, unique key.','**Constraints:** NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT.','**CRUD:** INSERT INTO, SELECT ... FROM ... WHERE, UPDATE ... SET ... WHERE, DELETE FROM ... WHERE.'],
code:`CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(80) UNIQUE
);
CREATE TABLE marks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT,
  score INT CHECK (score >= 0),
  FOREIGN KEY (student_id) REFERENCES students(id)
);
INSERT INTO students (name, email) VALUES ('Rahul', 'r@x.com');
UPDATE students SET name = 'Rahul K' WHERE id = 1;`},
{t:'Joins, transactions aur backend se connection',
s:'**Join** = do tables ko jodkar dekhna. **INNER** = sirf jo dono me match ho. **LEFT** = left table ke sab + jo match ho. **RIGHT** = ulta. **FULL** = dono ke sab. **Transaction** = kai queries ek packet ki tarah: ya sab hon ya koi nahi. Bank transfer: ek account se kata aur doosre me nahi gaya, aisa nahi hona chahiye (ACID).',
g:{t:'joins',cap:'Shaded hissa = result me kya aayega.'},
e:['**INNER JOIN:** rows with matching values in both tables. **LEFT JOIN:** all rows of the left table plus matches. **RIGHT JOIN:** all rows of the right table plus matches. **FULL JOIN:** all rows of both (MySQL uses UNION of LEFT and RIGHT).','**Transactions:** START TRANSACTION, COMMIT, ROLLBACK; properties ACID: atomicity, consistency, isolation, durability.','**Database connectivity:** Node uses the mysql2 package: create a connection pool and run parameterised queries with ? placeholders.'],
code:`SELECT s.name, m.score
FROM students s
INNER JOIN marks m ON m.student_id = s.id;

START TRANSACTION;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;

// Node.js + MySQL
const mysql = require('mysql2/promise');
const pool = mysql.createPool({ host: 'localhost', user: 'root', database: 'college' });
const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [1]);`}
]}
]});
