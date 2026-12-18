---
title: "Design your own robot for learning research"
date: "2021-03-27"
slug: "design-own-robot-research"
description: "Design your own robot for learning research"
---

# Design your own robot for learning research

![](/assets/2021-03-27-design-own-robot-research/1*KKBYI8uNIbbbm5eLk1j7Sg.png)

One of the major drawbacks of performing reinforcement learning, imitation learning, deep learning research on real-world environment is the availability of appropriate simulation environments. For example in reinforcement learning a game or physics simulator is needed with good fidelity to real world scenarios.

There are plenty of games and simulators out there but most often researchers are afraid to create their own environment. And to good reason: it is very hard and also time consuming to create a usable world environment and design all its functions. To deepen the effort, one has to be familiar with a variety of tools and languages from Mechanical Engineering, physic simulators, 3D content creation programs, and more.

> _When I started working on editing environments, I was often needing to design my own robot and scene, but was always a bit afraid to overcome the significant barrier to do so._

But no more! I have found the courage and the right recipe to do this effortlessly, and with only minimal investment in time.

> The purpose of this blog post is to teach you all how I do it, and hopefully convince you you can do this too!

# Let us start!!!

First you need to select your 3D and physics simulation environment.  [Mujoco](http://www.mujoco.org/)is a great option, but its cost is prohibitive for beginners and for small companies or research groups. I highly reccomend using  [Webots](https://cyberbotics.com/)  or  [PyBullet](https://pybullet.org/). Both are great tools and I have used them with great success. This blog post will focus on use for PyBullet. We will also focus on creating a  [OpenAI gym environment](https://gym.openai.com/envs/FetchPickAndPlace-v1/)  which is typically used in deep learning research.

If you want to design your robot and environment often you will need the following:

-   a 3D scene with objects, artifacts, tools, machines and furniture
-   a robot
-   actuators and sensors

# 3D scenes

You may find a nice environment sometimes in Mujoco format. I used to worry, but now fear not! It is easy to create a “.urdf” file based on a Mujoco environment. For example see this one below:

![](/assets/2021-03-27-design-own-robot-research/1*QJg2VaQfFS65pqCmUuT5Aw.gif)

an example environment from  [Google Research](https://github.com/google-research/google-research/tree/master/playrooms)

Mujoco uses “.xml” files to describe words (environments). One can easily translate this type of files into “.urdf”. For example see this original  [XML file](https://github.com/google-research/google-research/blob/master/playrooms/rooms/playroom/playroom.xml)  it was translated to this  [URDF file](https://github.com/culurciello/playroom_pybullet/blob/main/playroom.urdf). This only contains the desk environment with ability to push buttons and open drawers and sliders. You can add a robot arm as per below.

# Robots

PyBullet makes it easy to import many pre-configured 3D items, robots and tools. The most preferred import is using “.urdf” files.  [URDF](http://wiki.ros.org/action/fullsearch/urdf)  is a file format from  [ROS](https://www.ros.org/)  that describes robots and tools.

![](/assets/2021-03-27-design-own-robot-research/1*jDNx28Zcexl45DDKhjOSgQ.jpeg)

Universal Robots arms

The best way to create your own robot and environment is to use “.stl” files that can be found in many mechanical tools sites, but an easy repository for robotic arms is  [ROS industrial](https://github.com/ros-industrial/). For example a very tipical robot arm used in research and also in manufacturing are the ones from  [Universal Robots](https://github.com/ros-industrial/universal_robot), but also Fanuc, etc. You can usually import robot arms via URDF files as  [this one here](https://github.com/culurciello/pybullet_ur5_gripper/blob/master/robots/urdf/ur5e.urdf).

[Here is an example](https://github.com/culurciello/pybullet_ur5_gripper)  of how to create an environment with a UR5 robot arm in OpenAI gym format. You can load robot arm URDF together with other desks and furniture, machine and tools in the same way.

# Actuators and Sensors

When I was using the UR5 robot I was never able to find an easy to use gripper that is easy to implement in PyBullet. A great gripper example I liked is the Mujoco gripper from  [this environment](https://gym.openai.com/envs/FetchPickAndPlace-v1/). I did not dare attempt to create one myself, so I spent a lot of time trying to use the Robotiq 85 or similar, but was always difficult to operate and use. The reason is that it has complex actuation and difficult operation to implement in a gym environment.

But with the right tools it is actually very easy to design a simple gripper! I used the following tools:

-   study the URDF format:  [http://wiki.ros.org/action/fullsearch/urdf#Getting_Started](http://wiki.ros.org/action/fullsearch/urdf#Getting_Started)
-   use a visualization tool like a stand alone app as  [urdf-viz](https://github.com/openrr/urdf-viz)  or a  [web app](https://mymodelrobot.appspot.com/).

I provide an example URDF gripper I made below. The important things to learn about designing robots in this format is that they are composed of:

-   links
-   joints

Links are part of a robot, like each robot arm segment or the finger and base of a gripper. Joints are ways to connect links together into useful and working robots. Joints also define how links move, for example PRISMATIC is a linear like motion, while REVOLUTE are links that rotate. Follow the guides and examples from  [ROS](http://wiki.ros.org/action/fullsearch/urdf). It would be pointless to repeat it all here, but rest assured that a bit of confusion and trial-errors are needed to get started, but you can accomplish one of these in just a few hours, as the one I designed in the image below.

![](/assets/2021-03-27-design-own-robot-research/1*yA-PR2-I6IA4kzZ3Tahbww.jpeg)

Here is my simple robot gripper

[Here is an example URDF for a simple gripper](https://gist.github.com/culurciello/020e9f471f72b653484ab709691cf504)  I designed really easily.

# Final words

I hope this can help you to challenge your fears and start designing your very own robots, environments and tools!

> Keep the innovation rolling!!!

# About the author

I have almost 20 years of experience in neural networks in both hardware and software (a rare combination). See about me here:  [Medium](https://medium.com/@culurciello/),  [webpage](https://e-lab.github.io/html/contact-eugenio-culurciello.html),  [Scholar](https://scholar.google.com/citations?user=SeGmqkIAAAAJ),  [LinkedIn](https://www.linkedin.com/in/eugenioculurciello/), and more…

# Donations

![](/assets/2021-03-27-design-own-robot-research/0*5DEQUSlrnOvX9WLm.jpeg)

If you found this article useful, please consider a  [donation](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=Q3FHE3BWSC72W)  to support more tutorials and blogs. Any contribution can make a difference!

</robot>
