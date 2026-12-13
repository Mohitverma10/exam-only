(window.QUIZ=window.QUIZ||{}).dl={
'1-1':[
['A single perceptron cannot solve which problem?',['XOR','AND','OR','NOT'],'XOR ko seedhi line se alag nahi kar sakte.'],
['In the perceptron rule w = w + η(t − y)x, η is the:',['Learning rate','Bias','Output','Target'],'η = learning rate (kadam ka size).']],
'1-2':[
['Why are non-linear activations needed in hidden layers?',['Stacked linear layers still form one linear function','They make training slower','They remove the need for weights','They store the data'],'Linear + linear = linear; curves ke liye non-linear chahiye.'],
['In a feed-forward network, information flows:',['Only from input to output','In loops','Only backwards','Randomly'],'Forward only, koi loop nahi.']],
'1-3':[
['Which activation outputs values between 0 and 1?',['Sigmoid','Tanh','ReLU','Linear'],'Sigmoid 0–1; tanh −1 se 1.'],
['ReLU(x) equals:',['max(0, x)','1/(1 + e⁻ˣ)','x²','−x'],'Negative ko 0, positive same.'],
['Softmax is mostly used in:',['The output layer for multi-class classification','The input layer','Data cleaning','Pooling layers'],'Probabilities banata hai jinka total 1.']],
'1-4':[
['If the learning rate is too high, training may:',['Overshoot and diverge','Become perfectly accurate','Stop using data','Need no epochs'],'Bade kadam: idhar-udhar uchhalte raho.'],
['Gradient descent updates the weights in which direction?',['Opposite to the gradient','Along the gradient','Randomly','It never changes them'],'Dhalaan ke ulta = neeche ki taraf.']],
'2-1':[
['Backpropagation computes gradients using the:',['Chain rule','Pythagoras theorem','Bayes theorem','Bresenham rule'],'Chain rule, layer by layer peeche.'],
['For a sigmoid unit with output y, the derivative is:',['y(1 − y)','1 − y²','max(0, y)','e^y'],'σ′ = σ(1 − σ). (1 − y² tanh ka hai.)']],
'2-2':[
['Updating weights after every single training example is:',['Stochastic gradient descent','Batch gradient descent','Mini-batch gradient descent','Early stopping'],'Ek example = SGD.'],
['Training accuracy 99% but test accuracy 60% suggests:',['Overfitting','Underfitting','A perfect model','Exploding gradients'],'Ratta maara = overfitting.'],
['The validation set is mainly used to:',['Tune hyperparameters and detect overfitting','Train the weights','Store the model','Replace the test set'],'Mock test jaisa.']],
'2-3':[
['Dropout during training:',['Randomly switches off some neurons','Deletes the dataset','Doubles the learning rate','Removes the output layer'],'Har round kuch neurons band.'],
['Stopping training when validation loss starts rising is:',['Early stopping','Dropout','Momentum','Pooling'],'Early stopping.']],
'3-1':[
['A point with zero gradient that is a minimum in one direction and a maximum in another is a:',['Saddle point','Global minimum','Local maximum only','Bias point'],'Ghode ki kaathi jaisa.'],
['Swapping two hidden neurons gives the same function. This idea is:',['Model identifiability','Overfitting','Dropout','Batch normalisation'],'Isliye kai barabar ke minima hote hain.']],
'3-2':[
['Adam combines which two ideas?',['Momentum and RMSProp','Dropout and pooling','ReLU and softmax','SGD and early stopping'],'Adam = momentum + RMSProp.'],
['AdaGrad’s main weakness is that its learning rate:',['Keeps shrinking towards zero','Keeps growing','Is always zero','Is random'],'Squared gradients ka sum badhta hi rehta hai.']],
'4-1':[
['Input 32×32, filter 5×5, padding 0, stride 1. What is the output size?',['28×28','32×32','27×27','30×30'],'(32 − 5 + 0)/1 + 1 = 28.'],
['Max pooling on the 2×2 block [1, 3, 4, 6] gives:',['6','1','3.5','14'],'Sabse bada number.'],
['Using the same filter across the whole image is called:',['Parameter sharing','Dropout','Padding','Flattening'],'Ek filter sab jagah.']],
'4-2':[
['Batch normalisation normalises layer inputs using the:',['Mini-batch mean and variance','Test set','Random numbers','Learning rate'],'μ_B aur σ²_B.'],
['In word embeddings, king − man + woman is closest to:',['Queen','Prince','Car','Table'],'Embedding arithmetic ka famous example.']],
'4-3':[
['In Keras, which layer turns 2D feature maps into 1D before Dense layers?',['Flatten','Conv2D','MaxPooling2D','Dropout'],'Flatten.'],
['Reusing a pretrained CNN like VGG16 for a new task is:',['Transfer learning','Data poisoning','Federated learning','Early stopping'],'Transfer learning.']],
'5-1':[
['The smallest middle layer of an autoencoder is the:',['Bottleneck (code)','Output layer','Input layer','Pooling layer'],'Bottleneck = data ka saar.'],
['A denoising autoencoder is trained to:',['Reconstruct the clean input from a noisy input','Add noise to images','Classify text','Predict stock prices'],'Noisy in, clean out.']],
'5-2':[
['RNNs are trained using:',['Backpropagation through time','Apriori','Bresenham’s algorithm','k-means'],'BPTT.'],
['Gradient clipping mainly solves:',['Exploding gradients','Vanishing gradients','Overfitting','Underfitting'],'Bahut bade gradients ko limit karo.']],
'5-3':[
['Which LSTM gate decides what to remove from the cell state?',['Forget gate','Input gate','Output gate','Reset gate'],'Forget gate = kya bhoolna hai.'],
['A GRU has which gates?',['Update and reset','Forget, input and output','Only an output gate','No gates'],'GRU: update + reset; LSTM: forget, input, output.']]
};
