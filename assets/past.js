/* Official past papers with worked answers: ICT 2025, ICT 2024 (Q1–14), Mock Test 1 2024, In-Class Test 2 (Dec 2023),
   2022 Mock Test, ICT 2021. Answers are worked out from the course material, not copied from any marked attempt or key
   (the 2025 screenshots show one student's choices, and 13 of them are wrong; the 2021 key is wrong on 5).
   Every calculation was re-checked in Python. offsyl:true = the topic isn't taught in this year's content. */

/* ------------------------------------------------------------------ */
/* ICT 2025 (30 questions)                                             */
/* ------------------------------------------------------------------ */
window.PAST2025 = [
{id:"p25-01",week:2,topic:"Admissible heuristics",type:"mcq",src:"ICT 2025 Q1",diff:2,
 stem:"Consider the following diagram where S is the start node and G is the goal node. The numbers on the edges represent the actual distance between nodes. You are tasked with creating an admissible heuristic for the A* algorithm. If h(S), h(A) and h(B) are the estimated costs to reach the goal G from S, A and B respectively, which of the following sets of h-values is admissible?",
 fig:{"type":"graph","nodes":{"S":[160,30],"A":[60,120],"B":[260,120],"G":[160,210]},"edges":[["S","A",5],["S","B",3],["A","G",2],["B","G",6]]},
 options:[{id:"a",t:"h(S) = 7, h(A) = 2, h(B) = 5"},{id:"b",t:"h(S) = 8, h(A) = 1, h(B) = 4"},{id:"c",t:"h(S) = 7, h(A) = 0, h(B) = 7"},{id:"d",t:"h(S) = 6, h(A) = 3, h(B) = 6"}],
 answer:"a",
 explain:"<h5>Key idea</h5><p>A heuristic is <b>admissible</b> if it never <b>overestimates</b>: for every node, h(n) ≤ h*(n), the true cheapest cost from n to the goal. So first work out h* for every node, then reject any option with a value that is too big.</p><h5>Working</h5><ul><li>h*(A) = 2 (A → G).</li><li>h*(B) = 6 (B → G).</li><li>h*(S) = min(5 + 2, 3 + 6) = min(7, 9) = <b>7</b> (via A).</li></ul><p>Now check each option against h*(S) = 7, h*(A) = 2, h*(B) = 6:</p><ul><li><b>A</b>: 7 ≤ 7, 2 ≤ 2, 5 ≤ 6. All fine, so <b>admissible</b>. (Being exactly equal to the true cost is allowed.)</li><li><b>B</b>: h(S) = 8 > 7. Overestimates.</li><li><b>C</b>: h(B) = 7 > 6. Overestimates.</li><li><b>D</b>: h(A) = 3 > 2. Overestimates.</li></ul><h5>Trap</h5><p>h*(S) is the <b>cheapest</b> route (7 via A), not the first edge you see or the route via B (9). Also, h = 0 (as in C's h(A)) is always admissible on its own; C fails because of h(B).</p>"},

{id:"p25-02",week:9,topic:"CNN weight count",type:"num",src:"ICT 2025 Q2",diff:2,
 stem:"A convolutional layer uses 6 distinct filters, each having a size of 2×2. If we consider only the weights (and ignore the bias for simplicity), how many total weights are used in this layer?",
 answer:24,tol:0,
 explain:"<h5>Key idea</h5><p>Each filter has one weight per cell. A 2×2 filter has 2 × 2 = 4 weights. The filters are <b>distinct</b>, so each has its own weights; within a filter the same weights are reused (shared) at every position, so the image size doesn't matter.</p><h5>Working</h5><p>weights = number of filters × weights per filter = 6 × (2 × 2) = 6 × 4 = <b>24</b>.</p><h5>Trap</h5><p>Don't add 6 + 2 + 2 or count only one filter (4). Weight sharing means you never multiply by the number of positions the filter visits. (If the input had several channels, each filter would be 2×2×channels deep; this question gives a plain 2×2 filter, so it's 24.)</p>"},

{id:"p25-03",week:9,topic:"Convolution",type:"mcq",src:"ICT 2025 Q3",diff:2,
 stem:"Which of the filters, when applied to the given image using the convolution operation, will result in the provided feature map? Assume a stride of 1 and no padding.",
 fig:{"type":"grids","items":[{"label":"Image","m":[[1,0,1,1,0],[1,1,0,1,1],[1,1,0,1,0],[0,1,1,1,1],[1,1,1,1,0]]},{"op":"→"},{"label":"Feature map","m":[[1,0,1],[1,1,0],[1,1,0]]}]},
 options:[{id:"a",t:"0 0 0<br>1 1 0<br>1 1 1"},{id:"b",t:"1 1 1<br>1 1 0<br>1 1 1"},{id:"c",t:"1 1 1<br>1 0 1<br>1 0 0"},{id:"d",t:"1 0 0<br>0 0 0<br>0 0 0"}],
 answer:"d",
 explain:"<h5>Key idea</h5><p>Convolution: lay the 3×3 filter on a 3×3 patch of the image, multiply cell by cell, add the nine products. A 5×5 image with a 3×3 filter, stride 1, no padding gives a 3×3 feature map. To pick between options, test the <b>top-left patch</b> first and throw out anything that doesn't give the top-left value.</p><h5>Working</h5><p>Top-left patch (rows 1–3, columns 1–3):<br>1 0 1<br>1 1 0<br>1 1 0<br>The feature map's top-left value is <b>1</b>.</p><ul><li>A: 0+0+0 + 1+1+0 + 1+1+0 = 4. Wrong.</li><li>B: 1+0+1 + 1+1+0 + 1+1+0 = 6. Wrong.</li><li>C: 1+0+1 + 1+0+0 + 1+0+0 = 4. Wrong.</li><li>D: only the top-left weight is 1, so the output is just the top-left pixel of the patch = 1. ✓</li></ul><p>Confirm D everywhere: with filter D, each output equals the top-left pixel of its patch, so the feature map is simply the image's top-left 3×3 block: 1 0 1 / 1 1 0 / 1 1 0. That matches exactly. (The full maps for A, B and C would be 4 3 2 / 4 4 4 / 4 5 4, 6 5 4 / 6 6 6 / 6 7 5 and 4 5 3 / 3 5 3 / 4 5 4.)</p><h5>Trap</h5><p>A feature map full of 0s and 1s from a 0/1 image means at most one filter weight is 1. Any filter with several 1s produces sums bigger than 1.</p>"},

{id:"p25-04",week:3,topic:"Minimax",type:"num",src:"ICT 2025 Q4",diff:2,
 stem:"In the following game tree, assuming the top node is a maximizing node, the second level (▼) are minimizing nodes and the third level are maximizing nodes, what will be the value in the root node?",
 fig:{"type":"gametree","tree":[[[3,8],[6,2]],[[1,5],[9,4]]]},
 answer:6,tol:0,
 explain:"<h5>Key idea</h5><p>Minimax works <b>bottom-up</b>: each MAX node takes the largest child value, each MIN node the smallest. Note this tree has three layers of decisions: MAX → MIN → MAX → leaves.</p><h5>Working</h5><ul><li>Bottom MAX nodes: max(3, 8) = 8; max(6, 2) = 6; max(1, 5) = 5; max(9, 4) = 9.</li><li>MIN nodes: min(8, 6) = 6; min(5, 9) = 5.</li><li>Root MAX: max(6, 5) = <b>6</b>.</li></ul><h5>Trap</h5><p>Students who treat the leaves' parents as MIN (forgetting the third, MAX level) get min(3,8)=3, min(6,2)=2 … and a wrong root. Always label every level before you start.</p>"},

{id:"p25-05",week:9,topic:"Convolution",type:"tf",src:"ICT 2025 Q5",diff:1,
 stem:"When dealing with Convolutional Layers, the stride determines the depth (number of filters) of the output volume.",
 answer:false,
 explain:"<p><b>False.</b> The <b>depth</b> of a convolutional layer's output equals the <b>number of filters</b>: each filter produces one feature map. The <b>stride</b> is how far the filter moves each step; it controls the output's <b>width and height</b> (a bigger stride gives a smaller map), not its depth.</p><p>Output size (no padding) = (input − filter) / stride + 1, per side. Depth = number of filters.</p>"},

{id:"p25-06",week:2,topic:"Problem formulation",type:"mcq",src:"ICT 2025 Q6",diff:1,
 stem:"In problem formulation, what does the path cost typically calculate?",
 options:[{id:"a",t:"The expected value of the performance measure"},{id:"b",t:"The success rate of the agent"},{id:"c",t:"The number of squares visited"},{id:"d",t:"The complexity of the state space abstraction"},{id:"e",t:"An additive measure, such as the sum of distances or number of actions executed"}],
 answer:"e",
 explain:"<p>A problem is formulated with an initial state, actions, a transition model (successor function), a goal test and a <b>path cost</b>. The path cost is <b>additive</b>: the sum of the step costs along the path, for example the total kilometres driven, or the number of actions if every step costs 1.</p><p><b>Why not the others:</b> A is the definition of rationality (expected performance), not path cost. B and D are not part of a problem formulation at all. C sounds plausible for the vacuum world but is only one special case; the general definition is E.</p>"},

{id:"p25-07",week:1,topic:"Sub-fields of AI",type:"mcq",src:"ICT 2025 Q7",diff:1,
 stem:"Logic, ontologies, and semantic networks are techniques associated with which specific subfield of AI?",
 options:[{id:"a",t:"Machine Learning"},{id:"b",t:"Problem Solving and Search"},{id:"c",t:"Uncertainty and Probabilistic Models"},{id:"d",t:"Knowledge Representation and Reasoning"},{id:"e",t:"Natural Language Processing (NLP)"}],
 answer:"d",
 explain:"<p>Logic, ontologies and semantic networks are all ways of <b>representing knowledge</b> so a machine can <b>reason</b> with it. That is the Knowledge Representation &amp; Reasoning sub-field (Week 5 builds on it: propositional logic, first-order logic, resolution). Its applications are expert systems and decision support.</p><p>Search has BFS/A*/minimax; ML has regression, trees, neural networks; uncertainty has probability and Bayesian networks; NLP has parsing, translation and language models.</p>"},

{id:"p25-08",week:7,topic:"Accuracy",type:"num",src:"ICT 2025 Q8",diff:2,
 stem:"In a classification problem using an imbalanced dataset of 100 samples, 60 samples belong to Class A (Spam) and 40 belong to Class B (Not Spam). If the model predicts all 100 samples belong to Class A, what is the resulting accuracy? (State your answer as a decimal to two decimal places.)",
 answer:0.6,tol:0.001,
 explain:"<h5>Key idea</h5><p>Accuracy = correct predictions ÷ all predictions. It is a proportion, so it is always between 0 and 1.</p><h5>Working</h5><p>The model says “Spam” for everything. It is right for the 60 real spam emails and wrong for the 40 non-spam ones.<br>Accuracy = 60 / 100 = <b>0.60</b>.</p><h5>Why this question matters</h5><p>The model has learned nothing, yet scores 60%. On imbalanced data, always predicting the majority class gives an accuracy equal to the majority share. That's why you also look at precision, recall and the confusion matrix (here recall for “Not Spam” is 0).</p><h5>Trap</h5><p>An answer above 1 (like 60/40 = 1.5 or 1.66) can never be an accuracy. Divide by the <b>total</b>, not by the other class.</p>"},

{id:"p25-09",week:5,topic:"Inference by enumeration",type:"mcq",src:"ICT 2025 Q9",diff:2,
 stem:"Inference by Enumeration, which involves truth table analysis, is characterized as being complete but having what major limitation?",
 options:[{id:"a",t:"Inability to handle conjunctions"},{id:"b",t:"Failure in infinite-depth spaces"},{id:"c",t:"Reliance on heuristics"},{id:"d",t:"Exponential complexity (slow)"},{id:"e",t:"Incompleteness for Horn clauses"}],
 answer:"d",
 explain:"<p>Inference by enumeration (model checking) lists <b>every row of the truth table</b> and checks that the conclusion is true in every model where the knowledge base is true. It is sound and complete, but with n symbols there are <b>2<sup>n</sup></b> rows, so time is <b>exponential</b>: O(2<sup>n</sup>). That's why resolution and forward/backward chaining are used instead.</p><p><b>Why not the others:</b> B is the weakness of <b>depth-first search</b>, not of truth tables (a truth table is always finite). A and E are false (it handles any sentence, and it is complete). C: enumeration uses no heuristic at all.</p>"},

{id:"p25-10",week:2,topic:"BFS",type:"tf",src:"ICT 2025 Q10",diff:1,
 stem:"One of the main weaknesses of Breadth-First Search is its massive space complexity, as it keeps every node in memory.",
 answer:true,
 explain:"<p><b>True.</b> BFS must store the whole frontier (every node at the current depth), plus the explored set. Space is O(b<sup>d</sup>), the same as its time. Memory usually runs out long before time does; that's the main motivation for DFS (O(bm) space) and iterative deepening.</p>"},

{id:"p25-11",week:10,topic:"Transformers",type:"tf",src:"ICT 2025 Q11",diff:1,
 stem:"The self-attention mechanism within a Transformer calculates the relationship between every word in the input sequence and every other word to determine relevance.",
 answer:true,
 explain:"<p><b>True.</b> In self-attention, every token builds a query and compares it with the keys of <b>all</b> tokens in the sequence (itself included). The scores, after softmax, say how much each other word matters for this word, and the output is the weighted mix of their values. That's how “it” in a sentence can attend to the noun it refers to.</p>"},

{id:"p25-12",week:7,topic:"Gini index",type:"mcq",src:"ICT 2025 Q12",diff:2,
 stem:"The Gini index is an Attribute Selection Measure used in Decision Trees to quantify what?",
 options:[{id:"a",t:"The complexity of the dataset"},{id:"b",t:"The likelihood of misclassifying a randomly chosen sample (disorder/impurity)"},{id:"c",t:"The overall accuracy of the final model prediction"},{id:"d",t:"The speed of model convergence"},{id:"e",t:"The slope of the best-fit line"}],
 answer:"b",
 explain:"<p>Gini impurity = 1 − Σ p<sub>i</sub><sup>2</sup>. It is the probability that a randomly chosen sample from a node would be <b>misclassified</b> if you labelled it at random according to the node's class proportions. 0 = pure node (one class), higher = more mixed. The tree picks the split with the lowest weighted Gini.</p><p><b>Why not C:</b> Gini is measured per node while building the tree; it is not the model's accuracy. E belongs to linear regression, D to gradient descent.</p>"},

{id:"p25-13",week:7,topic:"K-means",type:"mcq",src:"ICT 2025 Q13",diff:1,
 stem:"In the K-means algorithm, after assigning all data samples to the nearest centroid, what is the next step in the iterative process?",
 options:[{id:"a",t:"Calculate the Gini index"},{id:"b",t:"Recalculate the centroids by calculating the mean of all data points in the cluster"},{id:"c",t:"Generate a confusion matrix"},{id:"d",t:"Randomly select new initial centroids"},{id:"e",t:"Stop the iteration and output the final model"}],
 answer:"b",
 explain:"<p>K-means repeats two steps: <b>(1) assign</b> each point to its nearest centroid, <b>(2) update</b> each centroid to the <b>mean</b> of the points assigned to it. It stops only when the assignments no longer change.</p><p><b>Why not the others:</b> A and C belong to decision trees and classification evaluation (K-means is unsupervised, so there are no labels for a confusion matrix). D happens only once, at the very start. E skips the update step: you can't stop until nothing changes.</p>"},

{id:"p25-14",week:7,topic:"Decision trees",type:"mcq",src:"ICT 2025 Q14",diff:1,
 stem:"What constitutes a valid “Stopping criteria” for generating a Decision Tree model?",
 options:[{id:"a",t:"When the training data and test data are merged"},{id:"b",t:"When the model achieves 100% precision"},{id:"c",t:"When all data belongs to the same class"},{id:"d",t:"When the number of leaves equals the number of features"},{id:"e",t:"When the Gini index reaches 0.5"}],
 answer:"c",
 explain:"<p>A node stops splitting when it is <b>pure</b>: all its samples belong to the same class (Gini = 0), so there is nothing left to separate. Other standard stopping rules are reaching a maximum depth, too few samples to split, or no attributes left.</p><p><b>Why not the others:</b> E is backwards: Gini 0.5 is the <b>most</b> mixed a two-class node can be, the opposite of a reason to stop. B (precision) is an evaluation metric measured after training. A would leak test data. D is not a rule.</p>"},

{id:"p25-15",week:7,topic:"Linear regression",type:"mcq",src:"ICT 2025 Q15",diff:1,
 stem:"In the linear equation y = m·x + b + e, what does the variable “y” represent in the context of linear regression?",
 options:[{id:"a",t:"The error term (residual)"},{id:"b",t:"The dependent variable (output)"},{id:"c",t:"The initial random value"},{id:"d",t:"The independent variable (input)"},{id:"e",t:"The slope"}],
 answer:"b",
 explain:"<p>y is the <b>dependent variable</b>: the output you are predicting, which depends on x. In y = m·x + b + e: x is the independent variable (input), m is the slope (weight), b is the intercept and e is the error (residual).</p>"},

{id:"p25-16",week:3,topic:"Minimax",type:"mcq",src:"ICT 2025 Q16",diff:1,
 stem:"The Minimax algorithm is designed to achieve “perfect play” for which specific category of games?",
 options:[{id:"a",t:"Games involving three or more players"},{id:"b",t:"Nondeterministic games like Backgammon"},{id:"c",t:"Deterministic, perfect-information games"},{id:"d",t:"Cooperative games"},{id:"e",t:"Games involving imperfect information like Poker"}],
 answer:"c",
 explain:"<p>Minimax gives perfect play for <b>deterministic</b> (no dice), <b>perfect-information</b> (both players see everything), two-player zero-sum games such as chess, tic-tac-toe and Go. Backgammon needs <b>expectiminimax</b> (chance nodes); poker has hidden cards; multiplayer and cooperative games need other formulations.</p>"},

{id:"p25-17",week:3,topic:"Evaluation function",type:"mcq",src:"ICT 2025 Q17",diff:2,
 stem:"What is defined as the purpose of the Evaluation function (Eval) when the search depth is limited?",
 options:[{id:"a",t:"To calculate the exact utility of a terminal state"},{id:"b",t:"To define which player has the move"},{id:"c",t:"To estimate the desirability of a position"},{id:"d",t:"To find the least-cost solution"},{id:"e",t:"To return the set of legal moves"}],
 answer:"c",
 explain:"<p>When you can't search to the end of the game, you cut off at some depth and apply <b>Eval(s)</b>: an <b>estimate</b> of how good the position is for MAX (for example, a weighted material count in chess). It replaces the true utility at non-terminal cut-off nodes.</p><p><b>Why not the others:</b> A is the <b>UTILITY</b> function, which is exact but only defined for terminal states. B is PLAYER(s), E is ACTIONS(s). D describes path-finding search, not games.</p>"},

{id:"p25-18",week:3,topic:"Alpha-beta",type:"mcq",src:"ICT 2025 Q18",diff:3,
 stem:"Which branches in this game tree will be pruned by the Alpha-Beta algorithm? (Root = MAX, second level = MIN, children examined left to right.)",
 fig:{"type":"gametree","tree":[[50,25,100],[30,15,60],[5,10,40]]},
 options:[{id:"a",t:"A22, A23, A32, A33"},{id:"b",t:"A2, A3"},{id:"c",t:"A22, A23"},{id:"d",t:"A12, A13, A23"},{id:"e",t:"A23, A32, A33"}],
 answer:"e",
 explain:"<h5>Key idea</h5><p>At a MIN node, stop as soon as its value drops to ≤ α (the best MAX can already guarantee elsewhere): MAX will never choose it.</p><h5>Working</h5><ul><li><b>A1</b> (MIN): sees 50, 25, 100 → value 25. Nothing is pruned in the first subtree (α is still −∞). Root now has α = 25.</li><li><b>A2</b> (MIN): A21 = 30, still above 25, keep going. A22 = 15 ≤ 25 → A2 is worth at most 15 < 25, so MAX won't pick it. <b>Prune A23.</b></li><li><b>A3</b> (MIN): A31 = 5 ≤ 25 → <b>prune A32 and A33.</b></li><li>Root value = max(25, ≤15, ≤5) = 25.</li></ul><p>Pruned: <b>A23, A32, A33</b>.</p><h5>Trap</h5><p>Students often think A22 is pruned too (option A), but you must see A22 to learn that A2 is bad. You can only prune what comes <b>after</b> the value that triggers the cut. The first subtree is never pruned (D).</p>"},

{id:"p25-19",week:2,topic:"Greedy best-first",type:"mcq",src:"ICT 2025 Q19",diff:1,
 stem:"The evaluation function h(n) used in Greedy Search estimates what value?",
 options:[{id:"a",t:"The straight-line distance to the initial state"},{id:"b",t:"The total estimated cost of the path through n to the goal"},{id:"c",t:"The maximum possible path cost in the graph"},{id:"d",t:"The cost from n to the closest goal"},{id:"e",t:"The known cost accumulated so far to reach n"}],
 answer:"d",
 explain:"<p>Greedy best-first search uses f(n) = <b>h(n)</b>: the estimated cost of the cheapest path from n to the <b>(closest) goal</b>, for example the straight-line distance to Bucharest. It expands whichever node looks closest to the goal.</p><p><b>The three cost words:</b> g(n) = cost so far from the start (option E, used by UCS); h(n) = estimate from n to the goal (greedy); f(n) = g(n) + h(n) = estimated total cost of the path through n (option B, used by A*). Option A measures to the wrong end of the path.</p>"},

{id:"p25-20",week:8,topic:"Neural networks",type:"tf",src:"ICT 2025 Q20",diff:1,
 stem:"Artificial Neural Networks (ANNs) are primarily useful because they can model nonlinear and complex relationships between input and output data.",
 answer:true,
 explain:"<p><b>True.</b> With hidden layers and nonlinear activations (ReLU, sigmoid), an ANN can learn curved, complex relationships that a linear model or a single perceptron cannot (XOR is the classic example). Without the nonlinear activations, any stack of layers would collapse into one linear function.</p>"},

{id:"p25-21",week:4,topic:"Agents",type:"tf",src:"ICT 2025 Q21",diff:1,
 stem:"An intelligent agent is defined by the equation: Agent = Architecture + Program.",
 answer:true,
 explain:"<p><b>True.</b> This is the textbook (Russell &amp; Norvig) and lecture definition: <b>agent = architecture + program</b>. The <b>architecture</b> is the physical computing device with its sensors and actuators; the <b>agent program</b> implements the agent function that maps percept sequences to actions.</p>"},

{id:"p25-22",week:8,topic:"Perceptron",type:"num",src:"ICT 2025 Q22",diff:1,
 stem:"What is the output y of the following perceptron (enter a value)? The inputs are 5, 8 and 1 with weights 3, −2 and 4; y = 0 if u &lt; 0 and y = 1 if u ≥ 0. (No bias is drawn, so b = 0; the diagram labels the weighted sum u as z.)",
 fig:{"type":"neuron","x":[5,8,1],"w":[3,-2,4],"b":0,"act":"y = 1 if u ≥ 0, else 0"},
 answer:1,tol:0,
 explain:"<h5>Working</h5><p>u = Σ x<sub>i</sub>w<sub>i</sub> = 5×3 + 8×(−2) + 1×4 = 15 − 16 + 4 = <b>3</b>.<br>3 ≥ 0, so y = <b>1</b>.</p><h5>Trap</h5><p>Watch the sign on −2 (8 × −2 = −16), and enter the <b>output y</b> (1), not the weighted sum u (3).</p>"},

{id:"p25-23",week:2,topic:"A* search",type:"num",src:"ICT 2025 Q23",diff:2,
 stem:"Consider the problem of finding the shortest path from <b>Lugoj</b> to <b>Bucharest</b> using the A* algorithm with the straight-line distance heuristic. The evaluation function for A* is defined as f(x) = g(x) + h(x), where g(x) is the cost of the path from the start node to node x, and h(x) is the estimated cost of the cheapest path from x to the goal. What is the value of f(Craiova)?",
 img:"img/romania.png",alt:"Romania road map with straight-line distances to Bucharest",
 answer:425,tol:0,
 explain:"<h5>Key idea</h5><p>g(Craiova) is the cost of the path A* actually uses to reach Craiova from <b>Lugoj</b>; h(Craiova) is read from the straight-line table.</p><h5>Working</h5><ul><li>Expand Lugoj: Mehadia f = 70 + 241 = 311; Timisoara f = 111 + 329 = 440.</li><li>Expand Mehadia (311): Drobeta g = 70 + 75 = 145, f = 145 + 242 = 387.</li><li>Expand Drobeta (387): Craiova g = 145 + 120 = <b>265</b>.</li><li>f(Craiova) = g + h = 265 + 160 = <b>425</b>.</li></ul><p>No other route to Craiova is cheaper (via Timisoara and Arad it's hundreds of km longer), so 425 is final.</p><h5>Trap</h5><p>Don't use h(Lugoj) or the distance from Arad (the textbook's usual start). The start here is Lugoj.</p>"},

{id:"p25-24",week:3,topic:"Minimax",type:"tf",src:"ICT 2025 Q24",diff:1,
 stem:"The Minimax algorithm is designed to achieve perfect play for deterministic, perfect-information games by choosing the move with the highest achievable payoff against the opponent's best play.",
 answer:true,
 explain:"<p><b>True.</b> This is exactly what minimax does: it assumes the opponent (MIN) always plays their best reply, and MAX picks the move whose guaranteed outcome (its minimax value) is highest. For deterministic, perfect-information two-player zero-sum games this is optimal (“perfect”) play. Compare Q16 of the same paper.</p>"},

{id:"p25-25",week:10,topic:"LLM output generation",type:"mcq",src:"ICT 2025 Q25",diff:2,
 stem:"LLM Output Generation Process: when generating a response, such as translating “I am a student” to “Soy un estudiante”, how does a Transformer-based LLM produce the final output?",
 options:[{id:"a",t:"It relies solely on the encoder output for the translation."},{id:"b",t:"It generates the target by only using the embedding and encoding layer."},{id:"c",t:"It generates the entire sequence simultaneously in the decoder."},{id:"d",t:"It outputs one word at a time, feeding that word back into the system to get the next word until an end-of-sequence token is reached."},{id:"e",t:"It generates the output by selecting the highest probability word from a fixed vocabulary."}],
 answer:"d",
 explain:"<p>Generation is <b>autoregressive</b>: the decoder predicts one token, appends it to what it has produced so far, and feeds the longer sequence back in to predict the next token: “Soy” → “Soy un” → “Soy un estudiante” → &lt;end&gt;. It stops at the end-of-sequence token.</p><p><b>Why not the others:</b> A and B leave out the decoder, which is what produces the target words. C is wrong because each word depends on the words before it, so they can't all come out at once. E describes only one step (choosing a word from the vocabulary), and the model doesn't always take the single most likely word (it can sample). It misses the word-by-word feedback loop that defines the process.</p>"},

{id:"p25-26",week:7,topic:"Confusion matrix",type:"tf",src:"ICT 2025 Q26",diff:2,
 stem:"In a confusion matrix, a False Positive (FP) occurs when the model incorrectly predicts a sample as belonging to the negative class when it actually belongs to the positive class.",
 answer:false,
 explain:"<p><b>False.</b> The statement describes a <b>False Negative</b>. Read the name as “predicted ___, and the prediction is false”:</p><ul><li><b>False Positive</b>: predicted <b>positive</b>, actually negative (a false alarm, e.g. a real email sent to spam).</li><li><b>False Negative</b>: predicted <b>negative</b>, actually positive (a miss, e.g. spam that reaches the inbox).</li></ul>"},

{id:"p25-27",week:5,topic:"First-order logic",type:"tf",src:"ICT 2025 Q27",diff:2,
 stem:"The Existential Quantifier (∃) is roughly equivalent to the conjunction (∧) of instantiations of a sentence.",
 answer:false,
 explain:"<p><b>False.</b> It's the other way round:</p><ul><li><b>∀x P(x)</b> (for all) ≈ P(a) <b>∧</b> P(b) ∧ P(c) ∧ … (a <b>conjunction</b>: it must be true for every object).</li><li><b>∃x P(x)</b> (there exists) ≈ P(a) <b>∨</b> P(b) ∨ P(c) ∨ … (a <b>disjunction</b>: true for at least one object).</li></ul><p>Memory aid: “all” needs <b>and</b>; “some” needs <b>or</b>.</p>"},

{id:"p25-28",week:1,topic:"Sub-fields of AI",type:"tf",src:"ICT 2025 Q28",diff:2,
 stem:"Adversarial search is a technique commonly applied to pathfinding and optimization problems.",
 answer:false,
 explain:"<p><b>False.</b> <b>Adversarial</b> search (minimax, alpha-beta) is for <b>games</b>: environments with an opponent whose goals conflict with yours. Pathfinding uses ordinary uninformed/informed search (BFS, UCS, A*), and optimisation uses local search; neither has an adversary.</p><p><b>Why it's tempting:</b> the Week 1 sub-fields table lists the whole “problem solving &amp; search” area with the applications “pathfinding, games, optimisation”. Match each technique to its own application: informed search → pathfinding, <b>adversarial search → games</b>.</p>"},

{id:"p25-29",week:5,topic:"CNF conversion",type:"mcq",src:"ICT 2025 Q29",diff:3,
 stem:"What is the CNF (Conjunctive Normal Form) of the expression <span class='math'>T ∨ ¬((P ∧ Q) ⇒ R)</span>? You may use the logical equivalences shown below.",
 img:"img/logic-equivalences.png",alt:"Table of standard logical equivalences",
 options:[{id:"a",t:"(T ∨ P ∨ Q) ∧ (T ∨ ¬R)"},{id:"b",t:"(T ∨ P) ∧ (T ∨ Q) ∧ (T ∨ ¬R)"},{id:"c",t:"(T ∨ P) ∧ (T ∨ (Q ∧ ¬R))"},{id:"d",t:"(T ∨ P) ∨ (Q ∧ ¬R)"}],
 answer:"b",
 explain:"<h5>Working</h5><ol><li><b>Implication elimination</b> inside the brackets: (P ∧ Q) ⇒ R ≡ ¬(P ∧ Q) ∨ R. So the expression is T ∨ ¬(¬(P ∧ Q) ∨ R).</li><li><b>De Morgan</b> on ¬(… ∨ …): ¬¬(P ∧ Q) ∧ ¬R.</li><li><b>Double negation</b>: (P ∧ Q) ∧ ¬R = P ∧ Q ∧ ¬R. Now we have T ∨ (P ∧ Q ∧ ¬R).</li><li><b>Distribute ∨ over ∧</b> (T joins each conjunct): (T ∨ P) ∧ (T ∨ Q) ∧ (T ∨ ¬R).</li></ol><p>Answer: <b>B</b>. (Checked with a full truth table over T, P, Q, R.)</p><h5>Why not the others</h5><p>A merges P and Q into one clause: (T ∨ P ∨ Q) is true when only Q is true, but the original needs <b>both</b> P and Q (they were joined by ∧). C still has an ∧ inside a bracket, so it's not CNF. D isn't CNF either (it's a disjunction containing an ∧) and isn't equivalent.</p><h5>Trap</h5><p>Here T is just a propositional symbol (a fourth variable), not “true”.</p>"},

{id:"p25-30",week:10,topic:"Generative models",type:"tf",src:"ICT 2025 Q30",diff:1,
 stem:"Variational Auto-encoders (VAE) are generative models composed of an encoder that maps input to a latent space and a decoder that generates the output or new data.",
 answer:true,
 explain:"<p><b>True.</b> A VAE's <b>encoder</b> compresses an input into a (probabilistic) point in a <b>latent space</b>; the <b>decoder</b> turns a latent point back into data. To generate something new, sample a point in the latent space and decode it. Compare GANs (generator vs discriminator) and diffusion models (learn to remove noise step by step).</p>"},
];

