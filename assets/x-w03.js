/* Week 3 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w3-01": `<h5>Key idea</h5><p>Classify any game with two questions. <b>Is there luck?</b> (deterministic vs chance) <b>Can you see everything?</b> (perfect vs imperfect information)</p>
<h5>Working</h5><p>Backgammon: dice decide your moves, so <b>chance</b>. Both players see the whole board, so <b>perfect information</b>.</p>
<h5>Common mistake</h5><p>Assuming any game with luck has hidden information. Luck and hidden information are separate questions: poker has both, backgammon has only luck.</p>
<p class="review">Review: <a href="w03.html#types">Types of games</a></p>`,
"w3-02": `<h5>Working</h5><ul><li>Chess: no luck, everything visible, so deterministic and perfect.</li><li>Poker: shuffled cards and hidden hands, so chance and imperfect.</li><li><b>Battleships</b>: no dice, but the ships are hidden, so <b>deterministic and imperfect</b>.</li><li>Monopoly: dice, but everything visible, so chance and perfect.</li></ul>
<p class="review">Review: <a href="w03.html#types">Types of games</a></p>`,
"w3-03": `<h5>Key idea</h5><p><b>True.</b> In a zero-sum game the payoffs always add to the same total, so one player's gain is exactly the other's loss. Win/lose is +1/−1; a draw is 0/0 (or ½/½).</p>
<h5>Why it matters</h5><p>That's why one number per leaf is enough: MAX wants it high and MIN wants it low. Minimax relies on this.</p>
<p class="review">Review: <a href="w03.html#types">Types of games</a></p>`,
"w3-04": `<h5>Key idea</h5><p><b>UTILITY(s, p)</b>, also called the objective or payoff function, gives the final numeric score of a finished game for player p (e.g. +1 win, 0 draw, −1 loss).</p>
<h5>The other functions</h5><p>RESULT(s, a) = the state after a move · TERMINAL-TEST(s) = is the game over? · PLAYER(s) = whose turn is it?</p>
<p class="review">Review: <a href="w03.html#formal">Describing a game precisely</a></p>`,
"w3-05": `<h5>Key idea</h5><p>You only choose half the moves. The opponent can reply in many ways, so a fixed plan (“I'll play A, then B, then C”) breaks as soon as they block you. A <b>strategy</b> says what to do for <b>every</b> possible reply.</p>
<p class="review">Review: <a href="w03.html#why">Why games are different</a></p>`,
"w3-06": `<h5>Working (bottom-up)</h5><ol><li>Label the levels: root = MAX, middle = MIN.</li><li>MIN nodes take the minimum: A1 = min(3, 12, 8) = <b>3</b>; A2 = min(2, 4, 6) = <b>2</b>; A3 = min(14, 5, 2) = <b>2</b>.</li><li>Root MAX = max(3, 2, 2) = <b>3</b>, so MAX plays A1.</li></ol>
<h5>Common mistake</h5><p>Answering 14 (the biggest leaf). The opponent would never let you have it: after A3, MIN replies with 2.</p>
<p class="review">Review: <a href="w03.html#minimax">Minimax worked example</a></p>`,
"w3-07": `<h5>Working</h5><ol><li>MIN nodes: min(5, 6, 7) = 5; min(4, 8, 9) = 4; min(3, 2, 10) = 2.</li><li>MAX root: max(5, 4, 2) = <b>5</b>.</li></ol>
<h5>Common mistake</h5><p>10 is the largest leaf, but it's in A3 where MIN can force 2. Always apply MIN before MAX.</p>
<p class="review">Review: <a href="w03.html#minimax">Minimax</a></p>`,
"w3-08": `<h5>Working</h5><ol><li>A1: MIN chooses min(10, 5) = 5.</li><li>A2: min(7, 11) = <b>7</b>.</li><li>A3: min(2, 9) = 2.</li><li>MAX picks the largest guaranteed value: <b>A2 (7)</b>.</li></ol>
<h5>Intuition</h5><p>A1 holds the tempting 10 and A3 the tempting 9, but MIN gets the last word in each. A2's worst case (7) is the best worst case.</p>
<p class="review">Review: <a href="w03.html#minimax">Minimax</a></p>`,
"w3-09": `<h5>Working</h5><ol><li>Label: root MAX → MIN → MAX → leaves.</li><li>Bottom MAX nodes: max(3, 5) = 5, max(6, 9) = 9, max(1, 2) = 2, max(0, −1) = 0.</li><li>MIN nodes: left = min(5, 9) = 5; right = min(2, 0) = 0.</li><li>Root MAX = max(5, 0) = <b>5</b>.</li></ol>
<h5>Common mistake</h5><p>Forgetting the bottom MAX level and taking the minimum of the leaves directly.</p>
<p class="review">Review: <a href="w03.html#minimax">A deeper tree</a></p>`,
"w3-10": `<h5>Working</h5><ol><li>Bottom MAX: max(2, 3) = 3, max(5, 9) = 9, max(0, 1) = 1, max(7, 4) = 7.</li><li>MIN: min(3, 9) = 3; min(1, 7) = 1.</li><li>Root MAX: max(3, 1) = <b>3</b>.</li></ol>
<p class="review">Review: <a href="w03.html#minimax">A deeper tree (Mock 1 Q11 style)</a></p>`,
"w3-11": `<h5>Key idea</h5><p>Minimax visits every leaf: b choices at each of m levels gives <b>O(b<sup>m</sup>) time</b>. It explores depth-first, holding just one path plus siblings, so <b>O(bm) space</b>, just like DFS in Week 2.</p>
<h5>Why the others are wrong</h5><p>O(b<sup>m/2</sup>) is alpha-beta with perfect move ordering, and exponential space would mean breadth-first exploration.</p>
<p class="review">Review: <a href="w03.html#minimax">How good is minimax?</a></p>`,
"w3-12": `<h5>Key idea</h5><p>Minimax assumes the opponent plays perfectly. Against such an opponent it's optimal. Against a weak opponent it never does badly, but it may miss chances to exploit their mistakes, so it's not necessarily the best possible strategy.</p>
<p class="review">Review: <a href="w03.html#minimax">How good is minimax?</a></p>`,
"w3-13": `<h5>Working (left to right)</h5><ol><li>A1 (MIN) sees 3, 12, 8, so A1 = 3. MAX at the root now has α = 3.</li><li>A2 (MIN): the first leaf is 2, so A2 ≤ 2. Since 2 ≤ α = 3, MAX will never choose A2. <b>Prune A22 and A23.</b></li><li>A3: 14 and 5 are both &gt; 3, so keep going. The final leaf 2 makes A3 = 2, but there's nothing left to prune.</li></ol>
<h5>Common mistake</h5><p>Also pruning in A3. Pruning needs the small value to come <b>before</b> the remaining children.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Alpha-beta walkthrough</a></p>`,
"w3-14": `<h5>Working</h5><ol><li>A1 = min(5, 6, 7) = 5, so α = 5.</li><li>A2: the first leaf 4 ≤ 5, so <b>prune A22, A23</b>.</li><li>A3: the first leaf 3 ≤ 5, so <b>prune A32, A33</b>.</li></ol><p>Only 5 of the 9 leaves are evaluated. A1 was the best move and it was searched first, so ordering is ideal here.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Alpha-beta</a></p>`,
"w3-15": `<h5>Working</h5><ol><li>A1 = min(10, 5) = 5, so α = 5.</li><li>A2: 7 &gt; 5 (keep going), 11 &gt; 5, so A2 = 7 and α rises to <b>7</b>.</li><li>A3: the first leaf 2 ≤ 7, so <b>prune A32</b>.</li></ol>
<h5>Note</h5><p>α keeps rising as better moves are found. A3 is compared with 7, not with the original 5.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Alpha-beta</a></p>`,
"w3-16": `<h5>Working</h5><ol><li>A1 = min(6, 3, 9) = 3, so α = 3.</li><li>A2: 8 &gt; 3 (continue), then 1 ≤ 3, so <b>prune A23</b>.</li><li>A3: 4 &gt; 3, 10 &gt; 3, then 2, which is the last child. Nothing is left to prune.</li></ol>
<h5>Common mistake</h5><p>Adding A33 to the pruned list. Once the value ≤ α appears at the last child, there's nothing to skip.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Alpha-beta</a></p>`,
"w3-17": `<h5>Working</h5><ol><li>A1 = min(1, 5, 2) = 1, so α = 1 (a weak start).</li><li>A2: 8, 4, 6 are all &gt; 1, so all are evaluated; A2 = 4 and α = 4.</li><li>A3: 7 &gt; 4, 9 &gt; 4, 3 is the last child, so all are evaluated.</li></ol><p>All <b>9</b> leaves are evaluated.</p>
<h5>Lesson</h5><p>The best move (A2) wasn't searched first, so α stayed low and nothing could be pruned. Good move ordering is what makes alpha-beta fast.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Why move order matters</a></p>`,
"w3-18": `<h5>Working</h5><ol><li>A1 = min(2, 4, 6) = 2, so α = 2.</li><li>A2: 3, 12, 8 are all &gt; 2, so A2 = 3 and α = 3.</li><li>A3: 14 &gt; 3, 5 &gt; 3, 2 is last. Nothing to prune.</li></ol><p><b>9</b> leaves, versus 7 for the same leaves in the lecture's order.</p>
<h5>Lesson</h5><p>Same tree values, different order, different amount of pruning. That's why “move ordering is significant” (Mock 1 Q2) is True.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Why move order matters</a></p>`,
"w3-19": `<h5>Key idea</h5><p><b>False.</b> Alpha-beta only skips branches it has <b>proved</b> can't affect the decision, e.g. a MIN node already worth less than what MAX has elsewhere. So the root value is always identical to minimax. Only the amount of work changes.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Alpha-beta pruning</a></p>`,
"w3-20": `<h5>Key idea</h5><p>With the best move always searched first, alpha-beta examines about <b>b<sup>m/2</sup></b> leaves instead of b<sup>m</sup>. Halving the exponent means you can search <b>twice as deep</b> in the same time.</p>
<h5>Example</h5><p>b = 10, m = 6: minimax ≈ 1,000,000 leaves; perfect alpha-beta ≈ 1,000.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Properties of alpha-beta</a></p>`,
"w3-21": `<h5>Key idea</h5><p><b>α</b> = the best value MAX can already guarantee somewhere on the path to the root (a lower bound, starting at −∞). <b>β</b> = the best (lowest) value MIN can already guarantee (an upper bound, starting at +∞).</p>
<h5>How they're used</h5><p>At a MIN node, stop when the value drops to ≤ α. At a MAX node, stop when it rises to ≥ β.</p>
<p class="review">Review: <a href="w03.html#alphabeta">Keeping score: α and β</a></p>`,
"w3-22": `<h5>Key idea</h5><p>A MAX node is a choice made by MAX, but its parent is a MIN node. If the MAX node is already worth <b>≥ β</b>, the MIN parent (which can already get β elsewhere) will never let play reach it. So stop: <b>prune when v ≥ β</b>.</p>
<h5>Common mistake</h5><p>Using v ≤ α here. That's the rule for <b>MIN</b> nodes. Learn them as a pair: MIN checks against α, MAX checks against β.</p>
<p class="review">Review: <a href="w03.html#alphabeta">The two pruning rules</a></p>`,
"w3-23": `<h5>Key idea</h5><p>Real games are too deep to search to the end. So programs stop at a depth limit (<b>CUTOFF-TEST</b> instead of TERMINAL-TEST) and estimate how good the position is there (<b>EVAL</b> instead of UTILITY).</p>
<p class="review">Review: <a href="w03.html#limits">Cut-offs and evaluation</a></p>`,
"w3-24": `<h5>Working</h5><ol><li>Queens: 9 × (1 − 0) = 9.</li><li>Rooks: 5 × (2 − 2) = 0.</li><li>Pawns: 1 × (6 − 8) = −2.</li><li>Eval = 9 + 0 − 2 = <b>7</b>.</li></ol><p>Positive, so White (MAX) is better: the extra queen outweighs two missing pawns.</p>
<p class="review">Review: <a href="w03.html#limits">Evaluation functions</a></p>`,
"w3-25": `<h5>Working</h5><ol><li>Outcome 1: MIN chooses min(2, 4) = 2.</li><li>Outcome 2: MIN chooses min(7, 4) = 4.</li><li>Chance node = probability-weighted average = 0.5 × 2 + 0.5 × 4 = <b>3</b>.</li></ol>
<h5>Key idea</h5><p>Nobody controls the dice, so a chance node takes neither the max nor the min. It takes the <b>expected value</b>.</p>
<p class="review">Review: <a href="w03.html#chance">Expectiminimax</a></p>`,
"w3-26": `<h5>Working</h5><ol><li>MIN(6, 10) = 6; MIN(0, 20) = 0.</li><li>Weight by probability: 0.7 × 6 + 0.3 × 0 = <b>4.2</b>.</li></ol>
<h5>Common mistake</h5><p>A plain average (6 + 0)/2 = 3 ignores that the first outcome is more likely. Always multiply by the probabilities.</p>
<p class="review">Review: <a href="w03.html#chance">Expectiminimax</a></p>`,
"w3-27": `<h5>Key idea</h5><p>Max and min only compare values, so any order-preserving rescaling (1, 2, 3 becoming 10, 20, 300) gives the same choice. Averages use the actual <b>sizes</b>.</p>
<h5>Example</h5><p>A sure 4 versus a 50/50 gamble between 1 and 6 (average 3.5): take the sure 4. Rescale 6 to 100 and the gamble averages 50.5, so now the gamble wins. In expectiminimax, the evaluation function must be carefully calibrated.</p>
<p class="review">Review: <a href="w03.html#chance">Expectiminimax</a></p>`,
"w3-28": `<h5>Key idea</h5><p>You can't see the opponents' cards, so treat the unknown deal as a big random event: consider many possible deals, solve each as if the cards were visible, and choose the action that is best <b>on average</b>.</p>
<h5>Bridge in practice</h5><p>Generate about 100 deals consistent with the bidding, then pick the action that wins the most tricks across them.</p>
<p class="review">Review: <a href="w03.html#imperfect">Hidden information</a></p>`,
"w3-29": `<h5>Key idea</h5><p>IBM's <b>Deep Blue</b> beat world champion Garry Kasparov in a six-game match in <b>1997</b>, searching 200 million positions per second with a sophisticated evaluation function.</p>
<h5>The others</h5><p>Chinook = checkers (1994); AlphaGo = Go (2016); TD-Gammon = backgammon.</p>
<p class="review">Review: <a href="w03.html#limits">Games in practice</a></p>`,
"w3-30": `<h5>Key idea</h5><p>Go's branching factor is over 300 (versus about 35 in chess), so deep search is hopeless, and good positions are very hard to evaluate with hand-written rules. Programs relied on pattern databases until <b>deep learning</b> (AlphaGo) learned the evaluation from data.</p>
<h5>Why the others are wrong</h5><p>Go has no dice, no hidden information, and does end.</p>
<p class="review">Review: <a href="w03.html#limits">Games in practice</a></p>`,
"w3-31": `<h5>Key idea</h5><p>Chinook stored perfect play for <b>every position with 8 or fewer pieces</b> (about 443 billion positions). Once the game reached that stage it simply looked up the best move. Combined with search, that ended Marion Tinsley's 40-year reign in 1994.</p>
<p class="review">Review: <a href="w03.html#limits">Games in practice</a></p>`,
"w3-32": `<h5>Working</h5><ol><li>100 s per move × 10<sup>4</sup> nodes/s = 10<sup>6</sup> nodes per move.</li><li>35<sup>4</sup> ≈ 1.5 × 10<sup>6</sup>, so 10<sup>6</sup> ≈ 35<sup>8/2</sup>.</li><li>The exponent m/2 = 4 means depth m = 8: that's <b>alpha-beta</b> with good ordering.</li></ol>
<h5>Common mistake</h5><p>Thinking plain minimax reaches depth 8. With b<sup>m</sup> = 10<sup>6</sup>, minimax only reaches about depth 4.</p>
<p class="review">Review: <a href="w03.html#limits">Cut-offs</a></p>`
});
