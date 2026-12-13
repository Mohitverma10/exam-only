(window.QUIZ=window.QUIZ||{}).ngai={
'1-1':[
['The term "Artificial Intelligence" was coined at the Dartmouth conference in:',['1956','1950','1997','2012'],'1956, John McCarthy ne naam diya.'],
['Expert systems built from if-then rules belong to which AI paradigm?',['Symbolic AI','Connectionist AI','Statistical AI','Quantum AI'],'Rules aur logic = symbolic.']],
'1-2':[
['Grouping customers without any labels is:',['Unsupervised learning','Supervised learning','Reinforcement learning','Rule-based AI'],'Labels nahi = unsupervised.'],
['Learning to play a game through rewards and penalties is:',['Reinforcement learning','Unsupervised learning','Supervised learning','Symbolic AI'],'Reward-penalty = RL.']],
'1-3':[
['An LLM is basically trained to:',['Predict the next token','Store a database of answers','Sort numbers','Compress images'],'Agla word/token predict karna.'],
['When an LLM confidently gives false information, it is called:',['Hallucination','Overfitting','Quantization','Tokenization'],'Jhooth ko sach ki tarah bolna.']],
'1-4':[
['Giving 2–3 solved examples in the prompt before the real question is:',['Few-shot prompting','Zero-shot prompting','Fine-tuning','RLHF'],'Kuch examples = few-shot.'],
['Adding "Let’s think step by step" to a prompt is:',['Chain-of-thought prompting','Role prompting','Zero-shot classification','Data augmentation'],'Step-by-step = chain-of-thought.']],
'1-5':[
['PyTorch was developed by:',['Meta','Google','Microsoft','Amazon'],'PyTorch: Meta. TensorFlow: Google.'],
['A TPU is:',['Google’s custom chip for tensor operations','A type of printer','A Python library','A cloud storage service'],'Tensor Processing Unit.']],
'2-1':[
['The transformer architecture was introduced in the paper:',['Attention Is All You Need','ImageNet Classification with Deep CNNs','Deep Residual Learning','Generative Adversarial Nets'],'2017 ka paper.'],
['In self-attention, softmax(QKᵀ/√d)·V, what do Q, K and V stand for?',['Query, key, value','Quality, kernel, vector','Queue, key, variance','Quantity, knowledge, value'],'Library: sawal, label, content.'],
['BERT is which type of transformer?',['Encoder-only','Decoder-only','Encoder-decoder','Not a transformer'],'BERT encoder-only; GPT decoder-only; T5 encoder-decoder.']],
'2-2':[
['Which company develops the LLaMA models?',['Meta','OpenAI','Anthropic','Google'],'LLaMA: Meta, open weights.'],
['ROUGE is mainly used to evaluate:',['Summaries','Images','Robot speed','Database size'],'ROUGE = summarisation; BLEU = translation.']],
'2-3':[
['In RAG, document chunks are usually stored for search in a:',['Vector database','Spreadsheet','Compiler','Router'],'Embeddings vector DB me (FAISS, Pinecone, Chroma).'],
['A main advantage of RAG is that:',['Answers can use up-to-date private documents without retraining','The model becomes bigger','No LLM is needed','It only works offline'],'Open-book exam jaisa.']],
'2-4':[
['A model that understands both images and text is called:',['Multimodal','Unimodal','Symbolic','Linear'],'Kai modes = multimodal.'],
['What makes an AI agent different from a simple chatbot?',['It plans and uses tools to take actions','It only answers greetings','It cannot use memory','It has no language model'],'Agent = plan + tools + action loop.']],
'2-5':[
['A diffusion model generates an image by:',['Removing noise step by step','Copying images from the internet','Drawing lines with DDA','Sorting pixels'],'Reverse process: noise hatate jao.'],
['Which is an example of a diffusion image generator?',['Stable Diffusion','BERT','Hadoop','MySQL'],'Stable Diffusion, DALL·E, Midjourney.']],
'2-6':[
['LoRA fine-tuning works by:',['Freezing the original weights and training small low-rank matrices','Retraining all weights from scratch','Deleting layers','Only adding more data'],'W frozen, sirf A aur B train hote hain.'],
['PEFT stands for:',['Parameter-efficient fine-tuning','Pre-encoded feature transfer','Parallel execution for training','Prompt engineering for tasks'],'Thode parameters train karo.']],
'3-1':[
['In reinforcement learning, the learner that takes actions is the:',['Agent','Environment','Reward','Dataset'],'Agent action leta hai, environment reward deta hai.'],
['Trying new actions instead of always using the best known one is:',['Exploration','Exploitation','Overfitting','Pruning'],'Exploration = naya try; exploitation = jo best pata hai.']],
'3-2':[
['A system where several AI agents cooperate on a task is a:',['Multi-agent system','Single perceptron','Data warehouse','Hypervisor'],'Kai agents = MAS.'],
['Which is a core part of an agentic AI architecture?',['Memory and tool use','A printer driver','A CRT monitor','A dot matrix head'],'LLM brain + memory + tools + planning.']],
'3-3':[
['A virtual replica of a physical system kept in sync with real-time data is a:',['Digital twin','Data mart','Hypervisor','Botnet'],'Digital twin = virtual copy.'],
['LiDAR in a self-driving car is used for:',['Measuring distances to objects','Playing music','Charging the battery','Printing maps'],'Laser se doori naapna: perception.']],
'3-4':[
['Running an AI model directly on a phone or camera instead of the cloud is:',['Edge AI','Cloud AI','Grid computing','Mainframe AI'],'Device pe = edge.'],
['Which technique shrinks a model for TinyML?',['Quantization','Adding more layers','Increasing batch size','Using bigger GPUs'],'Quantization, pruning, distillation.']],
'3-5':[
['In federated learning, what is sent to the server?',['Model updates, not raw data','All raw user data','Only passwords','Nothing at all'],'Data phone pe rehta hai, sirf updates jaate hain.'],
['In FedAvg, the server:',['Averages the model updates from devices','Deletes the models','Collects user photos','Trains only on its own data'],'Sabke updates ka average.']],
'4-1':[
['SHAP explains predictions using:',['Shapley values from game theory','Decision trees only','Random guesses','Image compression'],'SHapley Additive exPlanations.'],
['LIME explains a prediction by:',['Fitting a simple model around that one prediction','Retraining the whole model','Deleting features','Adding noise to the output'],'Local Interpretable Model-agnostic Explanations.']],
'4-2':[
['Bias caused by training data that does not represent the whole population is:',['Sampling bias','Specular bias','Learning rate bias','Momentum bias'],'Sab groups barabar nahi = sampling bias.'],
['Re-balancing the training data to reduce bias is which mitigation stage?',['Pre-processing','Post-processing','Deployment','Monitoring only'],'Training se pehle data theek = pre-processing.']],
'4-3':[
['Adding tiny invisible noise to an image to fool a classifier is:',['An adversarial attack','Data cleaning','Batch normalisation','Federated learning'],'Panda ko gibbon bana dena.'],
['Adding calibrated noise so individual records cannot be identified is:',['Differential privacy','Data poisoning','Model stealing','Prompt injection'],'Differential privacy.']],
'4-4':[
['Under the EU AI Act, government social scoring is classed as:',['Unacceptable risk (banned)','Minimal risk','Limited risk','No risk'],'Social scoring ban hai.'],
['Green AI focuses on:',['Reducing the energy and carbon cost of AI','Making AI images green','Using only plant data','Painting servers'],'Kam bijli, efficient models.']],
'5-1':[
['Predicting machine failure before it happens in a factory is:',['Predictive maintenance','Prompt engineering','A data mart','Interlacing'],'Manufacturing me AI.'],
['AlphaFold is known for predicting:',['Protein structures','Stock prices','Weather only','Football scores'],'Healthcare aur drug discovery.']],
'5-2':[
['A qubit differs from a classical bit because it can be:',['0 and 1 at the same time (superposition)','Only 0','Only 1','Neither 0 nor 1 ever'],'Superposition.'],
['Neuromorphic chips are designed to mimic:',['The human brain','A printer','A hard disk','A router'],'Spiking neurons, brain jaisa.']],
'5-3':[
['AI that is excellent at only one task, like chess, is:',['Narrow AI (ANI)','AGI','ASI','Quantum AI'],'Aaj ka AI narrow hai.'],
['AGI refers to AI that:',['Can learn and perform any intellectual task like a human','Only plays games','Only translates text','Only runs on phones'],'General intelligence, abhi bana nahi.']]
};
