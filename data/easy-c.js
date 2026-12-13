/* Simple-English exam points for Full Stack Development (elective A). "; " separated items show as bullets. */
(function(E){Object.assign(E,{
'fsd-1-1':[
'**Client-server model:** the client (browser) asks for something; the server does the work and sends a response.',
'**HTTP methods:** GET (read); POST (create); PUT (replace); PATCH (update a part); DELETE (remove).',
'**Status codes:** 200 OK; 201 Created; 301 Moved; 400 Bad Request; 401 Unauthorized; 404 Not Found; 500 Server Error.',
'**HTTP is stateless:** each request is separate. Cookies and sessions are used to remember users.',
'**HTTPS:** HTTP with TLS encryption. Data is locked so no one in the middle can read it; a certificate proves the site is real; it uses port 443 (HTTP uses 80).'],
'fsd-1-2':[
'**Frontend:** the part users see in the browser. HTML (structure); CSS (style); JavaScript (actions); frameworks like React.',
'**Backend:** the logic on the server. APIs; login; saving and reading data. Tools: Node.js, Express, Django, PHP.',
'**Full stack:** building the frontend, backend and database together.',
'**Stacks:** LAMP (Linux, Apache, MySQL, PHP); MERN (MongoDB, Express, React, Node); MEAN (MongoDB, Express, Angular, Node); Django (Python, Django, PostgreSQL or SQLite).'],
'fsd-1-3':[
'**Version control:** keeps every version of the code, so you can go back after a mistake and work in a team. Git is a distributed version control system.',
'**Common Git commands:** git init; git clone; git status; git add; git commit -m; git push; git pull; git branch; git switch; git merge.',
'**GitHub:** an online place to keep Git projects; supports pull requests, issues and teamwork.',
'**Package managers:** npm (for Node) and pip (for Python). npm init makes package.json; npm install adds packages.'],
'fsd-2-1':[
'**Semantic tags:** header; nav; main; section; article; aside; footer; figure. They make code clear and help Google search (SEO) and screen readers.',
'**Forms:** form; input types (text, email, password, number, date, checkbox, radio); select; textarea; button.',
'**Form checks without JavaScript:** required; placeholder; pattern; min; max.',
'**Multimedia:** audio and video tags with controls; canvas and svg for drawing.'],
'fsd-2-2':[
'**Box model:** content → padding → border → margin. box-sizing: border-box adds padding and border inside the width.',
'**Flexbox:** display: flex; arranges items in one line (row or column). Main properties: justify-content; align-items; flex-direction; flex-wrap; gap.',
'**Grid:** display: grid; arranges items in rows and columns. Main properties: grid-template-columns; grid-template-rows; gap; grid-area.',
'**Responsive design:** the page fits every screen size. Use relative units (%, rem, vw); flexible images; media queries; mobile-first design.'],
'fsd-2-3':[
'**Variables:** let (can change, block scope); const (cannot change); var (old, function scope).',
'**Data types:** string; number; boolean; null; undefined; bigint; symbol; object (arrays and functions are objects).',
'**Operators:** arithmetic (+ − * /); comparison (== checks only value, === checks value and type); logical (&& || !); assignment.',
'**Loops:** for; while; do-while; for...of (values); for...in (keys).',
'**DOM manipulation:** getElementById; querySelector; textContent; innerHTML; classList; createElement; appendChild; addEventListener.'],
'fsd-2-4':[
'**ES6+ features:** let and const; arrow functions; template literals; default parameters; destructuring; spread and rest; classes; modules (import, export); promises.',
'**Events:** click; submit; input; keydown; load. Event object; event bubbling; preventDefault() stops the default action.',
'**Promise:** a value that will come in the future. States: pending; fulfilled; rejected. Methods: .then(); .catch(); .finally(); Promise.all().',
'**async/await:** an async function returns a promise; await waits for the promise to finish; use try/catch for errors.',
'**Event loop:** JavaScript has one thread. Slow work goes to Web APIs, its callback waits in a queue, and the event loop runs it when the main work is free.'],
'fsd-3-1':[
'**React:** a JavaScript library by Meta to build user interfaces from components.',
'**JSX:** HTML-like code inside JavaScript. It is changed into React.createElement calls.',
'**Component:** a reusable function that returns JSX.',
'**Props:** read-only data passed from a parent to a child.',
'**State:** data owned by a component that can change (useState). When state changes, the component re-renders.',
'**Virtual DOM:** React compares a copy of the page in memory and updates only the changed parts of the real page.'],
'fsd-3-2':[
'**useState:** const [value, setValue] = useState(start).',
'**useEffect:** runs side work after render (like loading data). The dependency array decides when it runs: [] means only once.',
'**Other hooks:** useContext; useRef; useMemo.',
'**Rules of hooks:** call hooks only at the top level of a component, and only in React functions.',
'**Event handling:** onClick; onChange; onSubmit (camelCase names with a function).',
'**Routing:** React Router: BrowserRouter; Routes; Route; Link; useParams; useNavigate.',
'**UI/UX principles:** simple; consistent; clear visual order; give feedback; accessible; responsive.'],
'fsd-4-1':[
'**Node.js:** runs JavaScript on the server, built on Chrome’s V8 engine.',
'**Event-driven, non-blocking I/O:** one main thread; slow work runs in the background; when it is done, the event loop runs its callback. So one server can handle many users.',
'**Modules:** CommonJS (require, module.exports); ES modules (import, export). Core modules: fs; http; path; events; os.',
'**EventEmitter:** emit() your own events and listen to them with on().',
'**Good for:** APIs; real-time apps like chat; streaming. Not good for heavy CPU work.'],
'fsd-4-2':[
'**Express:** a small Node.js framework for routing and middleware.',
'**Middleware:** functions (req, res, next) that run in order. Used for reading JSON, logging, checking login and handling errors.',
'**Routing:** app.get; app.post; app.put; app.delete with paths and route parameters (/students/:id).',
'**REST principles:** each resource has a URL; use HTTP methods for actions; each request is independent (stateless); send JSON with the right status code.',
'**Error handling:** error middleware with (err, req, res, next); send 4xx or 5xx codes.',
'**Security:** check input; hash passwords (bcrypt); JWT or sessions for login; helmet; CORS rules; rate limiting; keep secrets in environment variables.'],
'fsd-5-1':[
'**Keys:** primary key (unique, not empty); foreign key (points to another table’s primary key); candidate key; composite key (two or more columns); unique key.',
'**Constraints:** NOT NULL; UNIQUE; PRIMARY KEY; FOREIGN KEY; CHECK; DEFAULT.',
'**CRUD:** Create = INSERT INTO; Read = SELECT ... FROM ... WHERE; Update = UPDATE ... SET ... WHERE; Delete = DELETE FROM ... WHERE.'],
'fsd-5-2':[
'**INNER JOIN:** only rows that match in both tables.',
'**LEFT JOIN:** all rows of the left table plus the matching rows.',
'**RIGHT JOIN:** all rows of the right table plus the matching rows.',
'**FULL JOIN:** all rows of both tables (MySQL uses UNION of LEFT and RIGHT JOIN).',
'**Transactions:** START TRANSACTION; COMMIT (save); ROLLBACK (undo). ACID: atomicity (all or nothing); consistency (data stays correct); isolation (no disturbance); durability (saved changes stay).',
'**Database connectivity:** Node uses the mysql2 package. Make a connection pool and run queries with ? placeholders.']
});})(window.EASY=window.EASY||{});
