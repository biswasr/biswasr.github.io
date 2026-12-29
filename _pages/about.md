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

I use statistical modeling and modern AI to uncover the mechanisms of brain function, and to drive clinical applications that improve patient care. I collaborate closely with neuroscientists, clinicians and engineers. On the clinical side, I see the work through from developing and patenting new tools to running clinical studies and integrating them into the health system. Mentoring is just as central to my work, and I enjoy guiding students and early-career researchers.

I develop causal and interpretable machine learning methods designed around the structure of each problem. In neuroscience, I developed methods that infer who drives whom in neural circuits, accounting for the other recorded neurons so that indirect influences are not mistaken for direct ones. In medicine, I have been building AI models with clinicians in cardiovascular medicine and dermatology, to catch the technique errors that distort blood pressure readings and to classify skin lesions reliably despite the artifacts in everyday photos.

I test these methods against independent evidence. In neuroscience, I compared the inferred connections with the synaptic wiring of the recorded neurons, mapped by electron microscopy, and I am now working with collaborators to test them with perturbation experiments in mice. In medicine, I check that an AI system relies on cues clinicians would assess and stays accurate under real-world conditions.

**Computational Neuroscience.** Applied to more than 57,000 neurons in [mouse visual cortex](https://doi.org/10.64898/2026.03.31.715474), my method [CITS](https://doi.org/10.48550/arXiv.2508.01920) inferred connections that aligned with the synaptic wiring in the electron-microscopy connectome far more closely than Granger causality or lagged correlation, and revealed how this circuitry reorganizes with arousal. Current projects include the neural pathways underlying chronic pain states and transitions in humans, with [Dr. Prasad Shirvalkar](https://www.shirvalkarlab.com/), and superior colliculus circuitry across sleep and wake in mice, with [Dr. Massimo Scanziani](https://scanzianilab.ucsf.edu/). With the [Allen Institute](https://alleninstitute.org/), I am decoding speech from spiking activity in human superior temporal gyrus and in a biophysical model of the region. I am also reconstructing visual experience from [Gallant Lab](https://gallantlab.org/) fMRI data using biologically constrained generative video models.

**Computational Clinical Diagnostics.** With [Dr. Julio Lamprea](https://profiles.ucsf.edu/julio.lampreamontealegre) (UCSF Cardiovascular Prevention Center), I developed [Coach-BP](https://doi.org/10.64898/2026.10.29.26366628), a computer vision system that detects errors in blood pressure measurement technique from clinic video. I collected most of the data in its clinical study, enrolling patients and coordinating evaluations with clinicians, and I am now leading its integration into UCSF's health care system. With [Dr. Maria Wei](https://weilab.ucsf.edu/) (UCSF Dermatology and SF VA), I am developing skin-lesion classifiers that stay accurate when photographs contain common artifacts.

Before joining [Dr. Reza Abbasi-Asl's lab](https://abbasilab.org/) at UCSF, I completed my PhD in Electrical and Computer Engineering (with a concurrent MS in Statistics) at the University of Washington, advised by [Dr. Eli Shlizerman](https://faculty.washington.edu/shlizee/), with dissertation [_Causal Functional Connectivity from Neural Dynamics_](https://digital.lib.washington.edu/server/api/core/bitstreams/4e946c85-b002-418d-bf17-fa1d8549ab71/content). Before that, I earned BStat and MStat degrees in statistics at the Indian Statistical Institute, Kolkata.

I also maintain open-source implementations of my methods, including [CITS](https://github.com/abbasilab/cits) and [TimeAwarePC](https://github.com/shlizee/TimeAwarePC).
