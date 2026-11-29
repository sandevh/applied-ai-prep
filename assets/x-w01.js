/* Week 1 — teaching explanations (override the short answer-key text) */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w1-01": `<h5>Key idea</h5><p>The term “artificial intelligence” was coined by <b>John McCarthy</b> in 1955, in the proposal for the Dartmouth meeting. He defined it as “the science and engineering of making intelligent machines”, deliberately open to encourage exploration.</p>
<h5>Why the others are wrong</h5><ul><li><b>Turing</b> (1950) asked whether machines can think and proposed the imitation game (the Turing test), before the name “AI” existed.</li><li><b>Minsky</b> was one of the Dartmouth organisers, not the person who coined the term.</li><li><b>Tom Mitchell</b> (1997) defined <i>machine learning</i> (T, E, P), not AI.</li></ul>
<p class="review">Review: <a href="w01.html#what-is-ai">What is AI?</a></p>`,
"w1-02": `<h5>Key idea</h5><p>The name was adopted at the <b>1956 Dartmouth meeting</b>, the workshop that launched AI as a field.</p>
<h5>Placing the other dates</h5><ul><li><b>1943</b>, McCulloch &amp; Pitts: the first artificial-neuron model, before the field had a name.</li><li><b>1965</b>, Robinson: resolution (Week 5), a decade after the name existed.</li><li><b>1973</b>, Lighthill report: a critical review that led to funding cuts.</li></ul>
<h5>Memory hook</h5><p>Turing 1950 → name 1956: the idea came first, the name six years later.</p>
<p class="review">Review: <a href="w01.html#history">History of AI</a></p>`,
"w1-03": `<h5>Key idea</h5><p><b>Logic Theorist</b> (Newell &amp; Simon, 1950s) proved theorems from a famous mathematics book. It's the textbook example of a computer doing <i>logical reasoning</i>.</p>
<h5>Why the others are wrong</h5><ul><li><b>ELIZA</b> (1966) was a chatbot that matched text patterns. It seemed conversational but did no reasoning.</li><li><b>General Problem Solver</b> came later from the same authors, aiming at general problem solving rather than this first demonstration.</li><li><b>Expert systems</b> are from the 1970s–80s: rule bases written by human experts.</li></ul>
<p class="review">Review: <a href="w01.html#history">History of AI</a></p>`,
"w1-04": `<h5>Working</h5><ol><li>Turing's paper: <b>1950</b>.</li><li>Dartmouth meeting: <b>1956</b>.</li><li>Expert-systems boom: <b>1980–88</b>.</li><li>Deep-learning boom (big data, GPUs): <b>2012 onwards</b>.</li></ol><p>So the order is 2 → 4 → 1 → 3.</p>
<h5>Common mistake</h5><p>Putting Dartmouth before Turing. The idea of thinking machines (Turing) came before the field was named (Dartmouth).</p>
<p class="review">Review: <a href="w01.html#history">History of AI</a></p>`,
"w1-05": `<h5>Key idea</h5><p>AI history goes in cycles: hype, then under-delivery, then a funding collapse (“winter”). The 1988–93 winter followed the <b>expert-systems boom of 1980–88</b>.</p>
<h5>Why expert systems busted</h5><ul><li>Every rule had to be written by hand from interviews with experts, which was expensive.</li><li>They were brittle: they failed badly on cases slightly outside their rules.</li><li>They couldn't learn and handled uncertainty poorly, so they were hard to maintain.</li><li>Expectations had been set far too high.</li></ul>
<h5>Why the others are wrong</h5><p>Deep Blue <i>won</i> in 1997, after the winter. Backpropagation (1986) didn't cause it. The internet-data argument belongs to the 2012 boom.</p>
<p class="review">Review: <a href="w01.html#history">History of AI</a></p>`,
"w1-06": `<h5>Key idea</h5><p><b>True.</b> In 1943 McCulloch and Pitts modelled a neuron as a simple on/off unit that “fires” when a weighted combination of its binary inputs passes a threshold.</p>
<h5>Why it matters</h5><p>That's essentially the <b>perceptron</b> you calculate by hand in Week 8 (z = Σwx + b, fire if z &gt; threshold). Modern neural networks descend from this 1943 idea.</p>
<p class="review">Review: <a href="w01.html#history">History</a> · <a href="w08.html#perceptron">The perceptron (Week 8)</a></p>`,
"w1-07": `<h5>Key idea</h5><p>After the expert-systems crash, AI rebuilt itself on <b>probability and statistics</b> (1990–2012). Instead of hand-written certainties, systems represented <b>uncertainty</b> explicitly and increasingly <b>learned from data</b>.</p>
<h5>Why the others are wrong</h5><ul><li>Hand-written rules were the 1970s–80s approach that had just failed.</li><li>LLMs arrived after 2017 (transformers).</li><li>Learning systems grew in this period; they weren't abandoned.</li></ul>
<p class="review">Review: <a href="w01.html#history">History of AI</a></p>`,
"w1-08": `<h5>Key idea</h5><p>The lecture's claim: recent success comes mostly from <b>computing power</b> (GPUs) and the <b>availability of big data</b>. Many of the core techniques (neural networks, backpropagation) are decades old; we finally have the data and hardware to make them work.</p>
<h5>Why the others are wrong</h5><p>The algorithms aren't new since 2020, AGI hasn't been achieved, and regulation isn't what drives capability.</p>
<p class="review">Review: <a href="w01.html#recent">Recent developments</a></p>`,
"w1-09": `<h5>Key idea</h5><p>Mitchell's definition has three roles. <b>T</b> = the task (what it does), <b>E</b> = the experience (what it learns from), <b>P</b> = the performance measure (how we score it).</p>
<h5>Working</h5><ol><li>Task: recognising handwritten digits.</li><li>Experience: the <b>60,000 labelled images</b> it studies.</li><li>Performance: the percentage of new images labelled correctly.</li></ol>
<h5>Common mistake</h5><p>Choosing “the network's weights”. The weights are the <i>model</i> that results from learning; they aren't one of T, E or P.</p>
<p class="review">Review: <a href="w01.html#what-is-ai">Tom Mitchell's definition</a></p>`,
"w1-10": `<h5>Key idea</h5><p>Mitchell defines learning as <b>measurable improvement</b>: performance P at task T gets better as experience E grows.</p>
<h5>Why the others are wrong</h5><ul><li>Storing data isn't learning: a database stores everything and improves at nothing.</li><li>The task stays fixed, so T doesn't need to change.</li><li>Learning doesn't require perfection; any improvement with experience counts.</li></ul>
<p class="review">Review: <a href="w01.html#what-is-ai">Tom Mitchell's definition</a></p>`,
"w1-11": `<h5>Key idea</h5><p><b>True.</b> McCarthy kept the definition open on purpose.</p>
<ul><li><b>Positive:</b> it encouraged researchers to explore many approaches (logic, search, learning, robotics).</li><li><b>Negative:</b> with no clear target it was easy to over-promise. When the promises weren't met, funding was cut (the Lighthill report, the AI winters).</li></ul>
<p class="review">Review: <a href="w01.html#what-is-ai">What is AI?</a></p>`,
"w1-12": `<h5>Key idea</h5><p>Uninformed and informed search, adversarial search and constraint satisfaction all explore possibilities systematically to find a solution. They belong to <b>problem solving and search</b>, used for path-finding, game playing and optimisation.</p>
<h5>Connection</h5><p>That's exactly Weeks 2 (search) and 3 (adversarial search) of this module.</p>
<p class="review">Review: <a href="w01.html#subfields">Sub-fields of AI</a></p>`,
"w1-13": `<h5>Key idea</h5><p>Ontologies (formal definitions of concepts in a domain) and semantic networks (concepts as nodes, relations as edges) are ways of <b>representing knowledge</b> so a system can reason with it. That's the <b>knowledge representation and reasoning</b> sub-field, alongside logic and probabilistic reasoning.</p>
<h5>Connection</h5><p>Week 5 covers this sub-field (logic in depth; semantic networks and ontologies as other representation families).</p>
<p class="review">Review: <a href="w01.html#subfields">Sub-fields</a> · <a href="w05.html#kr">Representing knowledge (Week 5)</a></p>`,
"w1-14": `<h5>Key idea</h5><p>The lecture lists Markov decision processes, game theory and hierarchical planning under <b>planning and decision making</b> (applications: scheduling, logistics, strategic planning).</p>
<h5>Common mistake</h5><p>Confusing it with “uncertainty and probabilistic models”, which lists Bayesian networks and Markov <i>models</i>. A Markov <i>decision</i> process adds actions and rewards, which makes it about deciding. That's also the maths behind reinforcement learning in Week 11.</p>
<p class="review">Review: <a href="w01.html#subfields">Sub-fields</a> · <a href="w11.html#mdp">MDPs (Week 11)</a></p>`,
"w1-15": `<h5>Key idea</h5><p>A system that is superhuman at one task but can do nothing else is <b>narrow (weak) AI</b>. Every AI that exists today is narrow.</p>
<h5>Why the others are wrong</h5><ul><li><b>Strong AI</b> is the philosophical claim that a machine genuinely <i>has</i> a mind.</li><li><b>AGI</b> means human-level ability across <i>any</i> task.</li><li>The <b>singularity</b> is a hypothetical runaway intelligence explosion.</li></ul>
<p class="review">Review: <a href="w01.html#what-is-ai">Narrow AI, strong AI and AGI</a></p>`,
"w1-16": `<h5>Key idea</h5><p>In the Turing test, a person chats by text with a hidden partner. If they can't reliably tell machine from human, the machine passes. It measures <b>behaviour</b> (“acting humanly”) only.</p>
<h5>Common mistake</h5><p>Thinking it tests consciousness or understanding. It doesn't. A system could imitate conversation without understanding anything, which is exactly the debate about today's chatbots.</p>
<p class="review">Review: <a href="w01.html#what-is-ai">Four ways to think about AI</a></p>`,
"w1-17": `<h5>Key idea</h5><p>In <b>April 2023</b> Google merged its two research groups, <b>Google Brain and DeepMind</b>, into a single unit called Google DeepMind.</p>
<h5>Why the others are wrong</h5><p>OpenAI, Anthropic and Hugging Face are separate, independent companies. None of them merged with Google.</p>
<p class="review">Review: <a href="w01.html#recent">Recent developments</a></p>`,
"w1-18": `<h5>Key idea</h5><p><b>AlphaZero</b> (DeepMind) learned chess, shogi and Go by <b>playing against itself</b> (self-play reinforcement learning), starting from just the rules.</p>
<h5>Why the others are wrong</h5><ul><li><b>Deep Blue</b> (1997, chess only) used massive search plus a hand-tuned evaluation function, not self-play.</li><li><b>Chinook</b> (1994, checkers) relied on an endgame database.</li><li><b>Logic Theorist</b> proved mathematical theorems in the 1950s.</li></ul>
<p class="review">Review: <a href="w01.html#recent">Recent developments</a> · <a href="w03.html#limits">Games in practice (Week 3)</a></p>`,
"w1-19": `<h5>Key idea</h5><p><b>True.</b> The lecture frames tools like GitHub Copilot, Cursor and Claude Code as making developers <b>more productive and efficient</b> rather than replacing them, and asks whether software development is “just about code”. Design, requirements and judgement remain human work.</p>
<p class="review">Review: <a href="w01.html#recent">Recent developments</a></p>`,
"w1-20": `<h5>Key idea</h5><p>Machine-learning models learn whatever patterns are in their training data, <b>including unfair ones</b>. Nobody has to program the bias in.</p>
<h5>Working</h5><ol><li>The company's past hiring favoured men.</li><li>The model is trained to predict “hired” from past decisions.</li><li>Being male (or things correlated with it, such as certain hobbies or clubs) predicts “hired” in that data.</li><li>So the model recommends men more: it reproduces the historical bias.</li></ol>
<h5>Why the others are wrong</h5><p>This is the lecture's own example. No rule was coded, and model size or random noise wouldn't produce a consistent gender preference.</p>
<p class="review">Review: <a href="w01.html#ethics">Concerns and benefits</a></p>`,
"w1-21": `<h5>Key idea</h5><p>The concerns slide lists legal responsibility, job losses (including creative jobs), bias in data, privacy, the singularity and consciousness.</p>
<h5>The trap</h5><p>“Copy/paste transfer of knowledge” is on the <b>benefits</b> slide: a trained skill can be copied instantly, while humans take years to learn it. It sounds technical, which can make it look like a concern.</p>
<p class="review">Review: <a href="w01.html#ethics">Concerns and benefits</a></p>`,
"w1-22": `<h5>Key idea</h5><p>The lecture gives a <b>balanced</b> view. There is a lot of hype (marketing, “self-driving next year” promises), but something is different this time: AI now produces results on real, <b>non-toy</b> problems.</p>
<h5>Why the others are wrong</h5><p>The lecture never claims a winter is impossible, that one has already started, or that AGI exists. Absolute claims are the giveaway.</p>
<p class="review">Review: <a href="w01.html#hype">Golden age or another winter?</a></p>`,
"w1-23": `<h5>Key idea</h5><p>Choosing the action with the best <b>expected outcome</b>, whether or not a human would, is <b>acting rationally</b>: the rational-agent approach of Week 4 and of most of this module.</p>
<h5>Why the others are wrong</h5><ul><li><b>Acting humanly</b> = behaving like a person (the Turing test), mistakes included.</li><li><b>Thinking humanly</b> = modelling how human minds work.</li><li><b>Thinking rationally</b> = correct logical reasoning (“laws of thought”), which is about thought rather than action.</li></ul>
<p class="review">Review: <a href="w01.html#what-is-ai">Four ways to think about AI</a> · <a href="w04.html#rationality">Rationality (Week 4)</a></p>`,
"w1-24": `<h5>Key idea</h5><p>The In-Class Test is multiple choice and short answer on Blackboard, taken <b>in person</b>, <b>90 minutes</b>, covering all topics up to Week 11, and worth 50% of the module. The mock description adds that it has 30 questions.</p>
<h5>What this means for you</h5><p>That's about 3 minutes per question. The heavy marks are calculations (trees, A*, CNF, perceptron, convolution), so practise those until they're fast.</p>
<p class="review">Review: <a href="w01.html#module">The module and exam</a></p>`,
"w1-25": `<h5>Key idea</h5><p>Samuel's checkers program (1950s) <b>improved its own play from experience</b>: it learned better ways to evaluate positions. It's one of the earliest examples of machine learning. Week 3's history list notes “ML to improve evaluation accuracy, Samuel 1952–57”.</p>
<h5>Why the others are wrong</h5><p>It used no deep neural networks; checkers wasn't solved until much later (Chinook beat the champion in 1994 using an endgame database); and LLMs are 21st century.</p>
<p class="review">Review: <a href="w01.html#history">History</a></p>`,
"w1-26": `<h5>Key idea</h5><p>Fraud detection and algorithmic trading are <b>financial services</b> applications.</p>
<h5>Other industries from the lecture</h5><p>Healthcare: diagnosis from images. Telecoms: network optimisation and predictive maintenance. Energy: monitoring and demand prediction. Life sciences: drug discovery.</p>
<p class="review">Review: <a href="w01.html#recent">AI in industry</a></p>`
});
