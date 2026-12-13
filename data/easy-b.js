/* Simple-English exam points for Next Gen AI, Deep Learning and Java. "; " separated items show as bullets. */
(function(E){Object.assign(E,{
'ngai-1-1':[
'**History of AI:** Turing test (1950); the name "AI" at Dartmouth (1956, John McCarthy); expert systems (1970s–80s); AI winters (slow periods); Deep Blue beat Kasparov (1997); deep learning and AlexNet (2012); AlphaGo (2016); Transformer (2017); ChatGPT and generative AI (2022 onwards).',
'**Symbolic AI:** knowledge is written as rules and logic (expert systems). Easy to explain but not flexible.',
'**Statistical AI:** learns probabilities from data (Naive Bayes, HMM). Needs humans to choose the features.',
'**Connectionist AI:** neural networks that learn from data. The base of deep learning. Very powerful but hard to explain (black box).'],
'ngai-1-2':[
'**Types of ML:** supervised (learns from labelled data: classification, regression); unsupervised (finds groups without labels: clustering); reinforcement (learns from rewards).',
'**ML steps:** collect data; clean it; train the model; test it; deploy it; keep watching it.',
'**Deep learning architecture:** input layer; many hidden layers; output layer; weights, biases and activation functions; trained by backpropagation.',
'**Common models:** CNN for images; RNN and LSTM for sequences; Transformers for language and more.'],
'ngai-1-3':[
'**Features of foundation models:** very big (billions of parameters); one model for many tasks (transfer learning); new abilities appear at large size (emergent abilities); can handle text, images and audio (multimodal).',
'**LLM:** a foundation model for language that predicts the next word (token). Examples: GPT-4, LLaMA, Gemini, Claude.',
'**Key terms:** token (a piece of a word); parameters (numbers the model learns); context window (how much text it can read at once); temperature (how random the answer is).',
'**Training stages:** pre-training on huge text; supervised fine-tuning; RLHF (learning from human feedback).',
'**Limitations:** hallucination (makes up facts); bias; high cost and energy; old knowledge (cut-off date); privacy risks.'],
'ngai-1-4':[
'**Techniques:** zero-shot (ask directly); few-shot (give 2–3 examples first); chain-of-thought (ask it to think step by step); role prompting ("you are a teacher"); give the output format (table, points, word limit).',
'**Parts of a good prompt:** role; task; context (background); examples; output format; limits (constraints).',
'**AI-assisted development:** tools like GitHub Copilot and Claude help write, explain, test and fix code. The developer must still check the code.'],
'ngai-1-5':[
'**PyTorch:** made by Meta. Easy to change while running (dynamic graphs). Popular in research.',
'**TensorFlow:** made by Google. Has the easy Keras API and good tools to deploy (TF Lite, TF Serving).',
'**Hugging Face:** a website with thousands of ready-made models, plus the transformers and datasets libraries.',
'**GPU:** thousands of small cores that do maths in parallel (NVIDIA CUDA).',
'**TPU:** Google’s special chip for AI maths (tensors).',
'**Cloud AI:** rent GPUs and TPUs and use ready ML platforms: AWS SageMaker, Google Vertex AI, Azure ML.'],
'ngai-2-1':[
'**Self-attention:** each word looks at all the other words to understand its meaning. Formula: Attention(Q, K, V) = softmax(QKᵀ / √d) V.',
'**Multi-head attention:** many attention heads learn different relationships at the same time.',
'**Positional encoding:** adds information about word order.',
'**Structure:** encoder and decoder blocks with attention, feed-forward layers, residual connections and layer normalisation.',
'**Types:** encoder-only (BERT); decoder-only (GPT); encoder-decoder (T5).',
'**Advantages:** trains in parallel (fast); understands long context; works well at very big sizes.'],
'ngai-2-2':[
'**GPT:** OpenAI’s decoder-only models, used in ChatGPT.',
'**LLaMA:** Meta’s open-weight models that anyone can download and fine-tune.',
'**Gemini:** Google DeepMind’s models that understand text, images and audio together (multimodal).',
'**Claude:** Anthropic’s models, with a focus on safety (Constitutional AI) and long documents.',
'**Evaluation (checking quality):** perplexity; BLEU (translation); ROUGE (summaries); benchmark accuracy (MMLU); human evaluation; safety and bias tests; hallucination rate.'],
'ngai-2-3':[
'**How RAG works:** a retriever searches documents, and a generator (LLM) writes the answer from them.',
'**Indexing:** break documents into chunks; make embeddings (lists of numbers); store them in a vector database (FAISS, Pinecone, Chroma).',
'**At question time:** turn the question into an embedding; find the closest chunks; add them to the prompt; the LLM writes the answer.',
'**Advantages:** uses new and private information; fewer made-up answers; can show sources; no retraining needed.',
'**RAG vs fine-tuning:** RAG adds knowledge at question time. Fine-tuning changes how the model behaves or writes.'],
'ngai-2-4':[
'**Multimodal AI:** models that understand and create many data types: text, images, audio, video (GPT-4o, Gemini).',
'**Uses:** describing images; answering questions about pictures; voice assistants; understanding videos.',
'**AI agent:** a system built on an LLM that plans, uses tools and acts on its own to reach a goal.',
'**Parts of an agent:** LLM (the brain); planning; memory (short and long term); tools and APIs; feedback loop.',
'**Autonomous systems:** work with little human help, so they need safety limits and human checks.'],
'ngai-2-5':[
'**Forward process:** add noise to an image step by step until it becomes pure noise.',
'**Reverse process:** a neural network (U-Net) removes the noise step by step to make a new image.',
'**Text conditioning:** a text model (CLIP) guides the image to match the prompt. Latent diffusion works in a smaller, compressed space to be faster.',
'**Examples:** Stable Diffusion; DALL·E; Midjourney; Imagen; also music and video generation (Sora, Veo).'],
'ngai-2-6':[
'**Full fine-tuning:** changes all the weights. Needs a lot of computing and storage.',
'**PEFT (parameter-efficient fine-tuning):** trains only a small number of parameters. Methods: adapters; prefix tuning; LoRA.',
'**LoRA:** keeps the original weights frozen and adds two small matrices (A and B) that are trained: W + BA. Cheap and fast, and the small adapter files can be swapped.',
'**QLoRA:** LoRA on a 4-bit compressed model, to save even more memory.'],
'ngai-3-1':[
'**Parts:** agent (the learner); environment (the world); state (the current situation); action; reward (+ or − feedback); policy (the rule for choosing actions); value function (expected future reward).',
'**MDP (Markov Decision Process):** states, actions, transition chances, rewards and a discount factor γ.',
'**Exploration vs exploitation:** try something new, or use the best known action (ε-greedy).',
'**Q-learning:** Q(s,a) ← Q(s,a) + α[r + γ max Q(s′,a′) − Q(s,a)].',
'**Examples:** AlphaGo; games; robots; self-driving cars; recommendations; RLHF for chatbots.'],
'ngai-3-2':[
'**Multi-agent system (MAS):** many AI agents that talk, cooperate or compete to solve a problem.',
'**Features:** each agent works on its own (autonomy); each sees only part of the problem; there is no single boss (decentralised); agents communicate and coordinate.',
'**Agentic AI architecture:** perception (take input); reasoning and planning (LLM); memory; tools and actions; feedback and self-checking loop.',
'**Uses:** software teams of agents; simulations; traffic control; supply chains; game AI.'],
'ngai-3-3':[
'**AI in robotics:** seeing (perception); planning movement; picking and handling objects; learning by watching (demonstration).',
'**Autonomous vehicles:** sensing; perception; localisation and mapping; path planning; control. SAE levels go from 0 (no automation) to 5 (fully self-driving).',
'**Digital twin:** a virtual copy of a real machine, process or city that stays updated with live sensor data.',
'**Uses of digital twins:** predict machine failure in factories; plan smart cities; patient models in healthcare; test designs safely.'],
'ngai-3-4':[
'**Edge AI benefits:** very fast (low latency); private (data stays on the device); works offline; saves internet data and cost.',
'**TinyML:** machine learning on tiny low-power chips (microcontrollers). Tools: TensorFlow Lite for Microcontrollers; Edge Impulse.',
'**Making models small:** quantization (use smaller numbers); pruning (remove extra parts); knowledge distillation (a small model learns from a big one).',
'**AI for IoT and smart cities:** smart traffic lights; parking; waste management; energy grids; CCTV; air-quality checks.'],
'ngai-3-5':[
'**Federated learning steps:** the server sends the model; each device trains on its own data; devices send only the updates; the server averages them (FedAvg); repeat.',
'**Benefits:** privacy; less data transfer; uses data that stays on devices.',
'**Challenges:** different data on each device; communication cost; devices going offline; poisoned updates.',
'**Example:** Google’s Gboard keyboard learns next-word suggestions without reading your messages.',
'**Cyber-physical system (CPS):** computers, networks and physical machines working closely together. Examples: smart grid; medical devices; self-driving cars; factory control.'],
'ngai-4-1':[
'**Why XAI is needed:** builds trust; helps find errors; checks fairness; required by law (right to explanation); safety in health and finance.',
'**SHAP:** uses Shapley values from game theory to show how much each input feature pushed the prediction up or down.',
'**LIME:** explains one prediction by making small changes to the input and fitting a simple model around it.',
'**Other methods:** feature importance; saliency maps and Grad-CAM for images; simple models that explain themselves (decision trees, linear models).'],
'ngai-4-2':[
'**Responsible AI principles:** fairness; transparency; accountability; privacy; safety and reliability; inclusiveness; human control (oversight).',
'**Types of bias:** historical bias; sampling bias; measurement bias; algorithm bias; confirmation bias.',
'**Finding bias:** fairness measures (demographic parity, equal opportunity); audits; testing results for different groups.',
'**Reducing bias:** fix the data before training (pre-processing); add fairness rules during training (in-processing); adjust the results after (post-processing); diverse teams.',
'**Example:** Amazon’s test hiring tool gave lower scores to women’s résumés and was stopped (2018).'],
'ngai-4-3':[
'**Privacy-preserving methods:** differential privacy (add noise); federated learning; homomorphic encryption (compute on encrypted data); secure multi-party computation; anonymisation.',
'**AI security threats:** adversarial examples (inputs that fool the model); data poisoning (bad training data); model stealing; model inversion and membership inference (finding private training data); prompt injection and jailbreaks.',
'**Adversarial machine learning:** studies attacks that fool models with specially made inputs, and how to defend against them.',
'**Defences:** adversarial training; checking inputs; robust models; access control; rate limits; monitoring.'],
'ngai-4-4':[
'**AI governance:** laws, policies and processes that keep AI safe, fair and accountable.',
'**Laws and frameworks:** EU AI Act (risk-based); OECD AI Principles; UNESCO AI Ethics; ISO/IEC 42001; India: DPDP Act 2023, IndiaAI Mission, NITI Aayog Responsible AI principles.',
'**Green AI:** measure energy use and carbon; use smaller, efficient models (distillation, quantization); use data centres with renewable energy; reuse trained models.'],
'ngai-5-1':[
'**Healthcare:** finding diseases in X-rays and scans; drug discovery (AlphaFold finds protein shapes); patient monitoring; health chatbots.',
'**Finance:** catching fraud; credit scores; automatic trading; chatbots.',
'**Manufacturing:** predicting machine failure (predictive maintenance); checking quality with cameras; robots; supply-chain planning.',
'**Cybersecurity:** finding unusual activity and attacks; catching phishing and malware; automatic response.',
'**Space and defence:** studying satellite images; self-flying drones; surveillance; mission planning.',
'**Humanoid robots in healthcare:** patient care; help for the elderly; rehabilitation.'],
'ngai-5-2':[
'**Quantum AI:** uses quantum computers (qubits, superposition, entanglement) to speed up some AI tasks like optimisation. Still at an early stage.',
'**Neuromorphic computing:** chips that work like the brain, using spiking neural networks. They use very little energy (Intel Loihi, IBM TrueNorth).',
'**Human-AI collaboration:** AI helps people work better (copilots, decision support), while humans keep the final decision (human-in-the-loop).'],
'ngai-5-3':[
'**AGI:** AI that can learn and do any thinking task like a human. It does not exist yet.',
'**Challenges:** safety and alignment (doing what humans want); reasoning; huge computing cost; ethics and control.',
'**Research trends:** AI agents; multimodal models; small efficient models; AI on devices; AI for science; open-weight models; AI safety and laws.',
'**Capstone research project steps:** choose a problem; read past research (literature review); collect data; build a model; test it; write the report and present it.'],
'dl-1-1':[
'**Neuron formula:** y = f(Σ wᵢxᵢ + b). Here w = weights, b = bias, f = activation function.',
'**Perceptron (Rosenblatt, 1958):** a single neuron with a step function. It gives a yes/no (0 or 1) answer.',
'**Learning rule:** wᵢ = wᵢ + η (t − y) xᵢ. Here t = correct answer, y = output, η = learning rate.',
'**Limitation:** works only when the data can be separated by a straight line (linearly separable). It cannot solve XOR, so a hidden layer (multi-layer perceptron) is needed.',
'**Example:** an AND gate with w1 = w2 = 1 and b = −1.5 gives output 1 only when both inputs are 1.'],
'dl-1-2':[
'**Layers:** input layer; one or more hidden layers; output layer. Each connection has a weight.',
'**Problem with linear neurons:** many linear layers together still act like one linear layer, so the network cannot learn curves.',
'**Solution:** use non-linear activation functions in the hidden layers.',
'**Universal approximation:** a network with one hidden layer and enough neurons can learn almost any function.'],
'dl-1-3':[
'**Sigmoid:** σ(x) = 1 / (1 + e⁻ˣ); range 0 to 1; used for yes/no output. Problem: vanishing gradient.',
'**Tanh:** range −1 to 1; centred at zero. Problem: still flattens at large values.',
'**ReLU:** f(x) = max(0, x); fast and reduces the vanishing gradient. Problem: "dying ReLU" (Leaky ReLU fixes it).',
'**Softmax:** softmax(zᵢ) = eᶻⁱ / Σ eᶻʲ; turns output scores into probabilities that add up to 1; used when there are many classes.'],
'dl-1-4':[
'**Loss function:** measures the error. Examples: mean squared error (MSE); cross-entropy.',
'**Gradient descent:** w_new = w_old − η · ∂E/∂w. Move the weights opposite to the gradient to reduce the error.',
'**Delta rule (Widrow-Hoff):** Δwᵢ = η (t − y) xᵢ for a linear neuron.',
'**Learning rate η:** too high = jumps around or fails; too low = very slow. It is often reduced slowly during training.'],
'dl-2-1':[
'**Steps:** forward pass (get the output); find the error; find the delta of the output layer; send the deltas backwards to the hidden layers; update the weights; repeat for many epochs.',
'**Output layer (sigmoid):** δ = (y − t) · y(1 − y).',
'**Hidden layer:** δⱼ = yⱼ(1 − yⱼ) · Σₖ wⱼₖ δₖ.',
'**Weight update:** Δw = −η · δ · input.'],
'dl-2-2':[
'**Batch gradient descent:** uses all the data for one update. Stable but slow, and needs a lot of memory.',
'**Stochastic gradient descent (SGD):** uses one example for one update. Fast but noisy.',
'**Mini-batch gradient descent:** uses small groups (32–256 examples). Balanced, and used the most.',
'**Training, validation and test sets:** the training set teaches the model; the validation set is used to tune settings and catch overfitting; the test set gives the final score.',
'**Overfitting:** the model memorises the training data and fails on new data. **Underfitting:** the model is too simple to learn the pattern.'],
'dl-2-3':[
'**Ways to stop overfitting:** more data; data augmentation (flip or rotate images); dropout; L1/L2 regularisation (weight decay); early stopping; a simpler model; batch normalisation.',
'**Dropout:** randomly switches off some neurons in each training step, so the network does not depend on just a few neurons.',
'**TensorFlow steps:** import TensorFlow; load and scale the data; build the model (keras.Sequential); compile (optimizer, loss, metrics); fit (train); evaluate; predict.'],
'dl-3-1':[
'**Local minimum:** a low point, but not the lowest one (the global minimum). Training can get stuck there.',
'**Model identifiability:** swapping hidden neurons gives the same network, so there are many equal minima. This is not a problem.',
'**Spurious local minima:** bad minima with high error. They are rare in big deep networks.',
'**Flat regions and saddle points:** the slope is almost zero, so training becomes very slow. In big networks this is the real problem.',
'**Fixes:** momentum; adaptive learning rate; good weight initialisation; batch normalisation.'],
'dl-3-2':[
'**Momentum:** v = γv + η∇E; w = w − v (γ ≈ 0.9). It speeds up in the right direction and reduces zig-zag.',
'**AdaGrad:** G = G + g²; w = w − η g / √(G + ε). Good for sparse data, but the learning rate keeps getting smaller.',
'**RMSProp:** uses a moving average of squared gradients: E[g²] = ρE[g²] + (1 − ρ)g². So the learning rate does not die.',
'**Adam:** keeps a moving average of the gradients (like momentum) and of the squared gradients (like RMSProp), with bias correction. Default values: β₁ = 0.9, β₂ = 0.999, η = 0.001.'],
'dl-4-1':[
'**Layers:** convolution (filters find features); ReLU (adds non-linearity); pooling (makes the image smaller); fully connected layer; softmax output.',
'**Output size formula:** (W − F + 2P) / S + 1. W = input size, F = filter size, P = padding, S = stride. Example: (32 − 5 + 0)/1 + 1 = 28.',
'**Key ideas:** each neuron sees only a small area (local connectivity); the same filter is used everywhere (parameter sharing); a feature is found anywhere in the image (translation invariance).',
'**Famous CNNs:** LeNet; AlexNet; VGG; ResNet.'],
'dl-4-2':[
'**Batch normalisation formula:** x̂ = (x − μ_B) / √(σ²_B + ε), then y = γx̂ + β.',
'**Benefits of batch normalisation:** faster and more stable training; allows a higher learning rate; a small regularisation effect.',
'**Seeing what a CNN learns:** look at filters and feature maps; saliency maps; Grad-CAM. Early layers learn edges; deeper layers learn object parts.',
'**Embeddings and representation learning:** the network learns lists of numbers (vectors) where similar items are close. Example: word2vec (CBOW and skip-gram).'],
'dl-4-3':[
'**Steps:** load and scale the images; reshape to (height, width, channels); build a Sequential model with Conv2D and MaxPooling2D layers; flatten; add Dense layers; compile; train; evaluate.',
'**Transfer learning:** use a ready-trained CNN (VGG16, ResNet) and train only its last layers on the new data.'],
'dl-5-1':[
'**Parts:** encoder (makes the input small); bottleneck (the small code); decoder (rebuilds the input).',
'**Loss:** reconstruction error, for example MSE between input and output.',
'**Denoising autoencoder:** noise is added to the input and the target is the clean input. It learns strong features.',
'**Sparse autoencoder:** a penalty keeps only a few hidden neurons active at a time.',
'**Uses:** making data smaller; removing noise from images; finding unusual data (anomalies); learning features; pre-training.'],
'dl-5-2':[
'**RNN formula:** hₜ = tanh(W_h hₜ₋₁ + W_x xₜ + b). The hidden state h carries memory from earlier steps.',
'**Training:** backpropagation through time (BPTT).',
'**Vanishing gradient:** gradients become very small over many steps, so the network forgets early words. **Exploding gradient:** gradients become too big.',
'**Fixes:** LSTM and GRU; ReLU-type activations; good initialisation; gradient clipping (for exploding gradients).',
'**Uses:** text; speech; time series; sentiment analysis (opinion mining).'],
'dl-5-3':[
'**LSTM gates (σ = sigmoid):** forget gate fₜ = σ(W_f[hₜ₋₁, xₜ] + b_f); input gate iₜ = σ(W_i[hₜ₋₁, xₜ] + b_i); new memory C̃ₜ = tanh(W_C[hₜ₋₁, xₜ] + b_C); cell Cₜ = fₜ·Cₜ₋₁ + iₜ·C̃ₜ; output gate oₜ = σ(W_o[hₜ₋₁, xₜ] + b_o); hₜ = oₜ·tanh(Cₜ).',
'**Why it works:** the cell state is added to (not multiplied), so gradients can flow over long sequences.',
'**GRU:** a simpler version with only update and reset gates.',
'**TensorFlow layers:** SimpleRNN; LSTM; GRU; Embedding; Bidirectional; Attention.',
'**Attention:** while writing each output word, the model looks back at all the input words and gives more weight to the important ones (Bahdanau attention). This idea led to Transformers.'],
'java-1-1':[
'**Parts:** DriverManager (picks the driver and makes connections); Driver; Connection; Statement / PreparedStatement / CallableStatement (send SQL); ResultSet (holds the results); SQLException (errors).',
'**Two-tier:** the Java app talks to the database directly. **Three-tier:** Java app → middle server (app server) → database.',
'**Type 1 (JDBC-ODBC bridge):** changes JDBC calls into ODBC calls. Slow; removed in Java 8.',
'**Type 2 (Native-API):** uses the database’s own client library. Partly Java.',
'**Type 3 (Network protocol):** talks to a middle server, which talks to the database. Pure Java on the client.',
'**Type 4 (Thin driver):** pure Java; talks directly to the database. Fastest and most used.'],
'java-1-2':[
'**Step 1:** load the driver: Class.forName("com.mysql.cj.jdbc.Driver") (automatic in JDBC 4.0+).',
'**Step 2:** open a connection: DriverManager.getConnection(url, user, password).',
'**Step 3:** create a Statement or PreparedStatement.',
'**Step 4:** run the query: executeQuery() for SELECT gives a ResultSet; executeUpdate() for INSERT, UPDATE, DELETE gives the number of rows changed; execute() for any SQL gives true or false.',
'**Step 5:** read the ResultSet using rs.next() and the getXxx() methods.',
'**Step 6:** close the ResultSet, Statement and Connection (or use try-with-resources).'],
'java-1-3':[
'**Statement:** for simple, fixed SQL.',
'**PreparedStatement:** the SQL is compiled once and values are filled in the ? places using setInt(), setString(). Faster for repeated queries and safe from SQL injection.',
'**CallableStatement:** calls stored procedures: con.prepareCall("{call getMarks(?, ?)}"). Supports IN, OUT and INOUT parameters.',
'**Batch processing:** add many queries with addBatch(), then send them together with executeBatch(). Fewer trips to the database.',
'**Connection pooling:** keeps ready connections in a pool and reuses them (DataSource, HikariCP). Faster and handles more users.'],
'java-2-1':[
'**Life cycle:** load the class and create the object; init() runs once; service() runs for every request and calls doGet() or doPost(); destroy() runs once before removal.',
'**Servlet container (e.g. Tomcat):** manages the life cycle; makes a new thread for each request; creates request and response objects; handles security and sessions; supports JSP.',
'**Better than CGI:** a thread per request instead of a new process; faster; portable; secure; works on any platform.'],
'java-2-2':[
'**ServletConfig:** made for each servlet. It holds that servlet’s init parameters; read them with getInitParameter(name).',
'**ServletContext:** one for the whole web app, shared by all servlets. It holds context parameters and app-wide data, and is also used for logging.',
'**Where they are written:** init parameters go inside the servlet tag in web.xml; context parameters go at the web-app level.'],
'java-2-3':[
'**Reading form data:** request.getParameter("field") for one value; getParameterValues() for checkboxes; getParameterNames() for all the fields.',
'**GET:** data goes in the URL; size is limited; can be bookmarked; used to fetch data.',
'**POST:** data goes in the request body; no size limit; not shown in the URL; used to send forms and login data.'],
'java-3-1':[
'**Life cycle:** translation (JSP → servlet code); compilation; loading; object creation; jspInit(); _jspService() for every request; jspDestroy().',
'**JSP vs Servlet:** JSP is mostly HTML and easy for design. A servlet is mostly Java and better for logic. A JSP is recompiled automatically when it changes.'],
'java-3-2':[
'**Declaration:** <%! int count = 0; %> makes variables and methods.',
'**Scriptlet:** <% count++; %> runs Java code.',
'**Expression:** <%= count %> prints a value.',
'**Page directive:** <%@ page import="java.util.*" contentType="text/html" errorPage="error.jsp" %> sets page settings.',
'**Include directive:** <%@ include file="header.jsp" %> adds a file at translation time (static).',
'**Taglib directive:** <%@ taglib uri="..." prefix="c" %> lets you use tag libraries.',
'**Standard actions:** jsp:include (adds a page at run time); jsp:forward; jsp:useBean; jsp:setProperty; jsp:getProperty; jsp:param.'],
'java-3-3':[
'**9 implicit objects:** request; response; out (prints output); session; application (ServletContext); config; pageContext; page (this); exception (only in error pages).',
'**JSTL (standard tag library):** ready tags like c:out, c:if, c:forEach, c:choose, c:set; also format, SQL and XML tags.',
'**Custom tags:** write a tag handler class (extends SimpleTagSupport); describe it in a TLD file; use it with taglib.',
'**Expression Language (EL):** ${...} reads beans, attributes and parameters, e.g., ${param.uname}, ${sessionScope.user}.'],
'java-4-1':[
'**Model:** data and business logic (JavaBeans, DAO classes, database).',
'**View:** what the user sees (JSP pages).',
'**Controller:** takes the request, calls the model and chooses the view (Servlet).',
'**Flow:** request → servlet → model works on the data → servlet saves the result → forwards to JSP → JSP shows the page.',
'**Advantages:** each part has its own job (separation of concerns); easy to change and test; teams can work in parallel; parts can be reused.'],
'java-4-2':[
'**Cookies:** small data saved in the browser and sent with every request. Users can turn them off.',
'**HttpSession:** request.getSession() makes or gets a session; setAttribute() and getAttribute() store data on the server; the session ID is kept in a cookie; invalidate() ends it.',
'**URL rewriting:** response.encodeURL() adds the session ID to links. Works without cookies.',
'**Hidden form fields:** <input type="hidden"> carries data from one form to the next. Works only when a form is submitted.'],
'java-4-3':[
'**JSF architecture:** FacesServlet (front controller); UI component tree; Facelets (XHTML pages); managed beans; converters and validators; navigation; EL #{...}.',
'**Managed beans:** Java classes (@Named or @ManagedBean) whose data and methods are linked to UI parts, e.g., #{userBean.name}.',
'**Navigation:** implicit (a method returns "success" and opens success.xhtml) or rules in faces-config.xml.',
'**Life cycle phases:** restore view; apply request values; process validations; update model values; invoke application; render response.'],
'java-5-1':[
'**IoC:** the Spring framework, not your code, creates and manages the objects (beans).',
'**Dependency Injection types:** constructor injection; setter injection; field injection (@Autowired).',
'**IoC containers:** BeanFactory (basic); ApplicationContext (advanced, used most).',
'**Configuration:** XML; annotations (@Component, @Autowired); Java config (@Configuration, @Bean).',
'**Benefits:** classes are less tied to each other (loose coupling); easy testing; reusable code.'],
'java-5-2':[
'**AOP terms:** aspect (code for a common task like logging); join point (a method call); advice (what to do: before, after, after-returning, after-throwing, around); pointcut (where to do it); target object; weaving (joining the aspect to the code).',
'**Spring MVC flow:** DispatcherServlet gets the request; HandlerMapping finds the controller; the controller returns data and a view name; ViewResolver finds the JSP; the view shows the page.',
'**Setting up Spring MVC:** register the DispatcherServlet (web.xml or Spring Boot); turn on component scanning; set a ViewResolver (prefix /WEB-INF/views/, suffix .jsp).',
'**Handling requests:** @Controller; @RequestMapping / @GetMapping / @PostMapping; @RequestParam; @PathVariable; @ModelAttribute; Model.'],
'java-5-3':[
'**ORM:** connects Java objects to database tables, so you work with objects instead of SQL.',
'**Hibernate parts:** Configuration (reads hibernate.cfg.xml); SessionFactory (heavy, one per database); Session (light, one per task); Transaction; Query/Criteria; JDBC underneath.',
'**Mapping:** annotations (@Entity, @Table, @Id, @GeneratedValue, @Column) or hbm.xml files. Relations: one-to-one; one-to-many; many-to-many.',
'**HQL:** a query language that uses class and field names and works on any database. Example: from Student s where s.marks > 50.',
'**Advantages:** less code; works with many databases (dialects); caching; lazy loading; can create tables automatically.']
});})(window.EASY=window.EASY||{});