/* ------------------------------------------------------------------ */
/* ICT 2024 (Questions 1–14 of the paper)                              */
/* Transcribed from photos of the paper; only Q1–Q14 were captured.    */
/* The key's answers were all re-checked against the course.           */
/* ------------------------------------------------------------------ */
window.PAST2024 = [
{id:"p24-01",week:3,topic:"Alpha-beta",type:"tf",src:"ICT 2024 Q1",diff:1,
 stem:"Alpha-beta pruning reduces the number of nodes evaluated in the minimax algorithm without affecting the final result.",
 answer:true,
 explain:"<p><b>True.</b> Alpha-beta only skips branches that <b>cannot</b> change the decision: once a MIN node is already worth ≤ α (or a MAX node ≥ β), the rest of its children can't matter. The root value and the chosen move are exactly the same as plain minimax. Move ordering changes <i>how much</i> is pruned (best case O(b<sup>m/2</sup>)), never the result. The same statement appeared in 2023 (Q20).</p>"},

{id:"p24-02",week:2,topic:"Admissible heuristics",type:"mcq",src:"ICT 2024 Q2",diff:2,
 stem:"Consider the following diagram where A is the start node and G is the goal node. The edges show the actual distance from each node to the next. You are tasked to create an admissible heuristic for the A* algorithm. If h(A), h(B) and h(C) are the estimated costs to reach goal G from A, B and C respectively, which of the following h-values for A, B and C are admissible?<br><span class='small muted'>The original diagram wasn't captured in the photos. The graph below is a reconstruction: the 2025 Q1 graph with S, A, B renamed A, B, C. It fits the answer key exactly.</span>",
 fig:{"type":"graph","nodes":{"A":[160,30],"B":[60,120],"C":[260,120],"G":[160,210]},"edges":[["A","B",5],["A","C",3],["B","G",2],["C","G",6]]},
 options:[{id:"a",t:"h(A) = 2, h(B) = 2, h(C) = 7"},{id:"b",t:"h(A) = 4, h(B) = 4, h(C) = 5"},{id:"c",t:"h(A) = 7, h(B) = 2, h(C) = 5"},{id:"d",t:"h(A) = 6, h(B) = 4, h(C) = 3"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p><b>Admissible</b> = never overestimates: h(n) ≤ h*(n), the true cheapest cost from n to G. Work out h* for every node first, then reject any option with a value that's too big.</p><h5>Working</h5><ul><li>h*(B) = 2 (B → G).</li><li>h*(C) = 6 (C → G).</li><li>h*(A) = min(5 + 2, 3 + 6) = min(7, 9) = <b>7</b>.</li></ul><ul><li>A: h(C) = 7 > 6. ✗</li><li>B: h(B) = 4 > 2. ✗</li><li><b>C</b>: 7 ≤ 7, 2 ≤ 2, 5 ≤ 6. ✓ (equal to the true cost is allowed)</li><li>D: h(B) = 4 > 2. ✗</li></ul><h5>Trap</h5><p>Option A has a small h(A), which looks “safe”, but every node has to be checked: one overestimate anywhere makes the heuristic inadmissible. This is the same question as 2025 Q1 with new labels.</p>"},

{id:"p24-03",week:9,topic:"Computer vision",type:"tf",src:"ICT 2024 Q3",diff:1,
 stem:"In computer vision, image segmentation involves dividing an image into meaningful segments for easier analysis.",
 answer:true,
 explain:"<p><b>True.</b> Segmentation labels the image region by region (often pixel by pixel), for example separating road, cars and people. Compare the other vision tasks: <b>classification</b> gives one label for the whole image, <b>detection</b> draws boxes around objects, <b>segmentation</b> marks exactly which pixels belong to which object or region. That's why segmentation is the hardest of the three.</p>"},

{id:"p24-04",week:4,topic:"Agent types",type:"tf",src:"ICT 2024 Q4",diff:2,
 stem:"A simple reflex agent cannot form world models through its interactions in the environment.",
 answer:true,
 explain:"<p><b>True.</b> A simple reflex agent maps the <b>current percept</b> straight to an action with condition–action rules. It keeps no internal state, so it can't build a model of the parts of the world it can't currently see. Keeping an internal model of the world is exactly what a <b>model-based</b> reflex agent adds. (And learning from experience is what a learning agent adds; see 2023 Q10.)</p>"},

{id:"p24-05",week:1,topic:"History of AI",type:"tf",src:"ICT 2024 Q5",diff:1,
 stem:"The AI winter refers to a period of increased funding and heightened interest in artificial intelligence research.",
 answer:false,
 explain:"<p><b>False.</b> It's the opposite. An <b>AI winter</b> is a period of <b>reduced</b> funding and interest, after AI failed to deliver what had been promised. The best-known one followed the expert-systems boom (roughly 1988–93), and the earlier Lighthill report (1973) also cut funding. Periods of excitement and investment, like today's, are sometimes called an “AI spring”.</p>"},

{id:"p24-06",week:9,topic:"CNN pipeline",type:"mcq",src:"ICT 2024 Q6",diff:1,
 stem:"Which of the following is a correct order for the Convolutional Neural Network operation?",
 options:[{id:"a",t:"Convolution → flattening → max pooling → full connection"},{id:"b",t:"Max pooling → convolution → flattening → full connection"},{id:"c",t:"Convolution → max pooling → flattening → full connection"},{id:"d",t:"Flattening → max pooling → convolution → full connection"}],
 answer:"c",
 explain:"<p>A CNN first <b>convolves</b> the image to make feature maps, then <b>pools</b> them to shrink them, then <b>flattens</b> the final maps into one long vector so they can feed the <b>fully connected</b> layers that classify.</p><p><b>Why not the others:</b> after flattening (A) there is no 2-D map left to pool. Pooling first (B) would shrink the raw image before any features exist. Flattening first (D) throws away the spatial layout that convolution needs.</p>"},

{id:"p24-07",week:8,topic:"Overfitting",type:"mcq",src:"ICT 2024 Q7",diff:2,
 stem:"Which operation is <b>not</b> appropriate to reduce overfitting of a neural network?",
 options:[{id:"a",t:"Pooling"},{id:"b",t:"Data augmentation"},{id:"c",t:"Drop out layers"},{id:"d",t:"L1 and L2 regularization"}],
 answer:"a",
 explain:"<p><b>Pooling</b> is part of a CNN's architecture: it downsamples feature maps to make them smaller and less sensitive to exactly where a feature is. It isn't a technique for fighting overfitting.</p><p>The other three are standard <b>regularisation</b> methods:</p><ul><li><b>Data augmentation</b>: make extra training examples by flipping, rotating or cropping images, so the network sees more variety.</li><li><b>Dropout</b>: randomly switch off units during training, so the network can't rely on any one of them.</li><li><b>L1 / L2 regularisation</b>: add a penalty on large weights to the loss, which keeps the model simpler.</li></ul><p>Early stopping is another one taught in Week 8.</p>"},

{id:"p24-08",week:3,topic:"Minimax",type:"tf",src:"ICT 2024 Q8",diff:2,
 stem:"The minimax algorithm is only applicable to two-player, zero-sum games.",
 answer:true,
 explain:"<p><b>True</b> (the expected answer in this module). Minimax is taught as the algorithm for <b>two-player, zero-sum</b>, deterministic, perfect-information games: MAX and MIN take turns, and one player's gain is exactly the other's loss. That's the setting in which it gives perfect play. It's the answer in the photographed key, and the official 2024 Mock Test 1 answer key marks the same statement True.</p><p><b>Be aware:</b> the textbook does extend the idea to multiplayer games (each node keeps a vector of utilities) and to games with chance (expectiminimax). If a question asks about those extensions specifically, the answer changes. For this exact statement, answer True.</p>"},

{id:"p24-09",week:10,topic:"LLM limitations",type:"mcq",src:"ICT 2024 Q9",diff:1,
 stem:"Which of the following is a common limitation of Large Language Models (LLMs)?",
 options:[{id:"a",t:"They require no computational resources to operate after training."},{id:"b",t:"They can process data only in a single language."},{id:"c",t:"They can generate meaningful responses in any domain without any fine-tuning."},{id:"d",t:"They sometimes produce text that is factually incorrect or nonsensical."}],
 answer:"d",
 explain:"<p>LLMs predict likely next tokens; they don't look facts up. So they can produce fluent text that is wrong or made up: <b>hallucination</b>, a consequence of how they work rather than a bug.</p><p><b>Why not the others:</b> A is false (running a model, inference, needs a lot of compute). B is false (large models are multilingual). C is a claimed <i>strength</i>, not a limitation, and it overstates things: specialised domains often do need fine-tuning.</p>"},

{id:"p24-10",week:9,topic:"CNNs",type:"mcq",src:"ICT 2024 Q10",diff:2,
 stem:"Which of the following is an advantage of CNNs over traditional neural networks in image processing?",
 options:[{id:"a",t:"Higher computational requirements"},{id:"b",t:"Reduced model accuracy compared to traditional neural networks"},{id:"c",t:"Reduced sensitivity to the location of features in the image"},{id:"d",t:"The use of recurrent layers for memory"}],
 answer:"c",
 explain:"<p>The same filter slides over the whole image (shared weights), so a CNN detects a feature <b>wherever it appears</b>, and pooling makes the output change little if the feature shifts slightly. A fully connected network would have to learn a cat in the top-left corner and a cat in the bottom-right separately.</p><p><b>Why not the others:</b> A and B are disadvantages, not advantages (and CNNs actually need far fewer parameters). D describes RNNs. Compare 2023 Q25, which asked the same idea as “fewer parameters through shared weights”.</p>"},

{id:"p24-11",week:7,topic:"Linear regression",type:"mcq",src:"ICT 2024 Q11",diff:1,
 stem:"In Linear Regression, the ‘line of best fit’ is determined by minimizing:",
 options:[{id:"a",t:"The correlation coefficient"},{id:"b",t:"The cross-validation error"},{id:"c",t:"The binary cross-entropy"},{id:"d",t:"Mean squared error"}],
 answer:"d",
 explain:"<p>Least-squares regression chooses the slope and intercept that minimise the <b>mean squared error</b>, MSE = (1/n) Σ (y<sub>i</sub> − ŷ<sub>i</sub>)<sup>2</sup>. Minimising the MSE is the same as minimising the sum of squared residuals (2023 Q14).</p><p><b>Why not the others:</b> the correlation coefficient (A) measures how linear the data is; you don't minimise it. Cross-validation error (B) is used to evaluate or choose models, not to fit the line. Binary cross-entropy (C) is the loss for <b>classification</b> with a sigmoid output.</p>"},

{id:"p24-12",week:2,topic:"Search complexity",type:"mcq",src:"ICT 2024 Q12",diff:2,
 stem:"Given b stands for branching factor and d stands for depth, which of the following search algorithms have complexity Time: O(b<sup>d</sup>), Space: O(bd)?",
 options:[{id:"a",t:"None, all search algorithms are exponential in time and space complexity"},{id:"b",t:"Depth First Search and Iterative Deepening"},{id:"c",t:"Breadth First Search"},{id:"d",t:"Breadth First Search and Depth First Search"}],
 answer:"b",
 explain:"<p>Exponential time with <b>linear</b> space is the profile of algorithms that only keep the current path (plus siblings) in memory:</p><ul><li><b>DFS</b>: time O(b<sup>m</sup>), space O(bm), where m is the maximum depth (the question writes depth as d).</li><li><b>Iterative deepening</b>: runs depth-limited DFS with limits 0, 1, 2, …, so it keeps DFS's O(bd) space, and its time is O(b<sup>d</sup>). Re-generating the top levels adds only a small constant factor.</li></ul><p><b>Why not the others:</b> BFS (C, D) stores the whole frontier, so its space is O(b<sup>d</sup>), not O(bd). A is false because DFS and IDS are linear in space.</p>"},

{id:"p24-13",week:9,topic:"CNN parameter count",type:"num",src:"ICT 2024 Q13",diff:3,
 stem:"In a convolution layer of a CNN the input volume is 32 × 32 × 3 and 15 filters of size 3 × 3 were applied. What is the number of parameters in this convolution layer?",
 answer:420,tol:0,
 explain:"<h5>Key idea</h5><p>Each filter covers the <b>full depth</b> of the input. The input has 3 channels (RGB), so every 3 × 3 filter is really 3 × 3 × 3. Each filter also has one <b>bias</b>. The 32 × 32 width and height don't matter, because the weights are shared across positions.</p><h5>Working</h5><p>Weights per filter = 3 × 3 × 3 = 27.<br>Parameters per filter = 27 + 1 bias = 28.<br>Total = 15 × 28 = <b>420</b>.</p><h5>Traps</h5><ul><li>Forgetting the depth: 15 × (9 + 1) = 150.</li><li>Forgetting the biases: 15 × 27 = 405. “Parameters” means weights <b>and</b> biases.</li><li>Multiplying by 32 × 32: weight sharing means the image size never enters.</li></ul>"},

{id:"p24-14",week:8,topic:"Learning rate",type:"tf",src:"ICT 2024 Q14",diff:1,
 stem:"If the learning rate of a neural network is too high, the steps taken towards the minimum of the loss function might be too large. This can cause the model to overshoot the optimal solution, leading to instability and failure to converge.",
 answer:true,
 explain:"<p><b>True.</b> Gradient descent updates w ← w − η·∂L/∂w. With a learning rate η that's too big, each step jumps right over the minimum, and the loss bounces around or even grows (diverges). Too small, and training is very slow. Picking η is a trade-off between the two.</p>"},
];

/* ------------------------------------------------------------------ */
/* Mock Test 1, 2024 (Lessons 1–5, 15 questions, 50 pts)               */
/* From the official answer key.
   Every keyed answer was re-checked against the course; all hold. */
window.PASTMOCK2024 = [
{id:"m24-01",week:1,topic:"Turing test",type:"tf",pts:1,src:"2024 Mock Q1",diff:1,
 stem:"The Turing Test is a method of inquiry in artificial intelligence (AI) for determining whether a computer is capable of thinking like a human being.",
 answer:true,
 explain:"<p><b>True.</b> Turing (1950, “Computing Machinery and Intelligence”) replaced the vague question “can machines think?” with a test: a human judge chats in text with a hidden human and a hidden machine. If the judge can't reliably tell which is the machine, the machine passes. It's a test of <b>behaviour</b>: it doesn't prove the machine is conscious or truly understands.</p>"},

{id:"m24-02",week:1,topic:"Ethics",type:"tf",pts:1,src:"2024 Mock Q2",diff:1,
 stem:"Ethical issues related to AI include privacy concerns and the impact on job markets.",
 answer:true,
 explain:"<p><b>True.</b> Both are standard AI ethics concerns: <b>privacy</b> (systems trained on, or collecting, personal data; surveillance; face recognition) and <b>jobs</b> (automation replacing or changing work). Others from the course: bias and fairness, transparency/explainability, accountability, misinformation and deepfakes, safety.</p>"},

{id:"m24-03",week:5,topic:"First-order logic",type:"tf",pts:1,src:"2024 Mock Q3",diff:2,
 stem:"If we interpret the predicate Spouse(x,z) as “x is the Spouse of z”, the following FOL formula means “Everyone can be the spouse of any given person.”<br><span class='math'>∃x ∀x,y,z Spouse(x,z) ∧ Spouse(y,z) ⇒ x = y</span>",
 answer:false,
 explain:"<p><b>False.</b> Read it slowly: <i>for every x, y, z, if x is the spouse of z <b>and</b> y is the spouse of z, then x and y are the same person.</i> That says <b>each person has at most one spouse</b>. It limits spouses; it doesn't say anyone can be anyone's spouse. (The stray ∃x at the front changes nothing, because x is immediately re-bound by ∀.)</p><p><b>Pattern:</b> “∀ … A ∧ B ⇒ x = y” is always a <i>uniqueness</i> statement: there can be only one such thing. Same question as Mock Test 1 Q3.</p>"},

{id:"m24-04",week:1,topic:"Ethics",type:"tf",pts:1,src:"2024 Mock Q4",diff:1,
 stem:"Ethical issues related to AI include privacy concerns and the impact on job markets.",
 answer:true,
 explain:"<p><b>True.</b> The 2024 mock repeats Q2 word for word here. See Q2: privacy and the effect on jobs are both core AI ethics issues.</p>"},

{id:"m24-05",week:3,topic:"Alpha-beta",type:"tf",pts:1,src:"2024 Mock Q5",diff:1,
 stem:"Move ordering has no effect on Alpha-Beta pruning.",
 answer:false,
 explain:"<p><b>False.</b> Move ordering decides <b>how much</b> gets pruned. If the best moves are examined first, the bounds tighten early and many branches are cut: time drops from O(b<sup>m</sup>) to about O(b<sup>m/2</sup>), so you can search roughly twice as deep. With the worst ordering, nothing is pruned. What ordering never changes is the final minimax <b>value</b>. Mock Test 1 Q2 asked the opposite wording (“move ordering is significant”: True).</p>"},

{id:"m24-06",week:3,topic:"Minimax",type:"tf",pts:1,src:"2024 Mock Q6",diff:2,
 stem:"The minimax algorithm is only applicable to two-player, zero-sum games.",
 answer:true,
 explain:"<p><b>True</b>, according to the official 2024 answer key. Minimax is taught for <b>two-player, zero-sum</b>, deterministic, perfect-information games: MAX and MIN alternate, and one player's gain is exactly the other's loss. That's the setting where it gives perfect play, and it's how the module expects you to answer.</p><p>(The textbook does generalise the idea to multiplayer games and to chance games via expectiminimax, but for this exact statement the module's answer is True. Don't let the word “only” talk you into False.)</p>"},

{id:"m24-07",week:4,topic:"Agents",type:"mcq",pts:3,src:"2024 Mock Q7",diff:1,
 stem:"Which among the following is <b>not</b> a primary characteristic of an intelligent agent?",
 options:[{id:"a",t:"Reactivity"},{id:"b",t:"Ability to play board games"},{id:"c",t:"Proactiveness"},{id:"d",t:"Autonomy"}],
 answer:"b",
 explain:"<p>The characteristics of an intelligent agent are <b>autonomy</b> (acts without constant human control), <b>reactivity</b> (perceives the environment and responds in time), <b>proactiveness</b> (takes initiative to pursue its goals) and <b>social ability</b> (interacts with other agents). Playing board games is one possible <i>task</i>, not a defining characteristic.</p>"},

{id:"m24-08",week:5,topic:"CNF conversion",type:"mcq",pts:6,src:"2024 Mock Q8",diff:3,
 stem:"What is the CNF form for the following sentence?<br><span class='math'>(P ⇒ P) ⇔ Q</span>",
 options:[{id:"a",t:"(P ∨ ¬P ∨ ¬Q) ∧ (¬P ∨ Q) ∧ (P ∨ Q)"},{id:"b",t:"(¬P ∨ ¬Q) ∧ (¬P ∨ Q) ∧ (P ∨ Q)"},{id:"c",t:"(P ∧ ¬Q) ∨ (¬P ∧ Q) ∨ (P ∧ Q)"},{id:"d",t:"(P ∧ ¬P) ∨ (¬Q ∧ ¬P) ∨ (Q ∧ P)"}],
 answer:"a",
 explain:"<h5>Working</h5><ol><li><b>Biconditional elimination</b>: (α ⇔ β) ≡ (α ⇒ β) ∧ (β ⇒ α). So ((P ⇒ P) ⇒ Q) ∧ (Q ⇒ (P ⇒ P)).</li><li><b>Implication elimination</b> everywhere: (¬(¬P ∨ P) ∨ Q) ∧ (¬Q ∨ ¬P ∨ P).</li><li><b>De Morgan</b> on ¬(¬P ∨ P): (P ∧ ¬P). So ((P ∧ ¬P) ∨ Q) ∧ (P ∨ ¬P ∨ ¬Q).</li><li><b>Distribute ∨ over ∧</b>: (P ∨ Q) ∧ (¬P ∨ Q) ∧ (P ∨ ¬P ∨ ¬Q).</li></ol><p>Reorder the clauses and that's option <b>A</b>.</p><h5>Sanity check</h5><p>P ⇒ P is always true, so the whole sentence just means <b>Q</b>. In A, the first clause is always true (it contains P ∨ ¬P), and (¬P ∨ Q) ∧ (P ∨ Q) is true exactly when Q is true. ✓ (Checked with a truth table.)</p><h5>Why not the others</h5><p>B isn't equivalent: it forces ¬P. C and D are ORs of ANDs (DNF), not CNF, and neither equals Q.</p>"},

{id:"m24-09",week:5,topic:"CNF conversion",type:"mcq",pts:4,src:"2024 Mock Q9",diff:2,
 stem:"The CNF (clausal) form of <span class='math'>A ⇒ (B ∧ C)</span> is",
 options:[{id:"a",t:"(A ∨ B) ∧ (¬A ∨ C)"},{id:"b",t:"(¬A ∨ ¬B) ∧ (A ∨ C)"},{id:"c",t:"(A ∨ ¬B) ∧ (A ∨ ¬C)"},{id:"d",t:"(¬A ∨ B) ∧ (¬A ∨ C)"}],
 answer:"d",
 explain:"<h5>Working</h5><ol><li><b>Implication elimination</b>: A ⇒ (B ∧ C) ≡ ¬A ∨ (B ∧ C).</li><li><b>Distribute ∨ over ∧</b>: (¬A ∨ B) ∧ (¬A ∨ C).</li></ol><p>Answer: <b>D</b>. It reads naturally too: “if A then B” and “if A then C”.</p><h5>Trap</h5><p>Every clause must contain <b>¬A</b>, because A is the condition. A and B lose the ¬ on some A's, and C puts the negations on the wrong letters.</p>"},

{id:"m24-10",week:3,topic:"Minimax",type:"mcq",pts:5,src:"2024 Mock Q10",diff:2,
 stem:"The following game tree was generated using the MiniMax algorithm. The top node is MAX, the second level (▼) is MIN and the third level is MAX. What will be the value in the root node?",
 fig:{"type":"gametree","tree":[[[20,4],[2,1]],[[100,8],[6,12]]]},
 options:[{id:"a",t:"100"},{id:"b",t:"2"},{id:"c",t:"12"},{id:"d",t:"20"}],
 answer:"c",
 explain:"<h5>Working (bottom-up)</h5><ul><li>Bottom MAX nodes: max(20, 4) = 20; max(2, 1) = 2; max(100, 8) = 100; max(6, 12) = 12.</li><li>MIN nodes: min(20, 2) = 2; min(100, 12) = 12.</li><li>Root MAX: max(2, 12) = <b>12</b>.</li></ul><h5>Why the others are tempting</h5><p>100 is the biggest leaf, but MIN will never let MAX reach it. 20 is just the leftmost MAX node's value. 2 is the left MIN value. Always label MAX/MIN on every level before you start.</p>"},

{id:"m24-11",week:2,topic:"Informed search",type:"mcq",pts:2,src:"2024 Mock Q11",diff:1,
 stem:"Which of the following is an Informed Search technique?",
 options:[{id:"a",t:"Breadth first search"},{id:"b",t:"Depth first search"},{id:"c",t:"Depth limited search"},{id:"d",t:"A* algorithm"}],
 answer:"d",
 explain:"<p><b>Informed</b> (heuristic) search uses an estimate h(n) of the distance to the goal to decide what to expand next. A* uses f(n) = g(n) + h(n); greedy best-first uses h(n) alone. BFS, DFS and depth-limited search are <b>uninformed</b>: they only use the problem definition and know nothing about where the goal is.</p>"},

{id:"m24-12",week:5,topic:"Backward chaining",type:"mcq",pts:6,src:"2024 Mock Q12",diff:3,
 stem:"A knowledge base has the following rules:<br>1. P ⇒ Q &nbsp; 2. L ∧ M ⇒ P &nbsp; 3. B ∧ L ⇒ M &nbsp; 4. A ∧ B ⇒ L &nbsp; 5. A &nbsp; 6. B<br>If the query Q has to be tested using the backward chaining inference method, what sequence of the rules will be executed?",
 options:[{id:"a",t:"5, 6, 4, 2, 3, 1"},{id:"b",t:"1, 2, 4, 5, 6, 3"},{id:"c",t:"1, 5, 6, 2, 3, 4"},{id:"d",t:"5, 6, 2, 3, 4, 1"}],
 answer:"b",
 explain:"<h5>Key idea</h5><p>Backward chaining is <b>goal-driven</b>: start from the query, find a rule that concludes it, then try to prove that rule's premises one at a time, left to right.</p><h5>Working</h5><ol><li>Goal <b>Q</b>: rule <b>1</b> (P ⇒ Q) concludes Q, so the new goal is P.</li><li>Goal <b>P</b>: rule <b>2</b> (L ∧ M ⇒ P), so prove L, then M.</li><li>Goal <b>L</b>: rule <b>4</b> (A ∧ B ⇒ L), so prove A, then B.</li><li>Goal <b>A</b>: fact <b>5</b>. ✓</li><li>Goal <b>B</b>: fact <b>6</b>. ✓ So L is proved.</li><li>Goal <b>M</b>: rule <b>3</b> (B ∧ L ⇒ M). B and L are already proved. ✓ So M, then P, then Q.</li></ol><p>Sequence: <b>1, 2, 4, 5, 6, 3</b>.</p><h5>Trap</h5><p>Options A and D start from the facts (5, 6): that's <b>forward</b> chaining, which is data-driven. Backward chaining always starts with the rule that concludes the query.</p>"},

{id:"m24-13",week:2,topic:"DFS",type:"mcq",pts:5,src:"2024 Mock Q13",diff:1,
 stem:"What is the sequence of nodes visited during Depth First Search?",
 fig:{"type":"tree","levels":[["1"],["2","3"],["4","5","6","7"],["8","9","10","11","12","13","14","15"]],"hl":[]},
 options:[{id:"a",t:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15"},{id:"b",t:"1, 2, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15"},{id:"c",t:"1, 2, 4, 9, 8, 5, 11, 10, 3, 6, 13, 12, 7, 15, 14"},{id:"d",t:"13, 6, 12, 13, 7, 14, 15, 2, 4, 8, 9, 5, 10, 11"}],
 answer:"b",
 explain:"<p>DFS goes as deep as possible down the <b>leftmost</b> branch first, then backtracks: 1 → 2 → 4 → 8, back to 9, back up to 5 → 10, 11, back to the root's right side 3 → 6 → 12, 13, then 7 → 14, 15.</p><p>Order: <b>1, 2, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15</b>.</p><p><b>Why not the others:</b> A is <b>BFS</b> (level by level); the 2022 mock asked that version. C takes the children right-to-left. D doesn't start at the root.</p>"},

{id:"m24-14",week:3,topic:"Alpha-beta",type:"mcq",pts:6,src:"2024 Mock Q14",diff:3,
 stem:"If alpha-beta pruning is used in the following tree, which of the following gives the alpha and beta values (α, β) of node E? (A is MAX; B and C are MIN; D, E, F and G are MAX; leaves left to right: 2, 3 | 5, 9 | 0, 1 | 7, 5.)",
 img:"img/past2024m1-alphabeta.jpg",alt:"Game tree: A (MAX) has children B and C (MIN); B has D and E, C has F and G (MAX); leaves 2,3 under D, 5,9 under E, 0,1 under F, 7,5 under G",
 options:[{id:"a",t:"2, 5"},{id:"b",t:"3, 5"},{id:"c",t:"5, 3"},{id:"d",t:"3, 9"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p>α = the best value MAX can already guarantee on the path; β = the best (lowest) value MIN can already guarantee. A node is pruned as soon as α ≥ β.</p><h5>Working (left to right)</h5><ol><li>A starts with α = −∞, β = +∞ and passes them down to B, then D.</li><li><b>D</b> (MAX) sees 2, then 3, so D = 3.</li><li>Back at <b>B</b> (MIN): B's β becomes min(+∞, 3) = <b>3</b>. B passes α = −∞, β = 3 down to E.</li><li><b>E</b> (MAX) sees its first leaf, 5: α = max(−∞, 5) = <b>5</b>. Now α = 5 ≥ β = 3, so E stops, and the leaf 9 is pruned.</li></ol><p>So at E: <b>α = 5, β = 3</b> (option C).</p><h5>Trap</h5><p>Order matters: the options are (α, β). B (3, 5) swaps them. A and D mix up values from D's leaves with E's.</p>"},

{id:"m24-15",week:2,topic:"A* search",type:"num",pts:7,src:"2024 Mock Q15",diff:2,
 stem:"A* is applied to the problem of getting from <b>Craiova</b> to <b>Bucharest</b> using the straight-line distance heuristic. What is the cost for Pitesti after applying the evaluation function f(x) = g(x) + h(x)?",
 img:"img/romania.png",alt:"Romania road map with straight-line distances to Bucharest",
 answer:236,tol:0,
 explain:"<h5>Working</h5><ul><li>Craiova's neighbours are Pitesti (138), Rimnicu Vilcea (146) and Drobeta (120). Expanding Craiova gives Pitesti <b>g = 138</b>.</li><li>h(Pitesti) = <b>98</b> from the straight-line table on this map.</li><li>f(Pitesti) = 138 + 98 = <b>236</b>.</li></ul><p>The longer route via Rimnicu Vilcea would give g = 146 + 97 = 243, so 236 stands.</p><h5>Trap</h5><p>Some printings of the textbook table give Pitesti 100 (which would make it 238). Always read h from the map the question gives you: here it's 98.</p>"}
];

/* ------------------------------------------------------------------ */
/* In-Class Test 2, December 2023 (29 of 30 questions, 95 points)     */
/* From screenshots of the online paper. Options are the real ones    */
/* where the screenshot shows them; where it cuts them off they are   */
/* written here and the question says so. Q23 is left out: its third  */
/* input value is hidden, and the answer depends on it.               */
/* ------------------------------------------------------------------ */
window.PAST2023 = [
{id:"p23-01",week:2,topic:"BFS",type:"mcq",pts:3,src:"ICT 2023 Q1",diff:1,
 stem:"Given b stands for branching factor and d stands for depth, what is the time and space complexity of Breadth-First Search?",
 options:[{id:"a",t:"Time: O(b<sup>d</sup>), Space: O(b<sup>d</sup>)"},{id:"b",t:"Time: O(bd), Space: O(b<sup>d</sup>)"},{id:"c",t:"Time: O(b<sup>d</sup>), Space: O(bd)"},{id:"d",t:"Time: O(bd), Space: O(bd)"}],
 answer:"a",
 explain:"<p>BFS generates every node down to depth d: 1 + b + b<sup>2</sup> + … + b<sup>d</sup> = <b>O(b<sup>d</sup>)</b> time. It also has to <b>keep</b> all of them (the whole frontier at depth d is b<sup>d</sup> nodes), so space is <b>O(b<sup>d</sup>)</b> too. That memory cost is BFS's big weakness.</p><h5>Why not the others</h5><p>C is <b>DFS</b>'s profile (exponential time, linear space): the 2021 paper and Mock Test 1 ask the DFS version with these same four options, so read which algorithm the question names. B and D are impossible: time can never be smaller than space, because every node stored had to be generated first.</p>"},

{id:"p23-02",week:2,topic:"BFS",type:"mcq",pts:6,src:"ICT 2023 Q2",diff:2,
 stem:"Consider a state space where the start state is number 1 and each state k has three successors: numbers 4k, 4k + 1 and 4k + 2. So the successors of state 1 are 4, 5 and 6, the successors of state 4 are 16, 17 and 18, and so on. Which of the following describes the order of nodes visited using breadth first search to a depth of 2? (Hint: draw a graph.)",
 options:[{id:"a",t:"1, 4, 16, 5, 20, 6, 24, 17, 18, 21, 22, 25, 26"},{id:"b",t:"1, 4, 5, 6, 16, 20, 24, 17, 21, 25, 18, 22, 26"},{id:"c",t:"1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26"},{id:"d",t:"1, 4, 16, 17, 18, 5, 20, 21, 22, 6, 24, 25, 26"}],
 answer:"c",
 explain:"<h5>Working</h5><ul><li>Depth 0: <b>1</b>.</li><li>Depth 1 (children of 1): 4, 5, 6.</li><li>Depth 2: children of 4 = 16, 17, 18; of 5 = 20, 21, 22; of 6 = 24, 25, 26.</li></ul><p>BFS visits level by level, and within a level in the order the parents were expanded: <b>1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26</b>.</p><h5>Why not the others</h5><p>D is <b>DFS</b> (go deep under 4 first). B takes the first child of every parent, then the second children: right level, wrong order within it. A is a jumbled mix. The same question was on the 2022 mock (Q10) with the letters in a different order.</p>"},

{id:"p23-03",week:7,topic:"Regression vs classification",type:"tf",pts:1,src:"ICT 2023 Q3",diff:1,
 stem:"Regression analysis can be applied to predict both numerical and categorical outcomes.",
 answer:false,
 explain:"<p><b>False.</b> <b>Regression</b> predicts a <b>continuous number</b> (house price, petal width). Predicting a <b>category</b> (spam / not spam, Iris species) is <b>classification</b>. Both are supervised learning, but the type of output decides which one you're doing.</p><p><b>If you know logistic regression:</b> despite its name it is a <b>classification</b> method (it outputs a class probability). In this course, “regression” means predicting a number, which is the distinction this question tests.</p>"},

{id:"p23-04",week:5,topic:"Validity",type:"tf",pts:1,src:"ICT 2023 Q4",diff:1,
 stem:"In propositional logic, the statement “P AND NOT P” (<span class='math'>P ∧ ¬P</span>) is an example of a tautology.",
 answer:false,
 explain:"<p><b>False.</b> P ∧ ¬P says “P is true <b>and</b> P is false”, which can never happen: it is false in every model, so it's a <b>contradiction</b> (unsatisfiable). A <b>tautology</b> (valid sentence) is true in every model, for example P ∨ ¬P.</p><table><tr><th>P</th><th>¬P</th><th>P ∧ ¬P</th><th>P ∨ ¬P</th></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>F</td><td>T</td></tr></table>"},

{id:"p23-05",week:2,topic:"A* search",type:"num",pts:6,src:"ICT 2023 Q5",diff:2,
 stem:"Consider the problem of finding the shortest path from <b>Neamt</b> to <b>Bucharest</b> using the A* algorithm with the straight-line distance heuristic. The evaluation function is f(x) = g(x) + h(x), where g(x) is the cost of the path from the start node to x and h(x) is the estimated cost of the cheapest path from x to the goal. What is the value of f(Urziceni)?",
 img:"img/romania.png",alt:"Romania road map with straight-line distances to Bucharest",
 answer:401,tol:0,
 explain:"<h5>Working</h5><p>From Neamt there is only one way towards Bucharest: Neamt → Iasi → Vaslui → Urziceni.</p><ul><li>g(Urziceni) = 87 + 92 + 142 = <b>321</b>.</li><li>h(Urziceni) = <b>80</b> (straight-line table).</li><li>f(Urziceni) = 321 + 80 = <b>401</b>.</li></ul><h5>Trap</h5><p>Don't add the final 85 km to Bucharest into g (that's after Urziceni), and don't use h(Neamt) = 234.</p>"},

{id:"p23-06",week:8,topic:"Counting weights",type:"mcq",pts:4,src:"ICT 2023 Q6",diff:2,
 stem:"If a neural network has an input layer with 10 neurons, one hidden layer with 30 neurons, and an output layer with 5 neurons, how many weights are there in the network (assuming full connectivity between layers)?",
 options:[{id:"a",t:"300"},{id:"b",t:"200"},{id:"c",t:"450"},{id:"d",t:"150"},{id:"e",t:"45"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p>Fully connected: every neuron in one layer connects to every neuron in the next, so the weights between two layers = (size of the first) × (size of the second).</p><h5>Working</h5><p>Input → hidden: 10 × 30 = 300.<br>Hidden → output: 30 × 5 = 150.<br>Total = 300 + 150 = <b>450</b>.</p><h5>Why not the others</h5><p>A (300) counts only input → hidden, and D (150) only hidden → output. E (45) adds up the neurons, not the connections. If a question asks for all <b>parameters</b>, add one bias per hidden and output neuron: 450 + 30 + 5 = 485.</p>"},

{id:"p23-07",week:10,topic:"LLMs",type:"tf",pts:1,src:"ICT 2023 Q7",diff:1,
 stem:"Large Language Models (LLMs) like GPT-3 generate responses based on patterns learned during their initial training phase, rather than from real-time learning during user interactions.",
 answer:true,
 explain:"<p><b>True.</b> An LLM's weights are fixed after training. When you chat with it, it predicts the next token from the patterns stored in those weights plus whatever is in the current context window. It doesn't update its weights from your conversation. (That's also why it has a knowledge cut-off and can hallucinate.)</p>"},

{id:"p23-08",week:9,topic:"Convolution",type:"mcq",pts:6,src:"ICT 2023 Q8",diff:2,
 stem:"The convolution operation between which filter (choice) and the image below results in the given feature map? <i>(The screenshot cuts off the options, so the four below are written for this page. The correct filter is the only 0/1 filter that produces this map.)</i>",
 fig:{"type":"grids","items":[{"label":"Image","m":[[1,1,1,0,0],[0,1,1,1,0],[0,0,1,1,1],[0,0,1,1,0],[0,1,1,0,0]]},{"op":"→"},{"label":"Feature map","m":[[2,3,2],[2,3,3],[3,3,2]]}]},
 options:[{id:"a",t:"0 1 0<br>1 1 1<br>0 1 0"},{id:"b",t:"1 0 0<br>1 0 1<br>0 1 0"},{id:"c",t:"0 0 1<br>1 0 1<br>0 1 0"},{id:"d",t:"1 0 1<br>1 0 1<br>0 1 0"}],
 answer:"c",
 explain:"<h5>Method</h5><p>Slide the filter over the image (stride 1, no padding), multiply overlapping cells and add. Test each option on one cell, throw out the ones that don't match, then check the survivors on another cell.</p><p><b>Top-left</b> should be <b>2</b>. Patch (rows 1–3, columns 1–3): 1 1 1 / 0 1 1 / 0 0 1.</p><ul><li>A: 0+1+0 + 0+1+1 + 0+0+0 = 3 ✗</li><li>B: 1+0+0 + 0+0+1 + 0+0+0 = 2 ✓</li><li>C: 0+0+1 + 0+0+1 + 0+0+0 = 2 ✓</li><li>D: 1+0+1 + 0+0+1 + 0+0+0 = 3 ✗</li></ul><p><b>Top-middle</b> should be <b>3</b>. Patch (rows 1–3, columns 2–4): 1 1 0 / 1 1 1 / 0 1 1.</p><ul><li>B: 1+0+0 + 1+0+1 + 0+1+0 = 4 ✗</li><li><b>C</b>: 0+0+0 + 1+0+1 + 0+1+0 = 3 ✓</li></ul><p>Answer: <b>C</b>. Its full feature map is 2 3 2 / 2 3 3 / 3 3 2, an exact match (checked by computer, and it is the only filter of 0s and 1s that gives this map). For comparison, A gives 3 5 3 / 2 4 5 / 2 4 3 (that's the 2022 and 2021 question), B gives 2 4 3 / 1 3 4 / 2 2 2 and D gives 3 4 3 / 2 4 4 / 3 3 3.</p><h5>Trap</h5><p>This filter isn't symmetric, so slide it exactly as printed, without flipping it. Two options match the first cell, so never stop after one position.</p>"},

{id:"p23-09",week:7,topic:"K-means",type:"mcq",pts:3,src:"ICT 2023 Q9",diff:1,
 stem:"In K-Means clustering, the ‘K’ represents:",
 options:[{id:"a",t:"The number of data points"},{id:"b",t:"The distance between clusters"},{id:"c",t:"The dimensionality of the data"},{id:"d",t:"The number of features in the dataset"},{id:"e",t:"The number of clusters to be formed"}],
 answer:"e",
 explain:"<p>K is the <b>number of clusters</b> (and so the number of centroids) you ask the algorithm to find. You choose it in advance, for example with the elbow method.</p><p><b>Why not the others:</b> the number of data points, features or dimensions comes from the dataset, not from you, and the distance between clusters is something the algorithm produces. Don't confuse it with the K in <b>K-nearest neighbours</b> (the number of neighbours that vote).</p>"},

{id:"p23-10",week:4,topic:"Agent types",type:"tf",pts:1,src:"ICT 2023 Q10",diff:1,
 stem:"A simple reflex agent can learn from its experiences in the environment.",
 answer:false,
 explain:"<p><b>False.</b> A simple reflex agent acts only on the <b>current percept</b> using fixed condition–action rules (“if dirty then suck”). It has no memory of the past and no way to improve its rules. Learning from experience is what a <b>learning agent</b> adds (critic, learning element, problem generator).</p>"},

{id:"p23-11",week:3,topic:"Alpha-beta",type:"mcq",pts:6,src:"ICT 2023 Q11",diff:3,
 stem:"Which branches in this game tree will be pruned by the Alpha-Beta algorithm? (Root = MAX, second level = MIN, children examined left to right.) <i>(The screenshot cuts off after option C. The correct answer isn't among A–C, so option D is added here.)</i>",
 fig:{"type":"gametree","tree":[[10,9,5],[6,7,9],[4,8,11]]},
 options:[{id:"a",t:"A13, A22, A23"},{id:"b",t:"A2, A3"},{id:"c",t:"A12, A13, A33"},{id:"d",t:"A32, A33"}],
 answer:"d",
 explain:"<h5>Working</h5><ul><li><b>A1</b> (MIN): min(10, 9, 5) = 5. Root α = 5.</li><li><b>A2</b> (MIN): A21 = 6 > 5, keep going; A22 = 7, A23 = 9 → value 6. None of these is ≤ α, so nothing is pruned here. Root α = 6.</li><li><b>A3</b> (MIN): A31 = 4 ≤ 6, so A3 can't beat 6. <b>Prune A32 and A33.</b></li><li>Root value = 6.</li></ul><h5>Why not the others</h5><p>The first MIN node is never pruned (there is no α yet), which rules out A12 and A13 in A and C. A2 can't be pruned either: every leaf under it is above α = 5. B (A2, A3) would skip two whole MIN nodes, but both have to be visited: A2's leaves are all above α, and A3 can only be cut off after A31 = 4 has been seen.</p>"},

{id:"p23-12",week:11,topic:"Reinforcement learning",type:"tf",pts:1,src:"ICT 2023 Q12",diff:1,
 stem:"Reinforcement learning algorithms require a labeled dataset for training, similar to supervised learning algorithms.",
 answer:false,
 explain:"<p><b>False.</b> In RL nobody gives the agent the correct answers. It learns by <b>trial and error</b>: it acts in an environment and gets a <b>reward</b> signal, often delayed, then improves its policy to maximise total reward. Labels are what make supervised learning supervised.</p>"},

{id:"p23-13",week:10,topic:"GANs",type:"mcq",pts:3,src:"ICT 2023 Q13",diff:1,
 stem:"In GANs, the Generator's performance is improved based on feedback from: <i>(The screenshot shows options A–C only.)</i>",
 options:[{id:"a",t:"An external labeled dataset"},{id:"b",t:"The Discriminator"},{id:"c",t:"A separate validation dataset"}],
 answer:"b",
 explain:"<p>A GAN has two networks playing against each other. The <b>generator</b> makes fake samples; the <b>discriminator</b> tries to tell fake from real. The generator is trained using the <b>discriminator's</b> judgement: it changes so that its fakes are more often classified as real. Both improve together.</p><p><b>Why not the others:</b> the generator never sees labels (A); the real images go to the discriminator, not to the generator. A validation set (C) is for measuring a model, not for training signals.</p>"},

{id:"p23-14",week:7,topic:"Linear regression",type:"mcq",pts:3,src:"ICT 2023 Q14",diff:1,
 stem:"In Linear Regression, the ‘line of best fit’ is determined by minimizing:",
 options:[{id:"a",t:"The correlation coefficient"},{id:"b",t:"The cross-validation error"},{id:"c",t:"The maximum likelihood"},{id:"d",t:"The sum of squared residuals"},{id:"e",t:"The sum of absolute errors"}],
 answer:"d",
 explain:"<p>Least squares: choose the slope and intercept that minimise <b>Σ (y<sub>i</sub> − ŷ<sub>i</sub>)<sup>2</sup></b>, the sum of squared residuals (equivalently the MSE).</p><h5>Why not the others</h5><ul><li>A: the correlation coefficient measures how well a line fits; you don't minimise it.</li><li>B: cross-validation error is used to compare models, not to fit the line.</li><li>C: likelihood is <b>maximised</b>, never minimised.</li><li>E: minimising absolute errors is a different method (least absolute deviations), not the standard line of best fit. Squaring punishes big errors more and has a neat closed-form solution.</li></ul>"},

{id:"p23-15",week:7,topic:"K-means",type:"tf",pts:1,src:"ICT 2023 Q15",diff:1,
 stem:"The objective of K-Means clustering is to minimize the variance within each cluster.",
 answer:true,
 explain:"<p><b>True.</b> K-means minimises the <b>within-cluster sum of squares</b> (WCSS): the total squared distance from each point to its cluster's centroid. That is exactly the variance within the clusters. The elbow method plots WCSS against K.</p>"},

{id:"p23-16",week:2,topic:"State space",type:"mcq",pts:3,src:"ICT 2023 Q16",diff:1,
 stem:"State space in the context of AI refers to:",
 options:[{id:"a",t:"The physical space where an AI robot operates"},{id:"b",t:"The memory space allocated for an AI program"},{id:"c",t:"The physical space where an AI agent operates"},{id:"d",t:"The computational complexity of an algorithm"},{id:"e",t:"The set of all possible states in which a problem can exist"}],
 answer:"e",
 explain:"<p>The <b>state space</b> is every state reachable from the initial state by any sequence of actions, usually drawn as a graph (states = nodes, actions = edges). A <b>solution</b> is a path through it.</p><p><b>Why not the others:</b> “space” here isn't physical space (A, C) or memory (B), and it isn't complexity (D). A robot's state space can include its position, but it is the abstract set of configurations, not the room.</p>"},

{id:"p23-17",week:3,topic:"Minimax",type:"num",pts:5,src:"ICT 2023 Q17",diff:1,
 stem:"In the following game tree generated using the MiniMax algorithm, what will be the value in the root node? (Root = MAX, second level = MIN.)",
 fig:{"type":"gametree","tree":[[5,6,10],[11,8,9],[2,3,9]]},
 answer:8,tol:0,
 explain:"<h5>Working</h5><ul><li>MIN nodes: min(5, 6, 10) = 5; min(11, 8, 9) = 8; min(2, 3, 9) = 2.</li><li>Root MAX: max(5, 8, 2) = <b>8</b>.</li></ul><h5>Trap</h5><p>The biggest leaf (11) is not the answer: MIN would never let MAX reach it, and would choose 8 instead.</p>"},

{id:"p23-18",week:2,topic:"Heuristics",type:"mcq",pts:3,src:"ICT 2023 Q18",diff:1,
 stem:"In AI, a heuristic is best described as:",
 options:[{id:"a",t:"A rule or method that helps in solving problems more efficiently"},{id:"b",t:"The final solution to a problem"},{id:"c",t:"A metric for evaluating the accuracy of a model"},{id:"d",t:"A detailed algorithm guaranteeing the optimal solution"},{id:"e",t:"A data structure used for storing states"}],
 answer:"a",
 explain:"<p>A heuristic is a <b>rule of thumb</b> that makes search faster. In search it's h(n), an estimate of how far n is from the goal (for example, straight-line distance), which guides greedy search and A* towards promising nodes.</p><p><b>Why not the others:</b> D is the classic trap: a heuristic alone guarantees nothing (A* is only optimal when its heuristic is admissible). It isn't the solution (B), an accuracy metric (C) or a data structure like the frontier (E).</p>"},

{id:"p23-19",week:2,topic:"Admissible heuristics",type:"mcq",pts:6,src:"ICT 2023 Q19",diff:2,
 stem:"In the diagram, A is the start node and G is the goal node; the arcs show the actual distance from one node to the next (A to B is 1, A to C is 1, B to G is 3 and C to G is 2). You are tasked to create an admissible heuristic for the A* algorithm. If h(B) and h(C) are the estimated costs to reach G from B and C, which of the following h-values for B and C are admissible? <i>(The screenshot shows only option A; B–D are written for this page.)</i>",
 fig:{"type":"graph","nodes":{"A":[50,100],"B":[190,40],"C":[190,160],"G":[330,100]},"edges":[["A","B",1],["A","C",1],["B","G",3],["C","G",2]]},
 options:[{id:"a",t:"h(B) = 4, h(C) = 3"},{id:"b",t:"h(B) = 3, h(C) = 2"},{id:"c",t:"h(B) = 2, h(C) = 3"},{id:"d",t:"h(B) = 5, h(C) = 2"}],
 answer:"b",
 explain:"<h5>Working</h5><p>True costs to the goal: h*(B) = 3 (B → G), h*(C) = 2 (C → G). Admissible means it never overestimates: h(B) ≤ 3 <b>and</b> h(C) ≤ 2.</p><ul><li>A: 4 > 3 and 3 > 2. ✗</li><li><b>B</b>: 3 ≤ 3 and 2 ≤ 2. ✓ (equal to the true cost is allowed)</li><li>C: h(C) = 3 > 2. ✗</li><li>D: h(B) = 5 > 3. ✗</li></ul><p>The 2021 paper asked the reverse (which one is <b>not</b> admissible) on the same graph.</p>"},

{id:"p23-20",week:3,topic:"Alpha-beta",type:"tf",pts:1,src:"ICT 2023 Q20",diff:1,
 stem:"Alpha-beta pruning reduces the number of nodes evaluated in the minimax algorithm without affecting the final result.",
 answer:true,
 explain:"<p><b>True.</b> Alpha-beta only skips branches that <b>cannot</b> affect the decision, so the root value and the chosen move are exactly the same as plain minimax. Good move ordering prunes more (best case O(b<sup>m/2</sup>)), but never changes the answer.</p>"},

{id:"p23-21",week:9,topic:"Deep learning",type:"mcq",pts:3,src:"ICT 2023 Q21",diff:1,
 stem:"The term ‘Deep’ in Deep Learning refers to:",
 options:[{id:"a",t:"The complexity of algorithms used"},{id:"b",t:"The depth of the analysis performed"},{id:"c",t:"The number of layers in the neural network"},{id:"d",t:"The level of accuracy achieved"}],
 answer:"c",
 explain:"<p>“Deep” means the network has <b>many layers</b> stacked between input and output (many hidden layers). Each layer learns features built from the previous layer's features: edges → shapes → objects.</p><p><b>Why not the others:</b> they all read “deep” in its everyday sense (complex, thorough, accurate). In deep learning it is a structural word: depth = number of layers.</p>"},

{id:"p23-22",week:1,topic:"History of AI",type:"tf",pts:1,src:"ICT 2023 Q22",diff:1,
 stem:"The development of neural networks began in the 1940s.",
 answer:true,
 explain:"<p><b>True.</b> In <b>1943</b> McCulloch and Pitts proposed a Boolean circuit model of the brain, the first artificial neuron. Rosenblatt's perceptron followed in 1957, and deep learning took off much later (AlexNet, 2012).</p>"},

{id:"p23-24",week:7,topic:"Decision trees",type:"tf",pts:1,src:"ICT 2023 Q24",diff:1,
 stem:"In decision trees, the Gini impurity measure and information gain are both commonly used criteria for making splits in classification tasks.",
 answer:true,
 explain:"<p><b>True.</b> Both are attribute selection measures. <b>Gini impurity</b> (used by CART): choose the split with the lowest weighted Gini. <b>Information gain</b> (based on entropy, used by ID3/C4.5): choose the split that reduces entropy the most. They usually pick similar splits.</p>"},

{id:"p23-25",week:9,topic:"CNNs",type:"mcq",pts:3,src:"ICT 2023 Q25",diff:2,
 stem:"Which of the following is an advantage of CNNs over traditional neural networks in image processing?",
 options:[{id:"a",t:"Reduced sensitivity to the location of features in the image"},{id:"b",t:"Decreased training time compared to traditional neural networks"},{id:"c",t:"The use of recurrent layers for memory"},{id:"d",t:"Higher computational requirements"}],
 answer:"a",
 explain:"<p>A convolutional filter uses the <b>same weights</b> at every position of the image, so it finds an edge or an eye <b>wherever it appears</b>, and pooling makes small shifts matter even less. A fully connected network has separate weights for every pixel, so a cat in the top-left and a cat in the bottom-right look completely different to it. This is why CNNs are said to be (roughly) <b>translation invariant</b>.</p><h5>Why not the others</h5><p>B: sharing weights means fewer parameters, but CNNs on real images are still slow to train (that's why GPUs matter); faster training isn't the advantage being asked about. C: recurrent layers belong to RNNs. D is a cost, not an advantage.</p>"},

{id:"p23-26",week:9,topic:"CNNs",type:"tf",pts:1,src:"ICT 2023 Q26",diff:1,
 stem:"In CNNs, convolutional layers are used to extract features from input data such as images.",
 answer:true,
 explain:"<p><b>True.</b> Each filter in a convolutional layer responds to a pattern (an edge, a corner, a texture) and produces a <b>feature map</b> showing where that pattern appears. Stacking layers builds more complex features, which the fully connected layers at the end use to classify.</p>"},

{id:"p23-27",week:5,topic:"Resolution",type:"mcq",pts:7,src:"ICT 2023 Q27",diff:2,
 stem:"Using the premises 1, 2 and 3 provided, which one of the options below can be proven using Propositional Resolution?<br>Premises: 1. <span class='math'>P ⇒ R</span> 2. <span class='math'>P ⇒ Q</span> 3. <span class='math'>R ⇒ S</span><br><i>(The screenshot cuts off the options, so these are written for this page. Exactly one of them follows from the premises.)</i>",
 options:[{id:"a",t:"S ⇒ P"},{id:"b",t:"P ⇒ S"},{id:"c",t:"Q ⇒ R"},{id:"d",t:"R ⇒ P"}],
 answer:"b",
 explain:"<h5>Step 1: premises as clauses</h5><p>(1) ¬P ∨ R &nbsp; (2) ¬P ∨ Q &nbsp; (3) ¬R ∨ S</p><h5>Step 2: add the negated goal</h5><p>Goal P ⇒ S is ¬P ∨ S. Its negation ¬(¬P ∨ S) = P ∧ ¬S gives two clauses: (4) P &nbsp; (5) ¬S.</p><h5>Step 3: resolve to the empty clause</h5><ul><li>(4) P with (1) ¬P ∨ R → <b>R</b></li><li>R with (3) ¬R ∨ S → <b>S</b></li><li>S with (5) ¬S → <b>empty clause</b>: contradiction, so P ⇒ S is proven.</li></ul><p>In words: P gives R (premise 1), and R gives S (premise 3), so P gives S.</p><h5>Why not the others</h5><p>Each fails in a model where all three premises are true: S ⇒ P fails with S true and P, Q, R false; Q ⇒ R fails with Q true and P, R, S false; R ⇒ P fails with R and S true and P false. Premise 2 is never needed here. (Every option was checked with a truth table.)</p>"},

{id:"p23-28",week:7,topic:"Overfitting",type:"mcq",pts:3,src:"ICT 2023 Q28",diff:2,
 stem:"What is the outcome of a decision tree when all leaves are pure?",
 options:[{id:"a",t:"The tree can only be used for regression tasks"},{id:"b",t:"The tree requires more training data"},{id:"c",t:"The tree has overfitted the training data"},{id:"d",t:"The computational complexity of the tree is reduced"}],
 answer:"c",
 explain:"<p>Pure leaves (Gini = 0) mean the tree fits every training example perfectly. A tree grown that far has usually learned noise and quirks of the training set, so it tends to <b>overfit</b>: high training accuracy, worse test accuracy. Pruning or a depth limit helps.</p><p><b>Why not the others:</b> purity says nothing about regression (A) or needing more data (B), and a tree grown until every leaf is pure is usually <b>bigger</b>, not cheaper (D).</p>"},

{id:"p23-29",week:5,topic:"CNF conversion",type:"mcq",pts:6,src:"ICT 2023 Q29",diff:3,
 stem:"What is the CNF (Conjunctive Normal Form) for the expression <span class='math'>(P ⇔ Q) ∨ R</span>? You may use the standard logical equivalences. <i>(The screenshot cuts off the options, so these are written for this page.)</i>",
 options:[{id:"a",t:"(¬P ∨ Q ∨ R) ∧ (P ∨ ¬Q ∨ R)"},{id:"b",t:"(P ∨ Q ∨ R) ∧ (¬P ∨ ¬Q ∨ R)"},{id:"c",t:"(¬P ∨ Q) ∧ (P ∨ ¬Q) ∧ R"},{id:"d",t:"(¬P ∨ Q ∨ R) ∨ (P ∨ ¬Q ∨ R)"}],
 answer:"a",
 explain:"<h5>Working</h5><ol><li><b>Biconditional elimination</b>: P ⇔ Q ≡ (P ⇒ Q) ∧ (Q ⇒ P).</li><li><b>Implication elimination</b>: (¬P ∨ Q) ∧ (¬Q ∨ P). The expression is now ((¬P ∨ Q) ∧ (P ∨ ¬Q)) ∨ R.</li><li><b>Distribute ∨ over ∧</b> (R joins each clause): <b>(¬P ∨ Q ∨ R) ∧ (P ∨ ¬Q ∨ R)</b>.</li></ol><p>Checked with a truth table.</p><h5>Why not the others</h5><p>B is the CNF of ¬(P ⇔ Q) ∨ R (it flipped the biconditional). C attaches R with ∧ instead of ∨. D joins the clauses with ∨, so it isn't CNF, and it's always true.</p>"},

{id:"p23-30",week:11,topic:"ε-greedy",type:"mcq",pts:6,src:"ICT 2023 Q30",diff:2,
 stem:"Consider the ε-greedy action selection in reinforcement learning problems, in the case of four actions and ε = 0.5. What is the probability that the greedy action is selected?",
 options:[{id:"a",t:"1.0"},{id:"b",t:"0.5"},{id:"c",t:".63"},{id:"d",t:"0.75"},{id:"e",t:"0"},{id:"f",t:"0.67"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p>With ε-greedy, the agent <b>exploits</b> with probability 1 − ε (always picks the greedy action) and <b>explores</b> with probability ε, picking uniformly at random from <b>all</b> the actions, the greedy one included (that's how Week 11 defines it). So there are two ways to end up with the greedy action.</p><h5>Working</h5><p>P(greedy) = (1 − ε) + ε × 1/4 = 0.5 + 0.5 × 0.25 = 0.5 + 0.125 = <b>0.625</b>, which the paper prints rounded as <b>.63</b>.</p><h5>Traps</h5><ul><li>B (0.5) is only the exploit part: it forgets that a random pick can also land on the greedy action.</li><li>F (0.67 = 0.5 + 0.5 × 1/3) assumes exploration picks only among the 3 non-greedy actions. That's not the standard definition.</li><li>D (0.75) would be 1 − ε/2, which has no meaning here.</li></ul>"},
];

/* ------------------------------------------------------------------ */
/* 2022 Mock Test (10 questions, 31 points)                            */
/* ------------------------------------------------------------------ */
window.PAST2022 = [
{id:"p22-01",week:9,topic:"Convolution",type:"mcq",pts:5,src:"2022 Mock Q1",diff:2,
 stem:"The convolution operation between which filter (choice) and the image below results in the given feature map?",
 fig:{"type":"grids","items":[{"label":"Image","m":[[1,1,1,0,0],[0,1,1,1,0],[0,0,1,1,1],[0,0,1,1,0],[0,1,1,0,0]]},{"op":"→"},{"label":"Feature map","m":[[3,5,3],[2,4,5],[2,4,3]]}]},
 options:[{id:"a",t:"1 0 0<br>1 1 1<br>0 1 0"},{id:"b",t:"1 0 1<br>1 1 1<br>0 1 0"},{id:"c",t:"0 1 0<br>1 1 1<br>0 1 0"},{id:"d",t:"1 0 1<br>1 0 1<br>0 1 0"}],
 answer:"c",
 explain:"<h5>Method</h5><p>Test each option on the <b>top-left 3×3 patch</b>, discard any that don't give 3, then confirm the survivors on another position.</p><p>Top-left patch:<br>1 1 1<br>0 1 1<br>0 0 1</p><ul><li>A: 1+0+0 + 0+1+1 + 0+0+0 = 3 ✓ (survives)</li><li>B: 1+0+1 + 0+1+1 + 0+0+0 = 4 ✗</li><li>C: 0+1+0 + 0+1+1 + 0+0+0 = 3 ✓ (survives)</li><li>D: 1+0+1 + 0+0+1 + 0+0+0 = 3 ✓ (survives)</li></ul><p>Next, the top-right value should be <b>3</b>. Patch (rows 1–3, columns 3–5): 1 0 0 / 1 1 0 / 1 1 1.</p><ul><li>A: 1+0+0 + 1+1+0 + 0+1+0 = 4 ✗</li><li>C: 0+0+0 + 1+1+0 + 0+1+0 = 3 ✓</li><li>D: 1+0+0 + 1+0+0 + 0+1+0 = 3 ✓</li></ul><p>Centre value should be <b>4</b>. Patch (rows 2–4, columns 2–4): 1 1 1 / 0 1 1 / 0 1 1.</p><ul><li>C: 0+1+0 + 0+1+1 + 0+1+0 = 4 ✓</li><li>D: 1+0+1 + 0+0+1 + 0+1+0 = 4 ✓, so check one more.</li></ul><p>Middle-left value should be <b>2</b>. Patch (rows 2–4, columns 1–3): 0 1 1 / 0 0 1 / 0 0 1.</p><ul><li>C: 0+1+0 + 0+0+1 + 0+0+0 = 2 ✓</li><li>D: 0+0+1 + 0+0+1 + 0+0+0 = 2 ✓</li></ul><p>Top-middle should be <b>5</b>. Patch (rows 1–3, columns 2–4): 1 1 0 / 1 1 1 / 0 1 1.</p><ul><li><b>C</b>: 0+1+0 + 1+1+1 + 0+1+0 = 5 ✓</li><li>D: 1+0+0 + 1+0+1 + 0+1+0 = 4 ✗</li></ul><p>Answer: <b>C</b> (the “plus” shape). Its full feature map is 3 5 3 / 2 4 5 / 2 4 3, an exact match. This is the same question as Mock Test 2 Q6.</p><h5>Trap</h5><p>Three options agree on the first cell, so never stop after one position.</p>"},

{id:"p22-02",week:8,topic:"Perceptron",type:"num",pts:6,src:"2022 Mock Q2",diff:1,
 stem:"What is the output y of the following perceptron? Inputs 3 and 2, weights 2 and −1; y = 0 if z &lt; 5 and y = 1 if z ≥ 5.",
 fig:{"type":"neuron","x":[3,2],"w":[2,-1],"b":0,"act":"y = 1 if z ≥ 5, else 0"},
 answer:0,tol:0,
 explain:"<h5>Working</h5><p>z = 3×2 + 2×(−1) = 6 − 2 = <b>4</b>.<br>4 &lt; 5, so y = <b>0</b>.</p><h5>Trap</h5><p>The threshold here is 5, not 0. Compare z with the threshold the question gives. Same as Mock Test 2 Q13.</p>"},

{id:"p22-03",week:2,topic:"BFS",type:"mcq",pts:3,src:"2022 Mock Q3",diff:1,
 stem:"What is the sequence of visited nodes during Breadth First Search?",
 fig:{"type":"tree","levels":[["1"],["2","3"],["4","5","6","7"],["8","9","10","11","12","13","14","15"]],"hl":[]},
 options:[{id:"a",t:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15"},{id:"b",t:"1, 2, 4, 5, 8, 9, 10, 11, 12, 3, 6, 7, 13, 14, 15"},{id:"c",t:"1, 2, 4, 8, 9, 3, 6, 12, 13, 5, 10, 7, 14, 11, 15"},{id:"d",t:"1, 2, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15"}],
 answer:"a",
 explain:"<p>BFS visits the tree <b>level by level, left to right</b>: 1; then 2, 3; then 4–7; then 8–15. The nodes are numbered in exactly that order, so the answer is <b>1, 2, 3, …, 15</b>.</p><p><b>Why not the others:</b> D is <b>DFS</b> (preorder: go all the way down the left first). B and C are jumbled mixes.</p>"},

{id:"p22-04",week:null,offsyl:true,topic:"Finite state machines",type:"mcq",pts:3,src:"2022 Mock Q4",diff:2,
 stem:"Which of the strings is <b>not</b> accepted by this FSM? (S1 is the start state; S4, with the double circle, is the accepting state.)",
 img:"img/past2022-fsm.png",alt:"Finite state machine: S1 -a-> S2, S2 -a-> S2, S2 -b-> S1, S2 -c-> S4, S4 -d-> S3, S3 -b-> S4, S3 -a-> S1; S4 accepting",
 options:[{id:"a",t:"ababacdaac"},{id:"b",t:"aaaacdaab"},{id:"c",t:"aacdbdb"},{id:"d",t:"ababacdbdb"}],
 answer:"b",
 explain:"<h5>Key idea</h5><p>Start in S1, follow one arrow per letter, and see where you finish. The string is <b>accepted</b> only if you end in the accepting state S4.</p><p>Transitions: S1 –a→ S2; S2 –a→ S2; S2 –b→ S1; S2 –c→ S4; S4 –d→ S3; S3 –b→ S4; S3 –a→ S1.</p><h5>Working</h5><ul><li>A <code>ababacdaac</code>: S1→S2→S1→S2→S1→S2 –c→ S4 –d→ S3 –a→ S1 –a→ S2 –c→ <b>S4</b>. Accepted.</li><li>B <code>aaaacdaab</code>: S1→S2→S2→S2→S2 –c→ S4 –d→ S3 –a→ S1 –a→ S2 –b→ <b>S1</b>. Ends in S1, <b>not accepted</b>.</li><li>C <code>aacdbdb</code>: S1→S2→S2 –c→ S4 –d→ S3 –b→ S4 –d→ S3 –b→ <b>S4</b>. Accepted.</li><li>D <code>ababacdbdb</code>: …S2 –c→ S4 –d→ S3 –b→ S4 –d→ S3 –b→ <b>S4</b>. Accepted.</li></ul><p>Answer: <b>B</b>.</p>"},

{id:"p22-05",week:4,topic:"Environment types",type:"mcq",pts:3,src:"2022 Mock Q5",diff:2,
 stem:"Which agent task environment description best characterises playing a game of tennis?",
 options:[{id:"a",t:"Fully observable, stochastic, episodic (every point is separate), dynamic, continuous, multi-agent."},{id:"b",t:"Partially observable, stochastic, sequential, dynamic, continuous, single agent"},{id:"c",t:"Partially observable, stochastic, sequential, dynamic, continuous, multi-agent."},{id:"d",t:"Partially observable, deterministic, sequential, static, discrete, single agent."}],
 answer:"c",
 explain:"<p>Property by property:</p><ul><li><b>Partially observable</b>: you can't see the opponent's intentions or the exact spin.</li><li><b>Stochastic</b>: wind, net cords; the same shot never lands identically.</li><li><b>Sequential</b>: each shot sets up the next; score and fatigue carry over.</li><li><b>Dynamic</b>: the ball and opponent move while you decide.</li><li><b>Continuous</b>: positions, speeds and angles are real numbers.</li><li><b>Multi-agent</b>: there's an opponent.</li></ul><p><b>Why not the others:</b> A says fully observable and episodic (points aren't independent). B says single agent, but the opponent is an agent. D describes something like a solitaire puzzle. Same question as Mock Test 1 Q4 (the option letters differ).</p>"},

{id:"p22-06",week:null,offsyl:true,topic:"NLP",type:"tf",pts:1,src:"2022 Mock Q6",diff:2,
 stem:"Voice assistants such as Siri and Cortana are now good at coping with embedded sentences.",
 answer:false,
 explain:"<p><b>False.</b> An <b>embedded</b> sentence has one clause nested inside another, for example “The report that the manager who joined last month wrote is late.” To understand it you have to track which verb belongs to which subject through the nesting. Voice assistants of that era handled short, direct commands well (“set a timer for ten minutes”) but were not reliable with nested structure like this, so the statement “now good at coping” is false.</p><p><b>Note:</b> this question isn't covered anywhere in this year's content, so there is no course source to check it against. The answer follows from what embedded sentences are and what voice assistants could do in 2022. Don't spend revision time on it.</p>"},

{id:"p22-07",week:9,topic:"CNNs",type:"tf",pts:1,src:"2022 Mock Q7",diff:1,
 stem:"A typical Automatic Feature extraction and Classification system consists of Input Layer, Convolution and Pooling layers, and finally a fully connected output layer.",
 answer:true,
 explain:"<p><b>True.</b> That is the standard CNN pipeline: <b>input</b> → (<b>convolution</b> + activation → <b>pooling</b>) repeated → <b>fully connected</b> layer(s) → output. The convolution and pooling layers <b>extract features automatically</b> (no hand-designed SIFT/SURF features), and the fully connected part <b>classifies</b> them.</p>"},

{id:"p22-08",week:8,topic:"Perceptron",type:"tf",pts:1,src:"2022 Mock Q8",diff:1,
 stem:"A perceptron can model any logical function.",
 answer:false,
 explain:"<p><b>False.</b> A single perceptron draws one straight line (a hyperplane) to separate the classes, so it can only model <b>linearly separable</b> functions such as AND, OR and NOT. <b>XOR</b> is not linearly separable: no single line puts (0,1) and (1,0) on one side and (0,0) and (1,1) on the other. You need a hidden layer (a multi-layer network) for XOR.</p>"},

{id:"p22-09",week:4,topic:"Rationality",type:"tf",pts:1,src:"2022 Mock Q9",diff:1,
 stem:"A rational agent chooses whichever action maximizes the expected value of the performance measure given the percept sequence to date.",
 answer:true,
 explain:"<p><b>True.</b> This is the textbook definition of rationality, word for word. Note the key words: <b>expected</b> value (rational is not the same as all-knowing), the <b>performance measure</b> (set by the designer), and the <b>percept sequence to date</b> (everything perceived so far, nothing from the future).</p>"},

{id:"p22-10",week:2,topic:"BFS",type:"mcq",pts:7,src:"2022 Mock Q10",diff:2,
 stem:"Consider a state space where the start state is number 1 and each state k has three successors: numbers 4k, 4k + 1 and 4k + 2. So the successors of state 1 are 4, 5 and 6, the successors of state 4 are 16, 17 and 18, and so on. Which of the following describes the order of nodes visited using breadth first search to a depth of 2? (Hint: draw a graph.)",
 options:[{id:"a",t:"1, 4, 16, 5, 20, 6, 24, 17, 18, 21, 22, 25, 26"},{id:"b",t:"1, 4, 16, 17, 18, 5, 20, 21, 22, 6, 24, 25, 26"},{id:"c",t:"1, 4, 5, 6, 16, 20, 24, 17, 21, 25, 18, 22, 26"},{id:"d",t:"1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26"}],
 answer:"d",
 explain:"<h5>Working</h5><ul><li>Depth 0: 1.</li><li>Depth 1: 4, 5, 6.</li><li>Depth 2: children of 4 = 16, 17, 18; of 5 = 20, 21, 22; of 6 = 24, 25, 26.</li></ul><p>BFS finishes each level before the next, taking parents in order: <b>1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26</b>.</p><p><b>Why not the others:</b> B is DFS. C interleaves the children of different parents (all first children, then all second children). A is a mix. The same question came up again in the 2023 In-Class Test (Q2).</p>"},
];

/* ------------------------------------------------------------------ */
/* In-Class Test, 17 December 2021 (30 questions, 100 points)          */
/* Part A: true/false (A1–A10). Part B: multiple choice (B1–B20).     */
/* The paper came with marked answers; five of them are wrong (B2,     */
/* B4, B9, B12, B15) and one question had no answer (B6). Every       */
/* answer below is worked out from the course, not copied.            */
/* ------------------------------------------------------------------ */
window.PAST2021 = [
{id:"p21-a01",week:4,topic:"Rationality",type:"tf",pts:1,src:"ICT 2021 A1",diff:1,
 stem:"A rational agent chooses whichever action maximizes the expected value of the performance measure given the percept sequence to date.",
 answer:true,
 explain:"<p><b>True.</b> This is the textbook definition of rationality, word for word. Note the key words: <b>expected</b> value (rational is not the same as all-knowing), the <b>performance measure</b> (set by the designer), and the <b>percept sequence to date</b> (everything perceived so far, nothing from the future).</p>"},

{id:"p21-a02",week:5,topic:"First-order logic",type:"tf",pts:2,src:"ICT 2021 A2",diff:2,
 stem:"If we interpret the predicate Spouse(x,z) as “x is the Spouse of z”, the following FOL formula means “Everyone can be the spouse of any given person.”<br><span class='math'>∃x ∀x,y,z Spouse(x,z) ∧ Spouse(y,z) ⇒ x = y</span>",
 answer:false,
 explain:"<p><b>False.</b> Read it slowly: <i>for every x, y, z, if x is the spouse of z <b>and</b> y is the spouse of z, then x and y are the same person.</i> That says <b>each person has at most one spouse</b>. It limits spouses; it doesn't say anyone can be anyone's spouse. (The stray ∃x at the front changes nothing, because x is immediately re-bound by ∀.)</p><p><b>Pattern:</b> “∀ … A ∧ B ⇒ x = y” is always a <i>uniqueness</i> statement: there can be only one such thing. The same statement is on Mock Test 1.</p>"},

{id:"p21-a03",week:3,topic:"Alpha-beta",type:"tf",pts:1,src:"ICT 2021 A3",diff:1,
 stem:"Move ordering has no effect on Alpha-Beta pruning.",
 answer:false,
 explain:"<p><b>False.</b> Alpha-beta prunes more when the <b>best moves are examined first</b>. With perfect ordering the time drops from O(b<sup>m</sup>) to O(b<sup>m/2</sup>), so you can search about twice as deep. With the worst ordering it prunes nothing at all. What ordering never changes is the <b>final minimax value</b>; it changes how much work is needed to find it.</p>"},

{id:"p21-a04",week:null,offsyl:true,topic:"Probability",type:"tf",pts:1,src:"ICT 2021 A4",diff:1,
 stem:"The following table is a valid discrete probability distribution.<table><tr><th>x</th><td>−5</td><td>6</td><td>9</td></tr><tr><th>P(x)</th><td>0.5</td><td>0.25</td><td>0.25</td></tr></table>",
 answer:true,
 explain:"<p><b>True.</b> A discrete probability distribution needs two things: every probability is between 0 and 1, and they add up to 1. Here 0.5 + 0.25 + 0.25 = 1, and each is between 0 and 1.</p><p><b>Trap:</b> the value x = −5 is fine. The <b>values</b> can be anything (negative, large); only the <b>probabilities</b> must be in [0, 1].</p>"},

{id:"p21-a05",week:null,offsyl:true,topic:"Probability",type:"tf",pts:1,src:"ICT 2021 A5",diff:1,
 stem:"A and B are independent when P(A|B) = P(A).",
 answer:true,
 explain:"<p><b>True.</b> This is the definition of independence: knowing that B happened doesn't change the probability of A. It's equivalent to P(A ∧ B) = P(A) × P(B), the “multiply for independent events” rule from the maths lessons.</p>"},

{id:"p21-a06",week:8,topic:"Perceptron",type:"tf",pts:1,src:"ICT 2021 A6",diff:1,
 stem:"A perceptron can model any logical function.",
 answer:false,
 explain:"<p><b>False.</b> A single perceptron draws one straight line (a hyperplane) to separate the classes, so it can only model <b>linearly separable</b> functions such as AND, OR and NOT. <b>XOR</b> is not linearly separable: no single line puts (0,1) and (1,0) on one side and (0,0) and (1,1) on the other. You need a hidden layer (a multi-layer network) for XOR.</p>"},

{id:"p21-a07",week:8,topic:"Training",type:"tf",pts:1,src:"ICT 2021 A7",diff:1,
 stem:"Learning in Neural Networks happens through the adjustment of the weights.",
 answer:true,
 explain:"<p><b>True.</b> A network's knowledge is stored in its weights (and biases). Training compares the output with the target, measures the error, and uses backpropagation and gradient descent to nudge every weight in the direction that reduces the error. The architecture stays fixed; only the weights change.</p>"},

{id:"p21-a08",week:null,offsyl:true,topic:"NLP",type:"tf",pts:1,src:"ICT 2021 A8",diff:2,
 stem:"Voice assistants such as Siri and Cortana are now good at coping with embedded sentences.",
 answer:false,
 explain:"<p><b>False.</b> An <b>embedded</b> sentence has one clause nested inside another, for example “The report that the manager who joined last month wrote is late.” To understand it you have to track which verb belongs to which subject through the nesting. Voice assistants of that era handled short, direct commands well (“set a timer for ten minutes”) but were not reliable with nested structure like this.</p><p><b>Note:</b> this isn't covered in this year's content, so there is no course source to check it against (the paper's own answer is also False). The same statement is on the 2022 mock.</p>"},

{id:"p21-a09",week:9,topic:"Vision tasks",type:"tf",pts:1,src:"ICT 2021 A9",diff:1,
 stem:"In computer vision applications, classification is more difficult than object segmentation.",
 answer:false,
 explain:"<p><b>False</b>, it's the other way round. <b>Classification</b> gives one label for the whole image (“cat”). <b>Segmentation</b> has to label <b>every pixel</b> (which pixels are the cat), so it needs much more detailed output and training data. The usual order of difficulty is classification &lt; localisation/detection &lt; segmentation.</p>"},

{id:"p21-a10",week:9,topic:"CNNs",type:"tf",pts:1,src:"ICT 2021 A10",diff:1,
 stem:"A typical Automatic Feature extraction and Classification system consists of Input Layer, Convolution and Pooling layers, and finally a fully connected output layer.",
 answer:true,
 explain:"<p><b>True.</b> That is the standard CNN pipeline: <b>input</b> → (<b>convolution</b> + activation → <b>pooling</b>) repeated → <b>fully connected</b> layer(s) → output. The convolution and pooling layers <b>extract features automatically</b> (no hand-designed features), and the fully connected part <b>classifies</b> them.</p>"},

{id:"p21-b01",week:2,topic:"DFS",type:"mcq",pts:3,src:"ICT 2021 B1",diff:1,
 stem:"Given b stands for branching factor and d stands for depth, what is the time and space complexity of DFS?",
 options:[{id:"a",t:"Time: O(b<sup>d</sup>), Space: O(b<sup>d</sup>)"},{id:"b",t:"Time: O(bd), Space: O(b<sup>d</sup>)"},{id:"c",t:"Time: O(b<sup>d</sup>), Space: O(bd)"},{id:"d",t:"Time: O(bd), Space: O(bd)"}],
 answer:"c",
 explain:"<p>DFS may have to explore the whole tree, so its time is <b>exponential</b>: O(b<sup>d</sup>). But it only keeps the current path plus the unexpanded siblings at each level (about b nodes per level, d levels), so its space is <b>linear</b>: O(bd).</p><h5>Why not the others</h5><p>A is <b>BFS</b>'s profile (the 2023 paper asks the BFS version with the same options). B and D are impossible: time can never be smaller than space. The lecture writes this with m (maximum depth): O(b<sup>m</sup>) time, O(bm) space. Same idea.</p>"},

{id:"p21-b02",week:4,topic:"Environment types",type:"mcq",pts:3,src:"ICT 2021 B2",diff:2,
 stem:"Which agent task environment description best characterises playing a game of tennis?",
 options:[{id:"a",t:"Partially observable, stochastic, sequential, dynamic, continuous, multi-agent."},{id:"b",t:"Partially observable, stochastic, sequential, dynamic, continuous, single agent (unless there are alien life forms that are usefully modeled as agents)."},{id:"c",t:"Partially observable, deterministic, sequential, static, discrete, single agent. This can be multi-agent and dynamic if we buy books via auction, or dynamic if we purchase on a long enough scale that book offers change."},{id:"d",t:"Fully observable, stochastic, episodic (every point is separate), dynamic, continuous, multi-agent."}],
 answer:"a",
 explain:"<p>Property by property:</p><ul><li><b>Partially observable</b>: you can't see the opponent's intentions or the exact spin.</li><li><b>Stochastic</b>: wind, net cords; the same shot never lands identically.</li><li><b>Sequential</b>: each shot sets up the next; score and fatigue carry over.</li><li><b>Dynamic</b>: the ball and opponent move while you decide.</li><li><b>Continuous</b>: positions, speeds and angles are real numbers.</li><li><b>Multi-agent</b>: there's an opponent.</li></ul><p><b>Why not the others:</b> D (the answer marked on this paper) says fully observable and episodic, but points aren't independent (momentum, fatigue, score) and you can't see everything. B says single agent, but the opponent is an agent. C is text from a book-shopping example and has nothing to do with tennis. The same question is on Mock Test 1 and the 2022 mock, with the answer always “partially observable … multi-agent”.</p>"},

{id:"p21-b03",week:2,topic:"State space",type:"mcq",pts:3,src:"ICT 2021 B3",diff:2,
 stem:"A robot is trying to navigate out of a maze. You can turn the robot to face north, east, south, or west. The robot will stop before hitting a wall, turn around and continue. If b stands for branching factor and d stands for depth, how large is the state space generated by the robot?",
 options:[{id:"a",t:"Infinite"},{id:"b",t:"O(b<sup>d</sup>)"},{id:"c",t:"O(bd)"},{id:"d",t:"O(d<sup>b</sup>)"}],
 answer:"a",
 explain:"<p>This is an exercise from the course textbook (AIMA), and its answer is <b>infinite</b>. A state has to say where the robot is and which way it faces. Its position is a <b>real-valued coordinate</b>: it can stop anywhere along a corridor, so there are infinitely many positions and infinitely many states.</p><p><b>Why not the others:</b> O(b<sup>d</sup>) and O(bd) describe the time and space of a <b>search</b> (how many nodes a search tree has), not the size of the state space. O(d<sup>b</sup>) is a scrambled version of O(b<sup>d</sup>).</p><p><b>Follow-up idea:</b> the state space only becomes finite if you abstract it, for example by recording only which intersection the robot is at and which way it faces (4 × the number of intersections).</p>"},

{id:"p21-b04",week:2,topic:"BFS",type:"mcq",pts:3,src:"ICT 2021 B4",diff:1,
 stem:"What is the sequence of nodes visited during Breadth First Search?",
 fig:{"type":"tree","levels":[["1"],["2","3"],["4","5","6","7"],["8","9","10","11","12","13","14","15"]],"hl":[]},
 options:[{id:"a",t:"1, 2, 4, 8, 9, 3, 6, 12, 5, 10, 7, 14, 11, 15"},{id:"b",t:"1, 4, 8, 9, 5, 10, 11, 3, 6, 12, 13, 7, 14, 15"},{id:"c",t:"1, 2, 4, 5, 8, 9, 10, 11, 6, 7, 12, 13, 14, 15"},{id:"d",t:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15"}],
 answer:"d",
 explain:"<p>BFS visits the tree <b>level by level, left to right</b>: 1; then 2, 3; then 4–7; then 8–15. The nodes are numbered in exactly that order, so the answer is <b>1, 2, 3, …, 15</b>.</p><h5>Why not the others</h5><p>B is the answer marked on this paper, and it is wrong: it's a <b>DFS</b> order (go down the left first) with node 2 missing; it can't be BFS because it visits 8 before 2 and 3. A and C are jumbled mixes. The same tree is on the 2022 mock.</p>"},

{id:"p21-b05",week:2,topic:"DFS",type:"mcq",pts:7,src:"ICT 2021 B5",diff:2,
 stem:"Consider a state space where the start state is number 1 and each state k has three successors: numbers 3k, 3k + 1 and 3k + 2. So the successors to state 1 are 3, 4 and 5, the successors to state 3 are 9, 10 and 11, and so on. Which of the following is the order of the nodes visited using depth first search to a depth of 2? (Hint: draw a graph.) <i>(In the paper, options B and C are printed identically, so C is left out here.)</i>",
 options:[{id:"a",t:"1, 3, 4, 5, 9, 10, 11, 12, 13, 14, 15, 16, 17"},{id:"b",t:"1, 3, 9, 10, 11, 4, 12, 13, 14, 5, 15, 16, 17"},{id:"d",t:"1, 3, 9, 5, 8, 10, 11, 12, 13, 14, 15, 16, 17"}],
 answer:"b",
 explain:"<h5>Draw it</h5><ul><li>Depth 1 (children of 1): 3, 4, 5.</li><li>Depth 2: children of 3 = 9, 10, 11; of 4 = 12, 13, 14; of 5 = 15, 16, 17.</li></ul><h5>DFS</h5><p>Go as deep as allowed (depth 2) before moving to the next sibling: 1 → 3 → its children 9, 10, 11 → back up to 4 → 12, 13, 14 → back up to 5 → 15, 16, 17. Order: <b>1, 3, 9, 10, 11, 4, 12, 13, 14, 5, 15, 16, 17</b>.</p><h5>Why not the others</h5><p>A is <b>BFS</b> (level by level). D contains 8, which isn't even in the tree (8 would be a child of 2, and there is no state 2).</p>"},

{id:"p21-b06",week:2,topic:"Admissible heuristics",type:"mcq",pts:5,src:"ICT 2021 B6",diff:2,
 stem:"In the following diagram A is the start node and G is the goal node; the numbers are the actual step costs. The evaluation function is f(n) = g(n) + h(n), where g(n) is the cost so far to reach n, h(n) is the estimated cost to the goal from n, and f(n) is the estimated total cost of the path through n to the goal. Which heuristic function is <b>not</b> admissible?",
 fig:{"type":"graph","nodes":{"A":[50,100],"B":[190,40],"C":[190,160],"G":[330,100]},"edges":[["A","B",1],["A","C",1],["B","G",3],["C","G",2]]},
 options:[{id:"a",t:"h(B) = 3, h(C) = 4"},{id:"b",t:"h(B) = 3, h(C) = 2"},{id:"c",t:"h(B) = 2, h(C) = 1"},{id:"d",t:"h(B) = 2, h(C) = 0"}],
 answer:"a",
 explain:"<h5>Key idea</h5><p>A heuristic is <b>admissible</b> if it never <b>overestimates</b> the true cost to the goal: h(n) ≤ h*(n) for every node.</p><h5>Working</h5><p>True costs: h*(B) = 3 (B → G), h*(C) = 2 (C → G).</p><ul><li><b>A</b>: h(C) = 4 > 2, an overestimate. <b>Not admissible.</b></li><li>B: 3 ≤ 3 and 2 ≤ 2. Admissible (equal to the true cost is allowed).</li><li>C: 2 ≤ 3 and 1 ≤ 2. Admissible.</li><li>D: 2 ≤ 3 and 0 ≤ 2. Admissible (h = 0 always is, it just doesn't help much).</li></ul><p>The paper has no marked answer for this one. The 2023 paper asks the reverse on the same graph.</p>"},

{id:"p21-b07",week:2,topic:"A* search",type:"mcq",pts:5,src:"ICT 2021 B7",diff:2,
 stem:"A* is applied to the problem of getting from <b>Sibiu</b> to Bucharest using the straight-line distance heuristic. Which of the following is the correct application of the evaluation function f(x) = g(x) + h(x) for the given nodes? (Written as Node[g + h].)",
 img:"img/romania.png",alt:"Romania road map with straight-line distances to Bucharest",
 options:[{id:"a",t:"Rimnicu Vilcea[193+97], Pitesti[98+101]"},{id:"b",t:"Fagaras[0+178], Bucharest[211+0]"},{id:"c",t:"Rimnicu Vilcea[80+193], Pitesti[177+98]"},{id:"d",t:"Fagaras[253+99], Bucharest[178+0]"}],
 answer:"c",
 explain:"<h5>Working</h5><p>Here the start is <b>Sibiu</b>, so g counts from Sibiu.</p><ul><li>Rimnicu Vilcea: g = 80 (Sibiu → RV), h = 193. So [80 + 193].</li><li>Pitesti (via RV): g = 80 + 97 = 177, h = 98. So [177 + 98].</li></ul><p>That's <b>C</b>.</p><h5>Why not the others</h5><p>A puts Rimnicu Vilcea's h (193) in the g slot and a road length (97) as h; its Pitesti entry does the same. B gives Fagaras g = 0, but Sibiu → Fagaras is 99. D is also wrong: the correct entries would be Fagaras[99 + 178] and, via Fagaras, Bucharest[310 + 0] (99 + 211 = 310).</p>"},

{id:"p21-b08",week:3,topic:"Minimax",type:"mcq",pts:4,src:"ICT 2021 B8",diff:2,
 stem:"In the following game tree generated using the MiniMax algorithm, what will be the value in the root node? (Root = MAX, then MIN, then MAX, then the leaves.)",
 fig:{"type":"gametree","tree":[[[20,4],[2,1]],[[100,8],[6,12]]]},
 options:[{id:"a",t:"100"},{id:"b",t:"20"},{id:"c",t:"12"},{id:"d",t:"8"}],
 answer:"c",
 explain:"<h5>Working (bottom up)</h5><ul><li>Bottom MAX nodes: max(20, 4) = 20; max(2, 1) = 2; max(100, 8) = 100; max(6, 12) = 12.</li><li>MIN nodes: min(20, 2) = 2; min(100, 12) = 12.</li><li>Root MAX: max(2, 12) = <b>12</b>.</li></ul><h5>Traps</h5><p>100 is the biggest leaf, but MIN would steer away from it. 20 comes from stopping one level too early on the left. Always alternate MAX/MIN level by level up from the leaves.</p>"},

{id:"p21-b09",week:3,topic:"Alpha-beta",type:"mcq",pts:5,src:"ICT 2021 B9",diff:3,
 stem:"Which branches in this game tree will be pruned by the Alpha-Beta algorithm? (Root = MAX, second level = MIN, children examined left to right.)",
 fig:{"type":"gametree","tree":[[13,12,3],[6,2,4],[1,2,9]]},
 options:[{id:"a",t:"A2, A3"},{id:"b",t:"A12, A13, A22, A23, A32, A33"},{id:"c",t:"A22, A23, A32, A33"},{id:"d",t:"A23, A32, A33"}],
 answer:"d",
 explain:"<h5>Working</h5><ul><li><b>A1</b> (MIN): no bound yet, so look at all three leaves: min(13, 12, 3) = 3. Root α = 3.</li><li><b>A2</b> (MIN): A21 = 6 > 3, keep going. A22 = 2 ≤ 3: A2 is now worth at most 2, which can't beat 3. <b>Prune A23.</b></li><li><b>A3</b> (MIN): A31 = 1 ≤ 3. <b>Prune A32 and A33.</b></li><li>Root value = 3 (move A1).</li></ul><p>Pruned: <b>A23, A32, A33</b>.</p><h5>Why not the others</h5><p>C (the answer marked on this paper) also prunes A22, but A22 has to be looked at: it's the leaf (2 ≤ 3) that <b>causes</b> the cut. You can only prune the branches <b>after</b> the one that triggers it. B prunes inside A1, which is impossible (no α yet). A prunes whole MIN nodes without looking at any of their leaves.</p>"},

{id:"p21-b10",week:5,topic:"CNF conversion",type:"mcq",pts:5,src:"ICT 2021 B10",diff:3,
 stem:"What is the CNF form for the following sentence?<br><span class='math'>(P ⇒ P) ⇔ Q</span><br>You may use the standard logical equivalences for your conversion.",
 options:[{id:"a",t:"(P ∨ ¬P ∨ ¬Q) ∧ (¬P ∨ Q) ∧ (P ∨ Q)"},{id:"b",t:"(¬P ∨ ¬Q) ∧ (¬P ∨ Q) ∧ (P ∨ Q)"},{id:"c",t:"(P ∧ ¬Q) ∨ (¬P ∧ Q) ∨ (P ∧ Q)"},{id:"d",t:"(P ∧ ¬P) ∨ (¬Q ∧ ¬P) ∨ (Q ∧ P)"}],
 answer:"a",
 explain:"<h5>Working</h5><ol><li><b>Biconditional elimination</b>: (α ⇔ β) ≡ (α ⇒ β) ∧ (β ⇒ α). So ((P ⇒ P) ⇒ Q) ∧ (Q ⇒ (P ⇒ P)).</li><li><b>Implication elimination</b> everywhere: (¬(¬P ∨ P) ∨ Q) ∧ (¬Q ∨ ¬P ∨ P).</li><li><b>De Morgan</b> on ¬(¬P ∨ P): (P ∧ ¬P). So ((P ∧ ¬P) ∨ Q) ∧ (P ∨ ¬P ∨ ¬Q).</li><li><b>Distribute ∨ over ∧</b>: (P ∨ Q) ∧ (¬P ∨ Q) ∧ (P ∨ ¬P ∨ ¬Q).</li></ol><p>Reorder the clauses and that's option <b>A</b>.</p><h5>Sanity check</h5><p>P ⇒ P is always true, so the whole sentence just means <b>Q</b>. In A, the first clause is always true (it contains P ∨ ¬P), and (¬P ∨ Q) ∧ (P ∨ Q) is true exactly when Q is true. ✓ (Checked with a truth table.)</p><h5>Why not the others</h5><p>B isn't equivalent: it forces ¬P. C and D are ORs of ANDs (DNF), not CNF, and neither equals Q (C means P ∨ Q, D means P ⇔ Q). The same question is on Mock Test 1.</p>"},

{id:"p21-b11",week:5,topic:"Resolution",type:"mcq",pts:6,src:"ICT 2021 B11",diff:2,
 stem:"Using the premises 1, 2 and 3 provided, which of the options can be proven using Propositional Resolution?<br>Premises: 1. <span class='math'>A ⇒ C</span> 2. <span class='math'>A ⇒ B</span> 3. <span class='math'>C ⇒ D</span>",
 options:[{id:"a",t:"A ∨ B"},{id:"b",t:"B ∨ C"},{id:"c",t:"¬C ∨ B"},{id:"d",t:"D ∨ ¬C"}],
 answer:"d",
 explain:"<h5>Step 1: premises as clauses</h5><p>(1) ¬A ∨ C &nbsp; (2) ¬A ∨ B &nbsp; (3) ¬C ∨ D</p><h5>Step 2: spot it</h5><p>D ∨ ¬C is exactly clause (3): C ⇒ D rewritten. A premise can always be proven.</p><h5>Resolution proof</h5><p>Negate the goal: ¬(D ∨ ¬C) = ¬D ∧ C, giving clauses (4) ¬D and (5) C. Resolve (5) C with (3) ¬C ∨ D → <b>D</b>. Resolve D with (4) ¬D → <b>empty clause</b>. Proven.</p><h5>Why not the others</h5><p>Each fails in a model where all the premises are true. Make A, B, C, D all false: every premise is true (a false “if” part makes an implication true), but A ∨ B and B ∨ C are false. For ¬C ∨ B, make C and D true and A and B false: the premises still hold, but ¬C ∨ B is false. (Checked with a truth table.)</p>"},

{id:"p21-b12",week:null,offsyl:true,topic:"Joint probability",type:"mcq",pts:5,src:"ICT 2021 B12",diff:2,
 stem:"Given the joint probability distribution below, what is P(X &lt; 6, Y &lt; 9)?<table><tr><th>x \\ y</th><th>1</th><th>3</th><th>9</th></tr><tr><th>2</th><td>0.13</td><td>0.04</td><td>0.08</td></tr><tr><th>4</th><td>0.25</td><td>0.25</td><td>0.00</td></tr><tr><th>6</th><td>0.13</td><td>0.04</td><td>0.08</td></tr></table>",
 options:[{id:"a",t:"0.625"},{id:"b",t:"0.67"},{id:"c",t:"0.8"},{id:"d",t:"0.75"}],
 answer:"b",
 explain:"<h5>Working</h5><p>Each cell is P(X = x, Y = y), and the whole table adds up to 1. P(X &lt; 6, Y &lt; 9) means x ∈ {2, 4} <b>and</b> y ∈ {1, 3}, so add those four cells:</p><p>0.13 + 0.04 + 0.25 + 0.25 = <b>0.67</b>.</p><h5>Why not the others</h5><p>A (0.625) is the answer marked on this paper, but no set of cells in the table adds up to 0.625, so it can't be right. D (0.75) forgets the Y &lt; 9 condition and includes the y = 9 column. Remember “&lt;” is strict: x = 6 and y = 9 are both left out.</p>"},

{id:"p21-b13",week:null,offsyl:true,topic:"Bayes' rule",type:"mcq",pts:4,src:"ICT 2021 B13",diff:2,
 stem:"The prior probability that the day starts cloudy is 0.4. The prior probability of rain is 0.1. The probability of a cloudy start given that rain happens is 0.5. What is the probability that it rains given that I know the day starts cloudy? Use <span class='math'>P(x|y) = P(y|x) P(x) / P(y)</span>.",
 options:[{id:"a",t:"0.125"},{id:"b",t:"0.6"},{id:"c",t:"0.5"},{id:"d",t:"0.15"}],
 answer:"a",
 explain:"<h5>Working</h5><p>We want P(rain | cloudy). Bayes' rule with x = rain, y = cloudy:</p><p>P(rain | cloudy) = P(cloudy | rain) × P(rain) / P(cloudy) = 0.5 × 0.1 / 0.4 = 0.05 / 0.4 = <b>0.125</b>.</p><h5>Trap</h5><p>C (0.5) is P(cloudy | rain), the given probability the wrong way round. Bayes' rule is how you turn it around.</p>"},

{id:"p21-b14",week:8,topic:"Perceptron",type:"mcq",pts:5,src:"ICT 2021 B14",diff:2,
 stem:"What value for the bias (b) will cause the following perceptron to behave like an OR gate when the inputs are binary? (w<sub>1</sub> = w<sub>2</sub> = 2; output = 1 if w<sub>1</sub>x<sub>1</sub> + w<sub>2</sub>x<sub>2</sub> + b ≥ 0, else 0.)",
 img:"img/past2021-q14-perceptron.png",alt:"Perceptron with weights W1 = 2 and W2 = 2 and an unknown bias b; output is 1 if w1*x1 + w2*x2 + b >= 0, otherwise 0",
 options:[{id:"a",t:"b = −2.1"},{id:"b",t:"b = −1.1"},{id:"c",t:"b = 0"},{id:"d",t:"b = 0.5"}],
 answer:"b",
 explain:"<h5>What OR needs</h5><ul><li>(0, 0) must give 0: 0 + 0 + b &lt; 0, so <b>b &lt; 0</b>.</li><li>(1, 0) and (0, 1) must give 1: 2 + b ≥ 0, so <b>b ≥ −2</b>.</li><li>(1, 1) then gives 4 + b ≥ 0 automatically.</li></ul><p>So any b with −2 ≤ b &lt; 0 works, and the only option in that range is <b>b = −1.1</b>.</p><h5>Why not the others</h5><p>A: −2.1 &lt; −2, so a single 1 gives 2 − 2.1 = −0.1 &lt; 0 and the output is 0: that's an AND gate. C and D: with b ≥ 0, input (0, 0) already gives ≥ 0, so the output is always 1.</p>"},

{id:"p21-b15",week:8,topic:"Perceptron",type:"mcq",pts:5,src:"ICT 2021 B15",diff:2,
 stem:"Which logical function does the following perceptron model when the inputs are binary? Here threshold = −0.5 (weights −1 and −1; output = 1 if Σ w<sub>j</sub>x<sub>j</sub> > threshold, else 0). <i>(Option E is added on this page: none of the paper's four options is correct.)</i>",
 img:"img/past2021-q15-perceptron.png",alt:"Perceptron with inputs x1 and x2, both weights −1, threshold −0.5; output 1 if the weighted sum is greater than the threshold, otherwise 0",
 options:[{id:"a",t:"AND"},{id:"b",t:"OR"},{id:"c",t:"XOR"},{id:"d",t:"NAND"},{id:"e",t:"None of these: it computes NOR"}],
 answer:"e",
 explain:"<h5>Truth table</h5><table><tr><th>x<sub>1</sub></th><th>x<sub>2</sub></th><th>Σ = −x<sub>1</sub> − x<sub>2</sub></th><th>Σ > −0.5?</th></tr><tr><td>0</td><td>0</td><td>0</td><td><b>1</b></td></tr><tr><td>0</td><td>1</td><td>−1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>−1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>−2</td><td>0</td></tr></table><p>Output 1 only when both inputs are 0: that's <b>NOR</b> (NOT OR).</p><h5>Why not NAND</h5><p>The paper's marked answer is D (NAND), but NAND gives 1 for (0,0), (0,1) and (1,0). Here (0,1) and (1,0) give a sum of −1, which is not greater than −0.5, so the output is 0. A single 1 is enough to switch this perceptron off, which is NOR's behaviour. To get NAND you would need a threshold between −2 and −1, for example −1.5. (Reading the rule as ≥ instead of > gives the same table.)</p>"},

{id:"p21-b16",week:8,topic:"Multi-layer networks",type:"mcq",pts:6,src:"ICT 2021 B16",diff:3,
 stem:"Which logical function does the following MLP model when the inputs are binary? The number in each neuron is its threshold; the numbers on the arrows are weights. <i>(Brackets added to the options. Note: the paper prints the rule as “fires when Σ > threshold”, but with that rule the network outputs 0 for every input. The intended rule is Σ ≥ threshold; use that.)</i>",
 img:"img/past2021-q16-mlp.png",alt:"MLP: inputs A and B feed a hidden neuron with threshold 1 (weights 1 and 1); input C feeds a hidden neuron with threshold 0 (weight −1); both hidden neurons feed an output neuron with threshold 2 (weights 1 and 1)",
 options:[{id:"a",t:"A ∧ B ∧ C"},{id:"b",t:"(A ∧ B) ∨ ¬C"},{id:"c",t:"(A ∨ ¬B) ∧ ¬C"},{id:"d",t:"(A ∨ B) ∧ ¬C"}],
 answer:"d",
 explain:"<h5>Neuron by neuron (fires when Σ ≥ threshold)</h5><ul><li><b>Top hidden</b> (threshold 1): A + B ≥ 1, true when at least one is 1. That's <b>A ∨ B</b>.</li><li><b>Bottom hidden</b> (threshold 0): −C ≥ 0, true only when C = 0. That's <b>¬C</b>.</li><li><b>Output</b> (threshold 2): h<sub>1</sub> + h<sub>2</sub> ≥ 2, so both hidden neurons must fire. That's an AND.</li></ul><p>Output = <b>(A ∨ B) ∧ ¬C</b>, option D (the paper's answer too).</p><h5>Why not the others</h5><p>Test one input each: A says A = B = C = 1 fires, but C = 1 switches off the bottom neuron, so the output is 0. B and C both say A = B = C = 0 fires, but then the top neuron is off, so the output is 0.</p><h5>About the printed rule</h5><p>With a strict “>” the top neuron would need A + B > 1 (AND), the bottom one −C > 0 (never), and the output h<sub>1</sub> + h<sub>2</sub> > 2 (never). The network would always output 0, which isn't an option, so the question only works with ≥.</p>"},

{id:"p21-b17",week:null,offsyl:true,topic:"Finite state machines",type:"mcq",pts:4,src:"ICT 2021 B17",diff:2,
 stem:"Which of the strings is <b>not</b> accepted by the FSM? (S1 is the start state; S4, with the double circle, is the accepting state.)",
 img:"img/past2022-fsm.png",alt:"Finite state machine: S1 -a-> S2, S2 -a-> S2, S2 -b-> S1, S2 -c-> S4, S4 -d-> S3, S3 -b-> S4, S3 -a-> S1; S4 accepting",
 options:[{id:"a",t:"aacdbdb"},{id:"b",t:"ababacdaac"},{id:"c",t:"aaaacdaab"},{id:"d",t:"ababacdbdb"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p>Start in S1, follow one arrow per letter, and see where you finish. The string is <b>accepted</b> only if you end in the accepting state S4.</p><p>Transitions: S1 –a→ S2; S2 –a→ S2; S2 –b→ S1; S2 –c→ S4; S4 –d→ S3; S3 –b→ S4; S3 –a→ S1.</p><h5>Working</h5><ul><li>A <code>aacdbdb</code>: S1→S2→S2 –c→ S4 –d→ S3 –b→ S4 –d→ S3 –b→ <b>S4</b>. Accepted.</li><li>B <code>ababacdaac</code>: S1→S2→S1→S2→S1→S2 –c→ S4 –d→ S3 –a→ S1 –a→ S2 –c→ <b>S4</b>. Accepted.</li><li>C <code>aaaacdaab</code>: S1→S2→S2→S2→S2 –c→ S4 –d→ S3 –a→ S1 –a→ S2 –b→ <b>S1</b>. Ends in S1, <b>not accepted</b>.</li><li>D <code>ababacdbdb</code>: …S2 –c→ S4 –d→ S3 –b→ S4 –d→ S3 –b→ <b>S4</b>. Accepted.</li></ul><p>Answer: <b>C</b>. The same machine and strings are on the 2022 mock, in a different order.</p>"},

{id:"p21-b18",week:null,offsyl:true,topic:"Finite state machines",type:"mcq",pts:4,src:"ICT 2021 B18",diff:2,
 stem:"Which binary numbers can be generated by the following FSM? (Start at a; f, with the double circle, is the accepting state.)",
 img:"img/past2021-q18-fsm.png",alt:"FSM with states a to f: a -1-> a, a -0-> b, b -0-> b, b -1-> c, c -0-> b, c -1-> d, d -1-> a, d -0-> e, e -0-> b, e -1-> f, f -0,1-> f; f accepting",
 options:[{id:"a",t:"111001011011001101"},{id:"b",t:"000111000110001100"},{id:"c",t:"111100011110011101"},{id:"d",t:"101010101010101010"}],
 answer:"a",
 explain:"<h5>Key idea</h5><p>A string is generated (accepted) if following its digits from a ends in <b>f</b>. Once you reach f you stay there (f –0,1→ f).</p><p>Transitions: a –1→ a, a –0→ b, b –0→ b, b –1→ c, c –0→ b, c –1→ d, d –1→ a, d –0→ e, e –0→ b, e –1→ f.</p><p>The only way into f is the chain b → c → d → e → f, which reads <b>1, 1, 0, 1</b> after a 0. So the machine accepts exactly the strings that contain <b>01101</b> somewhere.</p><h5>Working</h5><ul><li><b>A</b> 111001011011001101: a a a a (the 1s) → b b (00) → c (1) → b (0) → c (1) → d (1) → e (0) → <b>f</b> (1), then it stays in f. Accepted. (It contains 0<b>1101</b> at “…0 1 1 0 1…”.)</li><li>B 000111000110001100: reaches e twice, but each time the next digit is 0, which goes back to b. It never reaches f and ends in b.</li><li>C 111100011110011101: gets to d twice, but each time the next digit is 1, which sends it back to a. It never reaches e and ends in c.</li><li>D 101010101010101010: bounces between b and c forever (0 → b, 1 → c) and ends in b.</li></ul><p>Answer: <b>A</b> (the paper's answer too; all four were traced by computer).</p>"},

{id:"p21-b19",week:9,topic:"Convolution",type:"mcq",pts:4,src:"ICT 2021 B19",diff:2,
 stem:"The convolution operation of which filter with the image below results in the given feature map?",
 fig:{"type":"grids","items":[{"label":"Image","m":[[1,1,1,0,0],[0,1,1,1,0],[0,0,1,1,1],[0,0,1,1,0],[0,1,1,0,0]]},{"op":"→"},{"label":"Feature map","m":[[3,5,3],[2,4,5],[2,4,3]]}]},
 options:[{id:"a",t:"1 0 0<br>1 1 1<br>0 1 0"},{id:"b",t:"0 1 0<br>1 1 1<br>0 1 0"},{id:"c",t:"1 0 1<br>1 1 1<br>0 1 0"},{id:"d",t:"1 0 1<br>1 0 1<br>0 1 0"}],
 answer:"b",
 explain:"<h5>Method</h5><p>Slide the filter over the image (stride 1, no padding), multiply overlapping cells and add. Check a few cells, not just one.</p><p><b>Top-left</b> should be <b>3</b>. Patch: 1 1 1 / 0 1 1 / 0 0 1.</p><ul><li>A: 1+0+0 + 0+1+1 + 0+0+0 = 3 ✓</li><li>B: 0+1+0 + 0+1+1 + 0+0+0 = 3 ✓</li><li>C: 1+0+1 + 0+1+1 + 0+0+0 = 4 ✗</li><li>D: 1+0+1 + 0+0+1 + 0+0+0 = 3 ✓</li></ul><p><b>Top-middle</b> should be <b>5</b>. Patch: 1 1 0 / 1 1 1 / 0 1 1.</p><ul><li>A: 1+0+0 + 1+1+1 + 0+1+0 = 5 ✓</li><li><b>B</b>: 0+1+0 + 1+1+1 + 0+1+0 = 5 ✓</li><li>D: 1+0+0 + 1+0+1 + 0+1+0 = 4 ✗</li></ul><p><b>Top-right</b> should be <b>3</b>. Patch: 1 0 0 / 1 1 0 / 1 1 1.</p><ul><li>A: 1+0+0 + 1+1+0 + 0+1+0 = 4 ✗</li><li><b>B</b>: 0+0+0 + 1+1+0 + 0+1+0 = 3 ✓</li></ul><p>Answer: <b>B</b>, the plus-shaped filter. Its full feature map is 3 5 3 / 2 4 5 / 2 4 3, an exact match. Same question as the 2022 mock and Mock Test 2.</p>"},

{id:"p21-b20",week:9,topic:"Pooling",type:"mcq",pts:3,src:"ICT 2021 B20",diff:1,
 stem:"Which option below is the result of 2×2 max pooling (stride 2) on the following feature map?",
 fig:{"type":"grids","items":[{"label":"Feature map","m":[[9,3,22,66],[0,34,70,38],[12,12,9,2],[12,12,45,6]],"blocks":2}]},
 options:[{id:"a",t:"34 70<br>12 45"},{id:"b",t:"12 49<br>12 12"},{id:"c",t:"9 66<br>12 6"},{id:"d",t:"34 38<br>12 6"}],
 answer:"a",
 explain:"<h5>Working</h5><p>Split the 4×4 map into four 2×2 blocks (the colours) and keep the largest number in each:</p><ul><li>Top-left {9, 3, 0, 34} → <b>34</b></li><li>Top-right {22, 66, 70, 38} → <b>70</b></li><li>Bottom-left {12, 12, 12, 12} → <b>12</b></li><li>Bottom-right {9, 2, 45, 6} → <b>45</b></li></ul><p>Result: <b>34 70 / 12 45</b>.</p><h5>Why not the others</h5><p>C and D include numbers that aren't the largest in their block (9, 66 and 6 in C; 38 and 6 in D). B contains 49, which isn't in the map at all.</p>"},
];
