/* Practice paper discussed in the 06/12/2026 team session ("Artificial Intelligence Quiz", 30 questions:
   10 true/false, 20 multiple choice). Not an official university paper, and it gives no marks per question.
   No answers are marked on it: every answer here is worked out from the course and the calculations were
   checked in Python. Q26 (stemming) and Q30 (NLTK) are not in this year's course, so they are offsyl. */
window.TEAM20261206 = [
/* ---------- Part A: true or false ---------- */
{id:"t1206-01",week:1,topic:"History of AI",type:"tf",src:"Team 06/12 Q1",diff:1,
 stem:"The birthplace of AI is Dartmouth College.",
 answer:true,
 explain:"<p><b>True.</b> AI as a field is dated to the <b>1956 Dartmouth workshop</b> (the Dartmouth Summer Research Project on Artificial Intelligence) at Dartmouth College, New Hampshire. That meeting adopted the name “Artificial Intelligence”, which is why Dartmouth is called the birthplace of AI.</p>"},

{id:"t1206-02",week:4,topic:"Agents",type:"tf",src:"Team 06/12 Q2",diff:1,
 stem:"An AI agent perceives the environment using actuators.",
 answer:false,
 explain:"<p><b>False.</b> An agent <b>perceives</b> through <b>sensors</b> and <b>acts</b> through <b>actuators</b>. The statement swaps the two.</p><ul><li>Robot vacuum: sensors = bump and dirt sensors, camera; actuators = wheels, brushes.</li><li>Software agent: sensors = keyboard input, files, network packets; actuators = screen output, writing files, sending packets.</li></ul>"},

{id:"t1206-03",week:1,topic:"History of AI",type:"tf",src:"Team 06/12 Q3",diff:1,
 stem:"John McCarthy coined the term Artificial Intelligence.",
 answer:true,
 explain:"<p><b>True.</b> John McCarthy introduced the term “Artificial Intelligence” in the 1955 proposal for the Dartmouth workshop, and the 1956 meeting adopted it. (Don't confuse him with Alan Turing, who proposed the Turing test in 1950, or Rosenblatt, who built the perceptron in 1957.)</p>"},

{id:"t1206-04",week:10,topic:"LLMs",type:"tf",src:"Team 06/12 Q4",diff:1,
 stem:"ChatGPT uses LSTM models.",
 answer:false,
 explain:"<p><b>False.</b> ChatGPT is built on <b>GPT</b>, which stands for <b>Generative Pre-trained Transformer</b>. It uses the <b>Transformer</b> architecture (2017), whose self-attention looks at all the tokens at once.</p><p>LSTMs are the older recurrent networks that read a sequence one token at a time. Transformers replaced them for language models because they train in parallel and handle long-range context better.</p>"},

{id:"t1206-05",week:3,topic:"Minimax",type:"tf",src:"Team 06/12 Q5",diff:1,
 stem:"In adversarial games, minimax assumes the opponent plays optimally.",
 answer:true,
 explain:"<p><b>True.</b> At every MIN node, minimax picks the child with the <b>lowest</b> value: it assumes the opponent always makes the move that is worst for MAX, i.e. plays perfectly. That's why minimax is optimal against an optimal opponent. Against a weaker opponent it is still safe, but it may miss chances to exploit their mistakes.</p>"},

{id:"t1206-06",week:10,topic:"LLMs",type:"tf",src:"Team 06/12 Q6",diff:1,
 stem:"LLMs require explicit programming for each new language or task.",
 answer:false,
 explain:"<p><b>False.</b> An LLM <b>learns</b> language from huge amounts of text: it is trained to predict the next token. Nobody writes rules for each language or task. One pre-trained model can translate, summarise, answer questions or write code just from the instructions and examples in the prompt (zero-shot or few-shot), and it can be adapted further by fine-tuning on data, not by programming.</p>"},

{id:"t1206-07",week:8,topic:"Activation functions",type:"tf",src:"Team 06/12 Q7",diff:1,
 stem:"The last layer of a typical CNN-based multiclass image classifier uses ReLU.",
 answer:false,
 explain:"<p><b>False.</b> The output layer of a multiclass classifier uses <b>softmax</b>: it turns the class scores into probabilities that are all between 0 and 1 and add up to 1.</p><p>The standard pipeline is: input → [Conv + <b>ReLU</b> → Pool] × several → flatten → dense + <b>softmax</b> → class probabilities. ReLU is used in the <b>hidden</b> layers. Its outputs are unbounded and don't add up to 1, so they can't be read as class probabilities.</p>"},

{id:"t1206-08",week:2,topic:"BFS",type:"tf",src:"Team 06/12 Q8",diff:1,
 stem:"Given branching factor <i>b</i> and depth <i>d</i>, BFS has time and space complexity O(b<sup>d</sup>).",
 answer:true,
 explain:"<p><b>True.</b> BFS generates every node down to depth d: 1 + b + b<sup>2</sup> + … + b<sup>d</sup>, which is <b>O(b<sup>d</sup>)</b> time. It also has to <b>keep</b> them in memory (the frontier alone holds about b<sup>d</sup> nodes), so space is <b>O(b<sup>d</sup>)</b> too. Exponential memory is BFS's big weakness.</p><p>Some textbook versions write O(b<sup>d+1</sup>), when the goal test happens only as a node is expanded. It is the same exponential growth, and the lecture and the past papers use O(b<sup>d</sup>).</p>"},

{id:"t1206-09",week:7,topic:"Decision trees",type:"tf",src:"Team 06/12 Q9",diff:1,
 stem:"Decision trees can be used for both classification and regression.",
 answer:true,
 explain:"<p><b>True.</b> The tree asks the same kind of yes/no questions either way. Only the leaves differ:</p><ul><li><b>Classification tree:</b> each leaf predicts a class (the majority class of the training samples that reach it). Splits are chosen with Gini or entropy.</li><li><b>Regression tree:</b> each leaf predicts a number (the average target value of the samples that reach it). Splits are chosen to reduce the squared error.</li></ul><p>That's why the standard algorithm is called CART: <b>Classification And Regression Trees</b>.</p>"},

{id:"t1206-10",week:3,topic:"Alpha-beta",type:"tf",src:"Team 06/12 Q10",diff:1,
 stem:"Alpha-beta pruning always generates the same explored search tree as unpruned minimax.",
 answer:false,
 explain:"<p><b>False.</b> Alpha-beta always gives the same <b>result</b> (root value and best move) as minimax, but it <b>skips</b> branches that can't change that result. So it usually explores a <b>smaller</b> tree.</p><p>Example: on the lecture tree (3 12 8 | 2 4 6 | 14 5 2), A22 and A23 are never looked at. Only with the worst move ordering is nothing pruned, and then the trees are the same. “Always” makes the statement false.</p>"},

/* ---------- Part B: multiple choice ---------- */
{id:"t1206-11",week:4,topic:"Task environments",type:"mcq",src:"Team 06/12 Q11",diff:2,
 stem:"Which task environment description best characterises a game of tennis?",
 options:[{id:"a",t:"Partially observable, stochastic, sequential, dynamic, continuous, multi-agent"},{id:"b",t:"Fully observable, stochastic, sequential, dynamic, continuous, single-agent"},{id:"c",t:"Fully observable, stochastic, episodic (points separate), dynamic, continuous, multi-agent"},{id:"d",t:"None of the above"}],
 answer:"a",
 explain:"<p>Go property by property:</p><ul><li><b>Partially observable:</b> you can't see the opponent's plan or the exact spin on the ball.</li><li><b>Stochastic:</b> wind and the net mean the same shot never lands in exactly the same place.</li><li><b>Sequential:</b> each shot sets up the next, and the score and fatigue carry over.</li><li><b>Dynamic:</b> the ball and the opponent keep moving while you decide.</li><li><b>Continuous:</b> positions, speeds and angles are real numbers.</li><li><b>Multi-agent:</b> there's an opponent.</li></ul><h5>Why not the others</h5><p><b>B</b> says fully observable and single-agent: there is an opponent, and you can't see their intentions. <b>C</b> says fully observable and episodic: points look separate, but they aren't independent (score, momentum, fatigue). Mock Test 1 Q4 asked the same question.</p>"},

{id:"t1206-12",week:9,topic:"CNNs",type:"mcq",src:"Team 06/12 Q12",diff:1,
 stem:"Which deep learning algorithm is best suited to image classification?",
 options:[{id:"a",t:"CNN"},{id:"b",t:"Multi-layer perceptron"},{id:"c",t:"RNN"},{id:"d",t:"LSTM"}],
 answer:"a",
 explain:"<p>A <b>convolutional neural network (CNN)</b> is designed for images. Its filters slide over the image and share weights, so the same edge or texture detector works anywhere in the picture, and it keeps the 2-D layout of the pixels.</p><h5>Why not the others</h5><ul><li><b>Multi-layer perceptron:</b> it can classify images, but it has to flatten them, which loses the spatial structure and needs one weight per pixel per neuron (far too many).</li><li><b>RNN</b> and <b>LSTM:</b> built for <b>sequences</b> (text, speech, time series), where order in time matters.</li></ul>"},

{id:"t1206-13",week:8,topic:"Overfitting",type:"mcq",src:"Team 06/12 Q13",diff:2,
 stem:"Which technique is <b>not</b> primarily intended to reduce overfitting of a neural network?",
 options:[{id:"a",t:"Pooling"},{id:"b",t:"Dropout"},{id:"c",t:"L1 and L2 regularisation"},{id:"d",t:"Early stopping"}],
 answer:"a",
 explain:"<p><b>Pooling</b> is a CNN layer whose job is to <b>shrink the feature maps</b> (downsampling) and make the network less sensitive to small shifts in position. Having fewer values in later layers can help a little against overfitting, but that isn't its main purpose.</p><p>The other three exist specifically to fight overfitting:</p><ul><li><b>Dropout:</b> randomly switches off some neurons during training so the network can't rely on any one of them.</li><li><b>L1 / L2 regularisation:</b> adds a penalty for large weights to the loss, which keeps the model simpler.</li><li><b>Early stopping:</b> stops training when the validation error starts rising, before the network memorises the training data.</li></ul>"},

{id:"t1206-14",week:7,topic:"Types of learning",type:"mcq",src:"Team 06/12 Q14",diff:1,
 stem:"Which type of learning uses only unlabelled data?",
 options:[{id:"a",t:"Unsupervised learning"},{id:"b",t:"Supervised learning"},{id:"c",t:"Semi-supervised learning"},{id:"d",t:"None of the above"}],
 answer:"a",
 explain:"<p><b>Unsupervised learning</b> gets data with no labels and finds structure in it on its own, e.g. k-means grouping points into clusters.</p><ul><li><b>Supervised:</b> every training example has a label (the right answer).</li><li><b>Semi-supervised:</b> a small amount of labelled data plus a lot of unlabelled data, so it doesn't use <i>only</i> unlabelled data.</li></ul>"},

{id:"t1206-15",week:8,topic:"Network design",type:"mcq",src:"Team 06/12 Q15",diff:1,
 stem:"Design a neural network for 5 classes when each sample has 3 features.",
 options:[{id:"a",t:"3 inputs, hidden layers, 5 outputs"},{id:"b",t:"5 inputs, hidden layers, 3 outputs"},{id:"c",t:"6 inputs, hidden layers, 10 outputs"},{id:"d",t:"Impossible"}],
 answer:"a",
 explain:"<p>The <b>input layer</b> has one neuron per <b>feature</b>: 3. The <b>output layer</b> has one neuron per <b>class</b>: 5 (with softmax, giving one probability per class). The number of hidden layers and neurons is a design choice; there is no fixed rule.</p><p><b>B</b> swaps the two. <b>C</b> doubles both for no reason.</p>"},

{id:"t1206-16",week:3,topic:"Minimax",type:"mcq",src:"Team 06/12 Q16",diff:2,
 stem:"Minimax tree with levels MAX → MIN → MAX. Leaf pairs, left to right: (20, 4), (2, 1), (100, 8), (6, 12). What is the root value?",
 fig:{type:"gametree",tree:[[[20,4],[2,1]],[[100,8],[6,12]]],root:"MAX"},
 options:[{id:"a",t:"100"},{id:"b",t:"2"},{id:"c",t:"12"},{id:"d",t:"20"}],
 answer:"c",
 explain:"<p>Work from the bottom up.</p><ol><li><b>Bottom MAX nodes</b> take the larger leaf: max(20, 4) = 20, max(2, 1) = 2, max(100, 8) = 100, max(6, 12) = 12.</li><li><b>MIN nodes</b> take the smaller child: min(20, 2) = <b>2</b> and min(100, 12) = <b>12</b>.</li><li><b>Root MAX</b> takes the larger: max(2, 12) = <b>12</b>.</li></ol><p><b>Traps:</b> 100 is the biggest leaf, but MIN would never let MAX reach it. 20 is the first MAX value, but MIN on the left picks 2 instead. This is the same tree as Mock Test 1 Q11.</p>"},

{id:"t1206-17",week:9,topic:"Pooling",type:"mcq",src:"Team 06/12 Q17",diff:2,
 stem:"Apply 2×2 average pooling (stride 2) to the input below. What is the output?",
 fig:{type:"grids",items:[{label:"Input",m:[[80,30,22,66],[90,20,70,38],[12,13,9,10],[24,15,12,9]],blocks:2}]},
 options:[{id:"a",t:"<pre>55 49\n16 10</pre>"},{id:"b",t:"<pre>90 66\n24 12</pre>"},{id:"c",t:"<pre>60 40\n20 12</pre>"},{id:"d",t:"None of the above"}],
 answer:"a",
 explain:"<p>Split the 4×4 input into four 2×2 blocks (the colours) and take the <b>average</b> of each:</p><ul><li>top-left: (80 + 30 + 90 + 20) / 4 = 220 / 4 = <b>55</b></li><li>top-right: (22 + 66 + 70 + 38) / 4 = 196 / 4 = <b>49</b></li><li>bottom-left: (12 + 13 + 24 + 15) / 4 = 64 / 4 = <b>16</b></li><li>bottom-right: (9 + 10 + 12 + 9) / 4 = 40 / 4 = <b>10</b></li></ul><p><b>Trap:</b> B looks like <b>max</b> pooling, but it isn't even that: the top-right block's maximum is 70, not 66 (max pooling gives 90 70 / 24 12). Always check whether the question says average or max.</p>"},

{id:"t1206-18",week:8,topic:"McCulloch-Pitts neuron",type:"mcq",src:"Team 06/12 Q18",diff:1,
 stem:"McCulloch–Pitts (MP) neuron with binary inputs: G = 1 if x<sub>1</sub> + x<sub>2</sub> ≥ 2, otherwise G = 0. Which logic gate is this?",
 options:[{id:"a",t:"AND"},{id:"b",t:"OR"},{id:"c",t:"XOR"},{id:"d",t:"NAND"}],
 answer:"a",
 explain:"<p>Check all four input pairs:</p><table><tr><th>x<sub>1</sub></th><th>x<sub>2</sub></th><th>x<sub>1</sub> + x<sub>2</sub></th><th>G</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>2</td><td>1</td></tr></table><p>G is 1 only when <b>both</b> inputs are 1: that's <b>AND</b>. With threshold 1 (sum ≥ 1) it would be OR. XOR can't be built from a single MP neuron at all, because it isn't linearly separable.</p>"},

{id:"t1206-19",week:2,topic:"Informed search",type:"mcq",src:"Team 06/12 Q19",diff:1,
 stem:"Which of the following is an informed search technique?",
 options:[{id:"a",t:"Breadth-first search"},{id:"b",t:"Depth-limited search"},{id:"c",t:"A* algorithm"},{id:"d",t:"None of the above"}],
 answer:"c",
 explain:"<p><b>Informed</b> (heuristic) search uses an estimate h(n) of the distance from a node to the goal. <b>A*</b> expands the node with the lowest f(n) = g(n) + h(n), so it is informed. Greedy best-first search is the other informed method in the course.</p><p>Breadth-first and depth-limited search are <b>uninformed</b>: they only use the problem definition and know nothing about where the goal is.</p>"},

{id:"t1206-20",week:10,topic:"Generative AI",type:"mcq",src:"Team 06/12 Q20",diff:1,
 stem:"ChatGPT is based on which type of AI?",
 options:[{id:"a",t:"Edge AI"},{id:"b",t:"Generative AI"},{id:"c",t:"Explainable AI"},{id:"d",t:"Artificial General Intelligence"}],
 answer:"b",
 explain:"<p>ChatGPT is <b>generative AI</b>: it produces new content (text) rather than only labelling its input. LLMs are one type of generative AI.</p><h5>Why not the others</h5><ul><li><b>Edge AI:</b> running models on local devices (phones, cameras) instead of in the cloud. ChatGPT runs in the cloud.</li><li><b>Explainable AI:</b> methods that make a model's decisions understandable to people. LLMs are hard to explain.</li><li><b>AGI:</b> a hypothetical system with human-level ability across all tasks. ChatGPT is not that.</li></ul>"},

{id:"t1206-21",week:8,topic:"Activation functions",type:"mcq",src:"Team 06/12 Q21",diff:1,
 stem:"Identify the activation function: f(30) = 30, f(20) = 20, f(0) = 0, f(−20) = 0.",
 options:[{id:"a",t:"ReLU"},{id:"b",t:"Sigmoid"},{id:"c",t:"Threshold"},{id:"d",t:"Maxout"}],
 answer:"a",
 explain:"<p>Positive inputs come out unchanged and negative inputs become 0. That's <b>ReLU</b>: f(x) = max(0, x).</p><h5>Why not the others</h5><ul><li><b>Sigmoid</b> squashes everything into (0, 1), so f(30) would be about 1, not 30, and f(0) would be 0.5.</li><li><b>Threshold</b> (step) outputs only 0 or 1, so f(30) would be 1.</li><li><b>Maxout</b> takes the maximum of several learned linear functions. ReLU is one special case of it, but the function given has a standard name: ReLU.</li></ul>"},

{id:"t1206-22",week:2,topic:"Admissible heuristics",type:"mcq",src:"Team 06/12 Q22",diff:2,
 stem:"A* search on a graph with edges A→B = 1, A→C = 1, B→G = 3, C→G = 2. Which heuristic is <b>not</b> admissible?",
 fig:{type:"graph",nodes:{A:[40,90],B:[190,30],C:[190,150],G:[340,90]},edges:[["A","B",1],["A","C",1],["B","G",3],["C","G",2]]},
 options:[{id:"a",t:"h(B) = 6"},{id:"b",t:"h(C) = 2"},{id:"c",t:"h(B) = 3"},{id:"d",t:"None of these"}],
 answer:"a",
 explain:"<p>A heuristic is <b>admissible</b> if it never <b>overestimates</b>: h(n) ≤ the real cheapest cost from n to the goal.</p><ul><li>From B, the only way to G is B→G = <b>3</b>. So h(B) can be at most 3.</li><li>From C, the only way to G is C→G = <b>2</b>. So h(C) can be at most 2.</li></ul><p><b>A:</b> h(B) = 6 > 3, so it overestimates: <b>not admissible</b>. <b>B</b> (h(C) = 2) and <b>C</b> (h(B) = 3) are equal to the true cost, which is allowed (≤, not <).</p>"},

{id:"t1206-23",week:2,topic:"DFS",type:"mcq",src:"Team 06/12 Q23",diff:2,
 stem:"A binary tree's nodes are numbered level by level from 1 to 15. What is the left-first depth-first (DFS) traversal?",
 fig:{type:"tree",levels:[["1"],["2","3"],["4","5","6","7"],["8","9","10","11","12","13","14","15"]]},
 options:[{id:"a",t:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15"},{id:"b",t:"1, 2, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15"},{id:"c",t:"1, 2, 4, 9, 8, 5, 11, 10, 3, 6, 13, 12, 7, 15, 14"},{id:"d",t:"1, 2, 3, 5, 6, 7, 8, 9, 10, 4, 12, 11, 14, 15, 13"}],
 answer:"b",
 explain:"<p>DFS goes as deep as it can down the <b>leftmost</b> branch, then backs up to the nearest unexplored child:</p><p>1 → 2 → 4 → 8, back to 4's other child 9, back up to 2's other child 5 → 10, 11, then the root's right side 3 → 6 → 12, 13, then 7 → 14, 15.</p><p>Order: <b>1, 2, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15</b>.</p><p><b>A</b> is breadth-first (level by level). <b>C</b> visits right children before left ones (9 before 8). <b>D</b> isn't any standard order.</p>"},

{id:"t1206-24",week:2,topic:"DFS",type:"mcq",src:"Team 06/12 Q24",diff:1,
 stem:"Which data structure stores nodes in depth-first search?",
 options:[{id:"a",t:"Array"},{id:"b",t:"Stack"},{id:"c",t:"Queue"},{id:"d",t:"Tree"},{id:"e",t:"Heap"}],
 answer:"b",
 explain:"<p>DFS keeps its frontier in a <b>stack</b> (LIFO: last in, first out). The node added most recently, the deepest one, is expanded next, which is exactly what makes the search go deep first.</p><ul><li><b>Queue</b> (FIFO) gives breadth-first search.</li><li><b>Heap</b> (priority queue) gives uniform-cost search, greedy search and A*.</li></ul>"},

{id:"t1206-25",week:3,topic:"Alpha-beta",type:"mcq",src:"Team 06/12 Q25",diff:2,
 stem:"Root A (MAX) has children B and C (MIN). B has children D (MAX, leaves 2, 3) and E (MAX, leaves 5, 9). Searching left-first, what are α, β at E after leaf 5 is evaluated?",
 options:[{id:"a",t:"2, 5"},{id:"b",t:"3, 5"},{id:"c",t:"5, 3"},{id:"d",t:"2, 3"}],
 answer:"c",
 explain:"<p>α = the best value MAX can already guarantee on the path; β = the best value MIN can already guarantee. Both start at α = −∞, β = +∞.</p><ol><li>A passes (−∞, +∞) down to B, and B passes it to D.</li><li><b>D</b> (MAX) sees 2 and 3, so D = <b>3</b>.</li><li><b>B</b> (MIN) now knows it can hold MAX to at most 3, so B sets <b>β = 3</b> and passes (α = −∞, β = 3) to E.</li><li><b>E</b> (MAX) sees leaf 5, so E is worth at least 5 and <b>α = 5</b>. Now <b>α = 5, β = 3</b>.</li></ol><p>Since α ≥ β, E stops: B (MIN) already has 3 and would never choose E, which is worth at least 5. So <b>leaf 9 is pruned</b>.</p><p>Some pseudocode checks v ≥ β <i>before</i> updating α, and stops there with α still −∞. The answer this question expects (and the only option that fits) is <b>α = 5, β = 3</b>.</p>"},

{id:"t1206-26",week:10,topic:"NLP",type:"mcq",src:"Team 06/12 Q26",diff:1,offsyl:true,
 stem:"What is the purpose of stemming in NLP?",
 options:[{id:"a",t:"Converting text to lowercase"},{id:"b",t:"Identifying named entities"},{id:"c",t:"Removing punctuation"},{id:"d",t:"Reducing words to their stem form"}],
 answer:"d",
 explain:"<p><b>Stemming</b> chops words down to a common root, so different forms count as the same word: “playing”, “played”, “plays” → “play”. It works by cutting off endings, so the result isn't always a real word (“studies” → “studi”).</p><p>The other options are different text-preprocessing steps: lowercasing, punctuation removal, and named-entity recognition (finding names of people, places and organisations).</p><p>Stemming isn't taught in this year's course; the course covers tokens instead.</p>"},

{id:"t1206-27",week:9,topic:"Convolution",type:"mcq",src:"Team 06/12 Q27",diff:2,
 stem:"Convolve the input with the kernel below (stride 1, no padding). What is the output?",
 fig:{type:"grids",items:[{label:"Input",m:[[0,1,1,1,0],[0,1,1,1,0],[0,1,1,0,0],[0,0,1,1,0],[0,0,1,0,0]]},{op:"∗"},{label:"Kernel",m:[[1,0,1],[1,0,1],[1,0,1]]}]},
 options:[{id:"a",t:"<pre>4 3 4\n3 4 2\n1 3 2</pre>"},{id:"b",t:"<pre>4 5 3\n3 4 3\n3 2 3</pre>"},{id:"c",t:"<pre>3 5 3\n3 4 3\n3 2 3</pre>"},{id:"d",t:"<pre>4 4 2\n3 4 3\n3 2 3</pre>"}],
 answer:"c",
 explain:"<p>A 5×5 input with a 3×3 kernel, stride 1 and no padding gives a (5 − 3 + 1) × (5 − 3 + 1) = <b>3×3</b> output. Slide the kernel over each 3×3 window, multiply cell by cell and add.</p><p>This kernel has 1s in the left and right columns and 0s in the middle, so each output = (sum of the window's <b>left column</b>) + (sum of its <b>right column</b>).</p><table><tr><th>Window (top-left at)</th><th>Left col</th><th>Right col</th><th>Output</th></tr><tr><td>row 1, col 1</td><td>0+0+0</td><td>1+1+1</td><td><b>3</b></td></tr><tr><td>row 1, col 2</td><td>1+1+1</td><td>1+1+0</td><td><b>5</b></td></tr><tr><td>row 1, col 3</td><td>1+1+1</td><td>0+0+0</td><td><b>3</b></td></tr><tr><td>row 2, col 1</td><td>0+0+0</td><td>1+1+1</td><td><b>3</b></td></tr><tr><td>row 2, col 2</td><td>1+1+0</td><td>1+0+1</td><td><b>4</b></td></tr><tr><td>row 2, col 3</td><td>1+1+1</td><td>0+0+0</td><td><b>3</b></td></tr><tr><td>row 3, col 1</td><td>0+0+0</td><td>1+1+1</td><td><b>3</b></td></tr><tr><td>row 3, col 2</td><td>1+0+0</td><td>0+1+0</td><td><b>2</b></td></tr><tr><td>row 3, col 3</td><td>1+1+1</td><td>0+0+0</td><td><b>3</b></td></tr></table><p>Output: <b>3 5 3 / 3 4 3 / 3 2 3</b>, which is <b>C</b>. <b>B</b> differs only in the top-left cell (4 instead of 3): the first window's left column is all 0s.</p>"},

{id:"t1206-28",week:9,topic:"Pooling",type:"mcq",src:"Team 06/12 Q28",diff:2,
 stem:"Apply 2×2 average pooling (stride 2) to the input below. What is the output?",
 fig:{type:"grids",items:[{label:"Input",m:[[29,15,28,184],[0,100,70,38],[12,12,7,2],[12,12,45,6]],blocks:2}]},
 options:[{id:"a",t:"<pre>15 80\n12 45</pre>"},{id:"b",t:"<pre> 0 28\n12  6</pre>"},{id:"c",t:"<pre>36 80\n12 15</pre>"},{id:"d",t:"<pre>100 70\n 12 45</pre>"}],
 answer:"c",
 explain:"<p>Split the input into four 2×2 blocks and take the <b>average</b> of each:</p><ul><li>top-left: (29 + 15 + 0 + 100) / 4 = 144 / 4 = <b>36</b></li><li>top-right: (28 + 184 + 70 + 38) / 4 = 320 / 4 = <b>80</b></li><li>bottom-left: (12 + 12 + 12 + 12) / 4 = 48 / 4 = <b>12</b></li><li>bottom-right: (7 + 2 + 45 + 6) / 4 = 60 / 4 = <b>15</b></li></ul><p><b>Traps:</b> A and D mix up values from the blocks, and B is close to the block <b>minimums</b> (those are 0, 28, 12, 2). None of them is max pooling either: that gives 100 184 / 12 45, because 184 is in the top-right block.</p>"},

{id:"t1206-29",week:10,topic:"LLMs",type:"mcq",src:"Team 06/12 Q29",diff:1,
 stem:"What is the primary purpose of large language models?",
 options:[{id:"a",t:"Invent entirely new human languages"},{id:"b",t:"Translate text only"},{id:"c",t:"Process and model large-scale natural language"},{id:"d",t:"Analyse only grammar"}],
 answer:"c",
 explain:"<p>An LLM is trained on huge amounts of text to model natural language: it learns P(next token | text so far), and by predicting one token after another it can understand and generate text. That one ability covers many tasks: answering questions, summarising, translating, writing code.</p><p>B and D say “only”, which is far too narrow. A is not what LLMs are for.</p>"},

{id:"t1206-30",week:10,topic:"NLP",type:"mcq",src:"Team 06/12 Q30",diff:1,offsyl:true,
 stem:"Which Python library is commonly used for NLP tasks?",
 options:[{id:"a",t:"NumPy"},{id:"b",t:"OpenCV"},{id:"c",t:"NLTK"},{id:"d",t:"TensorFlow"}],
 answer:"c",
 explain:"<p><b>NLTK</b> (Natural Language Toolkit) is a Python library made for working with text: tokenising, stemming, tagging parts of speech, and so on.</p><ul><li><b>NumPy:</b> arrays and numerical maths.</li><li><b>OpenCV:</b> computer vision (images and video).</li><li><b>TensorFlow:</b> a general deep-learning framework. It can be used to build NLP models, but it isn't an NLP library.</li></ul><p>Python libraries aren't taught in this year's course.</p>"}
];
