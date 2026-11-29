/* Week 5 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w5-01": `<h5>Key idea</h5><p>KB ⊨ α means there is <b>no possible world</b> where the KB is true but α is false. In every model of the KB, α holds too.</p>
<h5>How to check it</h5><p>Look for a counter-example: a row of the truth table where the KB is true and α is false. If none exists, KB ⊨ α.</p>
<h5>Common mistake</h5><p>“True in <i>at least one</i> model” is far too weak, and “KB true wherever α is” reverses the direction (that's α ⊨ KB).</p>
<p class="review">Review: <a href="w05.html#basics">Entailment</a></p>`,
"w5-02": `<h5>Key idea</h5><p><b>Semantics</b> is meaning: it says when a sentence is true in a given world. <b>Syntax</b> is grammar: it only says whether a string is a proper sentence.</p>
<h5>Example</h5><p>“x + 2 ≥ y” is syntactically fine. Semantics tells you it's true when x = 7, y = 1 and false when x = 0, y = 6.</p>
<p class="review">Review: <a href="w05.html#basics">Syntax, semantics, entailment</a></p>`,
"w5-03": `<h5>Key idea</h5><p><b>True.</b> Read P ⇒ Q as a promise: “if you pass (P), I'll buy dinner (Q)”. The promise is only broken when you pass (P true) and there's no dinner (Q false). If you don't pass, no promise was triggered, so the implication counts as true.</p>
<p class="review">Review: <a href="w05.html#prop">Understanding ⇒</a></p>`,
"w5-04": `<h5>Working (inside out)</h5><ol><li>P₁ ∨ P₂ = T ∨ F = <b>T</b>.</li><li>P₂ ∧ P₃ = F ∧ T = <b>F</b>.</li><li>T ⇒ F = <b>False</b>, the only false row of ⇒.</li></ol>
<p class="review">Review: <a href="w05.html#prop">Truth tables</a></p>`,
"w5-05": `<h5>Working</h5><ol><li>P₁ ∧ P₂ = T ∧ F = F.</li><li>¬(F) = <b>T</b>.</li><li>T ⇔ P₃ (T) = <b>True</b>: both sides match.</li></ol>
<p class="review">Review: <a href="w05.html#prop">Truth tables</a></p>`,
"w5-06": `<h5>Working</h5><p>3 symbols give 8 rows. Count the rows where (A ∧ B) ∨ C is true:</p><ol><li>Every row with C = T works: 4 rows.</li><li>Rows with C = F need A ∧ B, which only happens when A = B = T: 1 row.</li><li>Total = <b>5</b>.</li></ol>
<h5>Tip</h5><p>Split on one symbol (here C) instead of writing out all 8 rows.</p>
<p class="review">Review: <a href="w05.html#prop">Models and truth tables</a></p>`,
"w5-07": `<h5>Working</h5><p>A ⇒ B is false only when A = T and B = F. Of the 4 rows, the other <b>3</b> make it true.</p>
<p class="review">Review: <a href="w05.html#prop">Understanding ⇒</a></p>`,
"w5-08": `<h5>Working (split on A)</h5><ol><li>A = T: (T ∨ B) is true, and (¬A ∨ C) needs C = T. B is free, so 2 rows.</li><li>A = F: (A ∨ B) needs B = T, and (¬A ∨ C) is already true. C is free, so 2 rows.</li><li>Total = <b>4</b>.</li></ol>
<p class="review">Review: <a href="w05.html#prop">Models</a></p>`,
"w5-09": `<h5>Key idea</h5><p><b>Valid</b> means true in every possible model, whatever the symbols are.</p>
<h5>Check each</h5><ul><li>A ∨ B: false when both are F, so only satisfiable.</li><li>A ∧ ¬A: never true, so unsatisfiable.</li><li><b>(A ∧ (A ⇒ B)) ⇒ B</b>: whenever A and A ⇒ B both hold, B must hold, so this is never false. Valid (it's modus ponens).</li><li>A ⇒ ¬A: true when A = F, false when A = T, so satisfiable.</li></ul>
<p class="review">Review: <a href="w05.html#equiv">Valid, satisfiable, unsatisfiable</a></p>`,
"w5-10": `<h5>Working</h5><p>A is true. A ⇒ B with A true forces B to be true. But the sentence also says ¬B. B can't be both, so there's no model: <b>unsatisfiable</b>.</p>
<h5>Why it matters</h5><p>This is exactly how resolution proves things: {A ⇒ B, A} ⊨ B, so adding ¬B creates a contradiction.</p>
<p class="review">Review: <a href="w05.html#equiv">Proof by contradiction</a></p>`,
"w5-11": `<h5>Key idea</h5><p>If KB ⊨ α, then no world makes the KB true and α false. So “KB ∧ ¬α” can never be true: it's <b>unsatisfiable</b>. That's proof by contradiction (reductio ad absurdum), and resolution is built on it.</p>
<h5>Its partner</h5><p>The deduction theorem: KB ⊨ α iff KB ⇒ α is <b>valid</b>.</p>
<p class="review">Review: <a href="w05.html#equiv">Two links to entailment</a></p>`,
"w5-12": `<h5>Key idea</h5><p><b>Implication elimination</b>: α ⇒ β ≡ ¬α ∨ β. “If α then β” means “either α is false, or β is true”. It's step 2 of CNF conversion.</p>
<h5>Don't mix up</h5><p>(¬β ⇒ ¬α) is <b>contraposition</b>, also equivalent but a different rule. (β ⇒ α) is the converse, which is <i>not</i> equivalent. ¬(α ∧ β) ≡ ¬α ∨ ¬β is De Morgan.</p>
<p class="review">Review: <a href="w05.html#equiv">Logical equivalences</a></p>`,
"w5-13": `<h5>Key idea</h5><p><b>False.</b> Swapping the sides gives the <b>converse</b>, which means something different.</p>
<h5>Counter-example</h5><p>“If it's a dog then it's an animal” is true. “If it's an animal then it's a dog” is false (cats exist). In logic: α = F, β = T makes α ⇒ β true but β ⇒ α false.</p>
<p class="review">Review: <a href="w05.html#equiv">Logical equivalences</a></p>`,
"w5-14": `<h5>Key idea</h5><p>De Morgan: pushing ¬ inside <b>flips ∨ to ∧</b> (and ∧ to ∨). “Not (A or B)” = “neither A nor B” = ¬A ∧ ¬B.</p>
<h5>Common mistake</h5><p>¬A ∨ ¬B forgets to flip the connective. That's the equivalent of ¬(A ∧ B) instead.</p>
<p class="review">Review: <a href="w05.html#equiv">De Morgan</a></p>`,
"w5-15": `<h5>Working</h5><ol><li>A ⇒ (B ⇒ C) = ¬A ∨ (¬B ∨ C) = ¬A ∨ ¬B ∨ C.</li><li>De Morgan: ¬A ∨ ¬B = ¬(A ∧ B), so this is ¬(A ∧ B) ∨ C.</li><li>Implication form: <b>(A ∧ B) ⇒ C</b>.</li></ol>
<h5>Common mistake</h5><p>(A ⇒ B) ⇒ C looks similar but means something different. Implication isn't associative, so brackets matter.</p>
<p class="review">Review: <a href="w05.html#equiv">Equivalences</a></p>`,
"w5-16": `<h5>Working</h5><ol><li>Suppose A were true. Then A ⇒ B makes B true.</li><li>But the KB says ¬B. Contradiction.</li><li>So A must be false: KB ⊨ <b>¬A</b> (modus tollens).</li></ol>
<p>In words: “if it rained, the grass would be wet; the grass isn't wet; so it didn't rain”.</p>
<p class="review">Review: <a href="w05.html#prop">Entailment</a></p>`,
"w5-17": `<h5>Key idea</h5><p><b>False</b>: this is the fallacy of “affirming the consequent”.</p>
<h5>Counter-example</h5><p>A = F, B = T. Then A ⇒ B is true (vacuously) and B is true, so the KB holds, but A is false. In words: “if it rains the grass is wet; the grass is wet; so it rained”? No: a sprinkler could have done it.</p>
<p class="review">Review: <a href="w05.html#prop">Try-it on entailment</a></p>`,
"w5-18": `<h5>Key idea</h5><p>CNF = an <b>AND of clauses</b>, where each clause is an <b>OR of literals</b> (a symbol or its negation). A single literal on its own (like E) counts as a clause.</p>
<h5>Check each</h5><ul><li>(A ∧ B) ∨ (¬A ∧ C): OR of ANDs, which is DNF, the opposite shape.</li><li><b>(A ∨ ¬B) ∧ (B ∨ C ∨ ¬D) ∧ E</b>: CNF.</li><li>A ⇒ (B ∨ C): still contains ⇒.</li><li>¬(A ∨ B): the ¬ is applied to a bracket, not directly to symbols.</li></ul>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"w5-19": `<h5>Key idea</h5><p>The order matters because each step creates what the next one removes:</p><ol><li><b>Remove ⇔</b>: this produces ⇒ signs.</li><li><b>Remove ⇒</b>: this produces ¬ signs in front of brackets.</li><li><b>Push ¬ inwards</b> (De Morgan, double negation): now ¬ sits only on symbols.</li><li><b>Distribute ∨ over ∧</b>: gives the AND-of-ORs shape.</li></ol>
<p class="review">Review: <a href="w05.html#cnf">The CNF recipe</a></p>`,
"w5-20": `<h5>Working</h5><ol><li>Remove ⇔: (A ⇒ B) ∧ (B ⇒ A).</li><li>Remove ⇒: <b>(¬A ∨ B) ∧ (¬B ∨ A)</b>. Done: already CNF.</li></ol>
<h5>Traps</h5><p>(A ∧ B) ∨ (¬A ∧ ¬B) means the same thing but is DNF, not CNF. (A ∨ B) ∧ (¬A ∨ ¬B) is the CNF of XOR, the opposite meaning.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"w5-21": `<h5>Working</h5><ol><li>Remove ⇒: ¬(A ∨ B) ∨ C.</li><li>De Morgan: (¬A ∧ ¬B) ∨ C.</li><li>Distribute: <b>(¬A ∨ C) ∧ (¬B ∨ C)</b>.</li></ol>
<h5>Sense check</h5><p>“If A or B, then C” = “if A then C” and “if B then C”. That's exactly the two clauses.</p>
<h5>Traps</h5><p>(¬A ∧ ¬B) ∨ C is the step before distributing, not yet CNF. ¬A ∨ ¬B ∨ C is the CNF of (A <b>∧</b> B) ⇒ C.</p>
<p class="review">Review: <a href="w05.html#cnf">Try-it on CNF</a></p>`,
"w5-22": `<h5>Working</h5><ol><li>Remove ⇒: ¬¬(A ∧ B) ∨ C.</li><li>Double negation: (A ∧ B) ∨ C.</li><li>Distribute: <b>(A ∨ C) ∧ (B ∨ C)</b>.</li></ol>
<h5>Common mistake</h5><p>Stopping at (A ∧ B) ∨ C. It's correct but not CNF yet: the outermost connective must be ∧.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"w5-23": `<h5>Working</h5><ol><li>⇔ becomes two implications: (B₁ ⇒ (P₁ ∨ P₂)) ∧ ((P₁ ∨ P₂) ⇒ B₁).</li><li>Remove ⇒: (¬B₁ ∨ P₁ ∨ P₂) ∧ (¬(P₁ ∨ P₂) ∨ B₁).</li><li>De Morgan: ¬(P₁ ∨ P₂) = ¬P₁ ∧ ¬P₂.</li><li>Distribute (¬P₁ ∧ ¬P₂) ∨ B₁ into (¬P₁ ∨ B₁) ∧ (¬P₂ ∨ B₁).</li></ol><p>Result: <b>(¬B₁ ∨ P₁ ∨ P₂) ∧ (¬P₁ ∨ B₁) ∧ (¬P₂ ∨ B₁)</b>.</p>
<p class="review">Review: <a href="w05.html#cnf">Lecture worked example</a></p>`,
"w5-24": `<h5>Working</h5><ol><li>Remove ⇒: ¬(¬P ∨ Q).</li><li>De Morgan: ¬¬P ∧ ¬Q.</li><li>Double negation: <b>P ∧ ¬Q</b>.</li></ol>
<h5>Sense check</h5><p>“It's not true that P implies Q” can only mean P happened and Q didn't, which is the one false row of ⇒.</p>
<p class="review">Review: <a href="w05.html#cnf">CNF</a></p>`,
"w5-25": `<h5>Working</h5><ol><li>Find the complementary pair: B in the first clause, ¬B in the second.</li><li>Remove both.</li><li>OR together everything left: A, C from the first and D from the second, giving <b>A ∨ C ∨ D</b>.</li></ol>
<h5>Why it's valid</h5><p>If B is false, the first clause forces A ∨ C. If B is true, the second forces D. Either way A ∨ C ∨ D holds.</p>
<p class="review">Review: <a href="w05.html#resolution">The resolution rule</a></p>`,
"w5-26": `<h5>Key idea</h5><p>Resolution proves α <b>by contradiction</b>: assume the opposite (add ¬α to the KB) and keep resolving. If you derive the empty clause, the assumption was impossible, so α must follow.</p>
<h5>Common mistake</h5><p>Adding α itself. You'd just be assuming what you want to prove.</p>
<p class="review">Review: <a href="w05.html#resolution">The resolution algorithm</a></p>`,
"w5-27": `<h5>Key idea</h5><p>The empty clause □ comes from resolving something like P with ¬P: nothing is left, and nothing can make it true. It's a contradiction, so KB ∧ ¬α is unsatisfiable, so <b>KB ⊨ α</b>.</p>
<h5>The other outcome</h5><p>If no new clauses can be produced and □ never appears, α is <b>not</b> entailed.</p>
<p class="review">Review: <a href="w05.html#resolution">Resolution</a></p>`,
"w5-28": `<h5>Working</h5><ol><li>(1) P ∨ Q with (2) ¬P ∨ R, on P: <b>Q ∨ R</b>.</li><li>Q ∨ R with (3) ¬Q ∨ R, on Q: R ∨ R = <b>R</b>.</li></ol>
<h5>Intuition</h5><p>“P or Q; P gives R; Q gives R” means R either way (proof by cases). It's the lecture's A ∨ B, A ⇒ C, B ⇒ C ⊢ C pattern.</p>
<p class="review">Review: <a href="w05.html#resolution">Resolution worked examples</a></p>`,
"w5-29": `<h5>Working</h5><ol><li>(1) ¬A ∨ B ∨ C with (2) A, on A: <b>B ∨ C</b>.</li><li>B ∨ C with (3) ¬B, on B: <b>C</b>.</li></ol>
<h5>In words</h5><p>“If A then B or C; A is true; B is false”, so C.</p>
<p class="review">Review: <a href="w05.html#resolution">Resolution</a></p>`,
"w5-30": `<h5>Key idea</h5><p><b>Sound</b> = derives <b>only</b> entailed sentences (never proves anything false). <b>Complete</b> = can derive <b>every</b> entailed sentence (never misses one).</p>
<h5>Memory hook</h5><p>Sound = safe (no wrong answers). Complete = catches everything.</p>
<p class="review">Review: <a href="w05.html#equiv">Sound and complete</a></p>`,
"w5-31": `<h5>Working</h5><p>Start with the facts A and B. Which rule has <b>all</b> its premises known?</p><ul><li>P ⇒ Q: needs P (unknown).</li><li>L ∧ M ⇒ P: needs L and M (unknown).</li><li>B ∧ L ⇒ M: needs L (unknown).</li><li>A ∧ P ⇒ L: needs P (unknown).</li><li><b>A ∧ B ⇒ L</b>: both known, so it fires. <b>L</b> comes first.</li></ul><p>Then B ∧ L ⇒ M gives M, L ∧ M ⇒ P gives P, and P ⇒ Q gives Q.</p>
<p class="review">Review: <a href="w05.html#chaining">Forward chaining</a></p>`,
"w5-32": `<h5>Key idea</h5><p><b>Forward chaining is data-driven</b>: it starts from the facts and derives everything it can, which may include lots that's irrelevant. <b>Backward chaining is goal-driven</b>: it starts from the question and works back to the facts, touching only relevant rules.</p>
<h5>Why the others are wrong</h5><p>Option A swaps them; both only work on Horn clauses; and backward chaining is often <i>faster</i>, not slower.</p>
<p class="review">Review: <a href="w05.html#chaining">Forward vs backward chaining</a></p>`,
"w5-33": `<h5>Key idea</h5><p><b>True.</b> With Horn clauses (rules like A ∧ B ⇒ C, plus facts), each fact is processed once and each premise counted down once, so the work is linear in the size of the KB, and every entailed fact is found.</p>
<h5>Contrast</h5><p>For general sentences (with ORs in conclusions) you need resolution, which is complete but potentially exponential.</p>
<p class="review">Review: <a href="w05.html#chaining">How forward chaining runs efficiently</a></p>`,
"w5-34": `<h5>Key idea</h5><p>“Everyone at Berkeley is smart” is about every object, so ∀, and it is <b>conditional</b>: <i>if</i> at Berkeley, <i>then</i> smart. So <b>∀x At(x, Berkeley) ⇒ Smart(x)</b>.</p>
<h5>Why the others are wrong</h5><ul><li>∀ with ∧ says everyone in the universe is at Berkeley <i>and</i> smart.</li><li>∃ … ∧ means “someone at Berkeley is smart”.</li><li>∃ … ⇒ is true as soon as anyone isn't at Berkeley.</li></ul>
<h5>Rule of thumb</h5><p>∀ goes with ⇒, ∃ goes with ∧.</p>
<p class="review">Review: <a href="w05.html#fol">Quantifiers</a></p>`,
"w5-35": `<h5>Key idea</h5><p>“Some” means ∃, and we need one object that is <b>both</b> at Stanford <b>and</b> smart: <b>∃x At(x, Stanford) ∧ Smart(x)</b>.</p>
<h5>The trap</h5><p>∃x At(x, Stanford) ⇒ Smart(x) is satisfied by any object <i>not</i> at Stanford (false “if”, so the implication is true), so it says almost nothing.</p>
<p class="review">Review: <a href="w05.html#fol">Quantifiers</a></p>`,
"w5-36": `<h5>Working</h5><p>Read left to right: “for every y, there exists an x such that x loves y”, i.e. <b>everyone is loved by somebody</b>. Different people can have different lovers.</p>
<h5>Contrast</h5><p>∃x ∀y Loves(x, y) puts the ∃ first: “there's one x who loves every y”, a single person who loves everyone. Swapping mixed quantifiers changes the meaning.</p>
<p class="review">Review: <a href="w05.html#fol">Order of quantifiers</a></p>`,
"w5-37": `<h5>Key idea</h5><p>A <b>term</b> names an object; a <b>sentence</b> is true or false. LeftLegOf(Richard) refers to a thing (Richard's left leg). You can't ask whether a leg is “true”, so it's a term.</p>
<h5>Contrast</h5><p>Brother(Richard, John) is an atomic sentence: it's true or false.</p>
<p class="review">Review: <a href="w05.html#fol">FOL pieces</a></p>`,
"w5-38": `<h5>Key idea</h5><p>Symmetric means the relation works both ways round, for any pair: <b>∀x,y Sibling(x,y) ⇔ Sibling(y,x)</b>.</p>
<h5>The others</h5><p>∀x,y Brother(x,y) ⇒ Sibling(x,y) says brothers are siblings; ∀x Sibling(x,x) would say everyone is their own sibling (reflexive); the ∃ version only claims one such pair exists.</p>
<p class="review">Review: <a href="w05.html#fol">Translating English</a></p>`,
"w5-39": `<h5>Working (read it aloud)</h5><p>“For any x, y, z: if x is z's spouse and y is z's spouse, then x and y are the same person.” So z can't have two <i>different</i> spouses: <b>at most one spouse each</b>.</p>
<h5>Pattern</h5><p>“… ⇒ x = y” is the standard way to say “at most one” in FOL. Mock 1 Q3 tested exactly this.</p>
<p class="review">Review: <a href="w05.html#fol">Equality</a></p>`,
"w5-40": `<h5>Key idea</h5><p>The ontological commitment is what the logic assumes <b>exists</b> in the world. FOL commits to <b>facts, objects and relations</b> (propositional logic only to facts).</p>
<h5>Don't confuse</h5><p>Degrees of belief (probability) and degrees of truth (fuzzy logic) describe other logics.</p>
<p class="review">Review: <a href="w05.html#fol">Commitments of different logics</a></p>`,
"w5-41": `<h5>Key idea</h5><p>Prolog answers a query by <b>backward chaining over Horn clauses</b>, trying clauses in order (depth-first, left to right), using <b>unification</b> to fill in variables and <b>backtracking</b> when a path fails.</p>
<p class="review">Review: <a href="w05.html#prolog">How Prolog answers a query</a></p>`,
"w5-42": `<h5>Key idea</h5><p>Prolog uses <b>negation as failure</b>: <code>not dead(joe)</code> succeeds if <code>dead(joe)</code> <b>cannot be proved</b>. There's no fact or rule making joe dead, so not dead(joe) succeeds, and so <code>alive(joe)</code> succeeds.</p>
<h5>Why it's different from logic</h5><p>Logically, “we don't know joe is dead” isn't the same as “joe is not dead”. Prolog assumes anything unprovable is false: the closed-world assumption.</p>
<p class="review">Review: <a href="w05.html#prolog">Prolog</a></p>`,
"w5-43": `<h5>Working</h5><p>append(A, B, [1,2]) asks for every way to split [1, 2] into a front part A and a back part B:</p><ol><li>A = [], B = [1,2]</li><li>A = [1], B = [2]</li><li>A = [1,2], B = []</li></ol><p><b>3</b> answers, found by backtracking.</p>
<p class="review">Review: <a href="w05.html#prolog">Prolog examples</a></p>`,
"w5-44": `<h5>Key idea</h5><p>Propositional logic has no variables or quantifiers, so it can't make general statements. “Pits cause breezes in adjacent squares” must be written separately for every square.</p>
<h5>Why the others are wrong</h5><p>It <i>can</i> represent negation, it <i>is</i> compositional, and inference is certainly possible.</p>
<p class="review">Review: <a href="w05.html#proscons">Limits of propositional logic</a></p>`,
"w5-45": `<h5>Key idea</h5><p>Bayesian networks draw variables as <b>nodes</b> with directed <b>edges</b> showing probabilistic influence, so they're a <b>graphical</b> representation, along with semantic networks and Markov networks.</p>
<p class="review">Review: <a href="w05.html#kr">Ways to represent knowledge</a></p>`
});
