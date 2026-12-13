(window.EXAM=window.EXAM||{}).java={m:14,units:[
[
{q:'Explain JDBC architecture and the types of JDBC drivers with a suitable diagram.',
h:'JDBC definition → layered diagram → components → 2-tier/3-tier → 4 driver types (diagram + table) → best driver → conclusion.',
a:[['h','Introduction'],['p','**JDBC (Java Database Connectivity)** is a Java API (java.sql package) that lets Java programs connect to relational databases and execute SQL queries.'],
['g',{t:'layers',n:['Java application',['JDBC API','Connection, Statement, ResultSet'],['DriverManager','loads the right driver'],['JDBC driver',''],['Database','MySQL, Oracle']]}],
['h','Components'],['l',['**DriverManager:** manages drivers and creates connections.','**Driver:** talks to the specific database.','**Connection:** a session with the database.','**Statement / PreparedStatement / CallableStatement:** send SQL.','**ResultSet:** holds query results.','**SQLException:** handles database errors.']],
['h','Architecture models'],['l',['**Two-tier:** Java application talks directly to the database through the driver.','**Three-tier:** Java application → application server (middle tier) → database; more secure and scalable.']],
['g',{t:'tree',c:'JDBC driver types',n:[['Type 1','JDBC-ODBC bridge'],['Type 2','Native-API'],['Type 3','Network protocol'],['Type 4','Thin, pure Java']]}],
['t',[['Type','Working','Merit','Demerit'],['Type 1: JDBC-ODBC bridge','JDBC calls → ODBC → DB','Easy to use','Slow; removed in Java 8'],['Type 2: Native-API','Uses DB’s native client library','Faster than Type 1','Client library needed on each machine'],['Type 3: Network protocol','Talks to middleware server','Pure Java client, flexible','Needs middleware server'],['Type 4: Thin driver','Pure Java, DB protocol directly','Fastest, platform independent','Separate driver per database']]],
['h','Conclusion'],['p','JDBC gives Java a single, standard way to work with any database; the Type 4 thin driver (e.g., MySQL Connector/J) is the most used today.']]},
{q:'Explain the steps to connect a Java application to a database. Differentiate Statement, PreparedStatement and CallableStatement.',
h:'6 steps diagram + explanation → program → 3 statements ka table → batch, pooling ek-ek line → conclusion.',
a:[['h','Introduction'],['p','A Java program connects to a database through JDBC in six standard steps.'],
['g',{t:'flow',n:['Load driver','Get connection','Create statement','Execute query','Process ResultSet','Close']}],
['h','Steps'],['o',['**Load the driver:** Class.forName("com.mysql.cj.jdbc.Driver") (automatic in JDBC 4.0+).','**Get a connection:** DriverManager.getConnection(url, user, password).','**Create a statement:** con.createStatement() or con.prepareStatement(sql).','**Execute the query:** executeQuery() for SELECT, executeUpdate() for INSERT/UPDATE/DELETE.','**Process the ResultSet:** rs.next() and getInt(), getString().','**Close** ResultSet, Statement and Connection.']],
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
['t',[['Basis','Statement','PreparedStatement','CallableStatement'],['Use','Static SQL','SQL with ? parameters','Stored procedures'],['Compilation','Every time','Pre-compiled once','Stored in database'],['Speed','Slower','Faster for repeated queries','Fast'],['SQL injection','Risk','Safe','Safe'],['Created by','createStatement()','prepareStatement(sql)','prepareCall("{call p(?)}")']]],
['l',['**Batch processing:** addBatch() then executeBatch() sends many queries at once.','**Connection pooling:** reuses ready connections to save time.']],
['h','Conclusion'],['p','Following these steps with PreparedStatement gives fast, secure database access.']]}
],
[
{q:'Explain the servlet life cycle with a suitable diagram.',
h:'Servlet definition → life cycle diagram → 4-5 stages detail → container ka role → program → advantages → conclusion.',
a:[['h','Introduction'],['p','A **servlet** is a Java class that runs inside a web container (like Apache Tomcat), receives HTTP requests and sends responses. The container controls its life cycle.'],
['g',{t:'flow',n:[['Load class',''],['Create object',''],['init()','once'],['service()','every request'],['destroy()','once']]}],
['h','Stages'],['o',['**Loading and instantiation:** the container loads the servlet class and creates one object (at first request or at startup).','**Initialisation, init(ServletConfig):** called once; used to open resources and read init parameters.','**Request handling, service(request, response):** called for every request in a new thread; dispatches to doGet() or doPost().','**Destruction, destroy():** called once before removing the servlet; releases resources.','**Garbage collection:** the object is then collected by the JVM.']],
['h','Role of the container'],['p','Manages life cycle, creates request and response objects, multithreading, session management, security and JSP support.'],
['c',`public class HelloServlet extends HttpServlet {
  public void init() { System.out.println("init called"); }
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws IOException {
    res.setContentType("text/html");
    res.getWriter().println("<h1>Hello from Servlet</h1>");
  }
  public void destroy() { System.out.println("destroy called"); }
}`],
['h','Advantages over CGI'],['p','A thread per request instead of a process, better performance, portability, security and platform independence.'],
['h','Conclusion'],['p','The init–service–destroy cycle lets one servlet object serve many users efficiently.']]},
{q:'Distinguish between: (a) ServletConfig and ServletContext (b) GET and POST methods',
h:'Do tables, har ek ke saath 2 line intro aur ek chhota example.',
a:[['h','(a) ServletConfig vs ServletContext'],['p','Both carry configuration from web.xml, but at different levels.'],
['t',[['Basis','ServletConfig','ServletContext'],['Scope','One servlet','Whole web application'],['Number','One per servlet','One per application'],['Parameters','init-param inside servlet tag','context-param at web-app level'],['Method','getServletConfig().getInitParameter()','getServletContext().getInitParameter()'],['Use','Servlet-specific settings','Shared settings, attributes, logging']]],
['c',`<context-param>
  <param-name>college</param-name><param-value>ABC University</param-value>
</context-param>
<servlet>
  <servlet-name>counter</servlet-name><servlet-class>CounterServlet</servlet-class>
  <init-param><param-name>start</param-name><param-value>0</param-value></init-param>
</servlet>`],
['h','(b) GET vs POST'],['g',{t:'flow',n:[['HTML form','submit'],['HTTP request','GET or POST'],['Container',''],['Servlet','doGet / doPost'],['Response','HTML']]}],
['t',[['Basis','GET','POST'],['Data location','In URL query string','In request body'],['Data size','Limited','No practical limit'],['Security','Visible in URL, history','Not visible in URL'],['Bookmark / cache','Possible','Not possible'],['Use','Fetching data, search','Forms, login, uploads'],['Servlet method','doGet()','doPost()']]],
['p','Reading form data: String name = request.getParameter("uname");'],
['h','Conclusion'],['p','Use ServletConfig for one servlet and ServletContext for the whole app; use GET to fetch and POST to send data.']]}
],
[
{q:'Explain the JSP life cycle and JSP scripting elements.',
h:'JSP definition → life cycle diagram + phases → JSP vs servlet → 3 scripting elements with syntax → program → conclusion.',
a:[['h','Introduction'],['p','**JSP (Java Server Pages)** is a server-side technology that embeds Java code inside HTML to create dynamic web pages. A JSP is converted into a servlet internally.'],
['g',{t:'flow',n:[['hello.jsp',''],['Translation','→ servlet .java'],['Compilation','→ .class'],['Load + instantiate',''],['jspInit()','once'],['_jspService()','every request'],['jspDestroy()','once']]}],
['h','Life cycle phases'],['o',['**Translation:** JSP is converted into a servlet source file.','**Compilation:** the servlet is compiled into a class.','**Loading and instantiation.**','**jspInit():** called once for initialisation.','**_jspService():** handles every request.','**jspDestroy():** called once before removal.']],
['h','Scripting elements'],['t',[['Element','Syntax','Use'],['Declaration','<%! int count = 0; %>','Declare variables and methods'],['Scriptlet','<% count++; %>','Write Java code'],['Expression','<%= count %>','Print a value']]],
['c',`<%! int visits = 0; %>
<html><body>
  <% visits++; %>
  <p>This page was visited <%= visits %> times.</p>
</body></html>`],
['h','JSP vs Servlet'],['p','JSP is HTML-centric and easy for design; a servlet is Java-centric and better for control logic. JSP is recompiled automatically when changed.'],
['h','Conclusion'],['p','JSP simplifies dynamic page design while running as a servlet behind the scenes.']]},
{q:'Explain JSP directives, standard actions and implicit objects.',
h:'3 directives (table) → actions list → include directive vs action → 9 implicit objects (grid) → conclusion.',
a:[['h','Introduction'],['p','JSP provides **directives** (instructions to the container), **actions** (run-time tasks) and **implicit objects** (ready-made objects) to build pages easily.'],
['h','Directives'],['t',[['Directive','Syntax','Purpose'],['page','<%@ page import="java.util.*" errorPage="err.jsp" %>','Page settings: import, contentType, session, errorPage'],['include','<%@ include file="header.jsp" %>','Include a file at translation time'],['taglib','<%@ taglib uri="..." prefix="c" %>','Use tag libraries like JSTL']]],
['h','Standard actions'],['l',['**jsp:include:** includes a page at run time.','**jsp:forward:** forwards the request to another page.','**jsp:useBean, jsp:setProperty, jsp:getProperty:** work with JavaBeans.','**jsp:param:** passes parameters.']],
['t',[['Basis','include directive','jsp:include action'],['Time','Translation time','Run time'],['Content','Static, merged into page','Dynamic, called each request']]],
['h','Implicit objects'],['g',{t:'grid',cols:3,n:['page','request','out','config','application','pageContext','exception','response','session']}],
['p','request, response, out (JspWriter), session, application (ServletContext), config, pageContext, page, exception (only in error pages). **Trick: PROCAPERS.**'],
['h','Conclusion'],['p','Directives configure the page, actions perform run-time work, and implicit objects give direct access to request, session and output.']]}
],
[
{q:'Explain the MVC architecture in Java web applications with a suitable diagram.',
h:'MVC definition → cycle diagram → Model, View, Controller roles → request flow → restaurant example → advantages → conclusion.',
a:[['h','Introduction'],['p','**MVC (Model–View–Controller)** is a design pattern that divides an application into three parts so that data, presentation and control logic are separated (**separation of concerns**).'],
['g',{t:'cycle',n:[['Browser','request'],['Controller','Servlet'],['Model','JavaBean + DB'],['View','JSP']]}],
['h','Components'],['l',['**Model:** data and business logic (JavaBeans, DAO classes, database).','**View:** presentation to the user (JSP pages).','**Controller:** receives requests, calls the model and chooses the view (Servlet).']],
['h','Request flow (MVC 2)'],['o',['Browser sends a request to the controller servlet.','Servlet reads parameters and calls the model.','Model processes data and talks to the database.','Servlet stores the result as a request attribute.','Servlet forwards to a JSP view (RequestDispatcher).','JSP displays the response to the user.']],
['h','Example'],['p','In a restaurant, the customer (view) gives an order to the waiter (controller), who gets food from the kitchen (model).'],
['h','Advantages'],['l',['Separation of concerns','Easier maintenance and testing','Parallel development by different teams','Reusable components','Basis of frameworks like Spring MVC and JSF']],
['h','Conclusion'],['p','MVC keeps Java web applications organised, maintainable and scalable.']]},
{q:'What is session tracking? Explain its techniques with examples.',
h:'Stateless HTTP problem → hub diagram → 4 techniques (definition, code, merit, demerit) → comparison → conclusion.',
a:[['h','Introduction'],['p','HTTP is **stateless**: the server does not remember earlier requests. **Session tracking** is the way to maintain user state (like login or cart) across multiple requests.'],
['g',{t:'hub',c:'Session tracking',n:['Cookies','HttpSession','URL rewriting','Hidden form fields']}],
['h','Techniques'],['l',['**Cookies:** small name-value data stored in the browser and sent with every request. Simple, but users can disable them.','**HttpSession:** data stored on the server; only the session ID travels (usually in a cookie). Most used and secure.','**URL rewriting:** session ID added to the URL with response.encodeURL(); works without cookies but exposes the ID.','**Hidden form fields:** <input type="hidden"> carries data between forms; works only with form submission.']],
['c',`HttpSession session = req.getSession();
session.setAttribute("user", "Rahul");

Cookie c = new Cookie("sessionid", session.getId());
c.setMaxAge(60 * 60);
res.addCookie(c);

String user = (String) session.getAttribute("user");
session.invalidate();   // logout`],
['t',[['Technique','Stored at','Works without cookies'],['Cookies','Browser','No'],['HttpSession','Server','Yes, with URL rewriting'],['URL rewriting','URL','Yes'],['Hidden fields','HTML form','Yes']]],
['h','Conclusion'],['p','HttpSession with cookies is the standard approach; URL rewriting and hidden fields are fallbacks.']]}
],
[
{q:'Explain Inversion of Control and Dependency Injection in Spring. Also explain the Spring MVC request flow.',
h:'IoC/DI definition → with vs without DI diagram → types of DI + code → IoC containers → Spring MVC flow diagram + steps → conclusion.',
a:[['h','Introduction'],['p','**Spring** is a lightweight Java framework for enterprise applications. Its core idea is **Inversion of Control (IoC)**: the Spring container, not your code, creates and manages objects (beans). **Dependency Injection (DI)** is how IoC is done: required objects are supplied from outside.'],
['g',{t:'vs',c:[['Without DI','Car creates new Engine()','Tight coupling','Hard to test'],['With DI','Spring gives Engine to Car','Loose coupling','Easy to test and change']]}],
['h','Types of DI'],['l',['**Constructor injection:** dependencies passed through the constructor.','**Setter injection:** through setter methods.','**Field injection:** @Autowired on fields.']],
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
['o',['The request reaches the **DispatcherServlet** (front controller).','**HandlerMapping** finds the right controller.','The **controller** method (@GetMapping) processes it and returns model data and a view name.','**ViewResolver** maps the view name to a JSP.','The **view** renders the response.']],
['h','Conclusion'],['p','IoC/DI gives loosely coupled, testable code, and Spring MVC organises web requests cleanly.']]},
{q:'Explain Hibernate architecture and ORM. Differentiate HQL and SQL.',
h:'ORM definition → mapping diagram → Hibernate layers diagram → components → annotations code → advantages → HQL vs SQL table → conclusion.',
a:[['h','Introduction'],['p','**ORM (Object-Relational Mapping)** maps Java classes to database tables so developers work with objects instead of SQL. **Hibernate** is the most popular ORM framework for Java.'],
['g',{t:'vs',c:[['Java side','class Student','object','field'],['Database side','table student','row','column']]}],
['g',{t:'layers',n:['Java application',['Hibernate','Configuration, SessionFactory, Session, Transaction, Query'],['JDBC',''],['Database','']]}],
['h','Architecture components'],['l',['**Configuration:** reads hibernate.cfg.xml (DB URL, dialect, mappings).','**SessionFactory:** heavy, thread-safe; one per database.','**Session:** light; one per unit of work; save, update, delete, get.','**Transaction:** begin, commit, rollback.','**Query / Criteria:** run HQL or criteria queries.']],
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
['h','Advantages'],['p','Less boilerplate code, database independence (dialects), caching, lazy loading, automatic table creation.'],
['t',[['Basis','HQL','SQL'],['Works on','Classes and properties','Tables and columns'],['Nature','Object-oriented','Relational'],['Database dependency','Independent','Can be DB-specific'],['Example','from Student where marks > 50','SELECT * FROM student WHERE marks > 50']]],
['h','Conclusion'],['p','Hibernate removes most JDBC boilerplate and lets developers query objects with HQL.']]}
]
]};
