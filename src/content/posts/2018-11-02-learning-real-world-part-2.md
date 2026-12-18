---
title: "Learning and performing in the real world — part 2"
date: "2018-11-02"
slug: "learning-real-world-part-2"
description: "Learning and performing in the real world — part 2"
---

# Learning and performing in the real world — part 2

We have argued for the need to use predictive neural network to improve the learning abilities and speed of reinforcement learning algorithms — see  [part I](https://towardsdatascience.com/learning-and-performing-in-the-real-world-7e53eb46d9c3).

We have introduced predictive neural network that can learn from video to predict next frames — see  [here](https://towardsdatascience.com/a-new-kind-of-deep-neural-networks-749bcde19108).  [Initial results](https://medium.com/@culurciello/predictive-neural-networks-for-reinforcement-learning-490738725839)  on reinforcement learning were encouraging.

# The conundrum

But the big issue was always that predicting pixels in future frames is not really a good tasks that can help to learn about the environment beyond how things move in the image plane. Such network would just learn the basic of motion prediction used in MPEG! They would learn shallow neural network layers only, and fail to create meaningful representations of the input scene.

We immediately thought that a better way is to learn  _representations_  of the scene and predict such higher-level representations, not pixels! But the conundrum was always:

> how can we train a network by optimizing prediction on its output if we need a networks int the first place to get such outputs!

# A tale of two networks

There is a chicken-in-egg issue! This was solved by  [introducing another network](https://arxiv.org/abs/1808.04355)  and moving the problem to it! We can do this:

-   use a network  _fi_  to encode inputs (frames, etc)  _x_t_  into embeddings  _fi(x_t)_
-   use a predictive network (PN) to predict future embeddings  _fi(x_t+1)_

![](/assets/2018-11-02-learning-real-world-part-2/1*ryOInnD3UBoGh0vpYJFTag.jpeg)

A predictive network for RL ([reference](https://arxiv.org/abs/1808.04355))

See picture above, the conundrum still exists! We moved it to: how do we get the  _fi_  network?

What if we used a previous version of PN as  _fi_? Meaning we could keep updating PN all the time, and periodically copy part of it as  _fi_?
