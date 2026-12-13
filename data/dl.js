(window.SUBJECTS=window.SUBJECTS||[]).push({
id:'dl',code:'BCA AIML 505',name:'Deep Learning',short:'Deep Learning',marks:'70 external + 30 internal · 3 credits',rank:6,
why:'Thoda maths, par diagrams se samajh aata hai.',
intro:'Deep learning ka poora khel 4 steps ka hai: input aaya, network ne guess kiya, galti nikali (loss), galti ke hisaab se weights sudhaare (backprop + gradient descent). Ye loop samajh gaya to poora subject aasan hai. Formulas kam hain, unhe diagram ke saath yaad karo.',
first:['Perceptron + XOR problem (Unit 1)','Activation functions (Unit 1)','Backpropagation (Unit 2)','Overfitting + dropout (Unit 2)','CNN architecture + output size formula (Unit 4)','RNN, vanishing gradient, LSTM (Unit 5)'],
units:[
{t:'Artificial neural networks',topics:[
{t:'Neuron aur perceptron',
s:'Dimaag ka neuron: dendrites se signal aata hai, cell body jodta hai, axon se aage bhejta hai. **Artificial neuron** bhi yahi karta hai: inputs ko weights se multiply karo, jodo, bias add karo, phir activation se decide karo output kya hoga.\nExample: "Kal cricket khelun?" Inputs: mausam achha (1), dost free (1), kal exam (0). Har input ka ek weight (importance). Total threshold se zyada to haan (1), warna na (0). Yahi **perceptron** hai.',
g:{t:'flow',n:[['Inputs','x1, x2, x3'],['× weights','w1, w2, w3'],['Sum + bias','z = Σwx + b'],['Activation','step function'],['Output','0 ya 1']]},
e:['**Artificial neuron:** output y = f(Σ wᵢxᵢ + b), where w are weights, b is bias and f is the activation function.','**Perceptron (Rosenblatt, 1958):** single neuron with a step activation used for binary classification.','**Perceptron learning rule:** wᵢ = wᵢ + η (t − y) xᵢ, where t is the target, y the output and η the learning rate.','**Limitation:** works only for linearly separable data; cannot solve XOR. A hidden layer (multi-layer perceptron) is needed.','**Example:** AND gate with w1 = w2 = 1 and b = −1.5 outputs 1 only when both inputs are 1.'],
k:'Perceptron = "weighted vote + threshold". XOR = seedhi line se alag nahi hota, isliye hidden layer chahiye.'},
{t:'Feed-forward networks aur linear neurons ki limit',
s:'Kai neurons ko layers me lagao: input layer, beech me hidden layers, aur output layer. Data sirf aage (forward) jaata hai, isliye **feed-forward**. Agar har neuron linear ho (bas weighted sum), to chahe 100 layers lagao, poora network ek hi linear equation ban jaata hai aur curves nahi seekh sakta. Isliye beech me **non-linear activation** (sigmoid, ReLU) zaroori hai.',
g:{t:'net',n:[3,4,4,2],l:['Input layer','Hidden 1','Hidden 2','Output'],cap:'Feed-forward network: har neuron agli layer ke har neuron se juda (fully connected).'},
e:['**Feed-forward neural network (MLP):** layers of neurons where information moves only from input to output, without loops.','**Layers:** input layer, one or more hidden layers, output layer; each connection has a weight.','**Linear neurons:** output is a weighted sum; stacking linear layers still gives a linear function, so the network cannot learn non-linear patterns.','**Solution:** non-linear activation functions in hidden layers.','**Universal approximation:** an MLP with one hidden layer and enough neurons can approximate any continuous function.']},
{t:'Sigmoid, tanh, ReLU aur softmax',
s:'Activation function decide karta hai neuron kitna "on" hoga. **Sigmoid** output ko 0 se 1 me laata hai (probability jaisa). **Tanh** −1 se 1. **ReLU** negative ko 0 kar deta hai, positive ko waisa hi: sabse fast aur sabse zyada use hota hai. **Softmax** last layer me lagta hai: saare outputs ko probabilities bana deta hai jinka total 1 ho (cat 0.7, dog 0.2, horse 0.1).',
g:{t:'plot',f:['sigmoid','tanh','relu']},
e:['**Sigmoid:** σ(x) = 1 / (1 + e⁻ˣ); range (0, 1); used for binary output; suffers from vanishing gradients.','**Tanh:** range (−1, 1); zero-centred; still saturates at extremes.','**ReLU:** f(x) = max(0, x); fast, reduces vanishing gradients; problem of "dying ReLU" (Leaky ReLU fixes it).','**Softmax:** softmax(zᵢ) = eᶻⁱ / Σ eᶻʲ; converts output scores into probabilities that sum to 1; used for multi-class classification.'],
k:'Sigmoid = 0 se 1, Tanh = −1 se 1, ReLU = negative band, Softmax = total 1.'},
{t:'Training: gradient descent, delta rule aur learning rate',
s:'**Loss** = network ki galti kitni hai. Training ka matlab loss kam karna. Andhere me pahaad se neeche utarna socho: har kadam pe dekho dhalaan (gradient) kis taraf neeche hai, us taraf ek kadam rakho. Yahi **gradient descent** hai. **Learning rate** = kadam ka size: bahut bada to idhar-udhar uchhaloge, bahut chhota to saalon lagenge.',
g:{t:'gd'},
e:['**Loss function:** measures error, e.g., mean squared error (MSE) or cross-entropy.','**Gradient descent:** w_new = w_old − η · ∂E/∂w; move weights opposite to the gradient to reduce error.','**Delta rule (Widrow-Hoff):** Δwᵢ = η (t − y) xᵢ for a linear neuron.','**Learning rate η:** too high causes overshooting or divergence; too low makes training very slow; often tuned or decayed over time.']}
]},
{t:'Training deep networks',topics:[
{t:'Backpropagation algorithm',
s:'Output pe galti nikalo. Phir galti ko peeche ki taraf bhejo, layer by layer, aur har weight ko batao ki galti me uska kitna haath tha (chain rule). Jiska jitna haath, use utna sudhaaro. Ye loop hazaron baar chalta hai.',
g:{t:'cycle',n:[['Forward pass','prediction'],['Compute loss','galti'],['Backward pass','gradients, chain rule'],['Update weights','gradient descent']]},
e:['**Backpropagation:** algorithm to compute the gradient of the loss with respect to every weight using the chain rule, from output layer back to input.','**Steps:** forward pass, compute error, compute output-layer delta, propagate deltas backward, update weights, repeat for many epochs.','**Output layer (sigmoid, squared error):** δ = (y − t) · y(1 − y).','**Hidden layer:** δⱼ = yⱼ(1 − yⱼ) · Σₖ wⱼₖ δₖ.','**Weight update:** Δw = −η · δ · input.']},
{t:'SGD, mini-batch, validation sets aur overfitting',
s:'**Batch GD** = poora data dekh ke ek kadam (smooth par slow). **SGD** = ek example dekh ke kadam (fast par hilta-dulta). **Mini-batch** = 32 ya 64 examples dekh ke kadam (dono ka best). Data teen hisson me: **training** (padhai), **validation** (mock test), **test** (final exam). **Overfitting** = ratta maarna: training pe 100% par naye sawal pe fail.',
g:[{t:'vs',c:[['Batch GD','Poora data per step','Smooth, slow'],['Stochastic GD','1 example per step','Fast, noisy'],['Mini-batch','32–256 per step','Balanced, most used']]},{t:'overfit',cap:'Training loss girta rehta hai, par validation loss ek point ke baad badhne lagta hai: yahi overfitting hai.'}],
e:['**Batch gradient descent:** uses the whole dataset per update; stable but slow and memory-heavy.','**Stochastic gradient descent (SGD):** one example per update; fast, noisy, can escape shallow minima.','**Mini-batch gradient descent:** small batches; balances speed and stability; standard in practice.','**Training, validation, test sets:** train the model, tune hyperparameters and detect overfitting, final unbiased evaluation.','**Overfitting:** the model memorises training data and performs poorly on new data. **Underfitting:** the model is too simple to learn the pattern.']},
{t:'Overfitting rokna aur TensorFlow me network',
s:'Overfitting rokne ke tareeke: zyada data, **dropout** (training me har baar kuch neurons ko randomly band karo, taaki network kisi ek pe depend na kare), **L2 regularisation** (bade weights pe penalty), **early stopping** (validation loss badhe to ruk jao), **data augmentation** (photo ghuma/palat ke naya data).',
g:{t:'net',n:[3,5,5,2],l:['Input','Hidden','Hidden','Output'],drop:[[1,1],[1,3],[2,0],[2,4]],cap:'Dropout: dotted neurons is round me band hain.'},
e:['**Ways to prevent overfitting:** more data, data augmentation, dropout, L1/L2 regularisation (weight decay), early stopping, simpler model, batch normalisation.','**Dropout:** randomly sets a fraction p of neurons to zero during training; acts like training many smaller networks.','**TensorFlow steps:** import TensorFlow, load and normalise data, build the model (keras.Sequential), compile (optimizer, loss, metrics), fit, evaluate, predict.'],
code:`import tensorflow as tf
model = tf.keras.Sequential([
    tf.keras.layers.Dense(64, activation='relu', input_shape=(784,)),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(10, activation='softmax')
])
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(x_train, y_train, epochs=10, validation_split=0.2)
model.evaluate(x_test, y_test)`}
]},
{t:'Optimization problems',topics:[
{t:'Local minima, flat regions aur model identifiability',
s:'Loss ko ek pahaadi ilaaka socho. **Global minimum** = sabse gehri ghaati (best). **Local minimum** = chhota gaddha jo sabse gehra nahi, par wahan gend atak sakti hai. **Flat region / saddle point** = maidan ya ghode ki kaathi jaisi jagah: dhalaan lagbhag zero, training atak jaati hai. **Model identifiability**: neurons ki jagah aapas me badal do, network wahi rehta hai, isliye bahut saare barabar ke minima hote hain (ye problem nahi). **Spurious local minima** = sach me kharab minima; bade deep networks me ye kam milte hain, asli dikkat flat regions hain.',
g:{t:'land'},
e:['**Local minimum:** a point lower than its neighbours but higher than the global minimum.','**Model identifiability:** many weight settings (e.g., swapping hidden neurons) give the same function, creating many equivalent minima; these are not harmful.','**Spurious local minima:** minima with high error; research shows they are rare in large deep networks.','**Flat regions and saddle points:** gradient is near zero in some or all directions, so training slows or stalls; more common problem than bad local minima.','**Remedies:** momentum, adaptive learning rates, good initialisation, batch normalisation.']},
{t:'Momentum aur learning-rate adaptation (AdaGrad, RMSProp, Adam)',
s:'**Momentum** = dhalaan pe lurhakti gend jaisa: raftaar pakadti hai, chhote gaddhon aur flat jagah se nikal jaati hai. **Adaptive learning rate** = har weight ka apna learning rate. **AdaGrad**: jo weight zyada update hua, uska LR kam. **RMSProp**: purane gradients ka moving average, taaki LR zero na ho jaaye. **Adam** = momentum + RMSProp, aaj sabse zyada use hota hai.',
g:{t:'flow',n:[['SGD','basic'],['+ Momentum','velocity'],['AdaGrad','per-weight LR'],['RMSProp','moving average'],['Adam','momentum + RMSProp']]},
e:['**Momentum:** v = γv + η∇E; w = w − v (γ ≈ 0.9); speeds up in consistent directions and reduces oscillation.','**AdaGrad:** G = G + g²; w = w − η g / √(G + ε); good for sparse data but learning rate keeps shrinking.','**RMSProp:** E[g²] = ρE[g²] + (1 − ρ)g²; w = w − η g / √(E[g²] + ε); fixes AdaGrad’s shrinking rate.','**Adam:** keeps moving averages of gradients (m, momentum) and squared gradients (v, RMSProp) with bias correction; defaults β₁ = 0.9, β₂ = 0.999, η = 0.001.'],
k:'Adam = Momentum + RMSProp.'}
]},
{t:'Convolutional neural networks',topics:[
{t:'CNN architecture: convolution, pooling, output size',
s:'Photo = pixels ka grid. Ek chhota **filter** (3×3) photo pe slide karta hai aur pattern dhoondta hai: edge, corner. Isse **feature map** banta hai. **Pooling** photo ko chhota karta hai: max pooling me har 2×2 block ka sabse bada number rakho. Aakhir me sab ko seedha karo (**flatten**), **fully connected** layer aur **softmax** se answer.',
g:[{t:'flow',n:[['Input image','28×28'],['Conv + ReLU','feature maps'],['Pooling','size half'],['Conv + Pool','deeper features'],['Flatten','1D'],['Dense + softmax','cat / dog']]},{t:'grid',cols:4,n:['1','3','2','1','4','6','5','0','3','1','1','2','0','2','4','8'],hi:[5,6,8,15],cap:'Max pooling 2×2: har block ka max (6, 5, 3, 8) rakh lo. 4×4 se 2×2 ban gaya.'}],
e:['**CNN:** a deep network for grid data like images, using convolution layers.','**Layers:** convolution (filters learn features), activation (ReLU), pooling (max or average downsampling), fully connected layers, softmax output.','**Output size:** (W − F + 2P) / S + 1, where W is input size, F filter size, P padding, S stride. Example: 32 − 5 + 0, divided by 1, plus 1 = 28.','**Key ideas:** local connectivity, parameter sharing (same filter everywhere), translation invariance.','**Famous CNNs:** LeNet, AlexNet, VGG, ResNet.']},
{t:'Batch normalisation, learning visualise karna aur embeddings',
s:'**Batch normalisation** = har layer ke inputs ko mini-batch ke hisaab se normalise karna (mean 0, variance 1). Training fast aur stable hoti hai. **Visualise** karo to pata chalta hai CNN kya seekhta hai: pehli layer edges, beech me shapes, aakhir me poori cheez. **Embedding** = word ya cheez ko numbers ki list (vector) banana, jahan milti-julti cheezein paas hon: king − man + woman ≈ queen.',
g:{t:'flow',n:[['Layer 1','edges, colours'],['Layer 2','corners, textures'],['Layer 3','parts: aankh, pahiya'],['Last layers','poori cheez: chehra, car']],cap:'CNN ki layers jaise-jaise deep hoti hain, features complex hote jaate hain.'},
e:['**Batch normalisation:** x̂ = (x − μ_B) / √(σ²_B + ε), then y = γx̂ + β; reduces internal covariate shift, allows higher learning rates, adds slight regularisation.','**Visualising CNNs:** view filters and feature maps, saliency maps, Grad-CAM, activation maximisation; early layers learn edges, deeper layers learn object parts.','**Embedding and representation learning:** the network learns dense vector representations where similar items are close; e.g., word2vec (CBOW and skip-gram).']},
{t:'TensorFlow me CNN banana',
s:'Keras me CNN banana Lego jodne jaisa hai: Conv2D, MaxPooling2D, phir Flatten aur Dense. Exam me ye code aur layers ka diagram dono likh do.',
g:{t:'layers',n:['Input 28×28×1','Conv2D 32 filters 3×3 + ReLU','MaxPooling 2×2','Conv2D 64 filters 3×3 + ReLU','MaxPooling 2×2','Flatten','Dense 10 + softmax']},
e:['**Steps:** load and normalise images, reshape to (height, width, channels), build Sequential model with Conv2D and MaxPooling2D layers, flatten, add Dense layers, compile, train, evaluate.','**Transfer learning:** reuse a pretrained CNN (e.g., VGG16, ResNet) and retrain only the last layers on a new dataset.'],
code:`import tensorflow as tf
from tensorflow.keras import layers
model = tf.keras.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    layers.MaxPooling2D((2,2)),
    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D((2,2)),
    layers.Flatten(),
    layers.Dense(10, activation='softmax')
])
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model.fit(x_train, y_train, epochs=5, validation_split=0.1)`}
]},
{t:'Autoencoders aur sequence models',topics:[
{t:'Autoencoders: denoising aur sparse',
s:'Autoencoder input ko pehle chhota (compress) karta hai, phir wapas waisa hi banane ki koshish karta hai. Beech ka sabse chhota hissa (**bottleneck / code**) data ka saar hai. **Denoising autoencoder**: noise wali photo do, saaf photo banana sikhao. **Sparse autoencoder**: hidden neurons zyada, par ek time pe bahut kam active (sparsity penalty).',
g:{t:'net',n:[6,4,2,4,6],l:['Input','Encoder','Code','Decoder','Output'],cap:'Encoder chhota karta hai, decoder wapas bada. Output ko input jaisa banana hai.'},
e:['**Autoencoder:** a neural network trained to reconstruct its input; encoder compresses to a code, decoder reconstructs.','**Loss:** reconstruction error, e.g., MSE between input and output.','**Denoising autoencoder:** input is corrupted with noise; the target is the clean input; learns robust features.','**Sparse autoencoder:** adds a sparsity penalty (e.g., KL divergence or L1) so only a few hidden units are active.','**Uses:** dimensionality reduction, denoising, anomaly detection, feature learning, pre-training.'],
code:`inp = tf.keras.Input(shape=(784,))
code = tf.keras.layers.Dense(32, activation='relu')(inp)
out = tf.keras.layers.Dense(784, activation='sigmoid')(code)
autoencoder = tf.keras.Model(inp, out)
autoencoder.compile(optimizer='adam', loss='mse')
autoencoder.fit(x_train, x_train, epochs=10)`},
{t:'RNN aur vanishing gradient',
s:'Sentence padhte waqt hum pichhle words yaad rakhte hain. **RNN** bhi ek-ek word padhta hai aur ek **hidden state** (memory) aage bhejta rehta hai. Problem: lambe sentence me shuru ke words ka asar backprop ke time chhote numbers ko baar-baar multiply karke lagbhag 0 ho jaata hai. Ise **vanishing gradient** kehte hain; RNN lambi baatein bhool jaata hai.',
g:{t:'flow',n:[['x₁ → h₁','pehla word'],['x₂ + h₁ → h₂','memory aage'],['x₃ + h₂ → h₃','memory aage'],['Output','h₃ se answer']],cap:'Unrolled RNN: same weights har step pe, memory h aage badhti hai.'},
e:['**Recurrent neural network:** processes sequences one step at a time, keeping a hidden state: hₜ = tanh(W_h hₜ₋₁ + W_x xₜ + b).','**Training:** backpropagation through time (BPTT).','**Vanishing gradients:** gradients shrink exponentially over many steps, so long-range dependencies are not learnt. **Exploding gradients:** gradients grow too large.','**Solutions:** LSTM and GRU cells, ReLU-type activations, careful initialisation, gradient clipping (for exploding).','**Uses:** text, speech, time series, sentiment analysis (opinion mining).']},
{t:'LSTM aur attention',
s:'**LSTM** me ek "cell state" hai, jaise conveyor belt jis pe lambi yaad chalti hai, aur 3 darwaze (gates): **forget gate** (kya bhoolna hai), **input gate** (kya naya yaad rakhna hai), **output gate** (abhi kya batana hai). Isse lambi baatein yaad rehti hain. **Attention** = answer banate waqt input ke kaun se words pe zyada dhyan dena hai, wo seekhna (translation me bahut kaam aata hai).',
g:{t:'flow',n:[['Forget gate','purana kya hatao'],['Input gate','naya kya jodo'],['Cell state','long-term memory'],['Output gate','abhi kya do']]},
e:['**LSTM gates (σ = sigmoid):** forget fₜ = σ(W_f[hₜ₋₁, xₜ] + b_f); input iₜ = σ(W_i[hₜ₋₁, xₜ] + b_i); candidate C̃ₜ = tanh(W_C[hₜ₋₁, xₜ] + b_C); cell Cₜ = fₜ·Cₜ₋₁ + iₜ·C̃ₜ; output oₜ = σ(W_o[hₜ₋₁, xₜ] + b_o); hₜ = oₜ·tanh(Cₜ).','**Why it works:** the additive cell-state path lets gradients flow over long sequences.','**GRU:** simpler version with update and reset gates.','**TensorFlow RNN primitives:** layers.SimpleRNN, layers.LSTM, layers.GRU, layers.Embedding, layers.Bidirectional, layers.Attention.','**Attention in RNNs:** the decoder computes weights over all encoder states and uses their weighted sum (context vector) at each step (Bahdanau attention); led to Transformers.']}
]}
]});
