---
layout: page
title: Contact
permalink: /contact/
nav: true
nav_order: 5
---

<div class="contact-banner">
{% include figure.liquid loading="eager" path="assets/img/weill_neurosciences_building.jpg" class="img-fluid rounded z-depth-1" alt="The Joan and Sanford I. Weill Neurosciences Building at UCSF Mission Bay" %}
<div class="caption">Joan and Sanford I. Weill Neurosciences Building, UCSF&nbsp;Mission&nbsp;Bay</div>
</div>

<div class="row mt-4 text-center">
  <div class="col-md-6 mb-4">
    <p class="mb-2"><i class="fa-solid fa-location-dot fa-lg" style="color: var(--global-theme-color);"></i></p>
    <h5>Office</h5>
    <p>
      Weill Institute for Neurosciences<br>
      University of California, San Francisco<br>
      1651 4th St, Room 611L<br>
      San Francisco, CA 94158
    </p>
    <p><a href="https://www.google.com/maps/search/?api=1&query=1651+4th+St+San+Francisco+CA+94158">Open in Google Maps</a></p>
  </div>
  <div class="col-md-6 mb-4">
    <p class="mb-2"><i class="fa-solid fa-envelope fa-lg" style="color: var(--global-theme-color);"></i></p>
    <h5>Email</h5>
    <p><a id="contact-email" href="#">rahul.biswas [at] ucsf.edu</a></p>
  </div>
</div>

<script>
  (function () {
    var user = "rahul.biswas";
    var domain = "ucsf.edu";
    var link = document.getElementById("contact-email");
    if (link) {
      link.href = "mailto:" + user + "@" + domain;
      link.textContent = user + "@" + domain;
    }
  })();
</script>
