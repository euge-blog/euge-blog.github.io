---
title: "Segmenting, localizing and counting object instances in an image"
date: "2017-10-26"
slug: "segmenting-nn"
description: "layout: posttitle: ‘Segmenting, localizing and counting object instances in an image’—Segmenting, localizing and counting object instances in an imageWhen we visually perceive the world, we may get a large amount of data. If you take a picture with a modern camera it is &amp;gt; 4 Million pixels ..."
---

# Segmenting, localizing and counting object instances in an image

When we visually perceive the world, we may get a large amount of data. If you take a picture with a modern camera it is > 4 Million pixels and several megabytes of data.

But really in a picture or scene there is little interesting data we humans consume. It is task dependent, but for example in a scene we look for other animals and humans, their location, their actions. We may look for faces to gage emotions, or intensity and gravity of actions to understand the situation in the overall scene.

When driving, we look for traversable road, behavior of other vehicles, pedestrians and moving objects, and pay attention to traffic signs, lights and road markings.

In most cases, we look for a handful of objects, their  _x,y,z_  position, and reject the vast majority of what we call background.  Background is anything our task does not require to attend to.  People can be background if we are looking for our keys.

Sometimes we also need to count, and be able to tell how many objects of one kind are present, and where they are.

In most cases we look at a scene and want to get this information:

![](/assets/2017-10-26-segmenting-nn/1*4lBw4AvDwd2PmLjRzkHD9g.jpeg)

Ideal segmentation, localization and instance counting in a visual scene. Segmentation gives precise boundaries of object instances, a much more refined approach that bounding boxes.

We may also want to get more tailed information on a second glance, for example facial key-points, position of skeletal key-points in a human figure, and more. An example:

Our facial keypoints detector neural network in action

We will now review how this can be done with neural networks and deep learning algorithms.

We should understand that  human vision works on multiple passes on the visual scene.  This means we recursively  observe the visual scene in waves,first to get the most crude content in the minimum time, for time sensitive tasks. Then we may glance again and again to find more and more details, for precision tasks. For example in a driving situation we want to know if we are on the road and if there are obstacles.  We look at rough features for a fast response. We are not interested in the color or make/model of the car we are about to hit. We just need to brake fast. But if we are looking for specific person in a crowd, we will find people first, and then find their face, and then study their face with multiple glances.

Neural network need not follow the rules and ways of the human brain, but generally it is a good idea to do so in the  first iteration of algorithms.

Now, if you run a neural network designed to categorize objects in a large image, you will get several maps at the output. These maps contain the probability of the objects presence in multiple location. But because categorization neural network want to reduce a large amount of pixels to a small amount of data (categorize), then they also lose the ability to precisely localize object instances — to some extent. See example below:

![](/assets/2017-10-26-segmenting-nn/1*63WCw7D9_uzV83yBA0aJrw.jpeg)

Neural network raw output on a large image: probability of person category

Note that the output you get is “for free” meaning we do need to run any other algorithms beside the neural network to find localization probabilities.  The resolution of the output map is usually low, and depends on the neural network , its input trained eye size, and the input image size.  Usually this is rough, but for many tasks it is enough. What this does not give you is precise instance segmentation of all objects, and precise boundaries.

