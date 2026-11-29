/* Week 8 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w8-01": `<h5>Working (multiply each input by its weight, add the bias)</h5><ol><li>3 × (−0.1) = −0.3</li><li>1 × 0.2 = 0.2</li><li>3 × 0.8 = 2.4</li><li>bias = 0.6</li><li>z = −0.3 + 0.2 + 2.4 + 0.6 = <b>2.9</b></li></ol><p>Since 2.9 &gt; 0, the output is 1: spam (correct for Email A).</p>
<p class="review">Review: <a href="w08.html#perceptron">The perceptron</a></p>`,
"w8-02": `<h5>Working</h5><ol><li>z = 0 × (−0.1) + 1 × 0.2 + 0 × 0.8 + 0.6 = <b>0.8</b>.</li><li>0.8 &gt; 0, so y = <b>1</b> (spam).</li></ol>
<h5>Why it matters</h5><p>Email B is actually <i>not</i> spam, so the random starting weights got it wrong. That's the motivation for training.</p>
<p class="review">Review: <a href="w08.html#perceptron">Worked example</a></p>`,
"w8-03": `<h5>Working</h5><ol><li>1 × 0.5 = 0.5</li><li>0 × (−0.4) = 0 (a zero input contributes nothing)</li><li>1 × 0.3 = 0.3</li><li>bias −0.7</li><li>z = 0.5 + 0 + 0.3 − 0.7 = <b>0.1</b></li></ol><p>0.1 &gt; 0, so the output is 1.</p>
<p class="review">Review: <a href="w08.html#perceptron">The perceptron</a></p>`,
"w8-04": `<h5>Working</h5><ol><li>z = 4 × 0.5 + 2 × (−1) + 8 × 0.25 + (−1) = 2 − 2 + 2 − 1 = <b>1</b>.</li><li>Apply the activation: y = 1 only if z ≥ 2. Since 1 &lt; 2, <b>y = 0</b>.</li></ol>
<h5>Common mistake</h5><p>Answering 1, which reports z instead of y, or assuming the threshold is 0. Always read the activation rule given in the question.</p>
<p class="review">Review: <a href="w08.html#perceptron">Read the activation carefully</a></p>`,
"w8-05": `<h5>Working</h5><ol><li>2 × 0.4 = 0.8</li><li>3 × (−0.2) = −0.6</li><li>1 × 0.5 = 0.5</li><li>bias −0.2</li><li>z = 0.8 − 0.6 + 0.5 − 0.2 = <b>0.5</b></li></ol>
<p class="review">Review: <a href="w08.html#perceptron">The perceptron</a></p>`,
"w8-06": `<h5>Key idea</h5><p>Weights decide how much each input matters. The <b>bias</b> is an extra number added to the sum that shifts how easily the neuron fires, regardless of the inputs. A large positive bias makes it fire easily; a negative bias makes it harder.</p>
<h5>Geometry</h5><p>The bias moves the decision line away from the origin, so it can sit wherever the data needs it.</p>
<p class="review">Review: <a href="w08.html#perceptron">The perceptron</a></p>`,
"w8-07": `<h5>Key idea</h5><p>Rule: w ← w + η(t − ŷ)x. Here t − ŷ = 0 − 1 = <b>−1</b>, so each weight moves by −η × xᵢ (subtract) and the bias by −η. That lowers z for this input, pushing it towards “not spam”.</p>
<h5>The three cases</h5><p>Correct: no change. Predicted 1 but should be 0: subtract. Predicted 0 but should be 1: add.</p>
<p class="review">Review: <a href="w08.html#learning">The learning rule</a></p>`,
"w8-08": `<h5>Working</h5><ol><li>Error t − ŷ = 0 − 1 = −1.</li><li>w₂ ← 0.2 + 0.25 × (−1) × x₂ = 0.2 − 0.25 × 1 = <b>−0.05</b>.</li><li>w₁ and w₃ have inputs of 0, so they don't change. b ← 0.6 − 0.25 = 0.35.</li></ol>
<p class="review">Review: <a href="w08.html#learning">Fixing Email B</a></p>`,
"w8-09": `<h5>Working</h5><ol><li>Still wrong after update 1 (z = 0.30), so apply the rule again with error −1.</li><li>w₂ ← −0.05 − 0.25 = −0.30; b ← 0.35 − 0.25 = 0.10.</li><li>New z for B = 1 × (−0.30) + 0.10 = <b>−0.20</b> &lt; 0, so not spam ✓.</li></ol>
<p class="review">Review: <a href="w08.html#learning">Fixing Email B</a></p>`,
"w8-10": `<h5>Working</h5><ol><li>Prediction first: z = 0.5 × 2 + (−0.3) × 1 + 0.1 = 1.0 − 0.3 + 0.1 = 0.8 &gt; 0, so ŷ = 1.</li><li>The target is 0, so the error = −1.</li><li>w₁ ← 0.5 + 0.1 × (−1) × 2 = <b>0.3</b>; w₂ ← −0.3 + 0.1 × (−1) × 1 = <b>−0.4</b>; b ← 0.1 − 0.1 = <b>0.0</b>.</li></ol>
<h5>Common mistake</h5><p>Forgetting to multiply by the input: w₁ moves by 0.1 × 2, not just 0.1.</p>
<p class="review">Review: <a href="w08.html#learning">The learning rule</a></p>`,
"w8-11": `<h5>Key idea</h5><p><b>True.</b> All examples share the same weights, so changing them to fix one example also changes the scores of all the others. In the lecture, fixing Email B pushed Email D from 0.9 (correct) to −0.6 (wrong). That's why training loops over the whole dataset many times.</p>
<p class="review">Review: <a href="w08.html#learning">Fixing Email B</a></p>`,
"w8-12": `<h5>Key idea</h5><p>One perceptron draws one straight line. XOR's 1s are at opposite corners (0,1) and (1,0), and its 0s at the other two corners. No single line can separate them: XOR is not <b>linearly separable</b>.</p>
<h5>The others</h5><p>AND, OR and NOT can all be separated by one line, so one perceptron handles them.</p>
<p class="review">Review: <a href="w08.html#limits">What one neuron can't do</a></p>`,
"w8-13": `<h5>Key idea</h5><p>XOR = “OR, but not AND”. One hidden neuron computes OR (fires if at least one input is 1); the other computes AND (fires only if both are). The output fires when OR is on and AND is off: z = OR − AND − 0.5.</p>
<h5>Why two neurons</h5><p>Each hidden neuron is one line; two lines can cut out the XOR region.</p>
<p class="review">Review: <a href="w08.html#limits">XOR with a hidden layer</a></p>`,
"w8-14": `<h5>Working</h5><p>z = 1 × OR + (−1) × AND − 0.5 = 1 − 1 − 0.5 = <b>−0.5</b> &lt; 0, so the output is 0. Correct: XOR(1, 1) = 0.</p>
<p class="review">Review: <a href="w08.html#limits">XOR network</a></p>`,
"w8-15": `<h5>Key idea</h5><p>A perceptron's boundary is where w₁x₁ + w₂x₂ + w₃x₃ + b = 0, a flat surface. With 2 inputs that's a line, with 3 a <b>plane</b>, with more a hyperplane. It's always flat, never curved.</p>
<p class="review">Review: <a href="w08.html#limits">Limits of a single perceptron</a></p>`,
"w8-16": `<h5>Working</h5><p>Flattening turns every pixel into one input: 15 × 12 = <b>180</b> input units.</p>
<h5>Why it matters</h5><p>Even a tiny image needs many inputs. A 100 × 100 colour image needs 30,000, which is why CNNs (Week 9) avoid fully connecting every pixel.</p>
<p class="review">Review: <a href="w08.html#mlp">How big should a network be?</a></p>`,
"w8-17": `<h5>Working</h5><ol><li>Weights: every input connects to every neuron, so 4 × 3 = 12.</li><li>Biases: one per neuron, so 3.</li><li>Total = <b>15</b>.</li></ol>
<p class="review">Review: <a href="w08.html#mlp">Counting parameters</a></p>`,
"w8-18": `<h5>Working (layer by layer: inputs × outputs + outputs)</h5><ol><li>4 → 5: 4 × 5 + 5 = 25.</li><li>5 → 3: 5 × 3 + 3 = 18.</li><li>Total = <b>43</b>.</li></ol>
<h5>Common mistake</h5><p>Forgetting the biases (giving 35) or multiplying all the layer sizes together.</p>
<p class="review">Review: <a href="w08.html#mlp">Counting parameters</a></p>`,
"w8-19": `<h5>Key idea</h5><p>Without a non-linear activation, each layer just computes a weighted sum, and a weighted sum of weighted sums is still a single weighted sum. However many layers you stack, the network would act like one linear layer (one straight boundary). The non-linearity is what lets the layers build curved, complex boundaries.</p>
<p class="review">Review: <a href="w08.html#activation">Activation functions</a></p>`,
"w8-20": `<h5>Working</h5><p>ReLU(z) = max(0, z) = max(0, −2.5) = <b>0</b>. Negatives become 0; positives pass unchanged (ReLU(1.7) = 1.7).</p>
<p class="review">Review: <a href="w08.html#activation">ReLU</a></p>`,
"w8-21": `<h5>Working</h5><p>e⁰ = 1, so sigmoid(0) = 1/(1 + 1) = <b>0.5</b>.</p>
<h5>Meaning</h5><p>The sigmoid squashes any number into (0, 1). z = 0 sits in the middle: a 50/50 “probability”.</p>
<p class="review">Review: <a href="w08.html#activation">Activation functions</a></p>`,
"w8-22": `<h5>Working</h5><ol><li>Exponentiate: e³ ≈ 20.09, e¹ ≈ 2.72.</li><li>Total = 22.81.</li><li>First class = 20.09 / 22.81 = <b>0.881</b> (second = 0.119).</li></ol>
<h5>Common mistake</h5><p>Using 3/(3 + 1) = 0.75. Softmax exponentiates first, which stretches the gap between scores.</p>
<p class="review">Review: <a href="w08.html#activation">Softmax worked example</a></p>`,
"w8-23": `<h5>Key idea</h5><p>Softmax always spreads probability over the classes it knows, and the probabilities must sum to 1. A cat/dog network has no “neither” option, so a cow still gets something like cat 0.55 / dog 0.45.</p>
<h5>Lesson</h5><p>A probability-looking output doesn't mean the network recognises the input.</p>
<p class="review">Review: <a href="w08.html#activation">Softmax and the cow</a></p>`,
"w8-24": `<h5>Key idea</h5><p>Exactly-one-of-many-classes needs one output per class with <b>softmax</b> (probabilities summing to 1), trained with <b>cross-entropy</b> loss (−log of the probability given to the true class).</p>
<h5>The pairings</h5><p>Binary → sigmoid + (binary) cross-entropy · multi-class → softmax + cross-entropy · regression → linear output + MSE.</p>
<p class="review">Review: <a href="w08.html#training">Loss functions</a></p>`,
"w8-25": `<h5>Key idea</h5><p>Training adjusts each weight using the <b>gradient</b> of the loss (its slope). The slope only exists if the loss is smooth (<b>differentiable</b>). That's also why the step function isn't used inside trained networks: its slope is 0 almost everywhere.</p>
<p class="review">Review: <a href="w08.html#training">Training a network</a></p>`,
"w8-26": `<h5>Key idea</h5><p>Backpropagation works out, for <b>every weight</b>, how much the loss would change if that weight changed a little: the gradient. It starts at the output and works backwards layer by layer using the <b>chain rule</b>.</p>
<h5>Don't confuse</h5><p>The forward pass produces the prediction; gradient descent <i>uses</i> the gradients to update the weights.</p>
<p class="review">Review: <a href="w08.html#training">Backpropagation by hand</a></p>`,
"w8-27": `<h5>Key idea</h5><p>Each training step: <b>forward pass</b> (prediction) → <b>loss</b> (how wrong) → <b>backward pass</b> (gradients) → <b>update</b> (gradient descent). Repeat over all examples, for many epochs.</p>
<h5>Why this order</h5><p>You need the prediction to compute the loss, and the loss to compute the gradients.</p>
<p class="review">Review: <a href="w08.html#training">Training a network</a></p>`,
"w8-28": `<h5>Key idea</h5><p>An <b>epoch</b> is one full pass through the whole training set. Within an epoch there may be many weight updates (one per example or per mini-batch). Training usually runs for many epochs.</p>
<p class="review">Review: <a href="w08.html#training">Training a network</a></p>`,
"w8-29": `<h5>Key idea</h5><p>When training accuracy keeps climbing but validation accuracy turns down, the network is <b>overfitting</b>: memorising training data instead of learning general patterns. The best model is at the validation peak (around epoch 20).</p>
<h5>Fixes</h5><p><b>Early stopping</b> at the peak, <b>dropout</b>, more data or data augmentation, or a smaller network.</p>
<p class="review">Review: <a href="w08.html#problems">Reading learning curves</a></p>`,
"w8-30": `<h5>Key idea</h5><p>During training, dropout randomly switches off units (sets their output to 0), often half of them. The network can't depend on any single unit, so it learns more robust, spread-out patterns, which reduces overfitting.</p>
<p class="review">Review: <a href="w08.html#problems">Fighting overfitting</a></p>`,
"w8-31": `<h5>Key idea</h5><p>Tiny steps mean the loss goes down very slowly, and training can stall before reaching a good solution.</p>
<h5>Contrast</h5><p>Too <i>large</i> a learning rate causes oscillation and divergence (the loss explodes).</p>
<p class="review">Review: <a href="w08.html#problems">The learning rate</a></p>`,
"w8-32": `<h5>Working</h5><p>Always saying “not spam” gets all 99 normal emails right and misses the 1 spam: 99/100 = <b>0.99</b>.</p>
<h5>Lesson</h5><p>It catches zero spam (recall 0), so it's useless despite 99% accuracy. With imbalanced classes, check the confusion matrix.</p>
<p class="review">Review: <a href="w08.html#evaluation">Can we trust 99%?</a></p>`,
"w8-33": `<h5>Working</h5><p>Correct predictions = spam caught (6) + good emails passed (87) = 93. Accuracy = 93/100 = <b>0.93</b>.</p>
<h5>Compare</h5><p>Lower than the useless model's 0.99, yet this one actually catches spam (recall 0.6, precision 0.667).</p>
<p class="review">Review: <a href="w08.html#evaluation">Can we trust 99%?</a></p>`,
"w8-34": `<h5>Key idea</h5><p>With lots of data, even 10% is plenty for validation and testing, so <b>80/10/10</b> keeps more for training. Small datasets use 60/20/20 so the validation and test sets aren't too small to be reliable.</p>
<p class="review">Review: <a href="w08.html#problems">Data splits</a></p>`,
"w8-35": `<h5>Key idea</h5><p><b>Myth.</b> More layers add capacity, but that can mean overfitting, slower and harder training, and wasted compute. Match the size to the problem's complexity.</p>
<p class="review">Review: <a href="w08.html#evaluation">Myth or reality</a></p>`,
"w8-36": `<h5>Key idea</h5><p><b>Reality.</b> Training starts from random weights, and gradient descent can settle in different good-enough solutions depending on where it started (and on the random batch order or dropout). Results can differ slightly between runs.</p>
<p class="review">Review: <a href="w08.html#evaluation">Myth or reality</a></p>`,
"w8-37": `<h5>Key idea</h5><p><b>Myth.</b> “Hidden” just means the layer is neither the input nor the output, so you don't directly see its values from outside. You can inspect them any time.</p>
<p class="review">Review: <a href="w08.html#mlp">Multi-layer networks</a></p>`,
"w8-38": `<h5>Key idea</h5><p>The learning rate η scales how big a step each weight takes: w ← w − η × ∂J/∂w. It appears in the <b>update</b> step, not in the forward pass or the loss.</p>
<p class="review">Review: <a href="w08.html#training">Training</a></p>`,
"w8-39": `<h5>Working</h5><ol><li>Forward: z = 0.5 × 2 = 1, h = ReLU(1) = 1, ŷ = 1.5 × 1 = 1.5.</li><li>L = (ŷ − t)², whose derivative is 2(ŷ − t) = 2(1.5 − 3) = <b>−3</b>.</li></ol>
<h5>Meaning</h5><p>Negative means increasing ŷ would reduce the loss: the prediction is too low.</p>
<p class="review">Review: <a href="w08.html#training">Backprop by hand</a></p>`,
"w8-40": `<h5>Working (chain the local effects from the loss back to w₁)</h5><ol><li>∂L/∂ŷ = −3</li><li>∂ŷ/∂h = w₂ = 1.5</li><li>∂h/∂z = 1 (ReLU slope, since z &gt; 0)</li><li>∂z/∂w₁ = x = 2</li><li>Multiply: −3 × 1.5 × 1 × 2 = <b>−9</b></li></ol>
<p class="review">Review: <a href="w08.html#training">Backprop by hand</a></p>`,
"w8-41": `<h5>Working</h5><p>w₁ ← w₁ − η × gradient = 0.5 − 0.05 × (−9) = 0.5 + 0.45 = <b>0.95</b>.</p>
<h5>Check</h5><p>With w₁ = 0.95 and w₂ = 1.65, ŷ = 1.65 × 1.9 = 3.135. The loss falls from 2.25 to about 0.018, so the step worked.</p>
<p class="review">Review: <a href="w08.html#training">Backprop by hand</a></p>`,
"w8-42": `<h5>Key idea</h5><p>The chain rule multiplies the local slopes along the path. ReLU's slope is <b>0</b> for negative inputs, so the whole product, and therefore the gradient reaching w₁, is 0. That weight learns nothing from this example (a “dead” ReLU).</p>
<p class="review">Review: <a href="w08.html#training">Backprop try-it</a></p>`,
"w8-43": `<h5>Key idea</h5><p>The loss lives at the output. Each layer's gradient is the gradient from the layer above multiplied by a local derivative, so working backwards lets every step <b>reuse</b> what was just computed. One backward sweep gives all the gradients.</p>
<p class="review">Review: <a href="w08.html#training">Backpropagation</a></p>`
});
