---
layout: about
title: About
permalink: /
subtitle: >
  Postdoctoral Scholar · Department of Neurology · Weill Institute for Neurosciences · University of California, San Francisco<br>
  Research Data Scientist · San Francisco VA Health Care System

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false

announcements:
  enabled: true
  scrollable: false
  limit: 20
selected_papers: true
social: true
---

I develop causal and interpretable machine learning methods for neuroscience and medicine, designed around the structure of each problem. They draw on both mathematical statistics and modern AI, including computer vision and foundation models. In neuroscience, for example, I infer who drives whom in neural circuits, modeling directed interactions that act across several time lags while accounting for the other recorded neurons, so that indirect influences are not mistaken for direct ones. In medicine, I work with clinicians to decide what an AI model should assess and what it must handle, such as the technique errors that distort blood pressure readings, or the artifacts in everyday skin photos. I keep assumptions light and computation fast, using GPU acceleration, so the methods scale to large datasets and can support real-time use.

I then test the explanations these methods produce against independent evidence. In neuroscience, I compare inferred connections with the synaptic wiring of the recorded neurons, mapped by electron microscopy, and, in ongoing collaborations, with perturbation experiments in mice. In medicine, I check that an AI system relies on cues clinicians would assess and stays accurate under real-world conditions. These studies draw on public datasets as well as data collected at UCSF.

**Computational Neuroscience.** Applied to more than 57,000 neurons in [mouse visual cortex](https://doi.org/10.64898/2026.03.31.715474), my method [CITS](https://doi.org/10.48550/arXiv.2508.01920) inferred connections that aligned with the synaptic wiring in the electron-microscopy connectome far more closely than Granger causality or lagged correlation, and revealed how this circuitry reorganizes with arousal. Current projects include the neural pathways underlying chronic pain states and transitions in humans, with [Dr. Prasad Shirvalkar](https://www.shirvalkarlab.com/), and superior colliculus circuitry across sleep and wake in mice, with [Dr. Massimo Scanziani](https://scanzianilab.ucsf.edu/). With the [Allen Institute](https://alleninstitute.org/), I am decoding speech from spiking activity in human superior temporal gyrus and in a biophysical model of the region. I am also reconstructing visual experience from [Gallant Lab](https://gallantlab.org/) fMRI data using biologically constrained generative video models.

**Computational Clinical Diagnostics.** With [Dr. Julio Lamprea](https://profiles.ucsf.edu/julio.lampreamontealegre) (UCSF Cardiovascular Prevention Center), I developed [Coach-BP](https://doi.org/10.64898/2026.10.29.26366628), a computer vision system that detects errors in blood pressure measurement technique from clinic video. I collected most of the data in its clinical study, enrolling patients and coordinating evaluations with clinicians, and I am now leading its integration into UCSF's health care system. With [Dr. Maria Wei](https://weilab.ucsf.edu/) (UCSF Dermatology and SF VA), I am developing skin-lesion classifiers that stay accurate when photographs contain common artifacts. I also have experience patenting inventions and taking them toward commercialization.

Before joining [Dr. Reza Abbasi-Asl's lab](https://abbasilab.org/) at UCSF, I completed my PhD in Electrical and Computer Engineering (with a concurrent MS in Statistics) at the University of Washington, advised by [Dr. Eli Shlizerman](https://faculty.washington.edu/shlizee/), with dissertation [_Causal Functional Connectivity from Neural Dynamics_](https://digital.lib.washington.edu/server/api/core/bitstreams/4e946c85-b002-418d-bf17-fa1d8549ab71/content). Before that, I earned BStat and MStat degrees in statistics at the Indian Statistical Institute, Kolkata.

I also maintain open-source implementations of my methods, including [CITS](https://github.com/abbasilab/cits) and [TimeAwarePC](https://github.com/shlizee/TimeAwarePC).

Feel free to reach out through the [contact page](/contact/).
