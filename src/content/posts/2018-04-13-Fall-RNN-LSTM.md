---
title: "The fall of RNN / LSTM"
date: "2018-04-13"
slug: "Fall-RNN-LSTM"
description: "The fall of RNN / LSTM"
---

# The fall of RNN / LSTM

![](/assets/2018-04-13-Fall-RNN-LSTM/1*Fr-q6mQNYjJr6hTglTic7g.jpeg)

We fell for Recurrent neural networks (RNN), Long-short term memory (LSTM), and all their variants.  **Now it is time to drop them!**

It is the year 2014 and LSTM and RNN make a great come-back from the dead. We all read  [Colah’s blog](http://colah.github.io/posts/2015-08-Understanding-LSTMs/)  and  [Karpathy’s ode to RNN](http://karpathy.github.io/2015/05/21/rnn-effectiveness/). But we were all young and unexperienced. For a few years this was the way to solve sequence learning, sequence translation (seq2seq), which also resulted in amazing results in speech to text comprehension and the raise of  [Siri](http://www.businessinsider.com/apples-siri-using-neural-networks-2016-8),  [Cortana](https://venturebeat.com/2014/04/03/behind-cortana-how-microsoft-aims-to-stand-out-with-its-personal-assistant/),  [Google voice assistant](https://cloud.google.com/speech-to-text/),  [Alexa](https://www.zdnet.com/article/amazon-echo-the-four-hard-problems-amazon-had-to-solve-to-make-it-work/). Also let us not forget machine translation, which resulted in the ability to translate documents into different languages or  [neural machine translation](https://research.googleblog.com/2016/09/a-neural-network-for-machine.html), but also translate  [images into text](https://arxiv.org/abs/1502.03044),  [text into images](https://arxiv.org/abs/1511.02793), and  [captioning video](https://www.cs.utexas.edu/~vsub/naacl15_project.html), and … well you got the idea.

Then in the following years (2015–16) came  [ResNet](https://arxiv.org/abs/1512.03385)  and  [Attention](https://arxiv.org/abs/1502.03044). One could then better understand that LSTM were a clever bypass technique. Also attention showed that MLP network could be replaced by  _averaging_  networks influenced by a  _context vector_. More on this later.

It only took 2 more years, but today we can definitely say:

> “Drop your RNN and LSTM, they are no good!”

But do not take our words for it, also see evidence that Attention based networks are used more and more by  [Google](https://arxiv.org/abs/1706.03762),  [Facebook](https://code.facebook.com/posts/1978007565818999/a-novel-approach-to-neural-machine-translation/),  [Salesforce](https://einstein.ai/research/non-autoregressive-neural-machine-translation), to name a few. All these companies have replaced RNN and variants for attention based models, and it is just the beginning. RNN have the days counted in all applications, because they require more resources to train and run than attention-based models. See  [this post](https://towardsdatascience.com/memory-attention-sequences-37456d271992)  for more info.

# But why?

Remember RNN and LSTM and derivatives use mainly sequential processing over time. See the horizontal arrow in the diagram below:

![](/assets/2018-04-13-Fall-RNN-LSTM/1*NKhwsOYNUT5xU7Pyf6Znhg.png)

Sequential processing in RNN, from:  [http://colah.github.io/posts/2015-08-Understanding-LSTMs/](http://colah.github.io/posts/2015-08-Understanding-LSTMs/)

This arrow means that long-term information has to sequentially travel through all cells before getting to the present processing cell. This means it can be easily corrupted by being multiplied many time by small numbers < 0. This is the cause of  [vanishing gradients](http://www.wildml.com/2015/10/recurrent-neural-networks-tutorial-part-3-backpropagation-through-time-and-vanishing-gradients/).

To the rescue, came the LSTM module, which today can be seen as multiple switch gates, and a bit like  [ResNet](https://arxiv.org/abs/1512.03385)  it can bypass units and thus remember for longer time steps. LSTM thus have a way to remove some of the vanishing gradients problems.

![](/assets/2018-04-13-Fall-RNN-LSTM/1*J5W8FrASMi93Z81NlAui4w.png)

Sequential processing in LSTM, from:  [http://colah.github.io/posts/2015-08-Understanding-LSTMs/](http://colah.github.io/posts/2015-08-Understanding-LSTMs/)

But not all of it, as you can see from the figure above. Still we have a sequential path from older past cells to the current one. In fact the path is now even more complicated, because it has additive and forget branches attached to it. No question LSTM and GRU and derivatives are able to learn a lot of longer term information! See results  [here](http://karpathy.github.io/2015/05/21/rnn-effectiveness/); but they can remember sequences of 100s, not 1000s or 10,000s or more.

And one issue of RNN is that they are  [not hardware friendly](https://medium.com/@culurciello/computation-and-memory-bandwidth-in-deep-neural-networks-16cbac63ebd5). Let me explain: it takes a lot of resources we do not have to train these network fast. Also it takes much resources to run these model in the cloud, and given that the demand for speech-to-text is growing rapidly, the cloud is not scalable. We will need to process at the edge, right into the Amazon Echo! See note below for more details.

# What do you do?

At this time (September 2018) I would seriously consider this approach  [here](https://arxiv.org/abs/1808.03867). This is a 2D convolutional based neural network with causal convolution that can outperform both RNN/LSTM and Attention based models like the  [Transformer](https://arxiv.org/abs/1706.03762).

The  [Transformer](https://arxiv.org/abs/1706.03762)  has definitely been a great suggestion from 2017 until the paper above. It has great advantages in training and in number of parameters, as we discussed  [here](https://towardsdatascience.com/memory-attention-sequences-37456d271992).

**Alternatively:**  If sequential processing is to be avoided, then we can find units that “look-ahead” or better “look-back”, since most of the time we deal with real-time causal data where we know the past and want to affect future decisions. Not so in translating sentences, or analyzing recorded videos, for example, where we have all data and can reason on it more time. Such look-back/ahead units are neural attention modules, which we previously explained  [here](https://medium.com/@culurciello/neural-networks-building-blocks-a5c47bcd7c8d).

To the rescue, and combining multiple neural attention modules, comes the “_hierarchical neural attention encoder_”, shown in the figure below:

![](/assets/2018-04-13-Fall-RNN-LSTM/1*I5s9DOjKW3QTKaT0tHrNLg.png)

Hierarchical neural attention encoder

A better way to look into the past is to use attention modules to summarize all past encoded vectors into a context vector Ct.

Notice there is a hierarchy of attention modules here, very similar to the hierarchy of neural networks. This is also similar to  [Temporal convolutional network (TCN)](https://arxiv.org/abs/1803.01271), reported in Note 3 below.

In the  _hierarchical neural attention encoder_ multiple layers of attention can look at a small portion of recent past, say 100 vectors, while layers above can look at 100 of these attention modules, effectively integrating the information of 100 x 100 vectors. This extends the ability of the  _hierarchical neural attention encoder_  to 10,000 past vectors.

> This is the way to look back more into the past and be able to influence the future.

But more importantly look at the length of the path needed to propagate a representation vector to the output of the network: in hierarchical networks it is proportional to  _log(N)_ where N are the number of hierarchy layers. This is in contrast to the T steps that a RNN needs to do, where T is the maximum length of the sequence to be remembered, and T >> N.

> It is easier to remember sequences if you hop 3–4 times, as opposed to hopping 100 times!

This architecture is similar to a  [neural Turing machine](https://arxiv.org/abs/1410.5401), but lets the neural network decide what is read out from memory via attention. This means an actual neural network will decide which vectors from the past are important for future decisions.

But what about storing to memory? The architecture above stores all previous representation in memory, unlike neural Turning machines. This can be rather inefficient: think about storing the representation of every frame in a video — most times the representation vector does not change frame-to-frame, so we really are storing too much of the same! What can we do is add another unit to prevent correlated data to be stored. For example by not storing vectors too similar to previously stored ones. But this is really a hack, the best would be to be let the application guide what vectors should be saved or not. This is the focus of current research studies. Stay tuned for more information.

> So in summary forget RNN and variants. Use attention. Attention really is all you need!

**Tell your friends!** It is very surprising to us to see so many companies still use RNN/LSTM for speech to text, many unaware that these networks are so inefficient and not scalable. Please tell them about this post.

# **Additional information**

**About training RNN/LSTM:**  RNN and LSTM are difficult to train because they require memory-bandwidth-bound computation, which is the worst nightmare for hardware designer and ultimately limits the applicability of neural networks solutions. In short, LSTM require 4 linear layer (MLP layer) per cell to run at and for each sequence time-step. Linear layers require large amounts of memory bandwidth to be computed, in fact they cannot use many compute unit often because the system has not enough memory bandwidth to feed the computational units. And it is easy to add more computational units, but hard to add more memory bandwidth (note enough lines on a chip, long wires from processors to memory, etc). As a result, RNN/LSTM and variants are not a good match for hardware acceleration, and we talked about this issue before  [here](https://medium.com/@culurciello/computation-and-memory-bandwidth-in-deep-neural-networks-16cbac63ebd5)  and  [here](https://towardsdatascience.com/memory-attention-sequences-37456d271992). A solution will be compute in memory-devices like the ones we work on at  [FWDNXT.](http://fwdnxt.com/)

# Notes

**Note 1:**  _Hierarchical neural attention_  is similar to the ideas in  [WaveNet](https://deepmind.com/blog/wavenet-generative-model-raw-audio/). But instead of a convolutional neural network we use hierarchical attention modules. Also:  _Hierarchical neural attention_  can be also bi-directional.

**Note 2:**  RNN and LSTM are memory-bandwidth limited problems ([see this for details](https://medium.com/@culurciello/computation-and-memory-bandwidth-in-deep-neural-networks-16cbac63ebd5)). The processing unit(s) need as much memory bandwidth as the number of operations/s they can provide, making it impossible to fully utilize them! The external bandwidth is never going to be enough, and a way to slightly ameliorate the problem is to use internal fast caches with high bandwidth. The best way is to use techniques that do not require large amount of parameters to be moved back and forth from memory, or that can be re-used for multiple computation per byte transferred (high arithmetic intensity).

**Note 3**: Here is a  [paper comparing CNN to RNN](https://arxiv.org/abs/1803.01271). Temporal convolutional network (TCN) “outperform canonical recurrent networks such as LSTMs across a diverse range of tasks and datasets, while demonstrating longer effective memory”.

**Note 4**: Related to this topic, is the fact that  [we know little](http://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1004592)  of how our human brain learns and remembers sequences. “We often learn and recall long sequences in smaller segments, such as a phone number 858 534 22 30 memorized as four segments. Behavioral experiments suggest that humans and some animals employ this strategy of breaking down cognitive or behavioral sequences into chunks in a wide variety of tasks” — these chunks remind me of small convolutional or attention like networks on smaller sequences, that then are hierarchically strung together like in the  _hierarchical neural attention encoder_  and Temporal convolutional network (TCN).  [More studies](https://www.ncbi.nlm.nih.gov/pubmed/23541152)  make me think that working memory is similar to RNN networks that uses recurrent real neuron networks, and their capacity is very low. On the other hand both the cortex and  [hippocampus](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3242327/)  give us the ability to remember really long sequences of steps (like: where did I park my car at airport 5 days ago), suggesting that more parallel pathways may be involved to recall long sequences, where attention mechanism gate important chunks and force hops in parts of the sequence that is not relevant to the final goal or task.

![](/assets/2018-04-13-Fall-RNN-LSTM/1*hghzwOLy6IBZ7fTwkWuuVQ.jpeg)

**Note 5:**  The above evidence shows we do not read sequentially, in fact we interpret characters, words and sentences as a group. An attention-based or convolutional module perceives the sequence and projects a representation in our mind. We would not be misreading this if we processed this information sequentially! We would stop and notice the inconsistencies!

**Note 6:**  A  [recent paper](https://blog.openai.com/language-unsupervised/)  trained unsupervised with attention/transformer and showed amazing performance in transfer learning. The VGG of NLP? This works is also an extension of  [pioneering work by Jeremy and Sebastian](https://arxiv.org/abs/1801.06146), where an LSTM with ad-hoc training procedures was able to learn unsupervised to predict the next word in a sequence of text, and then also able to transfer that knowledge to new tasks. A comparison of the effectiveness of LSTM and Transformer (attention based) is given  [here](https://blog.openai.com/language-unsupervised/)  and shows that attention is usually attention wins, and that “The LSTM only  
outperforms the Transformer on one dataset — MRPC.”

**Note7**:  [Here](https://jalammar.github.io/illustrated-transformer/)  you can find a great explanation of the Transformer architecture and data flow!

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…
