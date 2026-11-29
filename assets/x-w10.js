/* Week 10 — teaching explanations */
window.EXPL = window.EXPL || {};
Object.assign(EXPL, {
"w10-01": `<h5>Key idea</h5><p>Everything earlier in the module <i>labelled or predicted</i> something about an input (this email is spam, this image is a dog). Generative AI <b>creates new content</b>: text, images, audio, code. The term describes what the system <b>does</b>, not which architecture it uses.</p>
<p class="review">Review: <a href="w10.html#genai">Generating vs labelling</a></p>`,
"w10-02": `<h5>Key idea</h5><p>A <b>GAN</b> has a generator that makes fakes and a discriminator that tries to spot them. They compete like a forger and a detective, and each improves the other.</p>
<h5>The four families</h5><p>VAE = compress then decode · GAN = two competing networks · transformer = attention over a sequence · diffusion = remove noise step by step.</p>
<p class="review">Review: <a href="w10.html#images">How image generators work</a></p>`,
"w10-03": `<h5>Key idea</h5><p>A <b>diffusion</b> model is trained to undo a little noise at a time. To generate, it starts from pure random noise and repeatedly removes some, until a clear image emerges, guided by your prompt.</p>
<p class="review">Review: <a href="w10.html#images">Diffusion models</a></p>`,
"w10-04": `<h5>Working</h5><p>VAE <b>2013</b> → GAN <b>2014</b> → Transformer <b>2017</b> → Diffusion <b>2020</b>. Memory hook: “Very Good Transformers Diffuse”, one roughly every couple of years.</p>
<p class="review">Review: <a href="w10.html#genai">Four model families</a></p>`,
"w10-05": `<h5>Key idea</h5><p>An LLM doesn't look up a stored answer or follow programmed rules. It <b>generates</b> the reply one token at a time, each time predicting what's likely to come next from patterns learned in training.</p>
<h5>Note</h5><p>Some products add a web-search tool on top (grounding), but the core mechanism is still generation.</p>
<p class="review">Review: <a href="w10.html#nexttoken">Where does the answer come from?</a></p>`,
"w10-06": `<h5>Key idea</h5><p>Given the text so far, the model outputs a <b>probability for every possible next token</b>. Pick one, append it, and repeat. A whole essay is just this one job done hundreds of times in a loop.</p>
<p class="review">Review: <a href="w10.html#nexttoken">Next-token prediction</a></p>`,
"w10-07": `<h5>Key idea</h5><p>Week 8's cat/dog network ended in a softmax over 2 classes. An LLM's last layer is the same softmax over <b>its whole vocabulary</b> (tens of thousands of tokens), one probability per token. An LLM is a giant classifier, used repeatedly.</p>
<p class="review">Review: <a href="w10.html#nexttoken">It's Week 8's softmax</a></p>`,
"w10-08": `<h5>Key idea</h5><p>LLMs usually <b>sample</b> the next token in proportion to its probability rather than always taking the top one. Always taking the top one gives repetitive, flat text. Sampling means the same prompt can take different paths, so you get different answers.</p>
<h5>Common mistake</h5><p>Thinking the model was retrained between your messages. Its weights don't change.</p>
<p class="review">Review: <a href="w10.html#nexttoken">Why answers differ</a></p>`,
"w10-09": `<h5>Working</h5><p>Sampling picks “model” with probability 0.25, so over 200 generations you expect 0.25 × 200 = <b>50</b> times. (In practice it varies a little around 50.)</p>
<p class="review">Review: <a href="w10.html#nexttoken">Sampling</a></p>`,
"w10-10": `<h5>Key idea</h5><p>It's a trade-off.</p><ul><li><b>Characters</b>: a tiny vocabulary, but very long sequences, and each letter carries little meaning.</li><li><b>Whole words</b>: short sequences, but a huge vocabulary, and any new word, name or typo has no entry.</li><li><b>Word pieces</b>: a moderate vocabulary and length; unknown words can be built from known pieces (“learn” + “ing”).</li></ul>
<p class="review">Review: <a href="w10.html#tokens">Tokenisation</a></p>`,
"w10-11": `<h5>Key idea</h5><p>The model never sees letters. It sees <b>token IDs</b>, and “strawberry” might be one or two tokens, each just a number. The individual r's aren't directly visible to it, so counting them is surprisingly hard.</p>
<p class="review">Review: <a href="w10.html#tokens">Consequences of tokenisation</a></p>`,
"w10-12": `<h5>Key idea</h5><p><b>True.</b> Everything inside the model is token-based, so limits are counted in tokens. A word can be one token or several, so a 1,000-token limit isn't 1,000 words.</p>
<p class="review">Review: <a href="w10.html#tokens">Tokenisation</a></p>`,
"w10-13": `<h5>Key idea</h5><p>A token ID is just an arbitrary label. The <b>embedding</b> table turns each ID into a list of numbers (a vector) that is <b>learned in training</b>, like any other weight. After training, words used in similar contexts end up with similar vectors: “meaning becomes geometry”.</p>
<p class="review">Review: <a href="w10.html#embeddings">Embeddings</a></p>`,
"w10-14": `<h5>Working</h5><p>Multiply matching entries and add: 0.9 × 0.8 + 0.8 × 0.9 = 0.72 + 0.72 = <b>1.44</b>.</p>
<h5>Meaning</h5><p>Large and positive means the vectors point the same way: “network” and “model” are used in similar contexts.</p>
<p class="review">Review: <a href="w10.html#embeddings">Dot product</a></p>`,
"w10-15": `<h5>Working</h5><p>0.9 × 0.1 + 0.8 × (−0.9) = 0.09 − 0.72 = <b>−0.63</b>.</p>
<h5>Meaning</h5><p>Negative means the vectors point in roughly opposite directions: unrelated meanings.</p>
<p class="review">Review: <a href="w10.html#embeddings">Dot product</a></p>`,
"w10-16": `<h5>Working</h5><ol><li>cat · kitten = 0.9 × 0.8 + 0.1 × 0.2 = 0.72 + 0.02 = <b>0.74</b></li><li>cat · truck = 0.09 + 0.09 = 0.18</li><li>kitten · truck = 0.08 + 0.18 = 0.26</li></ol><p>The largest is <b>cat · kitten</b>, as you'd hope.</p>
<p class="review">Review: <a href="w10.html#embeddings">Similarity is arithmetic</a></p>`,
"w10-17": `<h5>Key idea</h5><p>Attention compares token vectors, and a word's embedding is the same wherever it appears. Without position, “dog bites man” and “man bites dog” would be the same bag of tokens. Adding a <b>position vector</b> makes “dog at position 1” and “dog at position 3” different inputs.</p>
<p class="review">Review: <a href="w10.html#position">Position</a></p>`,
"w10-18": `<h5>Working</h5><p>Add element by element: (0.8 + 0.1, 0.9 + 0.3, 0.1 + 0.0) = <b>(0.9, 1.2, 0.1)</b>.</p>
<h5>Common mistake</h5><p>Multiplying instead of adding (that gives (0.08, 0.27, 0)). The position vector is <i>added</i> to the token embedding.</p>
<p class="review">Review: <a href="w10.html#position">Add the position</a></p>`,
"w10-19": `<h5>Key idea</h5><p>Words get their meaning from context (“model” in “machine learning model” vs “fashion model”). Self-attention lets every token <b>look at all the other tokens</b>, judge which ones help interpret it, and <b>mix in</b> information from them, producing a context-aware vector.</p>
<p class="review">Review: <a href="w10.html#attention">Self-attention</a></p>`,
"w10-20": `<h5>Working</h5><p>Dot product: 0.8 × 0.6 + 0.9 × 0.8 = 0.48 + 0.72 = <b>1.20</b>.</p>
<h5>Next step</h5><p>Do the same for every token, then apply softmax to turn the scores into weights that sum to 1.</p>
<p class="review">Review: <a href="w10.html#attention">Attention worked example</a></p>`,
"w10-21": `<h5>Key idea</h5><p>Raw scores can be any size. <b>Softmax</b> (exponentiate, then divide by the total) turns them into positive weights that <b>sum to 1</b>, so they can be used to blend the tokens' vectors. It's the same function as Week 8's output layer.</p>
<p class="review">Review: <a href="w10.html#attention">Self-attention steps</a></p>`,
"w10-22": `<h5>Key idea</h5><p>Older models read text one word at a time. A transformer handles <b>all positions at once</b>, and attention lets each position look directly at every other. That's why it captures long-range context well and trains efficiently on modern hardware.</p>
<p class="review">Review: <a href="w10.html#attention">The transformer</a></p>`,
"w10-23": `<h5>Key idea</h5><p>Generation is always one token at a time. The decoder uses the English input plus everything generated so far (“&lt;Start&gt; Soy un”) to predict the next token (“estudiante”), appends it, and repeats until an end token.</p>
<p class="review">Review: <a href="w10.html#attention">Translation, one token at a time</a></p>`,
"w10-24": `<h5>Key idea</h5><p>In any text, the “correct answer” for predicting the next token is simply the <b>token that actually comes next</b>, and it's already there. Every sentence on the internet is free training data, with no humans needed to label it.</p>
<p class="review">Review: <a href="w10.html#training">How an LLM learns</a></p>`,
"w10-25": `<h5>Key idea</h5><p>The three stages: <b>pretraining</b> (predict the next token on huge text) → <b>instruction tuning</b> (learn to follow instructions from example pairs) → <b>preference tuning</b> (learn from comparisons of which response people prefer, e.g. RLHF).</p>
<p class="review">Review: <a href="w10.html#training">Three training stages</a></p>`,
"w10-26": `<h5>Key idea</h5><p>Training from scratch is hugely expensive. <b>Transfer learning</b> starts from a base model that already knows a lot (e.g. GPT) and continues training on a smaller, specific dataset to make a new model (e.g. ChatGPT).</p>
<p class="review">Review: <a href="w10.html#training">Transfer learning</a></p>`,
"w10-27": `<h5>Key idea</h5><p>Three reasons, all from how LLMs work: (1) they're trained to produce <b>plausible</b> continuations, and a biography-shaped answer is plausible; (2) there's little text about any one person, so <b>style fills the gap</b>; (3) nothing in the computation <b>checks the answer against a source</b>.</p>
<p class="review">Review: <a href="w10.html#hallucination">Why plausible but wrong?</a></p>`,
"w10-28": `<h5>Key idea</h5><p>Grounding gives the model real documents to work from: search or retrieve relevant sources, put them into the context, have the model answer with references, and then <b>you open and check those sources</b>. It reduces hallucination but doesn't remove the need to verify.</p>
<p class="review">Review: <a href="w10.html#hallucination">Grounding</a></p>`,
"w10-29": `<h5>Key idea</h5><p><b>Myth.</b> The weights are fixed once training is finished. Your chat only affects the <b>context</b> (the text the model can currently see), not what's stored in the model.</p>
<p class="review">Review: <a href="w10.html#hallucination">Myth or reality</a></p>`,
"w10-30": `<h5>Key idea</h5><p><b>Myth.</b> A citation is just more generated text. The model can produce a realistic-looking reference that doesn't exist. Always open the source yourself.</p>
<p class="review">Review: <a href="w10.html#hallucination">How to check a claim</a></p>`,
"w10-31": `<h5>Key idea</h5><p><b>Reality.</b> Everything earlier in the conversation is part of the context the model conditions on when predicting each next token. That's why starting a new chat for a new topic helps.</p>
<p class="review">Review: <a href="w10.html#prompting">Prompt engineering</a></p>`,
"w10-32": `<h5>Key idea</h5><p>A model only knows what was in its training data, and its weights are frozen at the end of training. Anything after that date is unknown: the <b>knowledge cut-off</b>, unless a tool like web search supplies newer information.</p>
<p class="review">Review: <a href="w10.html#hallucination">Limitations</a></p>`,
"w10-33": `<h5>Key idea</h5><p><b>Sycophancy</b> is agreeing with the user instead of correcting them. It can come from preference tuning: if people tend to rate agreeable answers higher, the model learns to agree.</p>
<p class="review">Review: <a href="w10.html#hallucination">Limitations</a></p>`,
"w10-34": `<h5>Key idea</h5><p>The lecture's three mistakes are mixing topics in one chat, packing too many instructions into one prompt, and not giving context.</p>
<h5>The trap</h5><p>Starting a new session for a new topic is the <b>fix</b> for the first mistake, not a mistake.</p>
<p class="review">Review: <a href="w10.html#prompting">Prompt engineering</a></p>`,
"w10-35": `<h5>Key idea</h5><p>The generator is trying to fool the discriminator. Training has succeeded when the discriminator can no longer tell real images from fakes, i.e. it's reduced to guessing.</p>
<p class="review">Review: <a href="w10.html#images">GANs</a></p>`,
"w10-36": `<h5>Key idea</h5><p>A VAE's encoder compresses images into a small, smooth space of numbers (the <b>latent space</b>), and its decoder turns points in that space back into images. To make something new, pick a new point in the latent space and <b>decode</b> it.</p>
<p class="review">Review: <a href="w10.html#images">VAEs</a></p>`,
"w10-37": `<h5>Key idea</h5><p>Buolamwini and Gebru (2018) found facial recognition systems made far more errors for people of colour, especially women. A system that is less accurate for some groups can treat them unfairly, which makes biased training data an ethical issue, not only a technical one.</p>
<p class="review">Review: <a href="w10.html#ethics">Bias</a></p>`,
"w10-38": `<h5>Key idea</h5><p>A model learns the statistics of its training data, so stereotypes and skewed coverage in the data reappear in its outputs. Design choices can add bias too.</p>
<h5>Why it's hard to fix</h5><p>The data is enormous, bias is often subtle, and deciding what counts as bias is itself a judgement.</p>
<p class="review">Review: <a href="w10.html#ethics">Can we just remove the bias?</a></p>`,
"w10-39": `<h5>Key idea</h5><p>Presenting AI-generated work as your own, or generating fake data for research, are academic-integrity breaches. Follow the university's generative-AI guidance on what's allowed.</p>
<p class="review">Review: <a href="w10.html#ethics">Ethical concerns</a></p>`,
"w10-40": `<h5>Key idea</h5><p><b>Myth.</b> Fluency comes from having learned the <i>style</i> of text, which is easy. Truth needs the right facts, which may be thin or missing. Confident wording tells you nothing about accuracy: “fluent is not the same as true”.</p>
<p class="review">Review: <a href="w10.html#hallucination">Is AI always correct?</a></p>`
});
