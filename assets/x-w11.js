/* Week 11 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w11-01": `<h5>Key idea</h5><p>An RL agent learns a <b>policy</b>: a rule for which action to take in each state, chosen to maximise the total reward collected over time.</p>
<h5>Why the others are wrong</h5><p>Mapping features to labels with labelled data is supervised learning; clustering is unsupervised; next-token prediction is how LLMs work.</p>
<p class="review">Review: <a href="w11.html#loop">The RL loop</a></p>`,
"w11-02": `<h5>Key idea</h5><p>The RL loop is: observe the <b>state</b> → choose an <b>action</b> → the environment returns a <b>reward</b> and a <b>new state</b> → repeat.</p>
<h5>Recognise the others</h5><p>Load → split → train → test is the supervised pipeline; assign → update is k-means; forward → loss → backward → update is neural-network training.</p>
<p class="review">Review: <a href="w11.html#loop">The RL loop</a></p>`,
"w11-03": `<h5>Key idea</h5><p>RL gets a <b>reward signal</b>: a number saying how good things went, often only after many steps. Nobody tells it the correct action (that's supervised learning).</p>
<p class="review">Review: <a href="w11.html#loop">How RL differs</a></p>`,
"w11-04": `<h5>Key idea</h5><p><b>False.</b> RL needs <b>actions</b> that change the situation, and rewards for them. Iris is just measurements with known species labels, which is a supervised classification problem.</p>
<p class="review">Review: <a href="w11.html#loop">How RL differs</a></p>`,
"w11-05": `<h5>Working</h5><ol><li>r₁ = 1 (not discounted) = 1</li><li>γ × r₂ = 0.9 × 1 = 0.9</li><li>γ² × r₃ = 0.81 × 1 = 0.81</li><li>γ³ × r₄ = 0.729 × 10 = 7.29</li><li>Return = 1 + 0.9 + 0.81 + 7.29 = <b>10.0</b></li></ol>
<p class="review">Review: <a href="w11.html#return">Return and discounting</a></p>`,
"w11-06": `<h5>Working</h5><p>1 + 0.5 × 1 + 0.25 × 1 + 0.125 × 10 = 1 + 0.5 + 0.25 + 1.25 = <b>3.0</b>.</p>
<h5>Meaning</h5><p>With a small γ the big reward at the end is worth little today. A short-sighted agent might prefer smaller, quicker rewards.</p>
<p class="review">Review: <a href="w11.html#return">Return and discounting</a></p>`,
"w11-07": `<h5>Working</h5><p>The 4th reward is multiplied by γ³ = 0.9³ = 0.729. So 0.729 × 10 = <b>7.29</b>.</p>
<h5>Common mistake</h5><p>Using γ⁴. The first reward isn't discounted (γ⁰), so the 4th gets γ³.</p>
<p class="review">Review: <a href="w11.html#return">Try-it on discounting</a></p>`,
"w11-08": `<h5>Key idea</h5><p>Future rewards are multiplied by γ, γ², γ³… If γ is close to 0 these shrink almost instantly, so only the next reward really counts: a <b>short-sighted</b> agent. γ close to 1 makes it far-sighted.</p>
<p class="review">Review: <a href="w11.html#return">Discount factor</a></p>`,
"w11-09": `<h5>Key idea</h5><p>“Markov” means the <b>current state tells you everything</b> you need: what happens next depends only on the current state and action, not on how you got there.</p>
<h5>Common mistake</h5><p>Thinking it means deterministic. An MDP can still be random (slippery floors); the probabilities just depend only on the current state.</p>
<p class="review">Review: <a href="w11.html#mdp">MDPs</a></p>`,
"w11-10": `<h5>Key idea</h5><p>An MDP has states, actions, transition probabilities P(s′ | s, a), a reward function, and a discount factor γ.</p>
<h5>The trap</h5><p>There's no labelled training set in RL. The agent generates its own experience by acting.</p>
<p class="review">Review: <a href="w11.html#mdp">MDPs</a></p>`,
"w11-11": `<h5>Key idea</h5><p>Q(s, a) is the long-run value of doing a in s: the <b>expected total discounted reward</b> if you take that action now and then act well afterwards. It's not just the immediate reward.</p>
<p class="review">Review: <a href="w11.html#values">Q-values</a></p>`,
"w11-12": `<h5>Working</h5><ol><li>Target = r + γ × max Q(s′, a′) = 5 + 0.9 × 10 = <b>14</b>.</li><li>Surprise = target − old Q = 14 − 2 = 12.</li><li>New Q = 2 + α × 12 = 2 + 0.5 × 12 = <b>8</b>.</li></ol>
<p class="review">Review: <a href="w11.html#qlearning">Q-learning</a></p>`,
"w11-13": `<h5>Working</h5><ol><li>Target = −1 + 0.9 × 6 = −1 + 5.4 = <b>4.4</b>.</li><li>Surprise = 4.4 − 4 = 0.4.</li><li>New Q = 4 + 0.1 × 0.4 = <b>4.04</b>.</li></ol>
<h5>Note</h5><p>A small α means a small change; the estimate moves only 10% of the way towards the target.</p>
<p class="review">Review: <a href="w11.html#qlearning">Q-learning</a></p>`,
"w11-14": `<h5>Working</h5><ol><li>S1 → S2: reward 0, and Q(S2) is still 0, so the target is 0 and Q(S1) stays 0.</li><li>S2 → S3: same, Q(S2) stays 0.</li><li>S3 → Goal: reward 10, and the goal has no future value, so the target is 10. Q(S3) = 0 + 0.5 × (10 − 0) = <b>5</b>.</li></ol>
<p class="review">Review: <a href="w11.html#qlearning">Corridor example</a></p>`,
"w11-15": `<h5>Working</h5><p>In episode 2, S2 → S3 now sees Q(S3) = 5: target = 0 + 0.9 × 5 = 4.5. Q(S2) = 0 + 0.5 × (4.5 − 0) = <b>2.25</b>.</p>
<h5>Key idea</h5><p>Value spreads backwards one state per episode: S3 learned in episode 1, S2 in episode 2, S1 in episode 3.</p>
<p class="review">Review: <a href="w11.html#qlearning">Corridor example</a></p>`,
"w11-16": `<h5>Working</h5><p>At convergence, Q(S3) = 10. Each step back is discounted once more: Q(S2) = 0.9 × 10 = 9, and Q(S1) = 0.9 × 9 = <b>8.1</b>.</p>
<p class="review">Review: <a href="w11.html#qlearning">Corridor example</a></p>`,
"w11-17": `<h5>Key idea</h5><p>α is the <b>learning rate</b>: what fraction of the “surprise” to apply. α = 0 means never learn; α = 1 means jump straight to the new target.</p>
<h5>Don't mix up</h5><p>γ = discount (how much the future counts); ε = exploration rate.</p>
<p class="review">Review: <a href="w11.html#qlearning">Q-learning</a></p>`,
"w11-18": `<h5>Key idea</h5><p>“Model-free” means Q-learning never builds a model of the world (it doesn't learn the transition probabilities or reward function). It just updates Q-values directly from the transitions it actually experiences.</p>
<p class="review">Review: <a href="w11.html#mdp">Model-free learning</a></p>`,
"w11-19": `<h5>Key idea</h5><p><b>Exploit</b> = take the action you currently believe is best. <b>Explore</b> = try something else, in case it's better.</p>
<p class="review">Review: <a href="w11.html#explore">Exploration vs exploitation</a></p>`,
"w11-20": `<h5>Working</h5><ol><li>Exploit branch (probability 0.8): always the best action, contributing 0.8.</li><li>Explore branch (probability 0.2): random among 4 actions, so the best one comes up ¼ of the time: 0.2 × 0.25 = 0.05.</li><li>Total = 0.8 + 0.05 = <b>0.85</b>.</li></ol>
<h5>Common mistake</h5><p>Answering 0.8 and forgetting that a random pick can also land on the best action.</p>
<p class="review">Review: <a href="w11.html#explore">ε-greedy worked example</a></p>`,
"w11-21": `<h5>Key idea</h5><p>An agent that never explores keeps choosing whatever looked best early on. Actions it never tries keep their starting estimates and are never discovered to be better. Exploration is how it finds out.</p>
<p class="review">Review: <a href="w11.html#explore">Exploration vs exploitation</a></p>`,
"w11-22": `<h5>Key idea</h5><p>The update target includes γ × max Q(s′, a′), the value of the <b>next</b> state. So once a state near the reward has a high value, the state before it picks some up on its next update, and so on backwards. Over many episodes, credit flows back to early actions.</p>
<p class="review">Review: <a href="w11.html#qlearning">Corridor example</a></p>`,
"w11-23": `<h5>Key idea</h5><p>AlphaGo, robots learning to grasp or stay in lane, traffic-light control and data-centre cooling are all <b>trial-and-error with rewards</b>.</p>
<h5>The trap</h5><p>Grouping customers without labels is unsupervised clustering.</p>
<p class="review">Review: <a href="w11.html#loop">RL applications</a></p>`,
"w11-24": `<h5>Key idea</h5><p>In <b>RLHF</b>, people compare pairs of chatbot responses, those preferences act as the reward signal, and RL nudges the model towards responses people prefer. It's Week 10's preference-tuning stage.</p>
<p class="review">Review: <a href="w11.html#connections">Connections</a></p>`,
"w11-25": `<h5>Key idea</h5><p>A table needs one entry per state, which is impossible when states are raw images or Go boards. Instead a <b>neural network estimates the Q-values</b> from the state: deep reinforcement learning (DeepMind's Atari agents, AlphaGo).</p>
<p class="review">Review: <a href="w11.html#connections">Connections</a></p>`
});
