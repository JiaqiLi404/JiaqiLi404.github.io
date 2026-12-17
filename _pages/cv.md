---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
archive_class: cv-archive
redirect_from:
  - /resume
---

<a class="cv-download" href="{{ site.author.cv | relative_url }}">Download CV (PDF) <span aria-hidden="true">&darr;</span></a>

## Education

* **University of Warwick**, Coventry, United Kingdom  
  PhD in Computer Science, 2024 - present  
  Supervisor: Yu Guan
* **The University of Hong Kong**, Hong Kong, China  
  MSc in Computer Science, 2022 - 2023
* **Zhejiang University of Technology**, Hangzhou, China  
  BSc in Information and Computing Science, 2018 - 2022  
  Minor: Computer Science and Technology

## Research Interests

* Generalized and Geometric-Centric Embodied AI
* Trustworthy and Efficient Vision-Language Models
* Trustworthy Multimodal Learning
{: .cv-interests }

## Research Experience

* **Short-Term Exchange**, Shanghai Jiao Tong University, Shanghai, China<br>
  March 2027 (expected)<br>
  Advisor: Hesheng Wang
* **Research Assistant**, University of Warwick, Coventry, United Kingdom  
  Dec 2024 - Mar 2025; Jun 2026 - Sep 2026<br>
  Advisor: Yu Guan
* **Research Assistant**, The Hong Kong University of Science and Technology, Hong Kong, China  
  Oct 2023 - May 2024  
  Advisors: Yi Yang, Zhitao Yin

## Teaching and Invited Talks

<ul>
{% for talk in site.teaching reversed %}
  <li><strong><a href="{{ talk.url | relative_url }}">{{ talk.title | escape }}</a></strong><br>
    {{ talk.course | escape }}, {{ talk.venue | escape }}, {{ talk.date | date: "%B %Y" }}</li>
{% endfor %}
</ul>

## Academic Service

<ul>
  <li><strong>Workshop Program Chair</strong><br>
    CVPR International Workshop on Vision Intelligence for Real-world Challenges (AI4RWC), 2026</li>
{% for review in site.data.reviewing %}
  <li><strong>Conference Reviewer &middot; {{ review.year }}</strong><br>
    {{ review.conferences | join: ", " }}</li>
{% endfor %}
</ul>

## Selected Publications

{% assign cv_publications = site.publications | where_exp: "paper", "paper.show_on_cv != false" | sort: "order" | reverse %}
<ul>
{% for post in cv_publications %}
  <li>{% include highlight-author-name.html authors=post.authors compact=true sentence=true %} "<a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>." {{ post.venue }}, {{ post.date | date: "%Y" }}.{% include publication-highlight.html highlight=post.highlight %}</li>
{% endfor %}
</ul>

## Patents

* A method for calibrating the longitude and latitude of aerial image pixels. Patent No. CN115457124A.
* A Remote Ischemic Preconditioning Training System and Method. Patent No. CN107512239A. Co-inventor.
* A Passenger Seat Belt Status Monitoring System. Patent No. CN108461158A.

## Projects

* **Automatic Pine Wood Nematode Monitoring**, 2022–2023<br>
  I contributed to a project with the Forestry Department of Wuyi County, China, that used UAVs, spectral remote sensing, and neural networks to monitor pine wood nematodes. The project secured RMB 3 million in investment.
