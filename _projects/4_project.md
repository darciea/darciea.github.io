---
layout: page
title: Autonomous mine navigating robot
description: Programming a robot to navigate a maze using the PIC18F microcontroller.
img: assets/img/nicemaze.jpg
importance: 3
category: previous
---

<div class="text-center mb-4">
    <div class="col-sm mt-0 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/mazegif.gif" title="Autonomous Robot Navigating Maze" class="img-fluid rounded z-depth-1 w-50" %}
    </div>
</div>

**Scenario:** an explorer has gone missing in an abandoned mine after leaving coloured flags along their path. It is too dangerous to send in a person, and communications are too unstable for a remote-controlled robot. The task was to program an autonomous robot to follow the trail of coloured cards, each encoding a navigation command, and then return to its starting point so a rescue team could retrace the route.

<div class="container" style="max-width: 80%; margin: 0 auto;">
  <div class="row">
    <div class="col-md-7 mt-3 mt-md-0 text-center">
      {% include figure.liquid loading="eager" path="assets/img/buggy.png" title="PIC18F buggy" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-md-4 mt-3 mt-md-0 text-center">
      {% include figure.liquid loading="eager" path="assets/img/maze.png" title="Maze" class="img-fluid rounded z-depth-1 w-100" %}
    </div>
  </div>
  <div class="caption text-center mt-2"> PIC18F buggy navigating the hard maze. </div>
</div>

**Our solution:** the robot drives forward until its light sensor detects a card, then identifies the card's colour by comparing RGB sensor readings against values recorded during a calibration routine, and performs the matching turn. It records the time spent on each leg and every card it reads. When it reaches the final (white) card, it turns around and replays the route in reverse, using the recorded times and the opposite of each command to return home.

**Videos:** [test maze](https://youtu.be/ieVXnOMHYYI) · [easy maze](https://youtube.com/shorts/kAJKZJEhZO8?feature=share) · [hard maze](https://youtu.be/YRGQFnze7Yo)
