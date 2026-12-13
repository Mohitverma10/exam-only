(window.EXAM=window.EXAM||{}).java={m:14,units:[
[
{q:'Explain JDBC architecture and the types of JDBC drivers with a suitable diagram.',
h:'JDBC definition → layered diagram → parts → 2-tier/3-tier → 4 driver types (diagram + table) → best driver → conclusion.',
a:[['h','Introduction'],['p','**JDBC (Java Database Connectivity)** is a Java API (java.sql package) that connects Java programs to databases and runs SQL queries.'],
['g',{t:'layers',n:['Java application',['JDBC API','Connection, Statement, ResultSet'],['DriverManager','loads the right driver'],['JDBC driver',''],['Database','MySQL, Oracle']]}],
['h','Parts'],['l',['**DriverManager:** manages drivers and makes connections.','**Driver:** talks to a particular database.','**Connection:** a session with the database.','**Statement / PreparedStatement / CallableStatement:** send SQL.','**ResultSet:** holds the results of a query.','**SQLException:** handles database errors.']],
['h','Architecture models'],['l',['**Two-tier:** the Java app talks to the database directly through the driver.','**Three-tier:** Java app → middle server (app server) → database. More secure and can handle more users.']],
['g',{t:'tree',c:'JDBC driver types',n:[['Type 1','JDBC-ODBC bridge'],['Type 2','Native-API'],['Type 3','Network protocol'],['Type 4','Thin, pure Java']]}],
['t',[['Type','How it works','Merit','Demerit'],['Type 1: JDBC-ODBC bridge','JDBC → ODBC → database','Easy to use','Slow; removed in Java 8'],['Type 2: Native-API','Uses the database’s own client library','Faster than Type 1','Library needed on every machine'],['Type 3: Network protocol','Talks to a middle server','Pure Java on the client','Needs a middle server'],['Type 4: Thin driver','Pure Java, talks to the database directly','Fastest, works everywhere','Different driver for each database']]],
['h','Conclusion'],['p','JDBC gives Java one standard way to work with any database. The Type 4 thin driver (e.g., MySQL Connector/J) is the most used today.']]},
{q:'Explain the steps to connect a Java application to a database. Differentiate Statement, PreparedStatement and CallableStatement.',
h:'6 steps diagram + explanation → program → 3 statements ka table → batch, pooling ek-ek line → conclusion.',
a:[['h','Introduction'],['p','A Java program connects to a database through JDBC in six standard steps.'],
['g',{t:'flow',n:['Load driver','Get connection','Create statement','Run query','Read ResultSet','Close']}],
['h','Steps'],['o',['**Load the driver:** Class.forName("com.mysql.cj.jdbc.Driver") (automatic in JDBC 4.0+).','**Get a connection:** DriverManager.getConnection(url, user, password).','**Create a statement:** con.createStatement() or con.prepareStatement(sql).','**Run the query:** executeQuery() for SELECT; executeUpdate() for INSERT, UPDATE, DELETE.','**Read the ResultSet:** rs.next() with getInt() and getString().','**Close** the ResultSet, Statement and Connection.']],
['c',`import java.sql.*;
public class JdbcDemo {
  public static void main(String[] args) throws Exception {
    String url = "jdbc:mysql://localhost:3306/college";
    try (Connection con = DriverManager.getConnection(url, "root", "password");
         PreparedStatement ps = con.prepareStatement("SELECT id, name FROM student WHERE id = ?")) {
      ps.setInt(1, 101);
      ResultSet rs = ps.executeQuery();
      while (rs.next()) {
        System.out.println(rs.getInt("id") + " " + rs.getString("name"));
      }
    }
  }
}`],
['t',[['Basis','Statement','PreparedStatement','CallableStatement'],['Used for','Fixed SQL','SQL with ? values','Stored procedures'],['Compiled','Every time','Once (pre-compiled)','Stored in the database'],['Speed','Slower','Faster for repeated queries','Fast'],['SQL injection','Risky','Safe','Safe'],['Created by','createStatement()','prepareStatement(sql)','prepareCall("{call p(?)}")']]],
['l',['**Batch processing:** addBatch() and then executeBatch() sends many queries at once.','**Connection pooling:** reuses ready connections to save time.']],
['h','Conclusion'],['p','Following these steps with PreparedStatement gives fast and safe database access.']]}
],
[
{q:'Explain the servlet life cycle with a suitable diagram.',
h:'Servlet definition → life cycle diagram → stages → container ka role → program → CGI se better → conclusion.',
a:[['h','Introduction'],['p','A **servlet** is a Java class that runs inside a web container (like Apache Tomcat). It takes requests from the browser and sends back responses. The container controls its life cycle.'],
['g',{t:'flow',n:[['Load class',''],['Create object',''],['init()','once'],['service()','every request'],['destroy()','once']]}],
['h','Stages'],['o',['**Loading and creating:** the container loads the servlet class and makes one object (at the first request or at start-up).','**init(ServletConfig):** runs only once; used to open resources and read settings.','**service(request, response):** runs for every request in a new thread; it calls doGet() or doPost().','**destroy():** runs only once before the servlet is removed; it frees resources.','**Garbage collection:** the object is then removed by the JVM.']],
['h','Role of the container'],['p','Manages the life cycle, creates request and response objects, makes a thread for each request, and handles sessions, security and JSP.'],
['c',`public class HelloServlet extends HttpServlet {
  public void init() { System.out.println("init called"); }
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws IOException {
    res.setContentType("text/html");
    res.getWriter().println("<h1>Hello from Servlet</h1>");
  }
  public void destroy() { System.out.println("destroy called"); }
}`],
['h','Better than CGI'],['p','A thread per request instead of a new process, so it is faster; it is also portable, secure and works on any platform.'],
['h','Conclusion'],['p','The init → service → destroy cycle lets one servlet object serve many users efficiently.']]},
{q:'Distinguish between: (a) ServletConfig and ServletContext (b) GET and POST methods',
h:'Do tables, har ek ke saath 2 line intro aur ek chhota example.',
a:[['h','(a) ServletConfig vs ServletContext'],['p','Both read settings from web.xml, but at different levels: one servlet vs the whole app.'],
['t',[['Basis','ServletConfig','ServletContext'],['Scope','One servlet','The whole web app'],['How many','One for each servlet','One for the app'],['Parameters','init-param inside the servlet tag','context-param at web-app level'],['Method','getServletConfig().getInitParameter()','getServletContext().getInitParameter()'],['Used for','Settings of one servlet','Shared settings, data, logging']]],
['c',`<context-param>
  <param-name>college</param-name><param-value>ABC University</param-value>
</context-param>
<servlet>
  <servlet-name>counter</servlet-name><servlet-class>CounterServlet</servlet-class>
  <init-param><param-name>start</param-name><param-value>0</param-value></init-param>
</servlet>`],
['h','(b) GET vs POST'],['g',{t:'flow',n:[['HTML form','submit'],['HTTP request','GET or POST'],['Container',''],['Servlet','doGet / doPost'],['Response','HTML']]}],
['t',[['Basis','GET','POST'],['Where data goes','In the URL','In the request body'],['Size','Limited','No real limit'],['Security','Visible in URL and history','Not visible in URL'],['Bookmark','Possible','Not possible'],['Used for','Fetching data, search','Forms, login, uploads'],['Servlet method','doGet()','doPost()']]],
['p','Reading form data: String name = request.getParameter("uname");'],
['h','Conclusion'],['p','Use ServletConfig for one servlet and ServletContext for the whole app. Use GET to fetch data and POST to send data.']]}
],
[
{q:'Explain the JSP life cycle and JSP scripting elements.',
h:'JSP definition → life cycle diagram + phases → 3 scripting elements with syntax → program → JSP vs servlet → conclusion.',
a:[['h','Introduction'],['p','**JSP (Java Server Pages)** lets you write Java code inside HTML to make dynamic web pages. A JSP is changed into a servlet before it runs.'],
['g',{t:'flow',n:[['hello.jsp',''],['Translation','→ servlet .java'],['Compilation','→ .class'],['Load + create',''],['jspInit()','once'],['_jspService()','every request'],['jspDestroy()','once']]}],
['h','Life cycle phases'],['o',['**Translation:** the JSP is changed into servlet code.','**Compilation:** the servlet code is compiled into a class.','**Loading and object creation.**','**jspInit():** runs once at the start.','**_jspService():** runs for every request.','**jspDestroy():** runs once before removal.']],
['h','Scripting elements'],['t',[['Element','Syntax','Use'],['Declaration','<%! int count = 0; %>','Make variables and methods'],['Scriptlet','<% count++; %>','Write Java code'],['Expression','<%= count %>','Print a value']]],
['c',`<%! int visits = 0; %>
<html><body>
  <% visits++; %>
  <p>This page was visited <%= visits %> times.</p>
</body></html>`],
['h','JSP vs Servlet'],['p','A JSP is mostly HTML and easy for page design. A servlet is mostly Java and better for logic. A JSP is recompiled automatically when it changes.'],
['h','Conclusion'],['p','JSP makes it easy to design dynamic pages, while it runs as a servlet in the background.']]},
{q:'Explain JSP directives, standard actions and implicit objects.',
h:'3 directives (table) → actions list → include directive vs action → 9 implicit objects (grid) → conclusion.',
a:[['h','Introduction'],['p','JSP gives **directives** (instructions for the container), **actions** (work done at run time) and **implicit objects** (ready-made objects) to build pages easily.'],
['h','Directives'],['t',[['Directive','Syntax','Purpose'],['page','<%@ page import="java.util.*" errorPage="err.jsp" %>','Page settings: import, contentType, session, errorPage'],['include','<%@ include file="header.jsp" %>','Adds a file at translation time'],['taglib','<%@ taglib uri="..." prefix="c" %>','Use tag libraries like JSTL']]],
['h','Standard actions'],['l',['**jsp:include:** adds a page at run time.','**jsp:forward:** sends the request to another page.','**jsp:useBean, jsp:setProperty, jsp:getProperty:** work with JavaBeans.','**jsp:param:** passes values to another page.']],
['t',[['Basis','include directive','jsp:include action'],['When','Translation time','Run time'],['Content','Fixed, joined into the page','Fresh, called on every request']]],
['h','Implicit objects'],['g',{t:'grid',cols:3,n:['page','request','out','config','application','pageContext','exception','response','session']}],
['p','request, response, out (prints output), session, application (ServletContext), config, pageContext, page and exception (only in error pages). **Trick: PROCAPERS.**'],
['h','Conclusion'],['p','Directives set up the page, actions do work at run time, and implicit objects give direct access to the request, session and output.']]}
],
[
{q:'Explain the MVC architecture in Java web applications with a suitable diagram.',
h:'MVC definition → cycle diagram → Model, View, Controller roles → request flow → restaurant example → advantages → conclusion.',
a:[['h','Introduction'],['p','**MVC (Model–View–Controller)** is a design pattern that splits an app into three parts, so that data, display and control logic stay separate (**separation of concerns**).'],
['g',{t:'cycle',n:[['Browser','request'],['Controller','Servlet'],['Model','JavaBean + DB'],['View','JSP']]}],
['h','Parts'],['l',['**Model:** data and business logic (JavaBeans, DAO classes, database).','**View:** what the user sees (JSP pages).','**Controller:** takes the request, calls the model and chooses the view (Servlet).']],
['h','Request flow (MVC 2)'],['o',['The browser sends a request to the controller servlet.','The servlet reads the inputs and calls the model.','The model works on the data and talks to the database.','The servlet saves the result as a request attribute.','The servlet forwards to a JSP view (RequestDispatcher).','The JSP shows the response to the user.']],
['h','Example'],['p','In a restaurant, the customer (view) gives the order to the waiter (controller), who brings the food from the kitchen (model).'],
['h','Advantages'],['l',['Each part has its own job','Easy to change and test','Different teams can work at the same time','Parts can be reused','Base of frameworks like Spring MVC and JSF']],
['h','Conclusion'],['p','MVC keeps Java web apps organised, easy to change and able to grow.']]},
{q:'What is session tracking? Explain its techniques with examples.',
h:'Stateless HTTP problem → hub diagram → 4 techniques (definition, code, merit, demerit) → comparison → conclusion.',
a:[['h','Introduction'],['p','HTTP is **stateless**: the server forgets earlier requests. **Session tracking** is the way to remember a user (like login or cart) across many requests.'],
['g',{t:'hub',c:'Session tracking',n:['Cookies','HttpSession','URL rewriting','Hidden form fields']}],
['h','Techniques'],['l',['**Cookies:** small data saved in the browser and sent with every request. Simple, but users can turn them off.','**HttpSession:** data is kept on the server; only the session ID travels (usually in a cookie). Most used and safe.','**URL rewriting:** the session ID is added to the URL using response.encodeURL(). Works without cookies, but the ID is visible.','**Hidden form fields:** <input type="hidden"> carries data between forms. Works only when a form is submitted.']],
['c',`HttpSession session = req.getSession();
session.setAttribute("user", "Rahul");

Cookie c = new Cookie("sessionid", session.getId());
c.setMaxAge(60 * 60);
res.addCookie(c);

String user = (String) session.getAttribute("user");
session.invalidate();   // logout`],
['t',[['Technique','Data kept in','Works without cookies'],['Cookies','Browser','No'],['HttpSession','Server','Yes, with URL rewriting'],['URL rewriting','URL','Yes'],['Hidden fields','HTML form','Yes']]],
['h','Conclusion'],['p','HttpSession with cookies is the standard way. URL rewriting and hidden fields are backups.']]}
],
[
{q:'Explain Inversion of Control and Dependency Injection in Spring. Also explain the Spring MVC request flow.',
h:'IoC/DI definition → with vs without DI diagram → types of DI + code → IoC containers → Spring MVC flow diagram + steps → conclusion.',
a:[['h','Introduction'],['p','**Spring** is a light Java framework for big applications. Its main idea is **Inversion of Control (IoC)**: the Spring container, not your code, creates and manages the objects (beans). **Dependency Injection (DI)** is how IoC is done: the objects a class needs are given to it from outside.'],
['g',{t:'vs',c:[['Without DI','Car creates new Engine()','Tightly joined','Hard to test'],['With DI','Spring gives Engine to Car','Loosely joined','Easy to test and change']]}],
['h','Types of DI'],['l',['**Constructor injection:** the needed objects come through the constructor.','**Setter injection:** they come through setter methods.','**Field injection:** @Autowired on fields.']],
['c',`@Component
class Engine { void start() { System.out.println("Engine started"); } }

@Component
class Car {
  private final Engine engine;
  @Autowired
  Car(Engine engine) { this.engine = engine; }   // constructor injection
}`],
['p','**IoC containers:** BeanFactory (basic) and ApplicationContext (advanced). **Configuration:** XML, annotations or Java config.'],
['h','Spring MVC request flow'],['g',{t:'flow',n:['Request','DispatcherServlet','HandlerMapping','Controller','ViewResolver','View (JSP)']}],
['o',['The request reaches the **DispatcherServlet** (front controller).','**HandlerMapping** finds the right controller.','The **controller** method (@GetMapping) works on it and returns data and a view name.','**ViewResolver** finds the JSP for that view name.','The **view** shows the response.']],
['h','Conclusion'],['p','IoC and DI make code loosely joined and easy to test, and Spring MVC handles web requests in a clean way.']]},
{q:'Explain Hibernate architecture and ORM. Differentiate HQL and SQL.',
h:'ORM definition → mapping diagram → Hibernate layers diagram → parts → annotations code → advantages → HQL vs SQL table → conclusion.',
a:[['h','Introduction'],['p','**ORM (Object-Relational Mapping)** connects Java classes to database tables, so developers work with objects instead of writing SQL. **Hibernate** is the most popular ORM framework for Java.'],
['g',{t:'vs',c:[['Java side','class Student','object','field'],['Database side','table student','row','column']]}],
['g',{t:'layers',n:['Java application',['Hibernate','Configuration, SessionFactory, Session, Transaction, Query'],['JDBC',''],['Database','']]}],
['h','Parts of the architecture'],['l',['**Configuration:** reads hibernate.cfg.xml (database URL, dialect, mappings).','**SessionFactory:** heavy and thread-safe; one for each database.','**Session:** light; one for each task; save, update, delete, get.','**Transaction:** begin, commit, rollback.','**Query / Criteria:** run HQL or criteria queries.']],
['c',`@Entity
@Table(name = "student")
public class Student {
  @Id @GeneratedValue private int id;
  private String name;
}
Session s = factory.openSession();
Transaction tx = s.beginTransaction();
s.persist(new Student());
tx.commit();`],
['h','Advantages'],['p','Less code, works with many databases (dialects), caching, lazy loading and automatic table creation.'],
['t',[['Basis','HQL','SQL'],['Works on','Classes and fields','Tables and columns'],['Type','Object-oriented','Relational'],['Database','Works with any database','Can depend on the database'],['Example','from Student where marks > 50','SELECT * FROM student WHERE marks > 50']]],
['h','Conclusion'],['p','Hibernate removes most of the JDBC code and lets developers query objects using HQL.']]}
]
]};
