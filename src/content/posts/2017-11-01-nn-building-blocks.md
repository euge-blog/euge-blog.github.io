---
title: "Neural Networks Building Blocks"
date: "2017-11-01"
slug: "nn-building-blocks"
description: "Neural Networks Building Blocks"
---

# Neural Networks Building Blocks

Neural networks are made of smaller modules or building blocks, similarly to atoms in matter and logic gates in digital circuits.

Once you know what the blocks are, you can combine them to solve a variety of problems. Many new building blocks are added constantly, as smart minds discover them

What are these blocks? How can we use them? Follow me…

# Weights

Weights implement the  product of an input _i_ with a weight value _w,_ to produce an output _o_. Seems easy, but addition and multiplications are at the hearth of neural networks.

![](/assets/2017-11-01-nn-building-blocks/1*6VEPC2jS6kqp4-8SYeT_Ew.png)

weights implement the product of an input i with a weight value w to give an output o

# **Neurons**

Artificial neurons are one basic building block.

![](/assets/2017-11-01-nn-building-blocks/1*9mndvDtRF0le-niGnpUKXg.png)

neuron, inputs i, output o, weight w

They sum up some inputs  _i_  and use a  non-linearity  (added as separate block) to output (_o_) a non-liner version of the sum.

Neurons use weights _w_ to take inputs and scale them, before summing the values.

# **Identity layers**

Identity layers just pass the input to the output.  Seem pretty bare, but they are an essential block of neural networks.

![](/assets/2017-11-01-nn-building-blocks/1*4Z4y-PlSD3CCYkuSCGryiQ.png)

identity: i=o

See below why. You will not be disappointed!

# **Non-linearities**

