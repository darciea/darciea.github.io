---
layout: page
title: MNIST digit classifier
description: End-to-end project to build, containerize, and deploy a digit recognition application.
img: assets/img/MNIST.png
importance: 1
category: previous
related_publications: false
---

<div class="text-center mb-4">
    <div class="col-sm mt-0 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/digit_recogniser.png" title="Digit recogniser" class="img-fluid rounded z-depth-1 w-75" %}
    </div>
</div>

A personal project to build and deploy an end-to-end digit classification app, covering model training, a web interface, database logging, containerisation and cloud deployment.

**Model:** I trained two PyTorch models on the MNIST dataset: a simple neural network (97.3% accuracy) and a convolutional neural network (98.4% accuracy).

<div class="text-center mb-4">
    <div class="col-sm mt-0 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/MNIST.png" title="MNIST samples" class="img-fluid rounded z-depth-1 w-75" %}
    </div>
</div>

**Interface and logging:** a Streamlit app lets users draw a digit on a canvas and see the prediction and confidence in real time. Each prediction is logged to a PostgreSQL database with the user's true label, so errors on real drawings can be analysed.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/MNIST_SQL.png" title="Prediction logs" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Example prediction logs stored in PostgreSQL.
</div>

**Deployment:** the app and database are containerised with Docker and Docker Compose, then deployed on Render with the database hosted on Supabase. [Try the live app](https://mnist-digit-classifier-b4sz.onrender.com/) (it runs on a free server, so it may take a while to wake up).

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/MNISTfinal.jpeg" title="Deployed app" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    The deployed app.
</div>

Because MNIST digits are handwritten on paper, drawings on a digital canvas look quite different, so real-world accuracy is lower than on the test set. Saving the drawn images to retrain the model would be a natural next step.
