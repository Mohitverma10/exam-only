(window.SUBJECTS=window.SUBJECTS||[]).push({
id:'java',code:'BCA 501',name:'Advance Java Programming',short:'Java',marks:'70 external + 30 internal · 4 credits',rank:7,
why:'Code likhna padta hai, isliye sabse tough.',
intro:'Darr mat: exam me poora project nahi, chhote programs aur theory aati hai. Har topic me ek diagram (life cycle, architecture) aur ek chhota code yaad karo. Life cycle wale diagrams (servlet, JSP) aur JDBC steps sabse zyada poochhe jaate hain.',
first:['JDBC architecture + 4 driver types (Unit 1)','JDBC connection steps + PreparedStatement (Unit 1)','Servlet life cycle (Unit 2)','JSP life cycle + implicit objects (Unit 3)','Session tracking: cookies, HttpSession (Unit 4)','Spring IoC/DI + Hibernate architecture (Unit 5)'],
units:[
{t:'Java Database Connectivity (JDBC)',topics:[
{t:'JDBC architecture aur 4 driver types',
s:'JDBC = Java program aur database ke beech translator. Tum Java me ek hi tarah ka code likhte ho; **driver** use MySQL ya Oracle ki bhasha me badal deta hai. 4 tarah ke drivers hain. Aaj sabse zyada **Type 4 (thin driver)** use hota hai: pure Java, seedha database se baat.',
g:[{t:'layers',n:['Java application',['JDBC API','java.sql: Connection, Statement, ResultSet'],['DriverManager','sahi driver chunta hai'],['JDBC driver','e.g. MySQL Connector/J'],['Database','MySQL, Oracle']]},{t:'tree',c:'JDBC driver types',n:[['Type 1','JDBC-ODBC bridge (old, removed in Java 8)'],['Type 2','Native-API, partly Java'],['Type 3','Network protocol, middleware'],['Type 4','Thin, pure Java: best']]}],
e:['**JDBC:** a Java API to connect and run SQL on relational databases.','**Components:** DriverManager, Driver, Connection, Statement / PreparedStatement / CallableStatement, ResultSet, SQLException.','**Two-tier architecture:** Java app talks to the database directly through the driver. **Three-tier:** Java app → middle tier (app server) → database.','**Type 1 (JDBC-ODBC bridge):** converts JDBC calls to ODBC; slow; removed in Java 8.','**Type 2 (Native-API):** uses the database’s native client library; partly Java.','**Type 3 (Network protocol):** talks to a middleware server that talks to the database; pure Java on the client.','**Type 4 (Thin driver):** pure Java, talks the database’s own protocol directly; fastest and most used.']},
{t:'Database se connect karna aur SQL chalana',
s:'Steps yaad karo: driver load karo, connection banao, statement banao, query chalao, result padho, connection band karo. SELECT ke liye **executeQuery** (ResultSet milta hai), INSERT/UPDATE/DELETE ke liye **executeUpdate** (kitni rows badlin, wo number milta hai).',
g:{t:'flow',n:[['Load driver','Class.forName'],['Get connection','DriverManager'],['Create statement',''],['Execute query','executeQuery / Update'],['Process ResultSet','rs.next()'],['Close','connection']]},
e:['**Step 1:** load the driver: Class.forName("com.mysql.cj.jdbc.Driver") (automatic in JDBC 4.0+).','**Step 2:** open a connection: DriverManager.getConnection(url, user, password).','**Step 3:** create a Statement or PreparedStatement.','**Step 4:** execute: executeQuery() for SELECT returns a ResultSet; executeUpdate() for INSERT, UPDATE, DELETE returns the row count; execute() for any SQL returns a boolean.','**Step 5:** process the ResultSet with rs.next() and getXxx() methods.','**Step 6:** close the ResultSet, Statement and Connection (or use try-with-resources).'],
code:`import java.sql.*;
public class JdbcDemo {
  public static void main(String[] args) throws Exception {
    String url = "jdbc:mysql://localhost:3306/college";
    try (Connection con = DriverManager.getConnection(url, "root", "password");
         Statement st = con.createStatement();
         ResultSet rs = st.executeQuery("SELECT id, name FROM student")) {
      while (rs.next()) {
        System.out.println(rs.getInt("id") + " " + rs.getString("name"));
      }
    }
  }
}`},
{t:'PreparedStatement, CallableStatement, batch aur connection pooling',
s:'**Statement** = har baar naya SQL string (slow, aur SQL injection ka khatra). **PreparedStatement** = SQL ek baar compile, "?" ki jagah value bharo: fast aur safe. **CallableStatement** = database ke andar likhe stored procedure ko call karna. **Batch** = kai queries ek saath bhejna, network ke chakkar kam. **Connection pooling** = connections pehle se bana ke pool me rakho, library ki kitaab ki tarah lo aur wapas karo; har baar naya connection banana mehenga hai.',
g:{t:'vs',c:[['Statement','Static SQL','Compiled every time','SQL injection risk'],['PreparedStatement','SQL with ? params','Pre-compiled, faster','Safe from injection'],['CallableStatement','Stored procedures','{call proc(?, ?)}','IN and OUT params']]},
e:['**Statement:** for simple, static SQL.','**PreparedStatement:** pre-compiled SQL with ? placeholders set by setInt(), setString(); faster for repeated queries and prevents SQL injection.','**CallableStatement:** calls stored procedures: con.prepareCall("{call getMarks(?, ?)}"); supports IN, OUT and INOUT parameters.','**Batch processing:** addBatch() several statements, then executeBatch() once; fewer network round trips.','**Connection pooling:** a pool of ready connections is reused (DataSource, HikariCP, Tomcat pool); improves performance and scalability.'],
code:`String sql = "INSERT INTO student(id, name) VALUES (?, ?)";
try (PreparedStatement ps = con.prepareStatement(sql)) {
  ps.setInt(1, 101); ps.setString(2, "Rahul"); ps.addBatch();
  ps.setInt(1, 102); ps.setString(2, "Priya"); ps.addBatch();
  int[] counts = ps.executeBatch();
}`}
]},
{t:'Java Servlets',topics:[
{t:'Servlet kya hai aur life cycle',
s:'**Servlet** = server pe chalne wala Java program jo browser ki request leta hai aur response (HTML) bhejta hai. Isse **container** (jaise Tomcat) chalata hai. Life cycle: class load hoti hai, object banta hai, **init()** ek baar chalta hai, har request pe **service()** chalta hai (jo doGet ya doPost bulata hai), aur server band hone pe **destroy()** ek baar.',
g:{t:'flow',n:[['Load and instantiate','container'],['init()','sirf ek baar'],['service()','har request: doGet / doPost'],['destroy()','sirf ek baar']]},
e:['**Servlet:** a Java class that runs inside a web container and handles HTTP requests and responses.','**Life cycle:** loading and instantiation, init(ServletConfig) once, service(request, response) for every request (dispatches to doGet/doPost), destroy() once before removal.','**Servlet container:** manages life cycle, multithreading (one thread per request), request/response objects, security, session management, JSP support (e.g., Apache Tomcat).','**Advantages over CGI:** a thread per request instead of a process, faster, portable, secure, platform-independent.'],
code:`import java.io.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
public class HelloServlet extends HttpServlet {
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    res.setContentType("text/html");
    PrintWriter out = res.getWriter();
    out.println("<h1>Hello from Servlet</h1>");
  }
}`},
{t:'ServletConfig vs ServletContext, init aur context parameters',
s:'**ServletConfig** = ek servlet ki apni private settings (web.xml me us servlet ke andar init-param). **ServletContext** = poori web app ki common settings (context-param), jo saare servlets share karte hain. Jaise: ek student ki personal diary vs poori class ka notice board.',
g:{t:'vs',c:[['ServletConfig','One per servlet','init-param in web.xml','getServletConfig().getInitParameter()'],['ServletContext','One per web app','context-param in web.xml','getServletContext().getInitParameter()']]},
e:['**ServletConfig:** created by the container for each servlet; holds that servlet’s init parameters; read with getInitParameter(name).','**ServletContext:** one per web application; shared by all servlets; holds context parameters and application-wide attributes; also used for logging and resources.','**Init parameters** are defined inside the servlet tag; **context parameters** are defined at the web-app level.'],
code:`<web-app>
  <context-param>
    <param-name>college</param-name>
    <param-value>ABC University</param-value>
  </context-param>
  <servlet>
    <servlet-name>counter</servlet-name>
    <servlet-class>CounterServlet</servlet-class>
    <init-param>
      <param-name>start</param-name>
      <param-value>0</param-value>
    </init-param>
  </servlet>
</web-app>`},
{t:'Form data, GET vs POST',
s:'HTML form submit hota hai to servlet **request.getParameter("name")** se value padhta hai. **GET** me data URL me dikhta hai (?name=Rahul): chhota data, bookmark ho sakta hai, password ke liye galat. **POST** me data request body me jaata hai: bada data, URL me nahi dikhta.',
g:[{t:'flow',n:[['HTML form','submit'],['HTTP request','GET or POST'],['Container','Tomcat'],['Servlet','doGet / doPost'],['Response','HTML to browser']]},{t:'vs',c:[['GET','Data in URL','Limited length','Can be bookmarked, cached','For fetching data'],['POST','Data in request body','No size limit','Not bookmarked','For sending, forms, login']]}],
e:['**Handling form data:** request.getParameter("field") for one value, getParameterValues() for checkboxes, getParameterNames() for all.','**GET:** parameters in the URL query string; limited size; idempotent; used for retrieval.','**POST:** parameters in the request body; larger data; more secure for sensitive data; used for submission.'],
code:`<!-- form.html -->
<form action="register" method="post">
  Name: <input type="text" name="uname">
  <input type="submit" value="Register">
</form>

// RegisterServlet.java
protected void doPost(HttpServletRequest req, HttpServletResponse res)
    throws IOException {
  String name = req.getParameter("uname");
  res.getWriter().println("Welcome " + name);
}`}
]},
{t:'Java Server Pages (JSP)',topics:[
{t:'JSP kya hai aur JSP life cycle',
s:'Servlet me Java ke andar HTML likhna padta hai (out.println), jo bahut bekaar lagta hai. **JSP** me ulta: HTML ke andar thoda Java. Design karna aasan. Pehli request pe JSP file servlet me translate hoti hai, compile hoti hai, phir servlet ki tarah chalti hai.',
g:{t:'flow',n:[['hello.jsp',''],['Translation','→ hello_jsp.java'],['Compilation','→ .class'],['Load + instantiate',''],['jspInit()','once'],['_jspService()','every request'],['jspDestroy()','once']]},
e:['**JSP:** a server-side technology that embeds Java in HTML to create dynamic pages; internally converted to a servlet.','**Life cycle:** translation, compilation, loading, instantiation, jspInit(), _jspService() per request, jspDestroy().','**JSP vs Servlet:** JSP is HTML-centric and easier for presentation; servlet is Java-centric and better for control logic; JSP is auto-recompiled when changed.']},
{t:'Scripting elements, directives aur actions',
s:'JSP me 3 scripting elements: **Declaration** <%! %> (variable ya method banana), **Scriptlet** <% %> (Java code), **Expression** <%= %> (value print karna). **Directives** <%@ %> JSP ko instruction dete hain: page, include, taglib. **Actions** <jsp:...> run time pe kaam karte hain: include, forward, useBean.',
g:{t:'tree',c:'JSP elements',n:[['Scripting','declaration, scriptlet, expression'],['Directives','page, include, taglib'],['Actions','include, forward, useBean, param'],['Comments','<%-- --%>']]},
e:['**Declaration:** <%! int count = 0; %> declares fields and methods.','**Scriptlet:** <% count++; %> runs Java code inside _jspService().','**Expression:** <%= count %> prints a value.','**Page directive:** <%@ page import="java.util.*" contentType="text/html" errorPage="error.jsp" session="true" %>.','**Include directive:** <%@ include file="header.jsp" %> includes at translation time (static).','**Taglib directive:** <%@ taglib uri="..." prefix="c" %> for tag libraries.','**Standard actions:** jsp:include (run-time include), jsp:forward, jsp:useBean, jsp:setProperty, jsp:getProperty, jsp:param.'],
code:`<%@ page contentType="text/html" %>
<%! int visits = 0; %>
<html><body>
  <% visits++; %>
  <h2>Welcome!</h2>
  <p>This page was visited <%= visits %> times.</p>
  <jsp:include page="footer.jsp" />
</body></html>`},
{t:'Implicit objects, tag libraries aur Expression Language',
s:'JSP me 9 objects bina banaye milte hain: request, response, out, session, application, config, pageContext, page, exception. **JSTL** = ready-made tags (c:forEach, c:if) taaki Java code kam likhna pade. **Custom tags** = apne khud ke tags (tag handler class + TLD file). **EL** = ${user.name} jaisa chhota syntax data dikhane ke liye.',
g:{t:'grid',cols:3,n:['page','request','out','config','application','pageContext','exception','response','session'],cap:'9 implicit objects.'},
e:['**Implicit objects:** request (HttpServletRequest), response, out (JspWriter), session (HttpSession), application (ServletContext), config (ServletConfig), pageContext, page (this), exception (only in error pages).','**JSTL (standard tag library):** core tags c:out, c:if, c:forEach, c:choose, c:set; also formatting, SQL and XML tags.','**Custom tags:** create a tag handler class (extends SimpleTagSupport), describe it in a TLD file, use it with taglib.','**Expression Language (EL):** ${expression} to read beans, attributes and parameters, e.g., ${param.uname}, ${sessionScope.user}.'],
code:`<%@ taglib uri="jakarta.tags.core" prefix="c" %>
<c:if test="\${not empty param.uname}">
  Hello, \${param.uname}!
</c:if>
<c:forEach var="s" items="\${students}">
  <p>\${s.name}</p>
</c:forEach>`,
k:'9 objects ka shortcut: PROCAPERS = Page, Request, Out, Config, Application, PageContext, Exception, Response, Session.'}
]},
{t:'MVC, session aur JSF',topics:[
{t:'MVC design pattern',
s:'Restaurant socho: tum (**View** dekhne wale) waiter (**Controller**) ko order dete ho, waiter kitchen (**Model**) se khana laata hai aur tumhe deta hai. Java web app me: **Model** = JavaBean ya DAO (data + logic), **View** = JSP (dikhana), **Controller** = Servlet (request lena, decide karna). Har cheez ka alag kaam = **separation of concerns**: design badlo to logic nahi chhedna padta.',
g:{t:'cycle',n:[['Browser','request'],['Controller','Servlet'],['Model','JavaBean + DB'],['View','JSP response']]},
e:['**MVC:** splits an application into Model (data and business logic), View (presentation), Controller (handles requests and chooses model and view).','**In Java web apps:** Servlet as controller, JavaBean/DAO as model, JSP as view (MVC 2 architecture).','**Flow:** request → servlet → model processes data → servlet stores result as an attribute → forwards to JSP → JSP shows the response.','**Advantages:** separation of concerns, easier maintenance and testing, parallel development, reusable components.']},
{t:'Session tracking: HttpSession aur cookies',
s:'HTTP **stateless** hai: har request ke baad server bhool jaata hai tum kaun ho. Yaad rakhne ke 4 tareeke: **Cookies** (browser me chhota data), **HttpSession** (data server pe, sirf session ID cookie me), **URL rewriting** (URL me ;jsessionid= jodna, jab cookies band ho), **Hidden form fields** (form me chhupa input).',
g:{t:'hub',c:'Session tracking',n:[['Cookies','browser me data'],['HttpSession','server pe data'],['URL rewriting','ID URL me'],['Hidden fields','form me chhupa']]},
e:['**Cookies:** small name-value data stored by the browser and sent with each request; can be disabled by the user.','**HttpSession:** request.getSession() creates or gets a session; setAttribute/getAttribute store data on the server; session ID kept in a cookie; invalidate() ends it.','**URL rewriting:** response.encodeURL() appends the session ID to URLs; works without cookies.','**Hidden form fields:** <input type="hidden"> carries data between forms; only works with form submissions.'],
code:`HttpSession session = req.getSession();
session.setAttribute("user", "Rahul");

Cookie c = new Cookie("sessionid", session.getId());
c.setMaxAge(60 * 60);           // 1 hour
res.addCookie(c);

for (Cookie ck : req.getCookies()) {
  res.getWriter().println(ck.getName() + " = " + ck.getValue());
}`},
{t:'JSF: architecture, managed beans aur navigation',
s:'**JSF** = Java ka component-based UI framework. Ready-made UI components (h:inputText, h:commandButton) hote hain jo seedha **managed bean** (Java class) se jude hote hain. **FacesServlet** controller ka kaam karta hai. Button dabaao, bean ka method chale, aur wo jo string return kare, us naam ke page pe chale jao (**navigation**).',
g:{t:'flow',n:['Restore view','Apply request values','Process validations','Update model values','Invoke application','Render response'],cap:'JSF request life cycle ke 6 phases.'},
e:['**JSF architecture:** FacesServlet (front controller), UI component tree, Facelets (XHTML) views, managed beans, converters and validators, navigation, Expression Language #{...}.','**Managed beans:** Java classes (@Named with CDI, or @ManagedBean) whose properties and methods are bound to UI components, e.g., #{userBean.name}.','**Navigation:** implicit (an action returns "success" and goes to success.xhtml) or rule-based in faces-config.xml.','**Life cycle phases:** restore view, apply request values, process validations, update model values, invoke application, render response.']}
]},
{t:'Spring Framework aur Hibernate',topics:[
{t:'Spring: IoC aur Dependency Injection',
s:'Normally ek class khud apne objects banati hai: Car andar "new Engine()" likhti hai. **IoC (Inversion of Control)** me control ulta: Spring container objects banata hai aur jo cheez chahiye wo bahar se de deta hai (**Dependency Injection**). Jaise hotel me khana khud nahi banate, order karo aur aa jaata hai. Fayda: classes ek doosre se kam bandhi (loose coupling), testing aasan.',
g:{t:'vs',c:[['Bina DI','Car khud new Engine() banati hai','Tight coupling','Engine badalna mushkil'],['DI ke saath','Spring Engine bana ke Car ko deta hai','Loose coupling','Engine badlo, Car same']]},
e:['**IoC:** the framework, not your code, creates and manages objects (beans).','**Dependency Injection:** dependencies are supplied from outside: constructor injection, setter injection, field injection (@Autowired).','**IoC containers:** BeanFactory (basic) and ApplicationContext (advanced, most used).','**Configuration:** XML, annotations (@Component, @Autowired), or Java config (@Configuration, @Bean).','**Benefits:** loose coupling, easier testing, reusable and maintainable code.'],
code:`@Component
class Engine {
  void start() { System.out.println("Engine started"); }
}

@Component
class Car {
  private final Engine engine;
  @Autowired                     // constructor injection
  Car(Engine engine) { this.engine = engine; }
  void drive() { engine.start(); }
}`},
{t:'Spring AOP aur Spring MVC',
s:'**AOP**: logging, security, transaction jaise kaam har method me repeat hote hain (cross-cutting concerns). AOP inhe ek alag **aspect** me likhta hai aur Spring unhe automatically sahi jagah jod deta hai. **Spring MVC**: har request pehle **DispatcherServlet** pe aati hai, wo sahi controller dhoondhta hai, controller data deta hai, aur ViewResolver sahi JSP dikhata hai.',
g:{t:'flow',n:[['Request',''],['DispatcherServlet','front controller'],['HandlerMapping','kaunsa controller?'],['Controller','@Controller method'],['ViewResolver','kaunsa view?'],['View (JSP)','response']]},
e:['**AOP terms:** aspect (module of cross-cutting code), join point (method execution), advice (before, after, after-returning, after-throwing, around), pointcut (which join points), target object, weaving.','**Spring MVC flow:** DispatcherServlet receives the request, HandlerMapping finds the controller, controller returns model and view name, ViewResolver finds the view, view renders the response.','**Configuring Spring MVC:** register DispatcherServlet (web.xml or Spring Boot), enable component scanning, define a ViewResolver (prefix /WEB-INF/views/, suffix .jsp).','**Handling web requests:** @Controller, @RequestMapping / @GetMapping / @PostMapping, @RequestParam, @PathVariable, @ModelAttribute, Model.'],
code:`@Controller
public class HelloController {
  @GetMapping("/hello")
  public String hello(@RequestParam String name, Model model) {
    model.addAttribute("msg", "Hello " + name);
    return "hello";   // -> /WEB-INF/views/hello.jsp
  }
}`},
{t:'Hibernate, ORM aur HQL',
s:'**ORM** = Java class aur database table ki mapping. Student class = student table, ek object = ek row, ek field = ek column. **Hibernate** khud SQL likh deta hai: session.persist(student) bolo aur row insert. **HQL** SQL jaisa hai par table ki jagah class ka naam: "from Student where marks > 50".',
g:[{t:'layers',n:['Java application',['Hibernate','Configuration, SessionFactory, Session, Transaction, Query'],['JDBC',''],['Database','']]},{t:'vs',c:[['Java side','class Student','object','field name'],['Database side','table student','row','column name']],cap:'ORM mapping: class ↔ table, object ↔ row, field ↔ column.'}],
e:['**ORM:** maps Java objects to relational tables so developers work with objects instead of SQL.','**Hibernate architecture:** Configuration (reads hibernate.cfg.xml), SessionFactory (heavy, one per DB), Session (light, one per unit of work), Transaction, Query/Criteria, and JDBC underneath.','**Mapping:** annotations (@Entity, @Table, @Id, @GeneratedValue, @Column) or hbm.xml files; associations one-to-one, one-to-many, many-to-many.','**HQL:** object-oriented query language using class and property names; database-independent. Example: from Student s where s.marks > 50.','**Advantages:** less boilerplate code, database independence (dialects), caching (first and second level), lazy loading, automatic table creation.'],
code:`@Entity
@Table(name = "student")
public class Student {
  @Id @GeneratedValue
  private int id;
  private String name;
  // getters and setters
}

Session session = factory.openSession();
Transaction tx = session.beginTransaction();
session.persist(new Student());
List<Student> list = session.createQuery("from Student", Student.class).list();
tx.commit();
session.close();`}
]}
]});
