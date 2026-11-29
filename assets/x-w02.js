/* Week 2 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w2-01": `<h5>Key idea</h5><p>Every search algorithm runs the same loop; only <b>which node it takes from the fringe</b> differs. BFS wants the <b>shallowest</b> node first. With a FIFO (first-in, first-out) queue, new nodes join the back, so the oldest nodes, which are the shallowest, always come out first.</p>
<h5>Why the others are wrong</h5><ul><li><b>LIFO stack</b>: the newest (deepest) node comes out first, which is DFS.</li><li><b>Priority on h</b>: greedy best-first.</li><li><b>Priority on g + h</b>: A*.</li></ul>
<p class="review">Review: <a href="w02.html#fringe">The fringe and the loop</a> · <a href="w02.html#bfs">BFS</a></p>`,
"w2-02": `<h5>Key idea</h5><p><b>False.</b> A <b>state</b> is just a situation, e.g. “in Sibiu”. A <b>node</b> is a box in the search tree that holds a state <i>plus</i> its history: parent, action, depth and path cost g(n).</p>
<h5>Why it matters</h5><p>The same state can appear in many nodes. Arad appears at the root and again under Sibiu, reached by different routes with different costs. That's why the lecture says “states do not have parents, children, depth or path cost”.</p>
<p class="review">Review: <a href="w02.html#tree">States vs nodes</a></p>`,
"w2-03": `<h5>Working</h5><ol><li>Start: [A]. Take A, add its children B, C at the <b>back</b>: [B, C].</li><li>Take the front node, B. Add its children D, E at the back, behind C: <b>[C, D, E]</b>.</li></ol>
<h5>Common mistake</h5><p>[D, E, C] puts B's children at the front, which is what <b>DFS</b> does. In BFS, C has been waiting longer, so it stays ahead.</p>
<p class="review">Review: <a href="w02.html#bfs">BFS walkthrough</a></p>`,
"w2-04": `<h5>Working</h5><p>DFS uses a stack: new children go on <b>top</b> (the front), and the top is taken next.</p><ol><li>[A] → take A, push B, C: [B, C]</li><li>take B, push D, E in front: [D, E, C]</li><li>take D, push H, I in front: <b>[H, I, E, C]</b></li></ol>
<h5>Common mistake</h5><p>[E, C, H, I] adds the children at the back, which is BFS behaviour. [I, H, E, C] reverses the child order; children keep their left-to-right order.</p>
<p class="review">Review: <a href="w02.html#dfs">DFS walkthrough</a></p>`,
"w2-05": `<h5>Working</h5><ol><li>The fringe is [I, E, C]. Take I: it's a leaf, so nothing is added: [E, C].</li><li>The top of the stack is now <b>E</b>. DFS has finished D's subtree and “backs up” to D's sibling.</li></ol>
<h5>Common mistake</h5><p>Jumping to C (the BFS-style choice) or to J (E's child, which hasn't been generated yet; that only happens when E is expanded).</p>
<p class="review">Review: <a href="w02.html#dfs">DFS walkthrough</a></p>`,
"w2-06": `<h5>Key idea</h5><p>BFS goes level by level, left to right, and with the goal test on expansion it stops when M is <b>taken off</b> the fringe.</p>
<h5>Working</h5><p>Level 0: A (1). Level 1: B, C (3 total). Level 2: D, E, F, G (7). Level 3: H, I, J, K, L, M, so M is the 6th node on level 3: 7 + 6 = <b>13</b>.</p>
<h5>Common mistake</h5><p>Answering 15 (the whole tree to depth 3). BFS stops as soon as it selects M; N and O are never expanded.</p>
<p class="review">Review: <a href="w02.html#bfs">BFS</a> · try it in the <a href="w02.html#visualiser">visualiser</a></p>`,
"w2-07": `<h5>Working</h5><p>DFS explores the entire left half first: A, B, D, H, I, E, J, K, then moves right: C, F, L, <b>M</b>. Count them: <b>12</b>.</p>
<h5>Why it's fewer than BFS (13)</h5><p>M is in the left part of C's subtree, so DFS reaches it without visiting G. With another goal (say H), DFS would win by even more; for a goal like O, DFS would explore nearly everything.</p>
<p class="review">Review: <a href="w02.html#dfs">DFS</a></p>`,
"w2-08": `<h5>Key idea</h5><p>IDS runs depth-limited search with limit 0, then 1, then 2… and stops at the first limit that finds the goal.</p>
<h5>Working</h5><ol><li>Limit 0: only A. Cutoff.</li><li>Limit 1: A, B, C. Cutoff.</li><li>Limit 2: down to D–G. Cutoff.</li><li>Limit 3: reaches M. Found.</li></ol><p>That's <b>4</b> iterations (limits 0 to 3). For a goal at depth d, IDS runs d + 1 iterations.</p>
<p class="review">Review: <a href="w02.html#dls-ids">Iterative deepening</a></p>`,
"w2-09": `<h5>Key idea</h5><p>BFS must hold an entire level of the tree in memory before moving deeper, and levels grow exponentially (b<sup>d</sup> nodes at depth d). So its space is O(b<sup>d+1</sup>). The lecture: “space is the big problem”, since memory fills up long before time runs out.</p>
<h5>Why the others are wrong</h5><p>BFS <i>is</i> complete (for finite b) and optimal when steps cost the same. Looping forever is DFS's weakness, not BFS's.</p>
<p class="review">Review: <a href="w02.html#bfs">Is BFS any good?</a></p>`,
"w2-10": `<h5>Key idea</h5><p>Iterative deepening combines DFS's memory (one path at a time, O(bd)) with BFS's guarantees (it finishes each depth before the next, so it's complete and finds the shallowest goal).</p>
<h5>Why the others are wrong</h5><ul><li><b>DFS</b>: linear space, but incomplete and not optimal, with time O(b<sup>m</sup>).</li><li><b>BFS</b>: right time and guarantees, but exponential space.</li><li><b>Depth-limited</b>: complete only if l ≥ d, never optimal.</li></ul>
<p class="review">Review: <a href="w02.html#compare">Comparison table</a></p>`,
"w2-11": `<h5>Check each statement</h5><ul><li>Not complete with infinite depth or loops: <b>true</b>. DFS can dive forever (Arad → Sibiu → Arad…).</li><li>Linear space O(bm): <b>true</b>. It keeps only one path plus siblings.</li><li>Always finds the shallowest goal: <b>false</b>. It returns the first goal it bumps into, which may be deep.</li><li>Can beat BFS when solutions are dense: <b>true</b>. If goals are everywhere, diving deep finds one quickly.</li></ul>
<p class="review">Review: <a href="w02.html#dfs">Is DFS any good?</a></p>`,
"w2-12": `<h5>Key idea</h5><p>Depth-limited search has three outcomes.</p><ul><li><b>solution</b>: found it.</li><li><b>failure</b>: searched everything, and there truly is no solution.</li><li><b>cutoff</b>: didn't find it, but only because the depth limit stopped us. A solution might exist deeper.</li></ul>
<h5>Why it matters</h5><p>IDS keeps increasing the limit <i>only</i> while the result is cutoff. If it were failure, increasing the limit would be pointless.</p>
<p class="review">Review: <a href="w02.html#dls-ids">Depth-limited search</a></p>`,
"w2-13": `<h5>Key idea</h5><p><b>False.</b> Most nodes of a tree are at the <b>bottom</b> level, so redoing the small upper levels costs little.</p>
<h5>Working (b = 10, d = 5)</h5><p>Level 5 alone has 100,000 nodes; all the levels above total about 11,111. IDS generates about 123,450 nodes vs about 111,110, only <b>~11% more</b>, in exchange for linear memory.</p>
<p class="review">Review: <a href="w02.html#dls-ids">Iterative deepening</a></p>`,
"w2-14": `<h5>Key idea</h5><p>Without memory of visited states, tree search re-explores the same states again and again. On graphs with loops this can make the tree exponentially (or infinitely) large. <b>Graph search</b> keeps a closed list of expanded states and skips repeats.</p>
<h5>Common mistake</h5><p>Thinking graph search uses <i>less</i> memory. It uses <b>more</b> (the closed list); the trade-off buys a huge saving in time.</p>
<p class="review">Review: <a href="w02.html#graph">Graph search worked example</a></p>`,
"w2-15": `<h5>Key idea</h5><p>Uniform-cost search always expands the fringe node with the <b>lowest path cost so far, g(n)</b>. Picture several travellers: always advance the one who has driven least.</p>
<h5>Telling the priority rules apart</h5><p>UCS: g (the past) · greedy: h (the estimated future) · A*: g + h (both) · BFS: depth. If every step costs 1, g equals depth, so UCS behaves like BFS.</p>
<p class="review">Review: <a href="w02.html#ucs">Uniform-cost search</a></p>`,
"w2-16": `<h5>Working (always pick the lowest g)</h5><ol><li>Expand <b>Arad</b> (0): Zerind 75, Timisoara 118, Sibiu 140.</li><li>Lowest is <b>Zerind (75)</b>: add Oradea 146 and Arad 150.</li><li>Lowest now is <b>Timisoara (118)</b>, beating Sibiu's 140.</li><li>Next is <b>Sibiu (140)</b>.</li></ol>
<h5>Common mistake</h5><p>“Arad, Sibiu, Rimnicu, Pitesti” is the <b>A*</b> order. UCS has no heuristic, so it happily explores Zerind and Timisoara even though they lead away from Bucharest.</p>
<p class="review">Review: <a href="w02.html#ucs">Uniform-cost search</a></p>`,
"w2-17": `<h5>Key idea</h5><p><b>h(n)</b> is the heuristic: an <b>estimate</b> of the cost still to pay from n to the goal. In Romania it's the straight-line distance to Bucharest.</p>
<h5>The three letters</h5><p><b>g(n)</b> = actual cost already paid · <b>h(n)</b> = estimated cost to go · <b>f(n) = g + h</b> = estimated total cost of the best route through n.</p>
<p class="review">Review: <a href="w02.html#heuristics">Heuristics</a></p>`,
"w2-18": `<h5>Working</h5><ol><li>g = the actual road cost from the start: Arad → Sibiu (140) + Sibiu → Rimnicu Vilcea (80) = <b>220</b>.</li><li>h = straight-line distance from Rimnicu Vilcea to Bucharest = <b>193</b>.</li><li>f = 220 + 193 = <b>413</b>.</li></ol>
<h5>Common mistake</h5><p>Using only the last road (80) as g. g is the <b>total</b> from the start.</p>
<p class="review">Review: <a href="w02.html#astar">A* walkthrough</a></p>`,
"w2-19": `<h5>Working</h5><ol><li>g = Arad → Sibiu 140 + Sibiu → Fagaras 99 = <b>239</b>.</li><li>h(Fagaras) = <b>178</b> (from the lecture's table).</li><li>f = <b>417</b>.</li></ol>
<p>That's just above Rimnicu's 413 and Pitesti's 415, which is why A* expands those first, even though Fagaras looks closer to Bucharest as the crow flies.</p>
<p class="review">Review: <a href="w02.html#astar">A* walkthrough</a></p>`,
"w2-20": `<h5>Working</h5><ol><li>The start is now <b>Oradea</b>, so g(Oradea) = 0.</li><li>Oradea → Sibiu is 151, so g(Sibiu) = <b>151</b>.</li><li>h(Sibiu) = <b>253</b>.</li><li>f = 151 + 253 = <b>404</b>.</li></ol>
<h5>Common mistake</h5><p>Copying g = 140 from the Arad example. Always recompute g from the question's start city.</p>
<p class="review">Review: <a href="w02.html#astar">A* search</a></p>`,
"w2-21": `<h5>Working</h5><ol><li>Expand Lugoj (g = 0). Its neighbours: Mehadia (road 70) and Timisoara (road 111).</li><li>Mehadia: f = 70 + 241 = <b>311</b>.</li><li>Timisoara: f = 111 + 329 = 440.</li><li>Lowest f is <b>Mehadia, 311</b>, so it's expanded next.</li></ol>
<p class="review">Review: <a href="w02.html#astar">A* search</a></p>`,
"w2-22": `<h5>Working</h5><p>Fringe after expanding Arad, Sibiu and Rimnicu: Timisoara 447, Zerind 449, Arad 646, Fagaras 417, Oradea 671, Craiova 526, <b>Pitesti</b> (g = 140 + 80 + 97 = 317, f = 317 + 98 = <b>415</b>), Sibiu 553. The smallest is Pitesti.</p>
<h5>Common mistake</h5><p>Choosing Bucharest: it isn't on the fringe yet. Nodes only appear once their parent is expanded. (The lecture slides show Pitesti as 417 because they used h = 100; with the table's 98 it's 415.)</p>
<p class="review">Review: <a href="w02.html#astar">A* walkthrough</a></p>`,
"w2-23": `<h5>Key idea</h5><p>A* stops when the goal is <b>selected</b> from the fringe, not when it's first <b>generated</b>.</p>
<h5>Working</h5><p>After Fagaras is expanded, the fringe holds Bucharest via Fagaras (f = 450) and Bucharest via Pitesti (f = 418). A* always takes the smallest f, so it picks 418 first and returns the optimal route. If it stopped at generation, it would have returned 450.</p>
<p class="review">Review: <a href="w02.html#astar">A* walkthrough (step 5)</a></p>`,
"w2-24": `<h5>Working (always pick the lowest h)</h5><ol><li>From Arad: Sibiu 253, Timisoara 329, Zerind 374. Choose <b>Sibiu</b>.</li><li>From Sibiu: Fagaras 178, Rimnicu 193, Arad 366, Oradea 380. Choose <b>Fagaras</b>.</li><li>From Fagaras: Bucharest 0. Done.</li></ol><p>Cost = 140 + 99 + 211 = <b>450</b>.</p>
<h5>Why greedy is fooled</h5><p>Fagaras looked closest, but the road from Fagaras to Bucharest is long (211). Greedy never adds up the cost already paid, so it misses the 418 route.</p>
<p class="review">Review: <a href="w02.html#greedy">Greedy best-first</a></p>`,
"w2-25": `<h5>Working (lowest h each time)</h5><ol><li>Timisoara: neighbours Arad 366, Lugoj 244. Choose <b>Lugoj</b>.</li><li>Lugoj: Mehadia 241. Choose it.</li><li>Mehadia: Dobreta 242 (the only new city).</li><li>Dobreta: Craiova 160.</li><li>Craiova: Pitesti 98 (beats Rimnicu 193).</li><li>Pitesti: Bucharest 0.</li></ol><p>Cost: 111 + 70 + 75 + 120 + 138 + 101 = <b>615</b>, versus the optimal 536 via Arad.</p>
<h5>Lesson</h5><p>Greedy chased low h-values into the south-west and paid for it.</p>
<p class="review">Review: <a href="w02.html#greedy">Greedy best-first</a></p>`,
"w2-26": `<h5>Key idea</h5><p>An admissible heuristic <b>never overestimates</b>: h(n) ≤ the true cheapest cost from n to the goal, for every n. Think of it as <b>optimistic</b>.</p>
<h5>Why it matters</h5><p>Optimism guarantees A* never throws away the best path. Every node on the optimal path keeps f ≤ the optimal cost, so it's chosen before any worse goal.</p>
<h5>Note</h5><p>h = 0 is admissible (it turns A* into UCS) but it isn't the definition. ≥ (option A) is the opposite.</p>
<p class="review">Review: <a href="w02.html#admissible">Admissible heuristics</a></p>`,
"w2-27": `<h5>Working</h5><p>Compare each value with the true cost (101):</p><ul><li>0 ≤ 101: admissible (very weak).</li><li>98 ≤ 101: admissible (the SLD value).</li><li>101 ≤ 101: admissible (exact, a perfect heuristic here).</li><li><b>110 &gt; 101: overestimates, so not admissible.</b></li></ul>
<p class="review">Review: <a href="w02.html#admissible">Admissible heuristics</a></p>`,
"w2-28": `<h5>Check each statement</h5><ul><li>Expands all nodes with f &lt; C*: <b>true</b>.</li><li>Expands no nodes with f &gt; C*: <b>true</b>. A cheaper path is always found first.</li><li>Uses linear memory: <b>false</b>. A* keeps every generated node, which is its main weakness.</li><li>Is optimal: <b>true</b>, with an admissible h.</li></ul>
<p class="review">Review: <a href="w02.html#admissible">Why A* is optimal</a></p>`,
"w2-29": `<h5>Working</h5><p>f = g + h = g + 0 = <b>g</b>. Ordering by g alone is exactly <b>uniform-cost search</b>.</p>
<h5>Common mistake</h5><p>Answering BFS. BFS orders by depth; that's only the same as UCS when every step costs 1. Romania's roads have different lengths.</p>
<p class="review">Review: <a href="w02.html#ucs">UCS</a> · <a href="w02.html#astar">A*</a></p>`,
"w2-30": `<h5>Key idea</h5><p>Greedy follows whatever <i>looks</i> closest. Without remembering where it has been, that can send it back and forth forever.</p>
<h5>Example</h5><p>Heading for Fagaras from Iasi, Neamt looks closer than Vaslui, so greedy goes to Neamt. Neamt is a dead end whose only road leads back to Iasi, then Neamt again…</p>
<h5>Common mistake</h5><p>“Its heuristic may overestimate”: that's about <i>optimality</i> (admissibility), not completeness.</p>
<p class="review">Review: <a href="w02.html#greedy">Greedy best-first</a></p>`,
"w2-31": `<h5>Key idea</h5><p><b>b</b> = maximum branching factor (children per node); <b>d</b> = depth of the shallowest (least-cost) solution; <b>m</b> = maximum depth of the state space (possibly infinite).</p>
<h5>Why it matters</h5><p>Read complexities with these: BFS O(b<sup>d+1</sup>) depends on how deep the goal is; DFS O(b<sup>m</sup>) depends on how deep the whole tree is, which is why DFS is terrible when m ≫ d.</p>
<p class="review">Review: <a href="w02.html#judging">Judging an algorithm</a></p>`,
"w2-32": `<h5>Working</h5><p>Nodes per level with b = 3: 1, 3, 9, 27, 81. Total = 1 + 3 + 9 + 27 + 81 = <b>121</b>.</p>
<h5>Insight</h5><p>The last level (81) is about two thirds of the whole tree. That's why re-generating the upper levels in iterative deepening is cheap.</p>
<p class="review">Review: <a href="w02.html#judging">Why b<sup>d</sup> appears</a></p>`
});
