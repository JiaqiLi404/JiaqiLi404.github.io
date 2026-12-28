---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
archive_class: cv-archive
redirect_from:
  - /resume
---

{% include research-topics.html %}

<a class="cv-download" href="{{ site.author.cv | relative_url }}?v={{ site.time | date: '%s' }}">Download CV (PDF) <span aria-hidden="true">&darr;</span></a>

## Education

* **University of Warwick**, Coventry, United Kingdom  
  PhD in Computer Science, 2024 - present  
  Supervisor: Yu Guan
* **The University of Hong Kong**, Hong Kong, China  
  MSc in Computer Science, 2022 - 2023
* **Zhejiang University of Technology**, Hangzhou, China  
  BSc in Information and Computing Science, 2018 - 2022  
  Minor: Computer Science and Technology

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

## Teaching & Talk

{% assign talks = site.teaching | sort: "date" | reverse %}
<ul>
{% for talk in talks %}
  <li><strong><a href="{{ talk.url | relative_url }}">{{ talk.title | escape }}</a></strong><br>
    {% include teaching-meta.html talk=talk %}</li>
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

## Projects & Funding

* **Autonomous Medical Robots Using Advanced Multimodal Foundation Models**, Dec 2026 – Jun 2027<br>
  Selected Researcher, Anthropic AI for Science Program (US$2,500 in Claude usage credits)
* **UAV-Based Pine Wood Nematode Monitoring**, Feb 2022 – Sep 2023<br>
  Internship with a research lab at Zhejiang University of Technology and the Forestry Department of Wuyi County, China. Project funding: RMB 3 million.
