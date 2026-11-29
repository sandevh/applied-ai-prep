/* Week 7 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w7-01": `<h5>Key idea</h5><p>Traditional programming: humans write the <b>rules</b> and the computer applies them to data to get answers. Machine learning flips this: we give the computer <b>data plus the correct answers</b>, and the algorithm works out the rules itself. That learned set of rules is the <b>model</b>.</p>
<p class="review">Review: <a href="w07.html#foundations">What is ML?</a></p>`,
"w7-02": `<h5>Key idea</h5><p>The thing you're trying to <b>predict</b> is the <b>dependent variable</b> (target, label): its value depends on the inputs. The inputs you measure (size, rooms) are the <b>independent variables</b> (features).</p>
<h5>Quick test</h5><p>Ask “what goes into the model, and what comes out?” What comes out (price) is dependent.</p>
<p class="review">Review: <a href="w07.html#foundations">Vocabulary</a></p>`,
"w7-03": `<h5>Key idea</h5><p>No labels plus finding natural groups means <b>unsupervised clustering</b> (e.g. k-means).</p>
<h5>Rule of thumb</h5><p>Have labels → supervised. No labels → unsupervised. Rewards from trial and error → reinforcement. It would only be classification if the segments were predefined and every training customer was labelled with one.</p>
<p class="review">Review: <a href="w07.html#types">Three kinds of learning</a></p>`,
"w7-04": `<h5>Key idea</h5><p>Nobody tells the robot the correct movement. It <b>tries actions</b> and receives <b>rewards</b> (+1 forward) or <b>penalties</b> (−1 fall), and gradually learns what works. That's <b>reinforcement learning</b>.</p>
<p class="review">Review: <a href="w07.html#types">Three kinds of learning</a> · <a href="w11.html">Week 11</a></p>`,
"w7-05": `<h5>Key idea</h5><p>Predicting a <b>number</b> on a continuous scale (a width in cm) is <b>regression</b>. Predicting a <b>category</b> (which species) is classification.</p>
<p class="review">Review: <a href="w07.html#types">Classification vs regression</a></p>`,
"w7-06": `<h5>Working</h5><p>Mitchell: T = task, E = experience, P = performance. For Iris: T = predicting species from measurements; E = the 150 labelled flowers; <b>P = accuracy</b>, the share of <i>unseen</i> flowers classified correctly.</p>
<h5>Common mistake</h5><p>Choosing the 150 flowers. That's what it learns <i>from</i> (E), not how it's scored.</p>
<p class="review">Review: <a href="w07.html#foundations">Tom Mitchell's definition</a></p>`,
"w7-07": `<h5>Key idea</h5><p>Three sets, three jobs. <b>Training</b>: the model learns its parameters. <b>Validation</b>: you compare models and tune <b>hyperparameters</b> (settings like max_depth). <b>Test</b>: used once, at the very end, for an honest score.</p>
<h5>Why not tune on the test set?</h5><p>If you choose settings by test score, the test set has influenced the model and stops being “unseen”. The final score becomes too optimistic.</p>
<p class="review">Review: <a href="w07.html#pipeline">Training, validation and test sets</a></p>`,
"w7-08": `<h5>Key idea</h5><p>A scaler <i>learns</i> the mean and standard deviation from whatever data you fit it on. Fitting it on all the data means test-set statistics shape how the training data is transformed: information leaks from the test set into training (<b>data leakage</b>), and the test score is too optimistic.</p>
<h5>Correct order</h5><ol><li>Split first.</li><li>fit_transform on the training set.</li><li>Only transform the test set (or let a Pipeline do it).</li></ol>
<p class="review">Review: <a href="w07.html#pipeline">Data leakage</a></p>`,
"w7-09": `<h5>Key idea</h5><p>Scaling matters for algorithms that use <b>distances</b> or <b>gradients</b>. Otherwise the feature with the biggest numbers dominates.</p>
<h5>Check each</h5><ul><li><b>KNN</b>: distances. Needs scaling.</li><li><b>K-means</b>: distances. Needs scaling.</li><li>Decision tree: splits one feature at a time with a threshold. No scaling needed.</li><li><b>Neural net with gradient descent</b>: gradients. Needs scaling.</li><li>Random forest: made of trees. No scaling needed.</li></ul>
<p class="review">Review: <a href="w07.html#pipeline">Scaling</a></p>`,
"w7-10": `<h5>Working</h5><p>z = (x − μ)/σ = (70 − 60)/8 = 10/8 = <b>1.25</b>.</p>
<h5>Meaning</h5><p>70 is 1.25 standard deviations <b>above</b> the mean. Negative z means below the mean.</p>
<p class="review">Review: <a href="w07.html#pipeline">Standardisation</a></p>`,
"w7-11": `<h5>Working</h5><p>x′ = (x − min)/(max − min) = (70 − 50)/(90 − 50) = 20/40 = <b>0.5</b>.</p>
<h5>Meaning</h5><p>70 sits exactly halfway between the smallest (50) and largest (90) values. Min-max always maps to [0, 1].</p>
<p class="review">Review: <a href="w07.html#pipeline">Min-max normalisation</a></p>`,
"w7-12": `<h5>Key idea</h5><p><b>Standardisation</b> (z-scores) centres on mean 0 with standard deviation 1, with no fixed range. It's the default and less thrown off by outliers. <b>Min-max</b> squashes values into [0, 1]; one extreme value squeezes everything else together.</p>
<h5>Common mistake</h5><p>Options A and B swap the two definitions.</p>
<p class="review">Review: <a href="w07.html#pipeline">Standardisation vs min-max</a></p>`,
"w7-13": `<h5>Working</h5><ol><li>IQR = Q3 − Q1 = 7.25 − 4 = 3.25.</li><li>1.5 × IQR = 4.875.</li><li>Upper fence = Q3 + 4.875 = <b>12.125</b>. (Lower fence = Q1 − 4.875 = −0.875.)</li></ol><p>Any value above 12.125 is flagged as an outlier. Investigate it before deleting.</p>
<p class="review">Review: <a href="w07.html#pipeline">Cleaning the data</a></p>`,
"w7-14": `<h5>Working</h5><p>Substitute x = 6 into ŷ = −0.357 + 0.413x: 0.413 × 6 = 2.478; 2.478 − 0.357 = 2.121 ≈ <b>2.12 cm</b>.</p>
<h5>Common mistake</h5><p>Forgetting the intercept (giving 2.48) or adding it instead of subtracting.</p>
<p class="review">Review: <a href="w07.html#linreg">Linear regression</a></p>`,
"w7-15": `<h5>Key idea</h5><p>The <b>slope</b> β₁ is “how much ŷ changes when x goes up by 1”. Here each extra 1 cm of petal length adds about <b>0.413 cm</b> to the predicted width.</p>
<h5>Don't confuse</h5><p>The intercept β₀ is the prediction at x = 0; the correlation (0.963) measures how straight the relationship is, not its slope.</p>
<p class="review">Review: <a href="w07.html#linreg">Slope and intercept</a></p>`,
"w7-16": `<h5>Working</h5><p>Residual e = y − ŷ = 1.8 − 1.5 = <b>+0.3</b>.</p>
<h5>Meaning</h5><p>Positive means the real point is <b>above</b> the line: the model predicted too low (under-prediction).</p>
<h5>Common mistake</h5><p>Computing ŷ − y (giving −0.3). Residual is always actual minus predicted.</p>
<p class="review">Review: <a href="w07.html#linreg">Residuals and loss</a></p>`,
"w7-17": `<h5>Key idea</h5><p>Two reasons. (1) Without squaring, positive and negative errors would <b>cancel</b>, and a terrible line could score 0. (2) Squaring <b>punishes big errors more</b>: an error of 2 costs 4, an error of 0.5 costs only 0.25.</p>
<p class="review">Review: <a href="w07.html#linreg">The loss function</a></p>`,
"w7-18": `<h5>Working</h5><p>β₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = 5.604 / 10.748 = <b>0.521</b>.</p>
<h5>Meaning of the formula</h5><p>Top: how x and y move together (covariance). Bottom: how much x varies on its own. The ratio is the best-fit slope.</p>
<p class="review">Review: <a href="w07.html#linreg">OLS worked example</a></p>`,
"w7-19": `<h5>Working</h5><p>β₀ = ȳ − β₁x̄ = 1.34 − 0.521 × 3.88 = 1.34 − 2.0215 = <b>−0.681</b>.</p>
<h5>Why this formula</h5><p>The OLS line always passes through the point of means (x̄, ȳ), so plug it in and solve for the intercept.</p>
<p class="review">Review: <a href="w07.html#linreg">OLS</a></p>`,
"w7-20": `<h5>Key idea</h5><p>The gradient points in the direction where the loss <b>increases</b> fastest (uphill). We want to go <b>downhill</b>, so we step the opposite way: hence the minus sign.</p>
<h5>Analogy</h5><p>On a foggy hillside you feel which way is up, then step the other way.</p>
<p class="review">Review: <a href="w07.html#gd">Gradient descent</a></p>`,
"w7-21": `<h5>Working</h5><ol><li>The gradient for β₁ is −18.667.</li><li>Update: β₁ ← β₁ − α × gradient = 0 − 0.1 × (−18.667) = <b>+1.867</b>.</li></ol>
<h5>Sense check</h5><p>The true line is y = 2x, so after one step the slope has moved from 0 most of the way to 2. Subtracting a negative gradient <i>increases</i> the parameter.</p>
<p class="review">Review: <a href="w07.html#gd">Gradient descent worked step</a></p>`,
"w7-22": `<h5>Key idea</h5><p>If the steps are too big, each one <b>overshoots</b> the bottom of the bowl and lands higher on the other side. The loss bounces and grows: divergence. Fix: <b>lower the learning rate</b>.</p>
<h5>Contrast</h5><p>Too small a learning rate gives a smooth but painfully slow decrease, not an explosion.</p>
<p class="review">Review: <a href="w07.html#gd">Choosing the learning rate</a></p>`,
"w7-23": `<h5>Working</h5><ol><li>Errors y − ŷ: 3 − 2.5 = 0.5; 5 − 5 = 0; 2 − 4 = −2; 7 − 8 = −1.</li><li>Absolute values: 0.5, 0, 2, 1. Sum = 3.5.</li><li>MAE = 3.5 / 4 = <b>0.875</b>.</li></ol>
<p class="review">Review: <a href="w07.html#gd">Regression metrics</a></p>`,
"w7-24": `<h5>Working</h5><ol><li>Same errors: 0.5, 0, −2, −1.</li><li>Squares: 0.25, 0, 4, 1. Sum = 5.25.</li><li>MSE = 5.25 / 4 = <b>1.3125</b>. (RMSE = √1.3125 ≈ 1.146.)</li></ol>
<h5>Notice</h5><p>The single error of 2 contributes 4 of the 5.25: squaring makes big errors dominate.</p>
<p class="review">Review: <a href="w07.html#gd">Regression metrics</a></p>`,
"w7-25": `<h5>Key idea</h5><p>R² compares your model with simply predicting the average every time. R² = 0.928 means the model removes about <b>93% of the variation</b> (error) that the predict-the-mean model would leave.</p>
<h5>Common mistake</h5><p>“92.8% of predictions are exactly right”: R² says nothing about exact hits.</p>
<p class="review">Review: <a href="w07.html#gd">R² worked example</a></p>`,
"w7-26": `<h5>Working</h5><p>Each class is 50/150 = 1/3. Gini = 1 − (⅓² + ⅓² + ⅓²) = 1 − 3 × 1/9 = 1 − ⅓ = <b>0.667</b>.</p>
<h5>Meaning</h5><p>It's the most mixed a 3-class node can be. A pure node would be 0.</p>
<p class="review">Review: <a href="w07.html#trees">Gini impurity</a></p>`,
"w7-27": `<h5>Working</h5><ol><li>Proportions: 30/40 = 0.75 and 10/40 = 0.25.</li><li>Squares: 0.5625 and 0.0625, sum 0.625.</li><li>Gini = 1 − 0.625 = <b>0.375</b>.</li></ol>
<h5>Common mistake</h5><p>Stopping at Σp² = 0.625. Gini is 1 <i>minus</i> that.</p>
<p class="review">Review: <a href="w07.html#trees">Gini impurity</a></p>`,
"w7-28": `<h5>Working</h5><ol><li>Left (35 samples): 1 − (30/35)² − (5/35)² = 1 − 0.735 − 0.020 = <b>0.245</b>.</li><li>Right (25 samples): 1 − (10/25)² − (15/25)² = 1 − 0.16 − 0.36 = <b>0.48</b>.</li><li>Weighted = (35/60) × 0.245 + (25/60) × 0.48 = 0.143 + 0.200 = <b>0.343</b>.</li></ol>
<h5>Common mistake</h5><p>A plain average (0.245 + 0.48)/2 ignores that the left child holds more samples.</p>
<p class="review">Review: <a href="w07.html#trees">Weighted Gini</a></p>`,
"w7-29": `<h5>Working</h5><ol><li>Split A: (50/150) × 0 + (100/150) × 0.5 = <b>0.333</b>.</li><li>Split B: (52/150) × 0.237 + (98/150) × 0.546 = <b>0.439</b>.</li><li>Lower weighted Gini = purer children = bigger gain, so <b>A</b> (gain 0.333 vs 0.228).</li></ol>
<p class="review">Review: <a href="w07.html#trees">Choosing the first question</a></p>`,
"w7-30": `<h5>Key idea</h5><p>Training accuracy rising to 100% while test accuracy falls is the signature of <b>overfitting</b>: the deep tree memorised quirks of the training flowers that don't generalise.</p>
<h5>Fix</h5><p>Limit growth: max_depth = 3 (the best test score here), min_samples_leaf, and so on.</p>
<p class="review">Review: <a href="w07.html#trees">Depth and overfitting</a></p>`,
"w7-31": `<h5>Key idea</h5><p><b>Leaves</b> are the end points: they give the prediction, the majority class of the training samples that reach them. The <b>root</b> is the first question, <b>internal nodes</b> are further questions, and <b>branches</b> are the yes/no answers.</p>
<p class="review">Review: <a href="w07.html#trees">Decision trees</a></p>`,
"w7-32": `<h5>Key idea</h5><p>k-means alternates two steps until nothing changes: <b>assign</b> every point to its nearest centroid, then <b>update</b> each centroid to the mean of its points.</p>
<h5>The trap</h5><p>Gini splits belong to decision trees; gradients and weights belong to neural nets.</p>
<p class="review">Review: <a href="w07.html#unsupervised">The k-means algorithm</a></p>`,
"w7-33": `<h5>Working</h5><ol><li>Assign (centroids 1, 2): {1} and {2, 3, 8, 9, 10}.</li><li>Update: 1 and (2+3+8+9+10)/5 = <b>6.4</b>.</li><li>Assign: 3 is 2 from centroid 1 but 3.4 from 6.4, so {1, 2, 3} and {8, 9, 10}.</li><li>Update: <b>2</b> and <b>9</b>.</li><li>Assign again: no change, so it has converged.</li></ol>
<h5>Common mistake</h5><p>Stopping after one update (1 and 6.4). k-means repeats until the assignments stop changing.</p>
<p class="review">Review: <a href="w07.html#unsupervised">k-means worked example</a></p>`,
"w7-34": `<h5>Working</h5><p>d = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = √25 = <b>5</b>.</p>
<h5>Recipe</h5><p>Subtract coordinate by coordinate, square, add, then take the square root. That's the straight-line distance.</p>
<p class="review">Review: <a href="w07.html#unsupervised">Euclidean distance</a></p>`,
"w7-35": `<h5>Key idea</h5><p>More clusters always fit tighter. With one cluster per point, WCSS is 0. So the lowest WCSS would always be the largest K, which is useless. Instead, look for the <b>elbow</b>: the K after which adding clusters barely helps (Iris: K = 3).</p>
<p class="review">Review: <a href="w07.html#unsupervised">The elbow method</a></p>`,
"w7-36": `<h5>Working</h5><p>Precision = TP / (TP + FP) = 10 / (10 + 2) = <b>0.833</b>.</p>
<h5>Meaning</h5><p>“When the model says Versicolor, it's right 83% of the time.” The 2 false positives are Virginica flowers wrongly called Versicolor.</p>
<p class="review">Review: <a href="w07.html#eval">The four metrics</a></p>`,
"w7-37": `<h5>Working</h5><p>Recall = TP / (TP + FN) = 40 / (40 + 20) = <b>0.667</b>.</p>
<h5>Meaning</h5><p>Of all the real positives (60), the model found 40. The 20 false negatives are misses.</p>
<h5>Common mistake</h5><p>Using FP instead of FN (40/50 = 0.8, which is precision).</p>
<p class="review">Review: <a href="w07.html#eval">The four metrics</a></p>`,
"w7-38": `<h5>Working</h5><ol><li>Precision = 40/50 = 0.8; recall = 40/60 = 0.667.</li><li>F1 = 2 × P × R / (P + R) = 2 × 0.8 × 0.667 / 1.467 = 1.067 / 1.467 = <b>0.727</b>.</li></ol>
<h5>Note</h5><p>F1 (0.727) sits closer to the lower of the two values than a simple average (0.733) would. The harmonic mean punishes imbalance between P and R.</p>
<p class="review">Review: <a href="w07.html#eval">F1-score</a></p>`,
"w7-39": `<h5>Key idea</h5><p>Missing a real cancer is a <b>false negative</b>. Recall = TP/(TP + FN) drops when FNs rise, so maximise <b>recall</b>.</p>
<h5>Contrast</h5><p>Precision matters when <b>false alarms</b> are costly (e.g. a spam filter binning a real email).</p>
<p class="review">Review: <a href="w07.html#eval">Which metric to trust?</a></p>`,
"w7-40": `<h5>Key idea</h5><p>With rows = actual and columns = predicted, a correct prediction has the same row and column class, so it lies on the <b>diagonal</b>. Everything off the diagonal is a mistake, and its position tells you which class was confused with which.</p>
<p class="review">Review: <a href="w07.html#eval">The confusion matrix</a></p>`,
"w7-41": `<h5>Key idea</h5><p>ε is the exploration rate. With ε = 0.1, the agent takes a <b>random</b> action 10% of the time (explore) and its best-known action 90% of the time (exploit).</p>
<p class="review">Review: <a href="w07.html#rl">RL intro</a> · <a href="w11.html#explore">Exploration (Week 11)</a></p>`,
"w7-42": `<h5>Key idea</h5><p>Building a new, more useful input from existing ones (length × width = area) is <b>feature engineering</b>. Petal area separates the three species very cleanly.</p>
<p class="review">Review: <a href="w07.html#pipeline">Feature engineering</a></p>`
});
