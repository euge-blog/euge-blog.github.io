---
title: "Analysis of deep neural networks"
date: "2018-09-08"
slug: "analysis-nn"
description: "Analysis of deep neural networks"
---

# Analysis of deep neural networks

## _By_ [_Alfredo Canziani_](https://www.linkedin.com/in/alfredocanziani/)_, Thomas Molnar, Lukasz Burzawa,_ [Dawood Sheik](https://www.linkedin.com/in/dawood0/),  [Abhishek Chaurasia](https://www.linkedin.com/in/abhishek-chaurasia29/),  [Eugenio Culurciello](https://www.linkedin.com/in/eugenioculurciello/)

This are updated figure from the paper:  
[An Analysis of Deep Neural Network Models for Practical Applications](https://arxiv.org/abs/1605.07678), by  [Alfredo Canziani](https://arxiv.org/search/cs?searchtype=author&query=Canziani%2C+A),  [Adam Paszke](https://arxiv.org/search/cs?searchtype=author&query=Paszke%2C+A),  [Eugenio Culurciello](https://arxiv.org/search/cs?searchtype=author&query=Culurciello%2C+E).

The new figure include recent models as:

-   Shufflenet
-   Mobilenet
-   Xception
-   Densenet
-   Squeezenet

Refer to our  [blog post on neural architectures](https://towardsdatascience.com/neural-network-architectures-156e5bad51ba)  for more details.

![](/assets/2018-09-08-analysis-nn/1*kfpO_fJ4bc92sffY4bxnSA.jpeg)

updated Figure 2: Top1 vs. operations, size ∝ parameters. Top-1 one-crop accuracy versus amount of operations required for a single forward pass. The size of the blobs is proportional to the number of network parameters; a legend is reported in the bottom right corner, spanning from 5×10^6 to 155×10^6 params. Both these figures share the same y-axis, and the grey dots highlight the centre of the blobs.

![](/assets/2018-09-08-analysis-nn/1*LXuNeQSBI93aRzQ09z6xPw.jpeg)

updated Figure 10: Accuracy per parameter vs. network. Information density (accuracy per parameters) is an efficiency metric that highlight that capacity of a specific architecture to better utilise its parametric space. Models like VGG and AlexNet are clearly oversized, and do not take fully advantage of their potential learning ability. On the far right, ResNet-18, BN-NIN, GoogLeNet and ENet (marked by grey arrows) do a better job at “squeezing” all their neurons to learn the given task, and are the winners of this section.

![](/assets/2018-09-08-analysis-nn/1*B0Fpm_fecWFUrYDKQLTZ2w.jpeg)

updated Figure 1: Top1 vs. network. Single-crop top-1 validation accuracies for top scoring single-model architectures. We introduce with this chart our choice of colour scheme, which will be used throughout this publication to distinguish effectively different architectures and their correspondent authors. Notice that networks of the same group share the same hue, for example ResNet are all variations of pink.

# Note: if you plan to use these figure in any form in your talks, presentations, articles, please cite our  [paper](https://arxiv.org/abs/1605.07678)  and  [blog](https://towardsdatascience.com/neural-network-architectures-156e5bad51ba).

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…
