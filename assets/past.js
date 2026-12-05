/* Official past papers with worked answers: ICT 2025, ICT 2024 (Q1–14), Mock Test 1 2024, In-Class Test 2 (Dec 2023), 2022 Mock Test.
   Answers are worked out from the course material, not copied from any student's marked attempt
   (the 2025 screenshots show one student's choices, and 13 of them are wrong).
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
/* In-Class Test 2, December 2023                                      */
/* Rebuilt from photos of the paper: the stems follow the photos, but  */
/* most multiple-choice options were not visible, so they are written */
/* here. Q8, Q23 and Q27 are left out because the photos don't show    */
/* enough of the question to give a certain answer.                    */
/* ------------------------------------------------------------------ */
window.PAST2023 = [
{id:"p23-01",week:2,topic:"BFS",type:"mcq",src:"ICT 2023 Q1",diff:1,
 stem:"Given b = branching factor and d = depth of the shallowest goal, what is the time and space complexity of Breadth-First Search?",
 options:[{id:"a",t:"Time: O(b<sup>d</sup>), Space: O(bd)"},{id:"b",t:"Time: O(b<sup>d</sup>), Space: O(b<sup>d</sup>)"},{id:"c",t:"Time: O(bd), Space: O(b<sup>d</sup>)"},{id:"d",t:"Time: O(bd), Space: O(bd)"}],
 answer:"b",
 explain:"<p>BFS generates every node down to depth d: 1 + b + b<sup>2</sup> + … + b<sup>d</sup> = <b>O(b<sup>d</sup>)</b> time. It also has to <b>keep</b> all of them (the whole frontier at depth d is b<sup>d</sup> nodes), so space is <b>O(b<sup>d</sup>)</b> too. That memory cost is BFS's big weakness.</p><p><b>Trap:</b> A is <b>DFS</b>'s profile (exponential time, linear space). Mock Test 1 asked the DFS version; this paper asked BFS.</p>"},

{id:"p23-02",week:2,topic:"BFS",type:"mcq",src:"ICT 2023 Q2",diff:2,
 stem:"Consider a state space where the start state is number 1 and each state k has three successors: numbers 4k, 4k + 1 and 4k + 2. So the successors of state 1 are 4, 5 and 6, the successors of state 4 are 16, 17 and 18, and so on. Which of the following describes the order of nodes visited using breadth-first search to a depth of 2?",
 options:[{id:"a",t:"1, 4, 16, 5, 20, 6, 24, 17, 18, 21, 22, 25, 26"},{id:"b",t:"1, 4, 16, 17, 18, 5, 20, 21, 22, 6, 24, 25, 26"},{id:"c",t:"1, 4, 5, 6, 16, 20, 24, 17, 21, 25, 18, 22, 26"},{id:"d",t:"1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26"}],
 answer:"d",
 explain:"<h5>Working</h5><ul><li>Depth 0: <b>1</b>.</li><li>Depth 1 (children of 1): 4, 5, 6.</li><li>Depth 2: children of 4 = 16, 17, 18; of 5 = 20, 21, 22; of 6 = 24, 25, 26.</li></ul><p>BFS visits level by level, and within a level in the order the parents were expanded: <b>1, 4, 5, 6, 16, 17, 18, 20, 21, 22, 24, 25, 26</b>.</p><h5>Why not the others</h5><p>B is <b>DFS</b> (go deep under 4 first). C takes the first child of every parent, then the second children: right level, wrong order within it. A is a jumbled mix.</p>"},

{id:"p23-03",week:7,topic:"Regression vs classification",type:"tf",src:"ICT 2023 Q3",diff:1,
 stem:"Regression can be used to predict both numerical and categorical outcomes.",
 answer:false,
 explain:"<p><b>False.</b> <b>Regression</b> predicts a <b>continuous number</b> (house price, petal width). Predicting a <b>category</b> (spam / not spam, Iris species) is <b>classification</b>. Both are supervised learning, but the type of output decides which one you're doing.</p>"},

{id:"p23-04",week:5,topic:"Validity",type:"tf",src:"ICT 2023 Q4",diff:1,
 stem:"<span class='math'>P ∧ ¬P</span> is a tautology.",
 answer:false,
 explain:"<p><b>False.</b> P ∧ ¬P says “P is true <b>and</b> P is false”, which can never happen: it is false in every model, so it's a <b>contradiction</b> (unsatisfiable). A <b>tautology</b> (valid sentence) is true in every model, for example P ∨ ¬P.</p><table><tr><th>P</th><th>¬P</th><th>P ∧ ¬P</th><th>P ∨ ¬P</th></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>F</td><td>T</td></tr></table>"},

{id:"p23-05",week:2,topic:"A* search",type:"num",src:"ICT 2023 Q5",diff:2,
 stem:"Using A* search with the straight-line distance heuristic to find a route from <b>Neamt</b> to <b>Bucharest</b>, what is the value of f(Urziceni)?",
 img:"img/romania.png",alt:"Romania road map with straight-line distances to Bucharest",
 answer:401,tol:0,
 explain:"<h5>Working</h5><p>From Neamt there is only one way towards Bucharest: Neamt → Iasi → Vaslui → Urziceni.</p><ul><li>g(Urziceni) = 87 + 92 + 142 = <b>321</b>.</li><li>h(Urziceni) = <b>80</b> (straight-line table).</li><li>f(Urziceni) = 321 + 80 = <b>401</b>.</li></ul><h5>Trap</h5><p>Don't add the final 85 km to Bucharest into g (that's after Urziceni), and don't use h(Neamt) = 234.</p>"},

{id:"p23-06",week:8,topic:"Counting weights",type:"num",src:"ICT 2023 Q6",diff:2,
 stem:"A fully connected neural network has 10 inputs, one hidden layer of 30 neurons and an output layer of 5 neurons. Ignoring biases, how many weights does it have?",
 answer:450,tol:0,
 explain:"<h5>Key idea</h5><p>Fully connected: every neuron in one layer connects to every neuron in the next, so the weights between two layers = (size of the first) × (size of the second).</p><h5>Working</h5><p>Input → hidden: 10 × 30 = 300.<br>Hidden → output: 30 × 5 = 150.<br>Total = 300 + 150 = <b>450</b>.</p><p>If the question asks for all <b>parameters</b> (weights and biases), add one bias per hidden and output neuron: 450 + 30 + 5 = 485. Read the question for which one it wants.</p>"},

{id:"p23-07",week:10,topic:"LLMs",type:"tf",src:"ICT 2023 Q7",diff:1,
 stem:"Large language models generate responses from patterns learned during training, rather than learning in real time from each conversation.",
 answer:true,
 explain:"<p><b>True.</b> An LLM's weights are fixed after training. When you chat with it, it predicts the next token from the patterns stored in those weights plus whatever is in the current context window. It doesn't update its weights from your conversation. (That's also why it has a knowledge cut-off and can hallucinate.)</p>"},

{id:"p23-09",week:7,topic:"K-means",type:"mcq",src:"ICT 2023 Q9",diff:1,
 stem:"In K-means clustering, what does K represent?",
 options:[{id:"a",t:"The number of iterations"},{id:"b",t:"The number of clusters"},{id:"c",t:"The number of features"},{id:"d",t:"The number of nearest neighbours used to classify a point"}],
 answer:"b",
 explain:"<p>K is the <b>number of clusters</b> (and so the number of centroids) you ask the algorithm to find. You choose it in advance, for example with the elbow method.</p><p><b>Trap:</b> D is the K in <b>K-nearest neighbours</b>, a different, supervised algorithm.</p>"},

{id:"p23-10",week:4,topic:"Agent types",type:"tf",src:"ICT 2023 Q10",diff:1,
 stem:"A simple reflex agent can learn from experience.",
 answer:false,
 explain:"<p><b>False.</b> A simple reflex agent acts only on the <b>current percept</b> using fixed condition–action rules (“if dirty then suck”). It has no memory of the past and no way to improve its rules. Learning from experience is what a <b>learning agent</b> adds (critic, learning element, problem generator).</p>"},

{id:"p23-11",week:3,topic:"Alpha-beta",type:"mcq",src:"ICT 2023 Q11",diff:3,
 stem:"Which branches in this game tree will be pruned by the Alpha-Beta algorithm? (Root = MAX, second level = MIN, children examined left to right.)",
 fig:{"type":"gametree","tree":[[10,9,5],[6,7,9],[4,8,11]]},
 options:[{id:"a",t:"A32, A33"},{id:"b",t:"A23, A32, A33"},{id:"c",t:"A33 only"},{id:"d",t:"Nothing is pruned"}],
 answer:"a",
 explain:"<h5>Working</h5><ul><li><b>A1</b> (MIN): min(10, 9, 5) = 5. Root α = 5.</li><li><b>A2</b> (MIN): A21 = 6 > 5, keep going; A22 = 7, A23 = 9 → value 6. None of these are ≤ α, so nothing is pruned here. Root α = 6.</li><li><b>A3</b> (MIN): A31 = 4 ≤ 6 → A3 can't beat 6. <b>Prune A32 and A33.</b></li><li>Root value = 6.</li></ul><h5>Trap</h5><p>B (A23, A32, A33) was the answer to the similar 2025 tree, not this one. In A2 every leaf is above α, so it must be explored fully. Only prune once a MIN node's value is already ≤ α.</p>"},

{id:"p23-12",week:11,topic:"Reinforcement learning",type:"tf",src:"ICT 2023 Q12",diff:1,
 stem:"Reinforcement learning requires a labelled dataset, like supervised learning.",
 answer:false,
 explain:"<p><b>False.</b> In RL nobody gives the agent the correct answers. It learns by <b>trial and error</b>: it acts in an environment and gets a <b>reward</b> signal, often delayed, then improves its policy to maximise total reward. Labels are what make supervised learning supervised.</p>"},

{id:"p23-13",week:10,topic:"GANs",type:"mcq",src:"ICT 2023 Q13",diff:1,
 stem:"In a Generative Adversarial Network (GAN), the generator improves based on feedback from…",
 options:[{id:"a",t:"The discriminator"},{id:"b",t:"A labelled training set of correct outputs"},{id:"c",t:"The encoder"},{id:"d",t:"A human reviewer rating each image"}],
 answer:"a",
 explain:"<p>A GAN has two networks playing against each other. The <b>generator</b> makes fake samples; the <b>discriminator</b> tries to tell fake from real. The generator is trained using the <b>discriminator's</b> judgement: it changes so that its fakes are more often classified as real. Both improve together.</p><p><b>Trap:</b> C belongs to VAEs (encoder → latent space → decoder), not GANs.</p>"},

{id:"p23-14",week:7,topic:"Linear regression",type:"mcq",src:"ICT 2023 Q14",diff:1,
 stem:"The line of best fit in linear regression is chosen to minimise…",
 options:[{id:"a",t:"The sum of the residuals"},{id:"b",t:"The sum of squared residuals"},{id:"c",t:"The number of points that lie off the line"},{id:"d",t:"The slope of the line"}],
 answer:"b",
 explain:"<p>Least squares: choose m and b to minimise <b>Σ (y<sub>i</sub> − ŷ<sub>i</sub>)<sup>2</sup></b>, the sum of squared residuals (equivalently the MSE).</p><p><b>Why squared:</b> plain residuals (A) can be positive or negative and cancel out, so a terrible line could have a sum of 0. Squaring makes every error count and punishes big errors more.</p>"},

{id:"p23-15",week:7,topic:"K-means",type:"tf",src:"ICT 2023 Q15",diff:1,
 stem:"K-means clustering aims to minimise the variance within each cluster.",
 answer:true,
 explain:"<p><b>True.</b> K-means minimises the <b>within-cluster sum of squares</b> (WCSS): the total squared distance from each point to its cluster's centroid. That is exactly the variance within the clusters. The elbow method plots WCSS against K.</p>"},

{id:"p23-16",week:2,topic:"State space",type:"mcq",src:"ICT 2023 Q16",diff:1,
 stem:"A state space is…",
 options:[{id:"a",t:"The set of all possible states in which a problem can exist"},{id:"b",t:"The path from the initial state to the goal"},{id:"c",t:"The memory an algorithm needs to store the frontier"},{id:"d",t:"The set of goal states only"}],
 answer:"a",
 explain:"<p>The <b>state space</b> is every state reachable from the initial state by any sequence of actions, usually drawn as a graph (states = nodes, actions = edges). A <b>solution</b> is a path through it (B). C is space complexity, which is a different meaning of “space”.</p>"},

{id:"p23-17",week:3,topic:"Minimax",type:"num",src:"ICT 2023 Q17",diff:1,
 stem:"Using minimax, what is the value of the root node of this game tree? (Root = MAX, second level = MIN.)",
 fig:{"type":"gametree","tree":[[5,6,10],[11,8,9],[2,3,9]]},
 answer:8,tol:0,
 explain:"<h5>Working</h5><ul><li>MIN nodes: min(5, 6, 10) = 5; min(11, 8, 9) = 8; min(2, 3, 9) = 2.</li><li>Root MAX: max(5, 8, 2) = <b>8</b>.</li></ul><h5>Trap</h5><p>The biggest leaf (11) is not the answer: MIN would never let MAX reach it, and would choose 8 instead.</p>"},

{id:"p23-18",week:2,topic:"Heuristics",type:"mcq",src:"ICT 2023 Q18",diff:1,
 stem:"In AI search, a heuristic is…",
 options:[{id:"a",t:"An estimate of the cost from a node to the goal, used to guide the search"},{id:"b",t:"The exact cost of the path found so far"},{id:"c",t:"A rule that guarantees the optimal solution"},{id:"d",t:"The number of nodes expanded by the search"}],
 answer:"a",
 explain:"<p>A heuristic h(n) is a <b>rule of thumb</b>: an estimate of how far n is from the goal (for example, straight-line distance). It guides informed search (greedy, A*) towards promising nodes.</p><p><b>Why not the others:</b> B is g(n). C is false: a heuristic alone guarantees nothing; A* is only optimal when its heuristic is admissible.</p>"},

{id:"p23-19",week:2,topic:"Admissible heuristics",type:"mcq",src:"ICT 2023 Q19",diff:2,
 stem:"In the graph below, A is the start and G is the goal; the numbers are the actual step costs. Which pair of heuristic values for B and C is admissible?",
 fig:{"type":"graph","nodes":{"A":[50,100],"B":[190,40],"C":[190,160],"G":[330,100]},"edges":[["A","B",1],["A","C",1],["B","G",3],["C","G",2]]},
 options:[{id:"a",t:"h(B) = 4, h(C) = 1"},{id:"b",t:"h(B) = 3, h(C) = 2"},{id:"c",t:"h(B) = 2, h(C) = 3"},{id:"d",t:"h(B) = 5, h(C) = 2"}],
 answer:"b",
 explain:"<h5>Working</h5><p>True costs to the goal: h*(B) = 3 (B → G), h*(C) = 2 (C → G). Admissible means h(B) ≤ 3 <b>and</b> h(C) ≤ 2.</p><ul><li>A: h(B) = 4 > 3. ✗</li><li><b>B</b>: 3 ≤ 3 and 2 ≤ 2. ✓ (equal to the true cost is allowed)</li><li>C: h(C) = 3 > 2. ✗</li><li>D: h(B) = 5 > 3. ✗</li></ul>"},

{id:"p23-20",week:3,topic:"Alpha-beta",type:"tf",src:"ICT 2023 Q20",diff:1,
 stem:"Alpha-beta pruning reduces the number of nodes evaluated by minimax without changing the final result.",
 answer:true,
 explain:"<p><b>True.</b> Alpha-beta only skips branches that <b>cannot</b> affect the decision, so the root value and the chosen move are exactly the same as plain minimax. Good move ordering prunes more (best case O(b<sup>m/2</sup>)), but never changes the answer.</p>"},

{id:"p23-21",week:9,topic:"Deep learning",type:"mcq",src:"ICT 2023 Q21",diff:1,
 stem:"The word “deep” in deep learning refers to…",
 options:[{id:"a",t:"The number (depth) of layers in the network"},{id:"b",t:"How detailed the training data is"},{id:"c",t:"How deeply the model understands its task"},{id:"d",t:"The size of each image fed to the network"}],
 answer:"a",
 explain:"<p>“Deep” means the network has <b>many layers</b> stacked between input and output (many hidden layers). Each layer learns features built from the previous layer's features: edges → shapes → objects. It says nothing about “understanding”.</p>"},

{id:"p23-22",week:1,topic:"History of AI",type:"tf",src:"ICT 2023 Q22",diff:1,
 stem:"The development of neural networks began in the 1940s.",
 answer:true,
 explain:"<p><b>True.</b> In <b>1943</b> McCulloch and Pitts proposed a Boolean circuit model of the brain, the first artificial neuron. Rosenblatt's perceptron followed in 1957, and deep learning took off much later (AlexNet, 2012).</p>"},

{id:"p23-24",week:7,topic:"Decision trees",type:"tf",src:"ICT 2023 Q24",diff:1,
 stem:"Gini impurity and information gain are both used to choose splits in decision trees.",
 answer:true,
 explain:"<p><b>True.</b> Both are attribute selection measures. <b>Gini impurity</b> (used by CART): choose the split with the lowest weighted Gini. <b>Information gain</b> (based on entropy, used by ID3/C4.5): choose the split that reduces entropy the most. They usually pick similar splits.</p>"},

{id:"p23-25",week:9,topic:"CNNs",type:"mcq",src:"ICT 2023 Q25",diff:2,
 stem:"What is an advantage of Convolutional Neural Networks over traditional fully connected neural networks for image processing?",
 options:[{id:"a",t:"They use recurrent layers to remember previous images"},{id:"b",t:"They need fewer parameters because of local connections and shared weights, and they keep the image's spatial structure"},{id:"c",t:"They always need more computation, which makes them more accurate"},{id:"d",t:"They don't need any training data"}],
 answer:"b",
 explain:"<p>In a fully connected layer every pixel connects to every neuron, so a large image needs millions of weights and the 2-D layout is thrown away. A convolutional layer uses small filters that look at <b>local</b> patches and <b>reuses the same weights</b> across the whole image. That gives far fewer parameters, keeps spatial structure, and finds a feature wherever it appears.</p><p><b>Why not the others:</b> recurrent layers (A) belong to RNNs; C is backwards; D is false (CNNs need lots of labelled images).</p>"},

{id:"p23-26",week:9,topic:"CNNs",type:"tf",src:"ICT 2023 Q26",diff:1,
 stem:"Convolutional layers extract features from images.",
 answer:true,
 explain:"<p><b>True.</b> Each filter in a convolutional layer responds to a pattern (an edge, a corner, a texture) and produces a <b>feature map</b> showing where that pattern appears. Stacking layers builds more complex features, which the fully connected layers at the end use to classify.</p>"},

{id:"p23-28",week:7,topic:"Overfitting",type:"mcq",src:"ICT 2023 Q28",diff:2,
 stem:"A decision tree has been grown until all of its leaves are pure. What is the most likely outcome?",
 options:[{id:"a",t:"It classifies every training example correctly, but has probably overfitted the training data"},{id:"b",t:"It is guaranteed to give 100% accuracy on the test set"},{id:"c",t:"It has underfitted the data"},{id:"d",t:"Its Gini index at every leaf is 0.5"}],
 answer:"a",
 explain:"<p>Pure leaves (Gini = 0) mean the tree fits every training example perfectly. A tree grown that far has usually learned noise and quirks of the training set, so it tends to <b>overfit</b>: high training accuracy, worse test accuracy. Pruning or a depth limit helps.</p><p><b>Why not the others:</b> B: training accuracy is not test accuracy. C is the opposite problem. D: a pure leaf has Gini <b>0</b>.</p>"},

{id:"p23-29",week:5,topic:"CNF conversion",type:"mcq",src:"ICT 2023 Q29",diff:3,
 stem:"What is the CNF of <span class='math'>(P ⇔ Q) ∨ R</span>?",
 options:[{id:"a",t:"(¬P ∨ Q ∨ R) ∧ (P ∨ ¬Q ∨ R)"},{id:"b",t:"(P ∨ Q ∨ R) ∧ (¬P ∨ ¬Q ∨ R)"},{id:"c",t:"(¬P ∨ Q) ∧ (P ∨ ¬Q) ∧ R"},{id:"d",t:"(¬P ∨ Q ∨ R) ∨ (P ∨ ¬Q ∨ R)"}],
 answer:"a",
 explain:"<h5>Working</h5><ol><li><b>Biconditional elimination</b>: P ⇔ Q ≡ (P ⇒ Q) ∧ (Q ⇒ P).</li><li><b>Implication elimination</b>: (¬P ∨ Q) ∧ (¬Q ∨ P). The expression is now ((¬P ∨ Q) ∧ (P ∨ ¬Q)) ∨ R.</li><li><b>Distribute ∨ over ∧</b> (R joins each clause): <b>(¬P ∨ Q ∨ R) ∧ (P ∨ ¬Q ∨ R)</b>.</li></ol><p>Checked with a truth table.</p><h5>Why not the others</h5><p>B is the CNF of ¬(P ⇔ Q) ∨ R (it flipped the biconditional). C attaches R with ∧ instead of ∨. D joins the clauses with ∨, so it isn't CNF, and it's always true.</p>"},

{id:"p23-30",week:11,topic:"ε-greedy",type:"num",src:"ICT 2023 Q30",diff:2,
 stem:"An agent uses ε-greedy action selection with 4 possible actions and ε = 0.5. When it explores, it picks one of the 4 actions uniformly at random. What is the probability that the greedy (best-known) action is selected?",
 answer:0.625,tol:0.001,
 explain:"<h5>Key idea</h5><p>There are two ways to end up with the greedy action: <b>exploit</b> (always picks it), or <b>explore</b> and happen to pick it at random.</p><h5>Working</h5><p>P(greedy) = (1 − ε) + ε × 1/4 = 0.5 + 0.5 × 0.25 = 0.5 + 0.125 = <b>0.625</b>.</p><h5>Trap</h5><p>Answering 0.5 (1 − ε) forgets that random exploration can also choose the greedy action. Each non-greedy action has probability ε/4 = 0.125.</p>"},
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
