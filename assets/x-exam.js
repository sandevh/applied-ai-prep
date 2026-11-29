/* Exam bank — fuller teaching explanations for the questions whose original explanation was short */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"x1-02": `<h5>Key idea</h5><p>In Mitchell's definition: <b>T</b> = the task, <b>E</b> = what it learns from, <b>P</b> = how it's scored.</p>
<h5>Working</h5><p>Task = recognising bird songs. The 5,000 labelled recordings are what it learns from (<b>E</b>). Accuracy rising from 61% to 84% is the score (<b>P</b>). So: E and P.</p>
<h5>Traps</h5><p>“T and P” treats the recordings as the task; “P and E” has them in the wrong order.</p>
<p class="review">Review: <a href="w01.html#what-is-ai">Tom Mitchell's definition</a></p>`,
"x1-06": `<h5>Key idea</h5><p>The Turing test only checks whether a machine's conversation is <b>indistinguishable from a human's</b>, i.e. whether it acts humanly. It can't show consciousness, AGI, or rational behaviour everywhere.</p>
<h5>Traps</h5><p>“Acts rationally” is a different criterion (the rational-agent view): a human-like chatbot can be irrational, and a rational agent need not seem human.</p>
<p class="review">Review: <a href="w01.html#what-is-ai">Four ways to think about AI</a></p>`,
"x1-07": `<h5>Key idea</h5><p>“Copy/paste transfer of knowledge” is on the <b>benefits</b> slide: once a skill is trained, it can be copied instantly to any number of machines, whereas each human takes years to learn it.</p>
<h5>Traps</h5><p>Bias in data, the singularity, and legal responsibility all appear on the <b>concerns</b> slide.</p>
<p class="review">Review: <a href="w01.html#ethics">Concerns and benefits</a></p>`,
"x2-07": `<h5>Check each statement</h5><ul><li><b>BFS space O(b<sup>d+1</sup>), IDS space O(bd)</b>: correct. BFS keeps whole levels; IDS is depth-first inside each iteration.</li><li>“DFS complete in infinite spaces”: wrong. It can dive forever.</li><li>“IDS time O(b<sup>d+1</sup>), space O(b<sup>d</sup>)”: wrong. IDS is O(b<sup>d</sup>) time, O(bd) space.</li><li>“UCS optimal only with equal step costs”: wrong. That describes BFS; UCS handles any positive costs.</li></ul>
<p class="review">Review: <a href="w02.html#compare">Comparison table</a></p>`,
"x2-09": `<h5>Working</h5><p>A* orders by f = g + h. If h = 0 everywhere, f = g: order by cost so far, which is <b>uniform-cost search</b>.</p>
<h5>Trap</h5><p>BFS orders by depth, which matches UCS only when every step costs 1. Greedy would be f = h (ignoring g), the opposite case.</p>
<p class="review">Review: <a href="w02.html#ucs">UCS</a> · <a href="w02.html#astar">A*</a></p>`,
"x2-10": `<h5>Key idea</h5><p>A* only stops when a goal node is <b>chosen from the fringe</b> (it has the lowest f of everything waiting). At that moment, nothing cheaper can still be pending.</p>
<h5>Why “when generated” is wrong</h5><p>From Arad, Bucharest is first generated via Fagaras at 450, but the cheaper 418 route hasn't finished yet. Stopping at generation would return the wrong route.</p>
<p class="review">Review: <a href="w02.html#astar">A* walkthrough</a></p>`,
"x2-11": `<h5>Key idea</h5><p>In a tree, the deepest level holds most of the nodes (with b = 10, the bottom level alone is about 90% of the tree). Re-doing the small upper levels each iteration therefore adds only about 11% extra work.</p>
<h5>Trap</h5><p>“It caches previous iterations”: it deliberately doesn't. Caching would bring back BFS-sized memory, which IDS exists to avoid.</p>
<p class="review">Review: <a href="w02.html#dls-ids">Iterative deepening</a></p>`,
"x2-12": `<h5>Key idea</h5><p>Greedy chases whichever city looks closest. Without remembering where it's been, it can bounce between two cities forever (Iasi → Neamt → Iasi…), so it isn't guaranteed to finish: <b>incomplete</b>.</p>
<h5>Trap</h5><p>“Its heuristic may overestimate” is about <i>optimality</i> (whether the answer is the cheapest), not completeness.</p>
<p class="review">Review: <a href="w02.html#greedy">Greedy best-first</a></p>`,
"x2-13": `<h5>Key idea</h5><p>A <b>state</b> is just the situation (the city). A <b>node</b> adds how you got there: <b>parent, action, depth and path cost g(n)</b>.</p>
<h5>Trap</h5><p>h(n), the straight-line distance, depends only on the city, i.e. the state. Two nodes for Arad always share the same h but can have different g.</p>
<p class="review">Review: <a href="w02.html#tree">States vs nodes</a></p>`,
"x3-06": `<h5>Working</h5><ol><li>This MAX node's parent is a MIN node that can already guarantee 4 (β = 4).</li><li>First child returns 2: v = 2. Is 2 ≥ 4? No, continue.</li><li>Second child returns 6: v = 6. Is 6 ≥ 4? <b>Yes, stop.</b> The MIN parent will never let play come here, because it already has 4.</li><li>Return 6 without looking at the last child.</li></ol>
<p class="review">Review: <a href="w03.html#alphabeta">The two pruning rules</a></p>`,
"x3-08": `<h5>Working</h5><p>Perfect ordering gives about b<sup>m/2</sup> = 36<sup>4/2</sup> = 36² = <b>1,296</b> leaves, versus 36⁴ ≈ 1.68 million for full minimax.</p>
<h5>Traps</h5><p>36 × 4 = 144 is the O(bm) <i>space</i> figure, not time. 36³ uses the wrong exponent.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Properties of alpha-beta</a></p>`,
"x3-09": `<h5>Working</h5><p>Is there luck? Yes: tiles are drawn at random, so <b>chance</b>. Can you see everything? No: opponents' tiles are hidden, so <b>imperfect</b>.</p>
<h5>Trap</h5><p>“Deterministic, imperfect” forgets the random tile draws. That would be Battleships.</p>
<p class="review">Review: <a href="w03.html#types">Types of games</a></p>`,
"x3-10": `<h5>Working (differences are White − Black)</h5><ol><li>Queens: 9 × (0 − 1) = −9</li><li>Rooks: 5 × (2 − 1) = +5</li><li>Minor pieces: 3 × (3 − 2) = +3</li><li>Pawns: 1 × (5 − 6) = −1</li><li>Total = −9 + 5 + 3 − 1 = <b>−2</b> (slightly better for Black)</li></ol>
<h5>Trap</h5><p>+2 comes from doing Black − White, a sign error.</p>
<p class="review">Review: <a href="w03.html#limits">Evaluation functions</a></p>`,
"x3-11": `<h5>Key idea</h5><p>Minimax examines every leaf (b choices at each of m levels, giving <b>O(b<sup>m</sup>) time</b>) but explores depth-first, keeping only one path plus siblings in memory (<b>O(bm) space</b>).</p>
<h5>Traps</h5><p>O(b<sup>m/2</sup>) is alpha-beta with perfect ordering; exponential space would mean breadth-first exploration.</p>
<p class="review">Review: <a href="w03.html#minimax">How good is minimax?</a></p>`,
"x3-12": `<h5>Key idea</h5><p>Max and min only care about which number is bigger, so stretching the scale (keeping the order) never changes the choice. Chance nodes <b>average</b>, and averages depend on the actual sizes.</p>
<h5>Example</h5><p>A certain 40 vs a 50/50 gamble between 1 and 60 (average 30.5): take the certain 40. Rescale 60 to 100 (order unchanged) and the gamble averages 50.5, so now the gamble wins.</p>
<p class="review">Review: <a href="w03.html#chance">Expectiminimax</a></p>`,
"x3-14": `<h5>Working (weight each deal by its probability)</h5><ol><li>Ace: 0.5 × 3 + 0.3 × 1 + 0.2 × 2 = 1.5 + 0.3 + 0.4 = <b>2.2</b></li><li>King: 0.5 × 2 + 0.3 × 2 + 0.2 × 2 = <b>2.0</b></li><li>Choose the ace.</li></ol>
<h5>Trap</h5><p>A plain average of the ace's results, (3 + 1 + 2)/3 = 2.0, ignores that deal 1 is the most likely and makes it look like a tie.</p>
<p class="review">Review: <a href="w03.html#imperfect">Hidden information worked example</a></p>`,
"x4-03": `<h5>Key idea</h5><p>Vendors and shippers are part of the world the shopping agent operates in, so they're its <b>environment</b>.</p>
<h5>Full PEAS</h5><p>P: price, quality, appropriateness, efficiency · E: web sites, vendors, shippers · A: display, follow URL, fill in form · S: HTML pages.</p>
<p class="review">Review: <a href="w04.html#peas">PEAS</a></p>`,
"x4-04": `<h5>Key idea</h5><p>Rationality is judged on the <b>decision</b> given what the agent knew, not on how things turned out. The agent couldn't have foreseen the dog, so it's still rational. Rational ≠ omniscient ≠ clairvoyant ≠ successful.</p>
<h5>Traps</h5><p>“Must always achieve the best outcome” would require seeing the future; a poor score here doesn't mean the performance measure is wrong.</p>
<p class="review">Review: <a href="w04.html#rationality">Rationality</a></p>`,
"x4-06": `<h5>Key idea</h5><p>A weighted score that <b>trades off</b> several criteria (safety, time, fuel) is a utility function, so this is a <b>utility-based agent</b>.</p>
<h5>Contrast</h5><p>A goal-based agent only asks “do I reach the destination?”, yes or no. A reflex agent just reacts to the current percept.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Utility-based agents</a></p>`,
"x4-07": `<h5>Key idea</h5><p>Comparing each game's result against a fixed standard (“win = good”) and reporting how well the agent did is <b>evaluation</b>, which is the <b>critic</b>'s job.</p>
<h5>The others</h5><p>Learning element = uses that feedback to improve · performance element = plays the moves · problem generator = suggests experiments.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Learning agents</a></p>`,
"x4-09": `<h5>Working</h5><ol><li>Robot position: 3 choices.</li><li>Each of the 3 squares is clean or dirty: 2 × 2 × 2 = 8.</li><li>Total = 3 × 8 = <b>24</b>.</li></ol>
<h5>General rule</h5><p>n squares give n × 2<sup>n</sup> states (2 squares: 8; 3 squares: 24).</p>
<p class="review">Review: <a href="w04.html#problems">State spaces</a></p>`,
"x4-10": `<h5>Key idea</h5><p>Rationality depends on: the performance measure, prior knowledge, the actions available, and the percept sequence so far. The <b>actual future outcome</b> isn't known when deciding, so it can't be part of it.</p>
<p class="review">Review: <a href="w04.html#rationality">Rationality</a></p>`,
"x4-11": `<h5>Key idea</h5><p>The agent <b>function</b> is the abstract mapping: every percept history maps to an action. The agent <b>program</b> is the real code that implements it, running on the architecture.</p>
<h5>Trap</h5><p>Option A swaps the two, which is the classic mix-up.</p>
<p class="review">Review: <a href="w04.html#agents">Agents</a></p>`,
"x4-12": `<h5>Key idea</h5><p>With a clock, the board still doesn't change while you think, but the clock (your score situation) keeps running. Neither fully static nor fully dynamic: <b>semi-dynamic</b>.</p>
<h5>Traps</h5><p>The clock adds no randomness (still deterministic), hides nothing (still fully observable), and the moves are still discrete.</p>
<p class="review">Review: <a href="w04.html#envtypes">Environment types</a></p>`,
"x5-01": `<h5>Working</h5><ol><li>Remove ⇒: ¬A ∨ (B ∧ C).</li><li>Distribute ∨ over ∧: (¬A ∨ B) ∧ (¬A ∨ C).</li></ol>
<h5>Sense check</h5><p>“If A then (B and C)” = “if A then B” and “if A then C”.</p>
<h5>Traps</h5><p>¬A ∨ B ∨ C is A ⇒ (B ∨ C). (A ∨ B) ∧ (A ∨ C) forgot to negate A. The last option is DNF.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"x5-02": `<h5>Working</h5><ol><li>Remove ⇒: ¬(A ∧ B) ∨ C.</li><li>De Morgan: ¬A ∨ ¬B ∨ C, already one clause, so it's CNF.</li></ol>
<h5>Trap</h5><p>(¬A ∨ C) ∧ (¬B ∨ C) is the CNF of (A <b>∨</b> B) ⇒ C. Watch whether the left side has ∧ or ∨.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"x5-03": `<h5>Working</h5><ol><li>Remove ⇔: (A ⇒ ¬B) ∧ (¬B ⇒ A).</li><li>Remove ⇒: (¬A ∨ ¬B) ∧ (¬¬B ∨ A).</li><li>Double negation: (¬A ∨ ¬B) ∧ (B ∨ A).</li></ol>
<h5>Trap</h5><p>(¬A ∨ B) ∧ (¬B ∨ A) is A ⇔ B, the opposite meaning. Carry the ¬B through every step.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"x5-04": `<h5>Working</h5><ol><li>De Morgan: ¬(A ∨ ¬B) = ¬A ∧ ¬(¬B).</li><li>Double negation: ¬A ∧ B.</li></ol>
<h5>Traps</h5><p>¬A ∨ B forgot to flip ∨ to ∧; ¬A ∧ ¬B forgot that ¬¬B = B.</p>
<p class="review">Review: <a href="w05.html#equiv">De Morgan</a></p>`,
"x5-06": `<h5>Working</h5><ol><li>(2) ¬Q ∨ R with (3) ¬R, on R: ¬Q.</li><li>¬Q with (1) P ∨ Q, on Q: <b>P</b>.</li></ol>
<h5>In words</h5><p>“Q would give R, but R is false, so Q is false. P or Q, so P.”</p>
<h5>Trap</h5><p>“P ∧ ¬R” is a conjunction. Resolution only ever produces clauses (ORs).</p>
<p class="review">Review: <a href="w05.html#resolution">Resolution</a></p>`,
"x5-07": `<h5>Working (modus tollens twice)</h5><ol><li>Q ⇒ R and ¬R give ¬Q (if Q were true, R would be).</li><li>P ⇒ Q and ¬Q give <b>¬P</b>.</li></ol>
<h5>Check</h5><p>In every model where all three premises hold, P = Q = R = false, so ¬P is entailed.</p>
<p class="review">Review: <a href="w05.html#prop">Entailment</a></p>`,
"x5-09": `<h5>Working</h5><p>(A ⇒ B) ∧ (B ⇒ C) means “once something is true, everything after it must be true” (A → B → C). Valid rows: FFF, FFT, FTT, TTT. That's <b>4</b>.</p>
<h5>Check</h5><p>Every other row breaks a link, e.g. TFF breaks A ⇒ B.</p>
<p class="review">Review: <a href="w05.html#prop">Models</a></p>`,
"x5-10": `<h5>Working</h5><p>“Nobody loves everyone” = “there does <b>not</b> exist an x who loves every y”: ¬∃x ∀y Loves(x, y).</p>
<h5>Traps</h5><ul><li>∀x ∀y ¬Loves(x, y) = nobody loves anybody (far stronger).</li><li>∃x ∀y ¬Loves(x, y) = someone loves no one.</li><li>¬∀x ∃y Loves(x, y) = not everyone loves somebody.</li></ul>
<p class="review">Review: <a href="w05.html#fol">Quantifiers</a></p>`,
"x5-11": `<h5>Working</h5><p>“For every x, if x is a dog, then there's some y who owns x”: ∀x Dog(x) ⇒ ∃y Owns(y, x). Each dog can have a different owner.</p>
<h5>Traps</h5><p>∃y ∀x … says one person owns <i>every</i> dog (the order swapped). The ∧ versions claim everything is a dog.</p>
<p class="review">Review: <a href="w05.html#fol">Quantifiers</a></p>`,
"x5-12": `<h5>Key idea</h5><p>A <b>term</b> refers to an object; a <b>sentence</b> is true or false. FatherOf(Richard) refers to a person (Richard's father), so it's a term.</p>
<h5>The others</h5><p>Brother(Richard, John), Richard = John and ∃x King(x) are all true-or-false statements, i.e. sentences.</p>
<p class="review">Review: <a href="w05.html#fol">FOL pieces</a></p>`,
"x5-14": `<h5>Key idea</h5><p>Backward chaining keeps a <b>goal stack</b> of things it's currently trying to prove. We're proving Q, which needs P, which needs L. Using A ∧ P ⇒ L would require proving P again while already in the middle of proving P: an infinite loop. So that rule is skipped, and A ∧ B ⇒ L proves L instead.</p>
<p class="review">Review: <a href="w05.html#chaining">Backward chaining</a></p>`,
"x5-15": `<h5>Working</h5><ol><li>grandparent(tom, W) needs parent(tom, Y), parent(Y, W).</li><li>Y = bob: parent(bob, W) gives W = <b>ann</b>.</li><li>Backtrack, Y = liz: parent(liz, W) has no match, so fail.</li></ol><p>One answer.</p>
<h5>Trap</h5><p>liz is tom's <i>child</i>, not his grandchild.</p>
<p class="review">Review: <a href="w05.html#prolog">How Prolog answers a query</a></p>`,
"x7-02": `<h5>Working</h5><ol><li>Proportions: 10/40 = 0.25, 10/40 = 0.25, 20/40 = 0.5.</li><li>Squares: 0.0625 + 0.0625 + 0.25 = 0.375.</li><li>Gini = 1 − 0.375 = <b>0.625</b>.</li></ol>
<h5>Traps</h5><p>0.667 is the Gini for three <i>equal</i> classes; 0.375 forgets the “1 −”.</p>
<p class="review">Review: <a href="w07.html#trees">Gini impurity</a></p>`,
"x7-09": `<h5>Key idea</h5><p>A decision tree asks one feature at a time, “is it above a threshold?”. Rescaling a feature just moves the threshold, so the same samples go left and right, and the tree is unchanged.</p>
<h5>Traps</h5><p>KNN and k-means use distances (large-unit features dominate); neural networks use gradients (training becomes unstable).</p>
<p class="review">Review: <a href="w07.html#pipeline">Scaling</a></p>`,
"x7-11": `<h5>Key idea</h5><p>A loss that keeps <b>rising</b> means each step overshoots the minimum and lands higher on the other side: the learning rate is too large. Lower it.</p>
<h5>Traps</h5><p>More iterations make the explosion worse; a bigger learning rate makes it worse still.</p>
<p class="review">Review: <a href="w07.html#gd">Choosing the learning rate</a></p>`,
"x7-14": `<h5>Working</h5><ol><li>Take only the <b>k = 3</b> nearest: B (0.2), A (0.3), A (0.35).</li><li>Vote: A = 2, B = 1, so predict <b>A</b>.</li></ol>
<h5>Trap</h5><p>Counting all 5 neighbours (3 B vs 2 A) would give B, but neighbours beyond k don't vote.</p>
<p class="review">Review: <a href="w07.html#eval">k-nearest neighbours</a></p>`,
"x8-01": `<h5>Working</h5><ol><li>z = 2 × 0.5 + 1 × (−1) + 0 = 1 − 1 = <b>0</b>.</li><li>The rule says y = 1 only if z <b>&gt;</b> 0. Since 0 is not greater than 0, <b>y = 0</b>.</li></ol>
<h5>Trap</h5><p>With “z ≥ 0” the answer would be 1. Edge cases like z = 0 are exactly where the inequality matters.</p>
<p class="review">Review: <a href="w08.html#perceptron">The perceptron</a></p>`,
"x8-03": `<h5>Key idea</h5><p>XNOR outputs 1 when the inputs are equal: (0,0) and (1,1). Those are opposite corners, just like XOR's 1s, so no single straight line separates them. One perceptron can't do it.</p>
<h5>The others</h5><p>NAND, NOR and NOT are all linearly separable, so one perceptron is enough.</p>
<p class="review">Review: <a href="w08.html#limits">What one neuron can't do</a></p>`,
"x8-04": `<h5>Working (inputs × outputs + biases, per layer)</h5><ol><li>784 → 128: 784 × 128 = 100,352 weights + 128 biases = 100,480.</li><li>128 → 10: 1,280 weights + 10 biases = 1,290.</li><li>Total = <b>101,770</b>.</li></ol>
<h5>Traps</h5><p>101,632 forgot the biases; 100,480 is the first layer only.</p>
<p class="review">Review: <a href="w08.html#mlp">Counting parameters</a></p>`,
"x8-05": `<h5>Working</h5><ol><li>Exponentiate: e¹ = 2.718, e² = 7.389, e³ = 20.086.</li><li>Total = 30.19.</li><li>First class = 2.718 / 30.19 = <b>0.090</b>.</li></ol>
<h5>Trap</h5><p>1/(1 + 2 + 3) = 0.167 skips the exponentials. Softmax always exponentiates first.</p>
<p class="review">Review: <a href="w08.html#activation">Softmax worked example</a></p>`,
"x8-06": `<h5>Working</h5><p>Cross-entropy loss = −ln(probability of the correct class) = −ln(0.5) ≈ <b>0.69</b>.</p>
<h5>Feel for it</h5><p>p = 0.9 gives loss 0.11 (small); p = 0.5 gives 0.69; p = 0.1 gives 2.3 (big). The less confident the model is in the right answer, the bigger the penalty.</p>
<p class="review">Review: <a href="w08.html#training">Cross-entropy</a></p>`,
"x8-08": `<h5>Key idea</h5><p>Validation loss rising while training loss keeps falling means the network is memorising the training data: <b>overfitting</b>. The best model is around the point where validation loss was lowest (epoch 15).</p>
<h5>Fix</h5><p>Early stopping there, and/or dropout. Training longer makes it worse.</p>
<p class="review">Review: <a href="w08.html#problems">Learning curves</a></p>`,
"x8-09": `<h5>Key idea</h5><p>Exactly one of three classes means <b>3 outputs with softmax</b> (probabilities that sum to 1), trained with <b>cross-entropy</b>.</p>
<h5>Traps</h5><p>A single sigmoid suits yes/no problems; MSE/MAE are regression losses; ReLU outputs aren't probabilities.</p>
<p class="review">Review: <a href="w08.html#training">Loss functions</a></p>`,
"x8-10": `<h5>Key idea</h5><p>Each linear layer just multiplies by weights and adds. Doing that twice is still a single multiply-and-add, so any stack of linear layers equals <b>one</b> linear layer, which draws one straight boundary and can't separate XOR. Non-linear activations are what break this.</p>
<p class="review">Review: <a href="w08.html#activation">Why activations matter</a></p>`,
"x8-11": `<h5>Key idea</h5><p><b>Backpropagation</b> computes how much each weight affects the loss (the gradients). <b>Gradient descent</b> then uses those gradients to change the weights. They're two separate steps of training.</p>
<h5>Trap</h5><p>Option B swaps them, the most common confusion.</p>
<p class="review">Review: <a href="w08.html#training">Backpropagation</a></p>`,
"x9-05": `<h5>Working</h5><p>The first 3 × 3 layer sees a 3 × 3 patch. Each unit in the second layer looks at a 3 × 3 block of first-layer units, and those together cover 3 + 2 = <b>5 × 5</b> input pixels. Each extra 3 × 3 layer adds 2.</p>
<h5>Why it matters</h5><p>Three stacked 3 × 3 layers see 7 × 7 with fewer parameters than one 7 × 7 filter, which is VGG's argument.</p>
<p class="review">Review: <a href="w09.html#history">VGG</a></p>`,
"x9-06": `<h5>Working</h5><ol><li>Width: ⌊(13 − 2)/2⌋ + 1 = ⌊5.5⌋ + 1 = 5 + 1 = 6.</li><li>Pooling works on each channel separately, so the channels stay at 256.</li><li>Output: <b>6 × 6 × 256</b>.</li></ol>
<p class="review">Review: <a href="w09.html#relu-pool">Pooling</a></p>`,
"x9-08": `<h5>Key idea</h5><p>An eye detector is one filter whose weights are reused at <b>every</b> position. Wherever an eye appears, the same filter lines up with it and produces a high value at that spot in the feature map.</p>
<h5>Trap</h5><p>Pooling gives a little tolerance to small shifts but doesn't move features anywhere.</p>
<p class="review">Review: <a href="w09.html#cnn">Weight sharing</a></p>`,
"x9-10": `<h5>Key idea</h5><p>Finding <b>several</b> objects and drawing a box around <b>each</b> is <b>detection</b>.</p>
<h5>Contrast</h5><p>Localisation = one object, one box. Segmentation = a label for every pixel. Classification = just “what's in the image”.</p>
<p class="review">Review: <a href="w09.html#images">Four vision tasks</a></p>`,
"x9-12": `<h5>Key idea</h5><p>A flipped or slightly darker cat is still a cat. Training on these variations teaches the network that the <b>object</b> decides the label, not its exact position, size or lighting. That reduces overfitting to the particular training photos.</p>
<p class="review">Review: <a href="w09.html#architecture">Training tricks</a></p>`,
"x10-01": `<h5>Key idea</h5><p>Sampling follows the probabilities, so “algorithm” (0.3) appears about <b>30%</b> of the time. Greedy decoding always takes the most probable token, so it always outputs <b>“learning”</b> (0.6).</p>
<h5>Trap</h5><p>Uniform sampling (33% each) would ignore the model's probabilities entirely.</p>
<p class="review">Review: <a href="w10.html#nexttoken">Sampling</a></p>`,
"x10-02": `<h5>Working</h5><ol><li>king · queen = 0.5 × 0.6 + (−0.2) × (−0.1) + 0.7 × 0.8 = 0.30 + 0.02 + 0.56 = <b>0.88</b></li><li>king · banana = 0.5 × 0.4 + (−0.2) × 0.9 + 0.7 × 0.1 = 0.20 − 0.18 + 0.07 = 0.09</li></ol><p>king and queen are far more similar.</p>
<p class="review">Review: <a href="w10.html#embeddings">Dot product</a></p>`,
"x10-03": `<h5>Working</h5><ol><li>Exponentiate the scores: e² = 7.389, e¹ = 2.718, e⁰ = 1.</li><li>Total = 11.107.</li><li>First weight = 7.389 / 11.107 = <b>0.665</b>.</li></ol>
<h5>Trap</h5><p>2/(2 + 1 + 0) = 0.667 is suspiciously close but skips the exponentials.</p>
<p class="review">Review: <a href="w10.html#attention">Attention worked example</a></p>`,
"x10-04": `<h5>Key idea</h5><p>With whole-word tokens, any word not in the vocabulary (a new name, slang, a typo) simply has no ID. Subword tokens can build it from known pieces.</p>
<h5>Traps</h5><p>“Very long sequences” and “too little meaning per token” are the problems of <b>character</b>-level tokens.</p>
<p class="review">Review: <a href="w10.html#tokens">Tokenisation</a></p>`,
"x10-05": `<h5>Key idea</h5><p>Without position information, a sentence is just a <b>set</b> of tokens. “dog bites man” and “man bites dog” contain exactly the same tokens, so they'd look identical.</p>
<h5>Trap</h5><p>“dog bites man” vs “cat bites man” differ in a token, so they're different even without positions.</p>
<p class="review">Review: <a href="w10.html#position">Position</a></p>`,
"x10-06": `<h5>Key idea</h5><p><b>Preference tuning</b> (e.g. RLHF) learns from people's judgements of which of two responses is better.</p>
<h5>The others</h5><p>Instruction tuning uses examples of good responses (the same next-token loss); pretraining uses raw text.</p>
<p class="review">Review: <a href="w10.html#training">Three training stages</a></p>`,
"x10-07": `<h5>Key idea</h5><p>LLMs <b>generate</b> plausible text from learned patterns. With little data about one person, the fluent biography style fills the gap, and nothing checks it against reality.</p>
<h5>Traps</h5><p>There's no database lookup and no hand-written rule. Those are exactly the misconceptions the lecture's poll targets.</p>
<p class="review">Review: <a href="w10.html#hallucination">Why plausible but wrong?</a></p>`,
"x10-08": `<h5>Key idea</h5><p>Diffusion generates by <b>denoising</b>: start from random noise and remove a little at each step until an image appears. (Adding noise is how it's trained.)</p>
<h5>The others</h5><p>A generator vs a discriminator = GAN; encode to a latent space and decode = VAE.</p>
<p class="review">Review: <a href="w10.html#images">Diffusion models</a></p>`,
"x10-09": `<h5>Key idea</h5><p>Agreeing with a user who is clearly wrong is <b>sycophancy</b>. It can be reinforced by preference tuning, because people often rate agreeable answers more highly.</p>
<p class="review">Review: <a href="w10.html#hallucination">Limitations</a></p>`,
"x10-10": `<h5>Key idea</h5><p>Everything earlier in the chat stays in the <b>context</b>, and the model conditions every next-token prediction on it. Unrelated earlier topics can pull answers off course, so start a new chat for a new topic.</p>
<h5>Trap</h5><p>The weights are <b>not</b> updated by your messages.</p>
<p class="review">Review: <a href="w10.html#prompting">Prompt engineering</a></p>`,
"x11-01": `<h5>Working</h5><ol><li>Step 1: 0 (×1) = 0</li><li>Step 2: 0 × 0.9 = 0</li><li>Step 3: 5 × 0.81 = 4.05</li><li>Step 4: 10 × 0.729 = 7.29</li><li>Return = <b>11.34</b></li></ol>
<h5>Traps</h5><p>15 ignores discounting altogether. 13.5 discounts both rewards by only one γ (0.9 × 5 + 0.9 × 10). The 5 arrives at step 3, so it gets γ², and the 10 at step 4 gets γ³.</p>
<p class="review">Review: <a href="w11.html#return">Return and discounting</a></p>`,
"x11-03": `<h5>Working</h5><p>A specific non-best action can only be chosen during exploration (probability 0.1), and then it's one of 3 equally likely picks: 0.1 × ⅓ ≈ <b>0.033</b>.</p>
<h5>Check</h5><p>Best action: 0.9 + 0.033 = 0.933. Two non-best actions at 0.033 each. Total 1.</p>
<p class="review">Review: <a href="w11.html#explore">ε-greedy</a></p>`,
"x11-05": `<h5>Working</h5><p>15 received after two more steps is worth 15 × γ² = 15 × 0.64 = <b>9.6</b> today, which is less than 10 now.</p>
<h5>Trap</h5><p>Discounting only once (15 × 0.8 = 12) makes waiting look better than it is.</p>
<p class="review">Review: <a href="w11.html#return">Discounting</a></p>`,
"x11-06": `<h5>Key idea</h5><p>Q-learning is <b>model-free</b>: it never learns the transition probabilities or reward function. It just updates Q-values from the transitions it actually experiences.</p>
<h5>Traps</h5><p>Needing the full model first describes planning methods; needing labelled correct actions describes supervised learning.</p>
<p class="review">Review: <a href="w11.html#mdp">MDPs and model-free learning</a></p>`,
"x11-07": `<h5>Key idea</h5><p>“Try to go forward but sometimes slip sideways” describes <b>uncertain outcomes of actions</b>, which is exactly what the transition model P(s′ | s, a) captures.</p>
<p class="review">Review: <a href="w11.html#mdp">MDPs</a></p>`
});