[http://pytorch.org/docs/master/nn.html#non-linear-activations](http://secure-web.cisco.com/114BVa72ujh6SqVX2mZhAi1vTQk7On18K7Oj7L0IYtoI4u4BloFHD0iHzTGTVC8Yczua_5YEmskIjKaoBQHSRmyguCK6zD9VIxVeSbqfZJg8VmQxn3QrBTPojZZLxlX8BoRacPtJXy1VrZqDCO8qrCT1FV9FMMop7CnJ-Nveq6Fbj8JfwLbQ7ND5UJVJauSk8_t7i3eD-3WEuVP6d51IsBdHHyJ2O2SBeaEVWBq6bIU6Yvv8EANH9e5fOETAIHZxKXwVD2dg8CSTWAeJC_gelsVt5hW0YeYqV3b25iv92ZS89ux-DRHXnwEc4ZdzcJ9eC9zIEFyjjPeItK_898axoihASrAtVsV4o0a9jkoja52E/http%3A%2F%2Fpytorch.org%2Fdocs%2Fmaster%2Fnn.html%23non-linear-activations)

They take  the inner value of a neuron  and  transform  it with a  non-linerfunction  to produce a neuron output.

![](/assets/2017-11-01-nn-building-blocks/1*09sMNZF5TbTnc9213bHkaA.png)

non-linear module

The most popular are:  ReLU,  tang,  sigmoid.

# **Linear layers**

[http://pytorch.org/docs/master/nn.html#linear-layers](http://secure-web.cisco.com/1azQI165a3_Srk7tGe3e5RO3AuauMBJKXzbBe2RuxaPvUMU6BDJOdgIiaO5PFiJ_ZiUSO2QcomR9iGlwRVIMVsQ_26i4regz1MLa7HyWnIJFhuZZWBCqerE8ml7_YhfR2mWYws9fijwTkHt0LS0cE8sc6B6nKflVOFeI5B12dLKat7PUnw7VIdj71QPEpBVTPsTjQs0ubWslOaH4bThWE2N7GvSQBZfSAXWUP9yeC8iacjvfmx9HTLZkgSnApZbsjS62vqO7oiWgkshuc77n52qwzZNxAhg5T9XImxfchIsEWNz8F7ad9cfKaTN4XqjjLVewFSCFUEy73D7jPoBYG_zF0fJM1DzjkvnW6ty12HdU/http%3A%2F%2Fpytorch.org%2Fdocs%2Fmaster%2Fnn.html%23linear-layers)

These layers are an array of neurons. Each take multiple inputs and produce multiple outputs.

![](/assets/2017-11-01-nn-building-blocks/1*nQQo_uzpEyX1cqKy7Rb3lg.png)

linear layer: input i and output o are vectors of any and different length. A weight matrix (left) and how it may be fully connected (right) show different version of the same linear layer.

The input and output number is arbitrary and of uncorrelated length.

These building blocks are basically an array of  linear  combinations of inputs scaled by weights.  Weights multiply inputs with an array of weight values, and they are usually learned with a learning algorithm.

Linear layers do not come with non-linearities, you will have to add it after each layer.  If you stack multiple layers, you will need a non-linearity between them, or they will all collapse to a single linear layer.

# **Convolutional layers**

[http://pytorch.org/docs/master/nn.html#convolution-layers](http://secure-web.cisco.com/1PvQjlvAcNaRZBxKcTENGxKo4nDou7FP0mrE674v_sO7SIqGsr49X-9xdZbosOH04LJQ0pbCWWYjXKe2Dac5SPDkOUu1RbZQpAkZ8RX1aj3vG93d6emzymegReIWVYntdcJDdMIqQrQQNFT0UiVhHIqP0iZ-u4jH0NO9D0LFc9NFsQy3GpSe99F8jWS0uGaht-KM2Q8SifVC55MBcMpFPlgf7rJH3NSSaUYBS0R05KtHxofyv5yQj9lEt29wurrzE2Muo6D-ATRHRF2FpcMbuWQt-vp8RnRPXIp0alzUE2yzeCp1m8Xa1EIioCEzU7SUS7tXKzVCAOw0AS0dG6uz9R1fLWGQJ31gmiD-n6xFB5lI/http%3A%2F%2Fpytorch.org%2Fdocs%2Fmaster%2Fnn.html%23convolution-layers)

They are exactly like a linear layer, but each output neuron is connected to a locally constrained group of input neurons.

![](/assets/2017-11-01-nn-building-blocks/1*QXGJipqJIFnpWf5Gcxlsiw.png)

convolution is a 3d matrix operation: an inputs cuboid of data is multiplied by multiple kernels to produce an output cuboid of data. These are just a lot of multiplication and additions

This group is often called receptive-field, borrowing the name from neuroscience.

Convolutions can be performed in 1D, 2D, 3D… etc.

These basic block takes advantage of the local features of data, which are correlated in some kind of inputs.  If the inputs are correlated, then it makes more sense to look at a group of inputs rather than a single value like in a linear layer. Linear layer can be thought of a convolutions with 1 value per filters.

# **Recurrent neural network**

[http://pytorch.org/docs/master/nn.html#rnn](http://secure-web.cisco.com/13GQO-wuQ9ecaT6mwpAAaunLXA--8O7lhOsL6-iIXMnrydb8TuOLW1AUv565yRyCBpEkbHdKG2CHJ4vKc_tH3MTZp1uWMbu6EQKcWJ2b-XpiuNBy_nJiZewxeRO4qZQMJL-8gG44MmkRwtRowMf4LGGZPpTqgI05XfznMMj4ib46H9HI-iR2MwQM_7AYWCXMzrRfqnhluSxCU8yOZStB1jL4pjWJcatHh7-FXpHT8iUw7g6_bLXjw2gIF9tMZPOXQ8C3GEmniCtzB3LAM6qD4OHL0Q2GTkAagB_8G4LRXZP9-kaSSTdSs9UEOwtiEANOrQkTmV0V6_u4m6ayNYmv1aixZnA-F2uhnvWKLFD9cT8Y/http%3A%2F%2Fpytorch.org%2Fdocs%2Fmaster%2Fnn.html%23rnn)

Recurrent neural networks are a special kind of linear layer, where the output of each neuron is fed back ad additional input of the neuron,  together with actual input.

![](/assets/2017-11-01-nn-building-blocks/1*cT6qi3FmQwnHeu4jrzUxdw.png)

RNN: outputs or an additional state are fed back (values at time t-1) as an input together with input i (at time t)

You can think of RNN as a combination of the input at instant _t_ and the state/output of the same neuron at time _t-1_.

RNN can remember sequences of values, since they can recall previous outputs, which again are linear combinations of their inputs.

# **Attention modules**

Attention modules are simply a gating function for memories. If you want to specify which values in an array should be passed through attention, you use a linear layer to gate each input by some weighting function.

![](/assets/2017-11-01-nn-building-blocks/1*z8dUDzw7mACx6CipXnJCRw.png)

Attention module:  an input i vector is linearly combined by multiplying each value by a weight matrix and producing one or multiple outputs

Attention modules can be soft when the weights are real-valued and the inputs are thus multiplied by values. Attention is hard when weight are binary, and inputs are either 0 or passing through.  Outputs are also called attention head outputs. More info:  [nice blog post](https://distill.pub/2016/augmented-rnns/)  and  [another](http://akosiorek.github.io/ml/2017/10/14/visual-attention.html).

# Memories

A basic building block that saves multiple values  in a  table.

![](/assets/2017-11-01-nn-building-blocks/1*gPnM13AjfuM5WWYr4T07rw.png)

memory, input i, ouput o, optional addressing a

This is basically just a multi-dimensional array. The table can be of any size and any dimensions. It can also be composed of multiple banks or heads.  Generally memory have a write function writes to all locations and reads from all location.  An attention-like module can focus reading and writing to specific locations.  See attention module below. More info:  [nice blog post](https://distill.pub/2016/augmented-rnns/).

# **Residual modules**

Residual modules are a simple combination of layers and pass-through layers or Identity layers (ah-ah! told you they were important!).

![](/assets/2017-11-01-nn-building-blocks/1*lAIlTSfgEQ6icUFitJ-1Tg.png)

residual module can combine input with a cascade of other layers

They became famous in ResNet: [https://arxiv.org/abs/1512.03385](https://secure-web.cisco.com/1m2KBT459sIUn25Js1Lqr8KDnMvJ54A39CJcVFZo6jb3JsCeVU9rePXk3lnUlgQjYZPxZYV5nxOuusHqDqoBWz0taiupxn52W6VLZ36Gmmisc5biFXzu0b_kmG9--GW3lSDSWo7vpEKJLWN9LoEhrXun51GFc6TSc2zAzn4YZ4ZCST_UjaDMyhXhylunKQZtouDu0xEzx79tXbUQNQ3NwSGAaqrFy-vkkd4m9KB5tXd_AXS0nNGAHLd93crUb9qdw_HOIRfhCZNJ3eCXCrJnwrPDjtXfhJtC88KXXeJJj0llv1uaLMMyASRARM-lI4FOFz_yMlFe9dti3BGUrMKB8CUyYM6VJtJ6n_M7ckP9EbFI/https%3A%2F%2Farxiv.org%2Fabs%2F1512.03385), and they have revolutionized neural networks since.

# **LSTM, GRU, etc.**

[http://pytorch.org/docs/master/nn.html#recurrent-layers](http://secure-web.cisco.com/1ejbHpJD78YKX2hlEDyUpZ07TXkC-gQfRpP7VyJqv9x_NbTYm9KJwFX-SnxuUPyVFkcAwFzuEfWz1IsqwYFJ8jnoAbA_6AS6f6EDvWu6u_3BkVcmkpCPFR7xhmujvY1ES5Yv0VCnNMFy5GVkKvci79UW29AouvZJnS1yX4d4zQPmLBI6gxeU0bLYDsvk73YVGk_R9zeIFp6U223ABAUftab6OsCog-6oCUPOc0QY6pnSidXMQnr1GW4J7mQHyFSFJel90m6fqf5uXGRHBq2JpoFMaXlh0I5hwvDrthNvikc8swAKxkxJF-uWrCeyW2bPrnV4ncex3f5OVtF70LYX9wrkGqKbf_sOfqvSe1LS-5H0/http%3A%2F%2Fpytorch.org%2Fdocs%2Fmaster%2Fnn.html%23recurrent-layers)

These units use an RNN, residual modules and multiple Attention modules to gate inputs, outputs and state values (and more) of an RNN,  to produce augmented RNN that can remember longer sequence in the future. More info and figures:  [great post](http://colah.github.io/posts/2015-08-Understanding-LSTMs/)  and  [nice blog post](https://distill.pub/2016/augmented-rnns/).

# **Neural networks**

Now the hard part: how do you  [combine these modules to make neural networks](https://towardsdatascience.com/neural-network-architectures-156e5bad51ba)  that can actually solve interesting problems in the world?

So far it has been  human smart minds  that  architected these neural networktopologies.

But why, did you not tell me that neural network were all about learning from data? And yet the most important things or all, the network architecture is still designed by hand? What?

# **This list will grow, stay tuned.**

—

**PS1:**  I do wish some smart minds can help me to find automatic ways to learn neural network  architectures  from data and the problem they need to solve.

If we can do this, we can also create machines that can build their own circuits topologies, and self-evolve. This would be a blast. And my work would be done. Ah, I can finally enjoy life!

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…
