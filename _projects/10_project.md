---
layout: page
title: Robot advisor roles in human-robot teams
description: Research study at Imperial's PAIR Lab on how a robot advisor's role affects people's reliance on its advice.
img: assets/img/hri_interface.jpg
importance: 0
category: current
related_publications: false
---

<p class="status-note"><strong>Status:</strong> not yet run. Due to ethics approval delays, the study has been adapted into an online HCI study; this page describes the original in-person design.</p>

This is an ongoing research study with Imperial's [PAIR Lab](https://www.imperial.ac.uk/a-z-research/pair-lab/research/), asking whether a robot advisor's role, as **team lead** or as **teammate**, changes how much people rely on its advice. Participants complete a simulated rescue mission, making a series of decisions with advice from a social robot whose role varies between conditions.

<div class="row justify-content-center mt-4">
  <div class="col-6 col-md-4">
    {% include figure.liquid loading="eager" path="assets/img/hri_nao.jpg" class="img-fluid rounded z-depth-1" alt="The Nao humanoid robot" %}
  </div>
  <div class="col-6 col-md-4">
    {% include figure.liquid loading="eager" path="assets/img/hri_misty.jpg" class="img-fluid rounded z-depth-1" alt="The Misty robot" %}
  </div>
</div>
<div class="caption">
  The Nao (left) and Misty (right) robots the in-person study was designed for.
</div>

I helped refine the study design and protocol, and built the experimental system in Python. It runs a script-driven mission with **branching dialogue**, synchronises the robots' **speech, gestures and LEDs** so advice is delivered consistently in each condition, and logs every decision alongside **built-in questionnaires**.

<div class="row justify-content-center mt-3">
  <div class="col-md-10">
    {% include figure.liquid loading="lazy" path="assets/img/hri_interface.jpg" class="img-fluid rounded z-depth-1" alt="The rescue mission interface running on a laptop" %}
  </div>
</div>
<div class="caption">
  The mission interface, introducing the participant's team: the participant, the robot advisor and a mission operator.
</div>
