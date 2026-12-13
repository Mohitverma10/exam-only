(window.QUIZ=window.QUIZ||{}).java={
'1-1':[
['Which JDBC driver type is pure Java and talks directly to the database?',['Type 4 (thin driver)','Type 1 (JDBC-ODBC bridge)','Type 2 (native API)','Type 3 (network protocol)'],'Type 4 sabse popular.'],
['Which class picks the right driver and creates connections?',['DriverManager','ResultSet','HttpSession','Statement'],'DriverManager.getConnection().']],
'1-2':[
['Which method is used to run a SELECT query?',['executeQuery()','executeUpdate()','executeBatch()','commit()'],'SELECT → executeQuery → ResultSet.'],
['executeUpdate() returns:',['The number of rows affected','A ResultSet','A boolean','Nothing'],'int: kitni rows badlin.']],
'1-3':[
['Which statement type helps prevent SQL injection?',['PreparedStatement','Statement','A batch file','ResultSet'],'? placeholders me value bharo.'],
['CallableStatement is used to:',['Call stored procedures','Create HTML pages','Start a servlet','Open a session'],'{call procName(?, ?)}'],
['Reusing a pool of ready database connections is called:',['Connection pooling','Batch processing','Session tracking','URL rewriting'],'Library ki kitaab ki tarah lo aur wapas karo.']],
'2-1':[
['How many times is init() called in a servlet’s life?',['Once','For every request','Twice','Never'],'init aur destroy ek baar; service har request pe.'],
['Which method runs for every request and dispatches to doGet or doPost?',['service()','init()','destroy()','main()'],'service().']],
'2-2':[
['Parameters shared by all servlets of a web app are read from:',['ServletContext','ServletConfig','HttpSession','A cookie'],'Context = poori app.'],
['An init-param defined inside a servlet tag is read through:',['ServletConfig','ServletContext','ResultSet','DriverManager'],'Config = ek servlet ki settings.']],
'2-3':[
['Which HTTP method shows form data in the URL?',['GET','POST','DELETE','PUT'],'GET me ?name=value URL me.'],
['Which method reads a form field value in a servlet?',['request.getParameter()','response.getWriter()','session.invalidate()','Class.forName()'],'getParameter("name").']],
'3-1':[
['Before it runs the first time, a JSP page is translated into a:',['Servlet','Applet','Database table','Cookie'],'JSP → servlet → compile → run.'],
['Which method runs for every request to a JSP?',['_jspService()','jspInit()','jspDestroy()','main()'],'_jspService().']],
'3-2':[
['Which JSP element prints a value directly into the page?',['Expression <%= %>','Declaration <%! %>','Directive <%@ %>','Comment <%-- --%>'],'Expression = print.'],
['The include directive adds a file at:',['Translation time','Run time','Logout time','Never'],'Directive = translation time (static); jsp:include action = run time.']],
'3-3':[
['How many implicit objects does JSP provide?',['9','5','7','12'],'PROCAPERS = 9.'],
['${param.uname} is an example of:',['Expression Language (EL)','A scriptlet','A directive','A servlet'],'EL ka syntax ${...}.']],
'4-1':[
['In Java MVC (Model 2), the controller is usually a:',['Servlet','JSP','JavaBean','Database'],'Servlet = controller, JSP = view, bean = model.'],
['Keeping presentation, logic and data in separate parts is called:',['Separation of concerns','Polymorphism','Interlacing','Normalisation'],'MVC ka main idea.']],
'4-2':[
['HTTP is called stateless because:',['The server does not remember previous requests','It has no headers','It cannot send HTML','It uses only POST'],'Har request alag; isliye session tracking chahiye.'],
['Which session-tracking method works even when cookies are disabled?',['URL rewriting','Cookies','Browser cache','Local storage'],'Session ID URL me jud jaata hai.']],
'4-3':[
['In JSF, which servlet acts as the front controller?',['FacesServlet','DispatcherServlet','HttpServlet','GenericServlet'],'FacesServlet. (DispatcherServlet Spring ka hai.)'],
['Which is the last phase of the JSF request life cycle?',['Render response','Restore view','Process validations','Invoke application'],'6th phase = render response.']],
'5-1':[
['In Spring, letting the container create objects and supply their dependencies is:',['IoC and dependency injection','AOP','ORM','JDBC'],'IoC/DI.'],
['Which annotation is commonly used to inject a dependency?',['@Autowired','@Entity','@Table','@WebServlet'],'@Autowired.']],
'5-2':[
['In Spring MVC, which component receives every request first?',['DispatcherServlet','ViewResolver','HandlerMapping','Hibernate Session'],'Front controller.'],
['In AOP, the code that runs at a join point (for example, before a method) is called:',['Advice','Pointcut','Weaving','Bean'],'Advice = kya karna; pointcut = kahan.']],
'5-3':[
['In Hibernate, which object is heavy and created once per database?',['SessionFactory','Session','Transaction','Query'],'SessionFactory ek baar; Session har kaam ke liye.'],
['"from Student where marks > 50" is written in:',['HQL','Plain SQL only','JSP EL','DMQL'],'HQL class names use karta hai.']]
};
