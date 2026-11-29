/* Week 4 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w4-01": `<h5>Key idea</h5><p>A rational agent picks the action <b>expected</b> to give the best performance, given what it has perceived and what it knows. “Expected” is the crucial word: it makes the best bet, and bets can still lose.</p>
<h5>Why the others are wrong</h5><ul><li>“Always achieves the optimal outcome” requires seeing the future (clairvoyance).</li><li>“Complete information” is omniscience; sensors rarely show everything.</li><li>“Incapable of mistakes”: a good decision can still have a bad outcome.</li></ul>
<p class="review">Review: <a href="w04.html#rationality">Rationality</a></p>`,
"w4-02": `<h5>Key idea</h5><p>Four things decide what's rational right now: the <b>performance measure</b> (what counts as success), the agent's <b>prior knowledge</b>, the <b>actions it can perform</b>, and its <b>percept sequence to date</b>.</p>
<h5>The trap</h5><p>“The future outcomes of its actions” can't be known in advance. Judging an agent by outcomes it couldn't foresee would demand clairvoyance.</p>
<p class="review">Review: <a href="w04.html#rationality">Rationality</a></p>`,
"w4-03": `<h5>Key idea</h5><p><b>False.</b> Rational ≠ omniscient (sensors may miss relevant facts) and rational ≠ clairvoyant (outcomes can surprise). Rationality is about making the best decision <i>with the information available</i>.</p>
<h5>Example</h5><p>You check the road, it's clear, and you cross; then a car appears out of nowhere. Crossing was still the rational choice.</p>
<p class="review">Review: <a href="w04.html#rationality">Rationality</a></p>`,
"w4-04": `<h5>Key idea</h5><p>A performance measure should score the <b>state of the world</b> you want, not how busy the agent looks, and it should penalise waste.</p>
<h5>Check each option</h5><ul><li><b>Clean squares while minimising energy and time</b>: rewards the goal, discourages waste. Best.</li><li>Squares visited: rewards wandering around, not cleaning.</li><li>Average dirt: backwards, since more dirt would score higher.</li><li>Dirt sucked up: can be gamed by dumping dirt and re-cleaning it.</li></ul>
<p class="review">Review: <a href="w04.html#rationality">Choosing a performance measure</a></p>`,
"w4-05": `<h5>Key idea</h5><p>The agent <b>function</b> f : P* → A is the abstract description of behaviour: for every possible <b>history of percepts</b>, it says which action to take. The agent <b>program</b> is the code that implements it.</p>
<h5>Why “histories”?</h5><p>A good decision can depend on what was seen earlier (e.g. “I already cleaned A”), not just the latest percept.</p>
<p class="review">Review: <a href="w04.html#agents">Agents</a></p>`,
"w4-06": `<h5>Key idea</h5><p><b>Agent = architecture + program.</b> The architecture is the physical machine (sensors, actuators, computer); the program is the software running on it that implements the agent function.</p>
<h5>Common mistake</h5><p>“Sensors + actuators” describes only the body, and “percepts + actions” describes what flows in and out. Neither is the agent itself.</p>
<p class="review">Review: <a href="w04.html#agents">Agents</a></p>`,
"w4-07": `<h5>Key idea</h5><p><b>Proactiveness</b> means being goal-directed and taking the initiative (e.g. an assistant reminding you of a deadline unprompted).</p>
<h5>Telling them apart</h5><p>Reactivity = responding to changes in time · autonomy = acting without constant human control · social ability = communicating and cooperating with others.</p>
<p class="review">Review: <a href="w04.html#agents">What makes an agent intelligent?</a></p>`,
"w4-08": `<h5>Key idea</h5><p><b>Actuators are outputs</b>: the ways the agent changes the world. For a taxi: steering, accelerator, brake, horn.</p>
<h5>Sorting the other lists</h5><p>Video, GPS, accelerometers = sensors (inputs) · safety, profits, comfort = performance measure · streets, traffic, pedestrians = environment.</p>
<p class="review">Review: <a href="w04.html#peas">PEAS</a></p>`,
"w4-09": `<h5>Key idea</h5><p>The shopping agent <b>reads</b> HTML pages to find out about products, so they're its input: <b>sensors</b>.</p>
<h5>Full PEAS</h5><p>P: price, quality, appropriateness, efficiency · E: web sites, vendors, shippers · A: display to user, follow URL, fill in form · S: HTML pages.</p>
<p class="review">Review: <a href="w04.html#peas">PEAS</a></p>`,
"w4-10": `<h5>Key idea</h5><p>The performance measure answers “how do we score it?”. For a chat assistant: <b>accuracy, relevance, response time, user satisfaction</b>.</p>
<h5>Why the others are wrong</h5><p>Text, graphics and voice are its sensors; display and plugins are its actuators; “more tokens” isn't success, since longer isn't better.</p>
<p class="review">Review: <a href="w04.html#peas">PEAS</a></p>`,
"w4-11": `<h5>Key idea</h5><p><b>Deterministic</b>: the next state is completely determined by the current state and the action. The same move always gives the same result (chess). <b>Stochastic</b>: chance is involved (dice, the stock market).</p>
<h5>Don't confuse it with</h5><p>Static (the world doesn't change while you think) or fully observable (you can see everything). These are separate dimensions.</p>
<p class="review">Review: <a href="w04.html#envtypes">Environment types</a></p>`,
"w4-12": `<h5>Key idea</h5><p>If each decision is independent (judging this part doesn't affect the next), the environment is <b>episodic</b>. If decisions affect future ones (chess, driving), it's sequential.</p>
<h5>Test</h5><p>Ask: “Would a different choice now change the situations I face later?” For the inspection robot, no, so it's episodic.</p>
<p class="review">Review: <a href="w04.html#envtypes">Environment types</a></p>`,
"w4-13": `<h5>Key idea</h5><p>If the world keeps changing while the agent is still deciding, it's <b>dynamic</b>: traffic moves whether or not the car's software has finished thinking. Chess without a clock is static.</p>
<p class="review">Review: <a href="w04.html#envtypes">Environment types</a></p>`,
"w4-14": `<h5>Working (one question per dimension)</h5><ul><li>Can you see everything? No, opponents' cards are hidden: <b>partially observable</b>.</li><li>Certain results? No, cards are shuffled: <b>stochastic</b>.</li><li>Independent decisions? No, betting builds through the hand: <b>sequential</b>.</li><li>Does it change while you think? No: <b>static</b>.</li><li>Countable states? Yes, finite cards and bets: <b>discrete</b>.</li><li>Alone? No: <b>multi-agent</b>.</li></ul>
<p class="review">Review: <a href="w04.html#envtypes">Classifying environments</a></p>`,
"w4-15": `<h5>Working</h5><ul><li>See the whole grid: <b>fully observable</b>.</li><li>Writing a digit has a certain effect: <b>deterministic</b>.</li><li>Earlier digits constrain later ones: <b>sequential</b>.</li><li>Nothing changes while you think: <b>static</b>.</li><li>81 cells × 9 digits: <b>discrete</b>.</li><li>One solver: <b>single-agent</b> (the lecture's own example).</li></ul>
<h5>Common mistake</h5><p>Calling it episodic. Each placement affects which numbers remain possible elsewhere.</p>
<p class="review">Review: <a href="w04.html#envtypes">Classifying environments</a></p>`,
"w4-16": `<h5>Key idea</h5><p><b>True.</b> The real world is the hardest case on every dimension: partially observable, stochastic, sequential, dynamic, continuous and multi-agent. That's why real-world AI (self-driving cars, robots) is so much harder than board games.</p>
<p class="review">Review: <a href="w04.html#envtypes">Environment types</a></p>`,
"w4-17": `<h5>Key idea</h5><p>Using only the <b>current percept</b> with “if condition then action” rules, and no memory, is the definition of a <b>simple reflex agent</b>. REFLEX-VACUUM-AGENT is the example.</p>
<h5>Next step up</h5><p>A model-based reflex agent adds memory (internal state); a goal-based agent plans towards a goal.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Agent designs</a></p>`,
"w4-18": `<h5>Key idea</h5><p>With no memory, a simple reflex agent can only act on what it sees <b>right now</b>. It works well when the current percept contains everything needed to decide, i.e. a <b>fully observable</b> environment.</p>
<h5>What goes wrong otherwise</h5><p>The vacuum can't remember it already cleaned the other square, so it shuttles Left, Right forever.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Simple reflex agents</a></p>`,
"w4-19": `<h5>Key idea</h5><p>A numeric function that <b>trades off</b> competing factors (return vs risk) is a <b>utility function</b>, so this is a <b>utility-based agent</b>.</p>
<h5>Why not goal-based?</h5><p>A goal is just yes or no (“made a profit”). Utility gives degrees: how good, accounting for risk.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Utility-based agents</a></p>`,
"w4-20": `<h5>Key idea</h5><p>The <b>critic</b> evaluates: it compares how the agent is doing against a fixed performance standard and gives feedback.</p>
<h5>The four parts</h5><p>Performance element = chooses actions · <b>critic</b> = judges · learning element = improves the agent using the critic's feedback · problem generator = suggests exploratory actions. Analogy: a cook, a taster, the cook adjusting the recipe, a friend suggesting new dishes.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Learning agents</a></p>`,
"w4-21": `<h5>Key idea</h5><p>Deliberately trying something less obvious <b>to gather new information</b> is exploration, which is the <b>problem generator</b>'s job.</p>
<h5>Common mistake</h5><p>Choosing the performance element. That's the part making the usual recommendations; the problem generator adds the experiments.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Learning agents</a></p>`,
"w4-22": `<h5>Key idea</h5><p>Making the improvements (learning from past games to get better strategies) is the <b>learning element</b>.</p>
<h5>AlphaGo's four parts</h5><p>Performance element: plays moves · critic: judges by game outcome · <b>learning element</b>: improves via reinforcement learning · problem generator: tries unusual moves.</p>
<p class="review">Review: <a href="w04.html#agenttypes">Learning agents</a></p>`,
"w4-23": `<h5>Key idea</h5><p>The successor function S(x) lists, for a state x, the <b>actions you can take and where each leads</b>: S(Arad) = {(go to Zerind, Zerind), (go to Sibiu, Sibiu), …}.</p>
<h5>The other items</h5><p>Goal states come from the goal test; costs from the path cost; the start from the initial state.</p>
<p class="review">Review: <a href="w04.html#problems">Problem formulation</a></p>`,
"w4-24": `<h5>Key idea</h5><p>A problem is fully specified by <b>initial state, successor function, goal test and path cost</b>.</p>
<h5>The trap</h5><p>A heuristic is <i>extra</i> knowledge that some algorithms (greedy, A*) use to search faster. It's not part of the problem definition: BFS solves the same problem without one.</p>
<p class="review">Review: <a href="w04.html#problems">Problem formulation</a></p>`,
"w4-25": `<h5>Key idea</h5><p>When the world is unpredictable or partly hidden, you can't plan a fixed sequence. You need a plan with branches (“if the door is locked, then…”), using new percepts as you go: a <b>contingency problem</b>, solved by a contingent plan or policy.</p>
<h5>The others</h5><p>Single-state = everything known and predictable · sensorless = no percepts at all · exploration = the state space itself is unknown.</p>
<p class="review">Review: <a href="w04.html#problems">Four kinds of problem</a></p>`,
"w4-26": `<h5>Key idea</h5><p>Deterministic and fully observable means the agent always knows exactly where it is and what each action will do. A fixed sequence of actions works: a <b>single-state problem</b>, the kind Week 2's search algorithms solve.</p>
<p class="review">Review: <a href="w04.html#problems">Four kinds of problem</a></p>`,
"w4-27": `<h5>Working</h5><ol><li>Robot position: A or B, so 2 options.</li><li>Square A: clean or dirty, so 2. Square B: clean or dirty, so 2.</li><li>Multiply: 2 × 2 × 2 = <b>8</b> states.</li></ol>
<h5>General rule</h5><p>With n squares: n × 2<sup>n</sup>. For 3 squares that's 24.</p>
<p class="review">Review: <a href="w04.html#problems">Abstraction examples</a></p>`,
"w4-28": `<h5>Key idea</h5><p>The real world has endless detail (weather, radio station, exact position). Search needs a manageable model, so we <b>abstract</b>: keep only what matters for the problem. “In Arad” stands for countless real situations, and “Arad → Zerind” for many possible actual drives.</p>
<p class="review">Review: <a href="w04.html#problems">Abstraction</a></p>`,
"w4-29": `<h5>Key idea</h5><p>Instead of “move tile 5 left” (many possible actions), think of the <b>blank</b> as moving: left, right, up or down. That's at most 4 actions per state, which makes a much simpler formulation.</p>
<p class="review">Review: <a href="w04.html#problems">8-puzzle formulation</a></p>`,
"w4-30": `<h5>Key idea</h5><p>When several agents each have their own goals, they must <b>communicate and coordinate</b>, even when their goals conflict (e.g. self-driving cars at a junction). The lecture lists that, plus decision-making under uncertainty and learning from other agents, as the challenges.</p>
<p class="review">Review: <a href="w04.html#trends">Multi-agent systems</a></p>`,
"w4-31": `<h5>Working (follow the program line by line)</h5><ol><li>Is status Dirty? No, it's Clean.</li><li>Is location A? No.</li><li>Is location B? Yes, so return <b>Left</b>.</li></ol>
<h5>Notice</h5><p>Even when both squares are clean it keeps moving Left and Right forever. Without memory it can't know the job is done.</p>
<p class="review">Review: <a href="w04.html#agents">The vacuum-cleaner world</a></p>`
});
