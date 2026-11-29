/* Week 9 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w9-01": `<h5>Key idea</h5><p>Each task asks for more detail than the one before:</p><ol><li><b>Classification</b>: what is it? (one label)</li><li><b>Localisation</b>: what, and where? (label + one box)</li><li><b>Detection</b>: every object and where each is (many boxes)</li><li><b>Segmentation</b>: which object every <i>pixel</i> belongs to</li></ol>
<p class="review">Review: <a href="w09.html#images">Four vision tasks</a></p>`,
"w9-02": `<h5>Key idea</h5><p>Labelling <b>every pixel</b> is segmentation, the most detailed and hardest of the four tasks.</p>
<p class="review">Review: <a href="w09.html#images">Four vision tasks</a></p>`,
"w9-03": `<h5>Working</h5><p>Every pixel has 3 values (red, green, blue): 32 × 32 × 3 = 1024 × 3 = <b>3,072</b> numbers.</p>
<p class="review">Review: <a href="w09.html#images">Images as numbers</a></p>`,
"w9-04": `<h5>Key idea</h5><p>In the traditional pipeline, <b>engineers design the feature extractor</b> by hand (edge detectors, HOG, SIFT), and a learning algorithm such as an SVM only learns the <b>classifier</b> on top. Deep learning learns both, end-to-end.</p>
<p class="review">Review: <a href="w09.html#features">The traditional pipeline</a></p>`,
"w9-05": `<h5>Key idea</h5><p>HOG, SIFT, SURF and edge detectors were all <b>designed by people</b> to measure visual cues.</p>
<h5>The trap</h5><p><b>ResNet</b> is a deep CNN whose features are <i>learned</i> from data.</p>
<p class="review">Review: <a href="w09.html#features">The traditional pipeline</a></p>`,
"w9-06": `<h5>Key idea</h5><p>The same object can look completely different: other viewpoints, sizes, lighting, poses, partly hidden, cluttered backgrounds, and huge variety within a class (think of all the kinds of chair). A hand-designed feature would have to cope with all of this at once. That proved extremely hard, and performance stopped improving even with more data.</p>
<p class="review">Review: <a href="w09.html#why-dl">Why hand-crafted features hit a wall</a></p>`,
"w9-07": `<h5>Working (multiply matching cells, then add)</h5><p>Patch <code>1 0 0 / 0 1 0 / 0 0 1</code>, filter <code>1 0 1 / 0 1 0 / 1 0 1</code>. Only cells where <b>both</b> are 1 contribute: top-left (1×1), centre (1×1), bottom-right (1×1). All other products are 0. Sum = <b>3</b>.</p>
<p class="review">Review: <a href="w09.html#convolution">Convolution worked example</a></p>`,
"w9-08": `<h5>Working</h5><p>The centre patch is rows 2–4, columns 2–4: <code>1 0 1 / 0 1 0 / 1 0 1</code>, identical to the filter. All five 1s line up: 1 + 1 + 1 + 1 + 1 = <b>5</b>.</p>
<h5>Meaning</h5><p>The highest value means the strongest match: the X pattern sits exactly in the centre of the image.</p>
<p class="review">Review: <a href="w09.html#convolution">Convolution</a></p>`,
"w9-09": `<h5>Working</h5><p>Top-middle patch (rows 1–3, columns 2–4) = <code>0 0 0 / 1 0 1 / 0 1 0</code>. The filter's 1s are at the four corners and the centre. The patch has 0 in every one of those positions, so the sum is <b>0</b>. No match.</p>
<p class="review">Review: <a href="w09.html#convolution">Convolution</a></p>`,
"w9-10": `<h5>Working</h5><ol><li>Centre of a 3 × 3 output = position (2, 2), so the patch is rows 2–3, columns 2–3: <code>4 2 / 2 5</code>.</li><li>Filter <code>1 0 / 0 1</code>: 4×1 + 2×0 + 2×0 + 5×1 = <b>9</b>.</li></ol>
<p class="review">Review: <a href="w09.html#convolution">Convolution try-it</a></p>`,
"w9-11": `<h5>Working (top-left cell only, then eliminate)</h5><p>Patch <code>1 1 1 / 0 1 1 / 0 0 1</code>. Add the patch values wherever the filter has a 1:</p><ul><li>A (corners + middle row): 1 + 1 + 0 + 1 + 1 + 0 + 1 = 5 ✗</li><li><b>B</b> (a plus shape): top-middle 1 + middle row 0, 1, 1 + bottom-middle 0 = <b>3 ✓</b></li><li>C: 1 + 1 + 0 + 1 + 1 + 0 = 4 ✗</li><li>D (all 1s): the sum of the whole patch = 6 ✗</li></ul>
<h5>Exam strategy</h5><p>Checking one cell per option eliminates most of them in seconds.</p>
<p class="review">Review: <a href="w09.html#convolution">Exam strategy box</a></p>`,
"w9-12": `<h5>Working</h5><ul><li>Over the flat left region (all 10s): +10 + 10 + 10 from the left column, −10 − 10 − 10 from the right column, giving 0.</li><li>Over the flat right region (all 0s): 0.</li><li>Straddling the boundary, the left column sees 10s and the right column sees 0s: 30. <b>Largest</b>.</li></ul>
<h5>Key idea</h5><p>A filter responds where its pattern appears. This one is a vertical-edge detector.</p>
<p class="review">Review: <a href="w09.html#convolution">Convolution</a></p>`,
"w9-13": `<h5>Key idea</h5><p>Each feature-map value measures how closely the image patch at that position matches the filter's pattern. High value = strong match, i.e. the feature is present there. The feature map is a map of <b>where</b> the pattern occurs.</p>
<p class="review">Review: <a href="w09.html#convolution">Convolution</a></p>`,
"w9-14": `<h5>Working</h5><p>Output width = (n − f + 2p)/s + 1 = (32 − 5 + 0)/1 + 1 = 27 + 1 = <b>28</b>.</p>
<h5>Intuition</h5><p>A 5-wide filter fits in 28 starting positions across a 32-wide image.</p>
<p class="review">Review: <a href="w09.html#cnn">Output size</a></p>`,
"w9-15": `<h5>Working</h5><p>(7 − 3 + 0)/2 + 1 = 4/2 + 1 = <b>3</b>. The filter starts at columns 1, 3 and 5.</p>
<p class="review">Review: <a href="w09.html#cnn">Stride and padding</a></p>`,
"w9-16": `<h5>Working</h5><ol><li>n − f + 2p = 224 − 7 + 6 = 223.</li><li>Divide by the stride and round down: ⌊223/2⌋ = 111.</li><li>Add 1: <b>112</b>.</li></ol>
<h5>Common mistake</h5><p>Forgetting the “+ 1”, or forgetting to double the padding.</p>
<p class="review">Review: <a href="w09.html#cnn">Output size</a></p>`,
"w9-17": `<h5>Working</h5><ol><li>Width: (28 − 3 + 2 × 1)/1 + 1 = 28. Padding 1 with a 3 × 3 filter keeps the size.</li><li>Depth = number of filters = 16.</li><li>Output: <b>28 × 28 × 16</b>.</li></ol>
<p class="review">Review: <a href="w09.html#cnn">Output size</a></p>`,
"w9-18": `<h5>Working</h5><ol><li>One filter covers 5 × 5 × 3 = 75 input values, so 75 weights, plus 1 bias = 76.</li><li>Two filters: 2 × 76 = <b>152</b>.</li></ol>
<h5>Key point</h5><p>Thanks to weight sharing, this doesn't depend on the image size at all.</p>
<p class="review">Review: <a href="w09.html#cnn">Convolutional layers</a></p>`,
"w9-19": `<h5>Key idea</h5><p>One filter is slid across the whole image, so every position in a feature map uses the <b>same weights and bias</b>. A pattern detector that's useful in one corner is equally useful everywhere. It's learned once, detects the pattern wherever it appears, and saves enormous numbers of parameters.</p>
<p class="review">Review: <a href="w09.html#cnn">Weight sharing</a></p>`,
"w9-20": `<h5>Key idea</h5><p>(1) Flattening throws away which pixels are neighbours, but nearby pixels form edges and shapes. (2) Connecting every pixel to every unit needs a huge number of weights (30 million for a 100 × 100 colour image into 1,000 units). CNNs fix both with local receptive fields and weight sharing.</p>
<p class="review">Review: <a href="w09.html#cnn">Why not a fully connected network?</a></p>`,
"w9-21": `<h5>Key idea</h5><p>Each filter produces its own feature map, so K filters give <b>K</b> feature maps, stacked as the output's depth (channels).</p>
<p class="review">Review: <a href="w09.html#cnn">Multiple filters</a></p>`,
"w9-22": `<h5>Working</h5><p>Top-left 2 × 2 block = {34, 3, 0, 34}. Average = (34 + 3 + 0 + 34)/4 = 71/4 = <b>17.75</b>.</p>
<h5>Contrast</h5><p>Max pooling of the same block gives 34. Check which kind of pooling the question asks for.</p>
<p class="review">Review: <a href="w09.html#relu-pool">Pooling</a></p>`,
"w9-23": `<h5>Working (keep each block in its position)</h5><ol><li>Top-left {1, 5, 3, 2}: 5</li><li>Top-right {2, 0, 8, 1}: 8</li><li>Bottom-left {4, 0, 1, 9}: 9</li><li>Bottom-right {6, 7, 2, 3}: 7</li></ol><p>Result <b>5 8 / 9 7</b>.</p>
<p class="review">Review: <a href="w09.html#relu-pool">Max pooling</a></p>`,
"w9-24": `<h5>Check each</h5><ul><li>Shrinks height and width: <b>true</b> (2 × 2, stride 2 halves them).</li><li>No learned weights: <b>true</b> (it just takes max or average).</li><li>Per channel, so the channel count stays the same: <b>true</b>.</li><li>Increases channels: <b>false</b>. Only adding filters (convolution) changes the depth.</li></ul>
<p class="review">Review: <a href="w09.html#relu-pool">Pooling facts</a></p>`,
"w9-25": `<h5>Key idea</h5><p>ReLU goes through the feature map value by value: <b>negative values become 0</b>, positive values stay as they are (g(z) = max(0, z)). That simple bend is the non-linearity the network needs.</p>
<h5>Don't confuse</h5><p>Squashing into [0, 1] is the sigmoid; averaging blocks is pooling.</p>
<p class="review">Review: <a href="w09.html#relu-pool">ReLU</a></p>`,
"w9-26": `<h5>Key idea</h5><p>For large positive or negative inputs, the sigmoid flattens out (<b>saturates</b>) and its slope is about 0. Backprop multiplies these tiny slopes through many layers, so gradients “die” and learning stalls. ReLU has slope 1 for every positive input, so gradients flow, training converges about 6× faster, and it's cheap to compute.</p>
<p class="review">Review: <a href="w09.html#relu-pool">ReLU vs sigmoid</a></p>`,
"w9-27": `<h5>Key idea</h5><p>A CNN = repeated [<b>convolution</b> → ReLU → <b>pooling</b>] blocks to extract features, then flatten → <b>fully connected</b> layer(s) → softmax to classify.</p>
<p class="review">Review: <a href="w09.html#architecture">Putting a CNN together</a></p>`,
"w9-28": `<h5>Working</h5><ol><li>Convolution with padding 1, stride 1 keeps 8 × 8; 2 filters give depth 2: 8 × 8 × 2.</li><li>ReLU doesn't change the size.</li><li>2 × 2 max pool with stride 2 halves height and width: <b>4 × 4 × 2</b>.</li></ol>
<p class="review">Review: <a href="w09.html#architecture">The lecture's small CNN</a></p>`,
"w9-29": `<h5>Key idea</h5><p>A CNN builds up a hierarchy: early layers detect simple things (<b>edges, colour, contrast</b>), middle layers combine them into textures and parts (eyes, wheels), and deep layers into whole objects.</p>
<p class="review">Review: <a href="w09.html#hierarchy">The feature hierarchy</a></p>`,
"w9-30": `<h5>Key idea</h5><p><b>Dropout</b> randomly switches off units during training so the network can't rely on any one of them. <b>Data augmentation</b> creates extra training images (flips, crops, brightness changes) so the network learns the object rather than its exact position or lighting. Both reduce overfitting.</p>
<p class="review">Review: <a href="w09.html#architecture">Training a CNN</a></p>`,
"w9-31": `<h5>Key idea</h5><p><b>True.</b> One shared filter is used at every position, so each position contributes to how that filter should change. The contributions are <b>added up</b> and the single filter is updated once.</p>
<p class="review">Review: <a href="w09.html#architecture">Training a CNN</a></p>`,
"w9-32": `<h5>Key idea</h5><p><b>AlexNet</b> (2012) won ImageNet by a large margin using a deep CNN trained on <b>GPUs</b>, with ReLU, max pooling and dropout. It's widely seen as the start of the deep-learning era.</p>
<h5>Timeline</h5><p>LeNet (1989–98, digits) → AlexNet 2012 → VGG and GoogLeNet 2014 → ResNet 2015.</p>
<p class="review">Review: <a href="w09.html#history">CNN architectures</a></p>`,
"w9-33": `<h5>Key idea</h5><p>ResNet adds a <b>shortcut</b> that carries a block's input x past it, so the block outputs F(x) + x. The layers only need to learn a correction F(x), and doing nothing is easy (F(x) = 0). That made 152-layer networks trainable.</p>
<p class="review">Review: <a href="w09.html#history">ResNet</a></p>`,
"w9-34": `<h5>Key idea</h5><p>GoogLeNet's <b>Inception</b> modules run several filter sizes (1 × 1, 3 × 3, 5 × 5, pooling) <b>in parallel</b> and join the results, capturing patterns at several scales. Cheap <b>1 × 1 convolutions</b> first reduce the channel count so the bigger filters cost less.</p>
<p class="review">Review: <a href="w09.html#history">GoogLeNet</a></p>`,
"w9-35": `<h5>Working</h5><p>One 3 × 3 filter has 9 weights (per channel pair). Three stacked: 3 × 9 = <b>27</b>, versus 7 × 7 = 49 for one big filter.</p>
<h5>Why VGG does it</h5><p>Same view of the input (a 7 × 7 receptive field), about 45% fewer parameters, and three ReLUs instead of one (more non-linearity).</p>
<p class="review">Review: <a href="w09.html#history">Why VGG uses small filters</a></p>`,
"w9-36": `<h5>Working</h5><ol><li>A 1 × 1 filter looks at one position at a time, so height and width stay 56 × 56.</li><li>Each filter spans all 64 input channels (1 × 1 × 64) and outputs one channel.</li><li>32 filters give <b>56 × 56 × 32</b>.</li></ol>
<p class="review">Review: <a href="w09.html#history">1 × 1 convolutions</a></p>`,
"w9-37": `<h5>Working</h5><p>A standard convolution has one 3 × 3 filter for every (input channel, output channel) pair: 3 × 3 × 32 × 64 = <b>18,432</b> weights.</p>
<h5>MobileNet's version</h5><p>Depthwise (3 × 3 × 32 = 288) + pointwise (32 × 64 = 2,048) = 2,336, about 7.9× fewer.</p>
<p class="review">Review: <a href="w09.html#history">MobileNet's saving</a></p>`,
"w9-38": `<h5>Key idea</h5><p>Rather than only adding layers, EfficientNet grows <b>depth, width and input resolution together</b>, controlled by one coefficient φ (d = α<sup>φ</sup>, w = β<sup>φ</sup>, r = γ<sup>φ</sup>). Each +1 in φ roughly doubles the computation, spread in balance.</p>
<p class="review">Review: <a href="w09.html#history">EfficientNet</a></p>`,
"w9-39": `<h5>Key idea</h5><p><b>MobileNet</b> (2017) was built for phones and embedded devices: depthwise + pointwise convolutions cut computation about 8×, and width and resolution multipliers shrink it further.</p>
<p class="review">Review: <a href="w09.html#history">MobileNet</a></p>`,
"w9-40": `<h5>Key idea</h5><p>“End-to-end” means one network learns everything from raw pixels to the final answer: the <b>features and the classifier together</b>, all trained by the same loss.</p>
<h5>Contrast</h5><p>The traditional pipeline was two separate stages: hand-designed features, then a learned classifier.</p>
<p class="review">Review: <a href="w09.html#why-dl">From hand-crafted features to deep learning</a></p>`
});
