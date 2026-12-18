---
title: AI in 2027 and beyond
date: "2026-12-18"
slug: ai-in-2027-and-beyond
description: From artificial eyes to robots that learn by doing, and the chips that will let them run their models where the work happens.
---

In the early 2000s, during my PhD at Johns Hopkins, I built what we called artificial eyes. I came to AI through neuromorphic engineering, not through software. We were making image sensors inspired by biology, trying to capture the useful part of a scene instead of just collecting more pixels.

After a while, I became less interested in taking a better picture and more interested in a different question: **What is in the picture?**

A quarter century later, at VeloxX, I’m working on the next question: **What should the machine do about it?**

## The last quarter century

In 2008, when I was at Yale, I invited Yann LeCun to give a seminar. What caught my attention was how simple the neurons were, and that you could train a whole system of them. With Yann, Clément Farabet, and our colleagues, we started building hardware to run convolutional neural networks. That work became [NeuFlow](https://ieeexplore.ieee.org/document/5981829/), our first generation of deep-learning accelerators. By my count, I’ve worked on seven generations since those early experiments.

It’s easy to forget how narrow the field looked then. Neural networks [could detect faces](https://publications.ri.cmu.edu/neural-network-based-face-detection-3), but getting one to recognize objects reliably in a busy scene, in real time, on a modest power budget, was a different problem. By 2012, [AlexNet](https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) made it much harder to ignore what these networks could do.

I think of roughly 2010 to 2018 as **neural networks 1.0**. You started with a task and a dataset, then designed and trained a network for it. One network detected objects. Another classified images or recognized speech. They were useful one-trick ponies. You couldn’t ask your object detector to do something new in plain English. During those years I started TeraDeep and then FWDNXT, [which Micron acquired in 2019](https://investors.micron.com/news/press-release/2019/Micron-Introduces-Comprehensive-AI-Development-Platform-10-24-2019/default.aspx). Working on accelerators taught me to pay as much attention to where the data lived as to how fast we could do the math.

The [Transformer](https://arxiv.org/abs/1706.03762) appeared in 2017. Between 2019 and 2022, large language models showed what could happen when you scaled a deceptively simple exercise: predict the next piece of text. By [GPT-3](https://arxiv.org/abs/2005.14165), the same model could attempt translation, question answering, and other tasks from instructions or examples, without training a separate network for each one.

Then came the next change: put the model in a loop and give it tools. Between 2023 and 2026, we went from asking models for answers to asking agents to open a codebase, edit files, run tests, and try again when something broke. The difference is what the model can **do** with its answer.

## We got our AI wish

When I started working on AI, one of my ambitions was to write the last program I would ever have to write. I didn’t want computers to stop running software. I wanted to stop translating every idea, line by line, into something a processor could execute.

Coding assistants were already appearing in 2021, and [GitHub Copilot became widely available in 2022](https://blog.github.com/ai-and-ml/github-copilot/how-github-copilot-is-getting-better-at-understanding-your-code/). Today, someone who has never written a line of code can build a useful website or automate a task. An experienced engineer can use the same tools to take on work that would otherwise stay on the backlog. You still need to know what good looks like. A program that runs is not necessarily a program you should ship.

**Software ate the world. Then it ate itself.**

## What I’m glad AI can do, and what I wish we’d stop doing with it

Some of the best uses are wonderfully boring. Take the information from this PDF and fill in that form. Read a long email thread and tell me what’s still undecided. Turn my notes into something I can send. Compare three options and show me what tipped the decision. Then there’s the fun stuff: make a short video, build a website, write firmware for a microcontroller, or operate a browser on my behalf. I particularly like giving an agent a test to run. Now it has something better than my approval to tell it whether it got the answer right.

The same economics make it cheap to produce things nobody asked for: social posts that say nothing, fake videos, and ads where everything looks right except the way a person smiles. I don’t mind AI in an ad. I mind when there’s no idea underneath it. And a polished answer that quietly invents a fact can take longer to check than the work would have taken in the first place.

I worry more about using AI to judge people. A model can help sort applications or summarize what’s in a résumé. It can’t tell you what a person might become, or what you’d discover in a half-hour conversation that their résumé never prompted you to have. I want AI to give me more time for those conversations, not become the reason I skip them.

## Where I still want the engineer in the loop

Ask for a picture of a robot and the result can be spectacular. Ask for a slide that combines three real figures, keeps the labels exact, and makes one technical point obvious. That’s still much harder to delegate reliably. So is designing a machine in 3D whose parts actually fit, move, and can be manufactured.

I see the same gap in chip design. AI can help write digital logic, build a testbench, or explain why a simulation failed. I’m much less willing to hand over the whole design of an analog or mixed-signal block. I want to know what happens when the temperature changes, when the supply voltage shifts, and when the chips that come back from the fab don’t behave exactly like the one in the simulator. I’ve spent enough time working on both kinds of circuits to know why that distinction matters.

## Scaling AI: stop moving so much data

We can build more data centers, but we can’t assume each new site will get the power it needs when it needs it. The [IEA’s 2026 outlook](https://www.iea.org/reports/world-energy-outlook-2026/overview-and-key-findings/) projects that global data-center electricity use roughly doubles by 2030 in its stated-policies scenario. On a robot, the constraint is more immediate: the battery and cooling system are already on board. For some workloads, I think we should aim for **10× more useful work per watt**. That’s an engineering target, not a number I’m claiming we’ve measured.

The part I keep coming back to is memory. When a model generates one token at a time for one user, much of the same set of weights may have to be fetched again for the next token if it can’t stay near the processor. A robot has a similar problem if it needs to run a policy over and over as new sensor data comes in. Adding more arithmetic units doesn’t help much if those units are waiting for weights. Moving the weights also costs energy. [That’s a problem chip designers have been pointing out for years.](https://ieeexplore.ieee.org/document/6757323/)

At [VeloxX](https://Veloxx-tech.com), we’re working on an architecture that puts dense memory next to compute, including stacking memory and logic so more of the model can stay close to where it runs. The goal is to run useful vision and language models on the robot, without counting on a trip to the cloud. We have language and vision workloads running on an FPGA prototype. That tells us something about the architecture and software; it doesn’t tell us what the finished chip will draw. The first test chip is where we start measuring numerical accuracy, latency, and energy. What I want to know, ultimately, is how much power we save **doing the same task at the same quality**, not how big a peak number we can put on a slide.

## From digital to physical

We know how to build excellent robot arms. What we don’t yet know how to do at scale is give those arms new skills without a new engineering project for each one. Can robotics have the same kind of learning breakthrough that language models had?

I think the enormous collection of videos of people doing things is part of the answer. Take a video of someone packing a box. It shows what they picked up first, when they used both hands, and how they recovered when something slipped. But it doesn’t tell a robot how much force to use, what its own joints were doing, or which command to send next. I’d use video to learn the steps and their purpose, then pair it with robot demonstrations that record the observations, actions, and outcomes. Projects like [RT-2](https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/) and [EgoMimic](https://ego-mimic.github.io/) show different ways of bringing those kinds of data together.

That’s what excites me about vision-language-action models, or VLAs. Give the robot a goal, let it see the scene and sense its own position, and have it choose an action. Then let it look again. If a box shifts during a grasp, the robot needs to notice and adjust while the box is still in its hands. A model that gets the right answer too late hasn’t solved the problem.

My bet for 2027 and beyond is that the next big gains will come from putting these pieces together: models that learn from what people do, robots that learn from what happens when they try, and chips that let them run those models where the work happens.

I started out building artificial eyes. I’m still trying to see what we can teach a machine to do with what it sees.