To get the most precise boundaries, we use segmentation neural networks, such as our  [LinkNet](https://codeac29.github.io/projects/linknet/index.html), here  [modified](https://medium.com/@dawood95/using-generative-ladder-networks-to-build-a-facial-keypoints-detector-7769e4dbf96a)  to detect many different kinds of image key-points and bounding boxes.:

![](/assets/2017-10-26-segmenting-nn/1*Wi3sbjQvWQvJ9s7oHQc9Ww.jpeg)

Our  [Generative Ladder Network](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  used to detect key-points in an image (facial, bounding boxes, body pose, etc…). This uses a  [special new network](https://medium.com/@dawood95/using-generative-ladder-networks-to-build-a-facial-keypoints-detector-7769e4dbf96a)  architecture designed for maximum efficiency.

These kind of neural networks are [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108) that use an encoder as a categorization network and a decoder to be able to provide precise localization and image segmentation on the input image plane.

This kind of network gives the best performance for simultaneously identifying, categorizing and localizing any kind of objects.

Here are results we can obtain with  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108):

![](/assets/2017-10-26-segmenting-nn/1*UmvIfq9YrxnhkMmKAXMizw.jpeg)

Typical results obtained with  [LinkNet](https://codeac29.github.io/projects/linknet/index.html)  and  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  — see videos  [here](https://codeac29.github.io/projects/linknet/index.html/)

Generative ladder networks are not very computationally heavy, because the encoder is a standard neural network, and can be designed to be efficient, like  [eNet](https://arxiv.org/abs/1606.02147)  or  [LinkNet](https://codeac29.github.io/projects/linknet/index.html). The decoder is an upsampling neural network that can be made asymettrically fast and computationally inexpensive, such as in  [eNet](https://arxiv.org/abs/1606.02147), or use bypass layers like  [LinkNet](https://codeac29.github.io/projects/linknet/index.html)  for increased precision.

Bypass layers are used to inform the decoder at each layer on how to aggregate features at multiple scales for better scene segmentation. Since the encoder layers downsample the image data in some layers, the encoder has to upsample the neural maps at each layer according to the features found in the encoder.

**We have been arguing and showing for many yea****r****s that** [**Generative Ladder Networks**](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108) **like** [**LinkNet**](https://codeac29.github.io/projects/linknet/index.html) **provide the back-bone for categorization, precise localization with segmentation.**  Segmentation provides much refined localization in an image, and also provides better training examples for neural networks.  The reason is that precise boundary group objects features together more efficiently than imprecise boundaries like bounding boxes. It is obvious to notice that a bounding box will contain a lot of pixel of the background or other categories. Training a neural network with such erroneous labels will decrease the power of categorization of the network, since the background information will confuse its training. We recommend NOT TO USE bounding box.

In the past the literature has been littered with approaches using bounding boxes, with very inefficient use of neural networks and even poor understanding of the way they work and can be used with parsimony. A list of sub-optimal methods is here:  [Yolo](https://pjreddie.com/darknet/yolo/),  [SSD Single Shot Multi-Box Detector](https://arxiv.org/abs/1512.02325),  [R-CNN](https://arxiv.org/abs/1504.08083). A review and comparison of these inferior methods is  [here](https://medium.com/@phelixlau/speed-accuracy-trade-offs-for-modern-convolutional-object-detectors-bbad4e4e0718)  — we note that SSD is the only method that at least tries to use neural network as pyramids of scales to regress bounding boxes.

A list of reasons why these methods are sub-par:

-   use inefficient encoder as VGG
-   training with bounding boxes produces worse accuracy than with more precise segmentation labels
-   convoluted architectures, some cannot be trained by back-propagation end-to-end
-   selective search of bounding boxes, cropping and regression for bounding boxes is not and elegant end-to-end approach and is reminiscent of the way computer vision was performed before deep neural networks: as a arbitrary collection of disparate methodologies
-   need a separate “objectness” network to find region proposals
-   use inefficient and large classifier at multiple scales to regress bounding boxes

The recent work from:  [Focal Loss for Dense Object Detection](https://arxiv.org/abs/1708.02002)  is more insightful, as it shows that  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  can be seen as the basic framework that should drive future neural network designs for instance categorization, localization (see Note 1).

But how can we use networks like  [LinkNet](https://codeac29.github.io/projects/linknet/index.html)  to perform bounding box regression, key-point detections, and instance counting? This can be done by attaching subnetworks at the output of each each decoder layer as done  [here](https://arxiv.org/abs/1708.02002)and  [here](https://adrianbulat.com/face-alignment). These subnetwork require minimal networks and small classifier to be fast and efficient. The design of these networks needs to be performed by experienced neural network architecture engineers. See our  [recent work here](https://medium.com/@dawood95/using-generative-ladder-networks-to-build-a-facial-keypoints-detector-7769e4dbf96a), where we show how one single neural network like  [LinkNet](https://codeac29.github.io/projects/linknet/index.html)  can perform all tasks mentioned.

# Summary:

-   do not use bounding boxes (Note 3)
-   use  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  as main neural network (Note 1)- see  [here](https://medium.com/@dawood95/using-generative-ladder-networks-to-build-a-facial-keypoints-detector-7769e4dbf96a)
-   add branches to localize and segment and find key-points
-   use efficient encoder architectures (Note 4)
-   do not use these network to perform action recognition and categorization (Note 2)

**Note 1:** a  [recent tutorial](https://instancetutorial.github.io/)  on methods for localization, segmentation and Instance-level Visual Recognition also makes a point that model like  [LinkNet](https://codeac29.github.io/projects/linknet/index.html)are a common framework for object detection. They call  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  as: Feature Pyramid Network (FPN). They recognize  [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108)  have an intrinsic pyramid of scales built in by the encoder downsampling. They also recognize the decoder can upsample images to better localization, segmentation and more tasks.

**Note 2:**  it is not a good idea to try to identify actions from a single image. Actions live in a video space. An image may give you an idea of an action, as it may identify a key frame that relates to an action, but it is not a substitute for the sequence learning require to accurately categorize actions. Do not use these techniques on single frames to categorize actions. You will not get accurate results. Use video-based neural network like  [CortexNet](https://engineering.purdue.edu/elab/CortexNet/)  or  [similar](https://arxiv.org/abs/1503.08909).

**Note 3:**  Segmentation labels are more laborious to obtain than bounding boxes. It is easier to label an image with rough bounding boxes that to precisely draw contour of all objects manually. This is one reason for the long life of inferior techniques like bounding boxes, dictated by the availability of more and large datasets with bounding boxes. But there are recent techniques that can help segmenting images, albeit maybe not as precisely as human labeling, but that can produce at least a first pass in segmenting a large number of image automatically. See  [this](https://people.eecs.berkeley.edu/~pathak/unsupervised_video/)  work (Learning Features by Watching Objects Move) and  [this](https://arxiv.org/abs/1603.03911)  as references.

**Note 4:**  The encoder network for [Generative Ladder Networks](https://medium.com/towards-data-science/a-new-kind-of-deep-neural-networks-749bcde19108) needs to be efficiently designed for realistic performance in real applications. One cannot use a segmentation neural network that takes 1 second to process one frame. Yet most results in the literature are focused on obtaining the best _accuracy_only. We argue the best metric is _accuracy/inference time_ as reported here. This was the key design for our [eNet](https://arxiv.org/abs/1606.02147) and [LinkNet](https://codeac29.github.io/projects/linknet/index.html). Several paper still use VGG as input network, which is the [most inefficient model to date](https://medium.com/towards-data-science/neural-network-architectures-156e5bad51ba).

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…
