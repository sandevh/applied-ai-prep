/* Practice paper discussed in the 05/12/2026 Zoom session (17 questions, 46 marks).
   Not an official university paper. Answers are worked out from the course, not copied from
   the screenshots: the options marked there are wrong on Q3 and Q7. */
window.ZOOM20261205 = [
{id:"z1205-01",week:5,topic:"Entailment",type:"mcq",pts:3,src:"Zoom 05/12 Q1",diff:1,
 stem:"A knowledge base KB and a sentence α are related so that α is true in every model in which KB is true. This is written <span class='math'>KB ⊨ α</span>. What is this relationship called?",
 options:[{id:"a",t:"Satisfiability"},{id:"b",t:"Validity"},{id:"c",t:"Soundness"},{id:"d",t:"Entailment"},{id:"e",t:"Completeness"}],
 answer:"d",
 explain:"<p>That is the definition of <b>entailment</b>: KB ⊨ α means every model of KB is also a model of α, so whenever the KB is true, α has to be true too.</p><h5>Why not the others</h5><ul><li><b>Satisfiability</b> is about one sentence: true in <b>at least one</b> model.</li><li><b>Validity</b> is also about one sentence: true in <b>every</b> model (a tautology).</li><li><b>Soundness</b> and <b>completeness</b> describe an inference procedure: sound = it only derives entailed sentences; complete = it can derive every entailed sentence.</li></ul>"},

{id:"z1205-02",week:5,topic:"Validity",type:"tf",pts:2,src:"Zoom 05/12 Q2",diff:1,
 stem:"The sentence <span class='math'>P ∨ ¬P</span> is valid because it is true in some, but not necessarily all, models.",
 answer:false,
 explain:"<p><b>False.</b> P ∨ ¬P <b>is</b> valid, but the reason given is wrong. A <b>valid</b> sentence (a tautology) is true in <b>every</b> model. P ∨ ¬P is: if P is true the first part holds, and if P is false the second part holds. “True in some models” is the definition of <b>satisfiable</b>, which is a weaker property.</p><table><tr><th>P</th><th>¬P</th><th>P ∨ ¬P</th></tr><tr><td>T</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>T</td></tr></table>"},

{id:"z1205-03",week:2,topic:"Admissible heuristics",type:"mcq",pts:6,src:"Zoom 05/12 Q3",diff:2,
 stem:"In the graph below, S is the start node and G is the goal node. The edge labels are actual distances, and edges can be travelled in either direction. Which set of h-values is <b>admissible</b> for A* search? (Take h(G) = 0.)",
 img:"img/zoom20261205-q3-graph.png",alt:"Undirected graph: S–A 2, S–B 5, A–B 1, A–G 7, B–G 3",
 options:[{id:"a",t:"h(S) = 7, h(A) = 3, h(B) = 2"},{id:"b",t:"h(S) = 5, h(A) = 5, h(B) = 1"},{id:"c",t:"h(S) = 6, h(A) = 4, h(B) = 3"},{id:"d",t:"h(S) = 4, h(A) = 2, h(B) = 4"}],
 answer:"c",
 explain:"<h5>Key idea</h5><p>Admissible means h never <b>overestimates</b>: h(n) ≤ h*(n), the true cheapest cost from n to G. So first work out h* for every node, using the cheapest route, not the direct edge.</p><h5>True costs to G</h5><ul><li>h*(B) = <b>3</b> (B → G).</li><li>h*(A) = min(7 direct, 1 + 3 via B) = <b>4</b>.</li><li>h*(S) = min(2 + 4 via A, 5 + 3 via B) = <b>6</b> (S → A → B → G).</li></ul><h5>Check each option</h5><ul><li>A: h(S) = 7 > 6. ✗</li><li>B: h(A) = 5 > 4. ✗ (this is the option marked in the screenshot, and it's wrong)</li><li><b>C</b>: 6 ≤ 6, 4 ≤ 4, 3 ≤ 3. ✓ Equal to the true cost is allowed; this is the perfect heuristic.</li><li>D: h(B) = 4 > 3. ✗</li></ul><h5>Trap</h5><p>Option B looks fine if you take A's direct edge to G (7) as its true cost. Always look for a cheaper detour: A → B → G costs only 4.</p>"},

{id:"z1205-04",week:2,topic:"BFS",type:"mcq",pts:3,src:"Zoom 05/12 Q4",diff:1,
 stem:"A search algorithm stores its fringe in a <b>FIFO queue</b> and adds newly generated successors to the <b>end</b> of the queue. Which algorithm is this?",
 options:[{id:"a",t:"Breadth-First Search"},{id:"b",t:"Depth-First Search"},{id:"c",t:"Greedy Best-First Search"},{id:"d",t:"A* Search"},{id:"e",t:"Uniform-Cost Search"}],
 answer:"a",
 explain:"<p>First in, first out: the oldest (shallowest) node is expanded next, so the search finishes each level before the next one. That is <b>Breadth-First Search</b>.</p><h5>Why not the others</h5><ul><li>DFS uses a <b>LIFO stack</b> (newest node first, so it goes deep).</li><li>Greedy best-first, A* and uniform-cost all use a <b>priority queue</b>, ordered by h(n), f(n) = g(n) + h(n) and g(n) respectively.</li></ul>"},

{id:"z1205-05",week:3,topic:"Games vs search",type:"tf",pts:1,src:"Zoom 05/12 Q5",diff:1,
 stem:"In a standard single-agent search problem, the solution is a fixed sequence of actions. In an adversarial game, the solution must instead be a strategy that gives a move for every possible reply by the opponent.",
 answer:true,
 explain:"<p><b>True.</b> In single-agent search nothing else changes the world, so a plan (a fixed path) is enough. In a game you can't know the opponent's reply in advance, so a solution has to be a <b>strategy</b> (a contingency plan): for every move the opponent might make, it says what you do next. Minimax computes exactly that.</p>"},

{id:"z1205-06",week:3,topic:"Evaluation functions",type:"mcq",pts:3,src:"Zoom 05/12 Q6",diff:1,
 stem:"A chess program cannot search to the end of the game, so it cuts off its search at depth 4. What does the <b>evaluation function</b> return for a non-terminal position at that cutoff?",
 options:[{id:"a",t:"The exact utility (win, lose or draw) of the position"},{id:"b",t:"The list of legal moves available in the position"},{id:"c",t:"The number of branches pruned so far"},{id:"d",t:"Which player is to move in the position"},{id:"e",t:"An estimate of how desirable the position is for the player"}],
 answer:"e",
 explain:"<p>At the cutoff the game isn't over, so the true result isn't known. The evaluation function returns an <b>estimate</b> of how good the position is (for example, a weighted material count: 9 per queen, 5 per rook…). Minimax then backs these estimates up the tree as if they were utilities.</p><h5>Why not the others</h5><p>A: the exact utility is only known at <b>terminal</b> states. B is the job of the move generator (the actions function). C is bookkeeping in alpha-beta, not a value of the position. D is the player function.</p>"},

{id:"z1205-07",week:4,topic:"Agent types",type:"tf",pts:1,src:"Zoom 05/12 Q7",diff:1,
 stem:"A self-driving car chooses between a faster route and a safer route by giving each possible outcome a numeric score for how desirable it is, then picking the highest. This is an example of a goal-based agent, not a utility-based agent.",
 answer:false,
 explain:"<p><b>False</b> (the screenshot marks True, which is wrong). Giving each outcome a <b>number</b> for how desirable it is and picking the highest is exactly what a <b>utility-based</b> agent does. Both routes reach the destination, so a goal-based agent (which only asks “is the goal reached: yes or no?”) has no way to prefer one. Trading off speed against safety needs a utility.</p><p><b>Rule of thumb from Week 4:</b> if there is a score to maximise or a trade-off (speed against safety, return against risk), it's utility-based. If it's only “reach this state”, it's goal-based.</p>"},

{id:"z1205-08",week:9,topic:"Counting weights",type:"num",pts:5,src:"Zoom 05/12 Q8",diff:1,
 stem:"A convolutional layer applied to a single-channel (grayscale) image uses <b>16</b> distinct filters, each of size <b>5×5</b>. Ignoring bias terms, how many weights does this layer have in total?",
 answer:400,tol:0,
 explain:"<h5>Working</h5><p>Each filter covers 5 × 5 pixels of 1 channel: 5 × 5 × 1 = 25 weights. There are 16 different filters: 25 × 16 = <b>400</b>.</p><h5>Traps</h5><ul><li>The image size doesn't matter: the same filter weights slide over the whole image (weight sharing).</li><li>With a colour (3-channel) image each filter would be 5 × 5 × 3 = 75 weights, so 1200 in total.</li><li>Adding biases would give 400 + 16 = 416, but the question says to ignore them.</li></ul>"},

{id:"z1205-09",week:7,topic:"Confusion matrix",type:"tf",pts:1,src:"Zoom 05/12 Q9",diff:1,
 stem:"A spam filter treats “spam” as the positive class. When it wrongly moves a genuine (non-spam) email into the spam folder, this is a <b>false positive</b>.",
 answer:true,
 explain:"<p><b>True.</b> Read the two words separately. <b>Positive</b> = what the model predicted (spam). <b>False</b> = the prediction was wrong (it was really a genuine email). So a genuine email flagged as spam is a false positive.</p><p>The opposite mistake, a spam email that gets through to the inbox, is a <b>false negative</b>.</p>"},

{id:"z1205-10",week:7,topic:"Decision trees",type:"mcq",pts:3,src:"Zoom 05/12 Q10",diff:2,
 stem:"When growing a decision tree, which of the following is a valid reason to <b>stop splitting</b> a node and make it a leaf?",
 options:[{id:"a",t:"The node contains samples from many different classes"},{id:"b",t:"The Gini index of the node is exactly 0.5"},{id:"c",t:"The model has reached 100% accuracy on the test set"},{id:"d",t:"There are no remaining attributes left to split on"},{id:"e",t:"The number of leaves equals the number of classes"}],
 answer:"d",
 explain:"<p>If every attribute has already been used on the path to this node, there is no question left to ask, so the node must become a leaf (labelled with its majority class). The other standard reasons to stop are that the node is <b>pure</b> (Gini = 0, one class only), that too few samples are left, or that a depth limit is reached.</p><h5>Why not the others</h5><ul><li>A is a reason to keep splitting: a mixed node is exactly what a split should sort out.</li><li>B: Gini 0.5 is the most mixed a two-class node can be, so again it needs splitting. Pure is Gini <b>0</b>.</li><li>C: the test set is never used while building the tree; it's kept aside to measure the finished model.</li><li>E: a tree can need several leaves per class, so this isn't a rule.</li></ul>"},

{id:"z1205-11",week:7,topic:"Linear regression",type:"mcq",pts:3,src:"Zoom 05/12 Q11",diff:1,
 stem:"In the linear regression equation <span class='math'>y = mx + b + e</span>, what does <b>m</b> represent?",
 options:[{id:"a",t:"The dependent variable (output)"},{id:"b",t:"The y-intercept"},{id:"c",t:"The slope: the change in y for each one-unit increase in x"},{id:"d",t:"The error term (residual)"},{id:"e",t:"The independent variable (input)"}],
 answer:"c",
 explain:"<p>Each symbol has one job: <b>y</b> is the output (dependent variable), <b>x</b> the input (independent variable), <b>m</b> the <b>slope</b> (how much y goes up when x goes up by 1), <b>b</b> the intercept (y when x = 0), and <b>e</b> the error (residual) that the line doesn't explain. Training finds the m and b that minimise the sum of squared errors.</p>"},

{id:"z1205-12",week:7,topic:"Gini impurity",type:"mcq",pts:3,src:"Zoom 05/12 Q12",diff:1,
 stem:"A decision tree node contains 8 training samples: <b>6 of class A</b> and <b>2 of class B</b>. What is the Gini index of this node?",
 options:[{id:"a",t:"0.25"},{id:"b",t:"0.625"},{id:"c",t:"0.375"},{id:"d",t:"0.5"},{id:"e",t:"0.75"}],
 answer:"c",
 explain:"<h5>Working</h5><p>Proportions: p(A) = 6/8 = 0.75, p(B) = 2/8 = 0.25.</p><p>Gini = 1 − (0.75² + 0.25²) = 1 − (0.5625 + 0.0625) = 1 − 0.625 = <b>0.375</b>.</p><h5>Traps</h5><ul><li>B (0.625) is Σp², the step before “1 −”.</li><li>A (0.25) and E (0.75) are just the class proportions.</li><li>D (0.5) would be a 50/50 node, the most mixed two-class case.</li></ul>"},

{id:"z1205-13",week:10,topic:"Softmax",type:"mcq",pts:4,src:"Zoom 05/12 Q13",diff:2,
 stem:"At one decoding step, an LLM outputs logits of <b>[2.0, 1.0, 0.1]</b> for three candidate tokens. Which statement about applying <b>softmax</b> to these logits is correct?",
 options:[{id:"a",t:"The top token gets probability 1 and the others get 0"},{id:"b",t:"The outputs form a probability distribution that sums to 1 and keeps the tokens' ranking (about 0.66, 0.24, 0.10)"},{id:"c",t:"Each probability is the logit divided by the sum of the logits, e.g. 2.0 / 3.1"},{id:"d",t:"Tokens with low logits are removed by setting them to zero"},{id:"e",t:"It adds positional information to each token"}],
 answer:"b",
 explain:"<h5>Working</h5><p>Softmax: p<sub>i</sub> = e<sup>z<sub>i</sub></sup> / Σ e<sup>z<sub>j</sub></sup>.</p><p>e<sup>2.0</sup> ≈ 7.389, e<sup>1.0</sup> ≈ 2.718, e<sup>0.1</sup> ≈ 1.105; sum ≈ 11.212.</p><p>p ≈ 7.389/11.212, 2.718/11.212, 1.105/11.212 ≈ <b>0.659, 0.242, 0.099</b>. They add to 1, and the biggest logit still gets the biggest probability.</p><h5>Why not the others</h5><ul><li>A is <b>argmax</b> (greedy decoding picks the top token, but softmax itself gives every token some probability).</li><li>C forgets the exponential: 2.0/3.1 ≈ 0.65, 1.0/3.1 ≈ 0.32, 0.1/3.1 ≈ 0.03, which are different numbers, and plain division breaks with negative logits.</li><li>D: every e<sup>z</sup> is positive, so no token gets exactly 0 (that's what top-k sampling does afterwards).</li><li>E is positional encoding, a different step at the input.</li></ul>"},

{id:"z1205-14",week:10,topic:"Transformers",type:"tf",pts:2,src:"Zoom 05/12 Q14",diff:1,
 stem:"Like RNNs and LSTMs, Transformers must process the tokens of an input sequence strictly one after another, which makes them slower to train on long sequences.",
 answer:false,
 explain:"<p><b>False.</b> The transformer's key advantage is that it <b>processes all positions at once</b>: self-attention lets every token look at every other token in parallel, instead of reading one word at a time from left to right as RNNs and LSTMs do. That parallelism is why transformers train so much faster on GPUs and handle long-range context better.</p><p><b>Don't mix this up with generation:</b> when an LLM <b>writes</b> text, the decoder still produces its output one token at a time. Reading the input and training are parallel.</p>"},

{id:"z1205-15",week:10,topic:"Generative AI uses",type:"tf",pts:1,src:"Zoom 05/12 Q15",diff:1,
 stem:"Natural-language-to-code tools (code assistants) are mainly intended to augment software developers' productivity, not to replace developers entirely.",
 answer:true,
 explain:"<p><b>True.</b> Tools like GitHub Copilot (one of the lecture's generative AI examples) suggest code from a description, which speeds up routine work. But they can produce code that looks right and is wrong or insecure (the same hallucination problem as any LLM), so a developer still has to understand, check and take responsibility for it. They are assistants, not replacements.</p>"},

{id:"z1205-16",week:10,topic:"Bias",type:"tf",pts:2,src:"Zoom 05/12 Q16",diff:1,
 stem:"Biased outputs from a large language model mainly reflect patterns and imbalances in the data the model was trained on.",
 answer:true,
 explain:"<p><b>True.</b> An LLM learns the patterns in its training text, including stereotypes and imbalances (who is over- or under-represented). Week 10 puts it this way: bias comes from the patterns in the training data, and also from design choices made by the builders. That's true of any machine learning model, not just LLMs.</p>"},

{id:"z1205-17",week:1,topic:"Ethics and bias",type:"mcq",pts:3,src:"Zoom 05/12 Q17",diff:1,
 stem:"A company's AI recruitment tool, trained on ten years of its past hiring decisions, consistently ranks male applicants above equally qualified female applicants for engineering roles. What is the most likely cause?",
 options:[{id:"a",t:"The historical training data reflects past hiring imbalances, which the model learned"},{id:"b",t:"The learning algorithm was explicitly programmed to prefer men"},{id:"c",t:"The system did not have enough computing power"},{id:"d",t:"The tool was written in an unsuitable programming language"},{id:"e",t:"The model was trained on too much data"}],
 answer:"a",
 explain:"<p>The model learns to copy past decisions. If the company mostly hired men for engineering in the past, “looks like previous hires” becomes “is male”, and the model reproduces that bias even though nobody told it to. (This happened in a real case: Amazon dropped such a tool in 2018.)</p><h5>Why not the others</h5><p>B: nobody needs to program the bias in; it comes from the data. C, D and E are unrelated to fairness: more computing power, another language or more of the same biased data wouldn't fix it.</p>"},
];
