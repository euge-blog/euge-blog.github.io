---
title: "Predictive neural networks for reinforcement learning"
date: "2017-12-08"
slug: "predictive-nn"
description: "Predictive neural networks for reinforcement learning"
---

# Predictive neural networks for reinforcement learning

_By Lukasz Burzawa, Abhishek Chaurasia and Eugenio Culurciello_

We used  [predictive neural network](https://towardsdatascience.com/a-new-kind-of-deep-neural-networks-749bcde19108)  like  [CortexNet](https://engineering.purdue.edu/elab/CortexNet//)  to show that they can speed up reinforcement learning. We used  [VizDoom](https://github.com/mwydmuch/ViZDoom)  rocket basic scenario.

We collected videos of 500 episodes of human game play, and we pre-trained a predictive neural network on those videos.

## Speeding up  [DQN](https://arxiv.org/abs/1312.5602)

![](/assets/2017-12-08-predictive-nn/0*bKwhgTApsSYXHUnu.png)

[Predictive networks](https://towardsdatascience.com/a-new-kind-of-deep-neural-networks-749bcde19108)  train faster to play  [VizDoom](https://github.com/mwydmuch/ViZDoom)  scenario when they are pre-trained with human play video and using the  [DQN](https://arxiv.org/abs/1312.5602)  algorithm, 1 epoch = 1000 episodes

## Speeding up  [A2C](https://arxiv.org/abs/1602.01783)

![](/assets/2017-12-08-predictive-nn/0*trPkYM8iEurq8Y1I.png)

[Predictive networks](https://towardsdatascience.com/a-new-kind-of-deep-neural-networks-749bcde19108)  train faster to play  [VizDoom](https://github.com/mwydmuch/ViZDoom)  scenario when they are pre-trained with human play video and using the  [A2C algorithm](https://arxiv.org/abs/1602.01783), 1 epoch = 1000 episodes

[Note: y axis is Score, not Time]

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…
