---
permalink: /
title: ""
excerpt: "Jiaqi Li studies how 3D geometry helps robots grasp unfamiliar objects and how motion cues help vision-language models locate actions in video."
author_profile: false
# Static fallback for the live Scholar counts (2026-12-28).
paper_count: 16
first_author_count: 5
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}
<script src="{{ '/assets/js/home-motion.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script src="{{ '/assets/js/grasp-study.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script src="{{ '/assets/js/research-focus.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>

<section class="home-hero" aria-labelledby="research-statement">
  <canvas class="grasp-study" width="480" height="430" aria-hidden="true"></canvas>
  <div class="home-hero__text">
    <h1 class="home-hero__title" id="research-statement">
      <span>Generalized, Trustworthy, and Efficient</span>
      <span class="home-hero__emphasis"><span class="home-hero__ink">Multimodal Models</span></span>
    </h1>
    <p class="home-hero__lead">
      <span>I use 3D geometry to transfer robot grasps to new objects and motion cues to locate actions with fewer video tokens.</span>
    </p>
    <div class="home-hero__actions">
      <a class="home-hero__work focus-card__work" href="#selected-publications">Selected work <span aria-hidden="true">&darr;</span></a>
      <div class="evidence-nav" role="group" aria-label="Show research demo">
        {% for direction in site.data.research %}
          <button type="button" data-topic="{{ direction.topic }}" aria-pressed="{{ forloop.first }}" aria-controls="focus-stage" title="{{ direction.title | escape }}">
            <span class="evidence-glyph evidence-glyph--{{ direction.topic }}" aria-hidden="true"></span>
            {{ direction.topic | capitalize }}<span class="sr-only"> demo</span>
          </button>
        {% endfor %}
      </div>
    </div>
  </div>
  <div class="home-hero__profile">
    <img class="home-hero__portrait" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="Portrait of Jiaqi Li" width="160" height="160" />
    <p class="home-hero__identity">{{ site.author.name }}</p>
    <p class="home-hero__affiliation">Computer Science PhD&nbsp;candidate<span aria-hidden="true"> · </span><span>University of Warwick</span></p>
    <nav class="home-hero__contacts" aria-label="Profile links">
      <a href="{{ site.author.cv | relative_url }}?v={{ site.time | date: '%s' }}" aria-label="CV (PDF)"><i class="fas fa-file-pdf" aria-hidden="true"></i><span>CV<span class="contact-detail"> (PDF)</span></span></a>
      <a href="{{ site.author.googlescholar }}" aria-label="Google Scholar"><i class="fab fa-google-scholar" aria-hidden="true"></i><span><span class="contact-detail">Google </span>Scholar</span></a>
      <a href="https://github.com/{{ site.author.github }}"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
      {% if site.author.email %}
      <a href="mailto:{{ site.author.email }}"><i class="fas fa-envelope" aria-hidden="true"></i>Email</a>
      {% endif %}
    </nav>
  </div>
</section>

{% assign featured_publications = site.publications | where: "show_on_homepage", true | sort: "order" | reverse | slice: 0, 5 %}
{% include focus-deck.html %}

<section class="home-card home-publications" id="selected-publications">
  <div class="section-heading">
    <h2>Selected Publications</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">&rarr;</span></a>
  </div>
  <div class="publication-list">
    {% for paper in featured_publications %}
      {% include publication-card.html paper=paper heading_level=3 homepage=true %}
    {% endfor %}
  </div>
</section>

<div class="home-grid home-overview">
  <section class="home-card">
    <h2>About</h2>
    <p>
      I am a PhD candidate in Computer Science at the <strong>University of Warwick</strong>, supervised by Prof. Yu Guan.
      I study how embodied AI can <strong>generalize to new tasks and environments</strong> so robots can reliably help people in everyday life.
    </p>
    <p>
      I have authored <strong><span data-paper-count>{{ page.paper_count }}</span> papers</strong>,
      <strong><span id="first_author_papers">{{ page.first_author_count }}</span> as first author</strong>.
      My work has been accepted at venues including ACL, ICLR, ECCV, and ICML.
    </p>
  </section>

  <section class="home-card glance-card">
    <h2>At a Glance</h2>
    <div class="glance-metrics">
      <div class="glance-metric">
        <span class="glance-num"><span id="total_cit">&mdash;</span></span>
        <span class="glance-label">Total Citations</span>
      </div>
      <div class="glance-metric">
        <span class="glance-num"><span id="total_papers" data-paper-count>{{ page.paper_count }}</span></span>
        <span class="glance-label">Total Papers</span>
      </div>
    </div>
    <div class="glance-block">
      <span class="glance-label">Research Exchange</span>
      <ul class="glance-list">
        <li><strong>Shanghai Jiao Tong University</strong><span>2027 (expected)</span></li>
      </ul>
    </div>
    <div class="glance-block">
      <span class="glance-label">Research Assistant</span>
      <ul class="glance-list">
        <li><strong>University of Warwick</strong><span>2024&ndash;25, 2026</span></li>
        <li><strong>HKUST</strong><span>2023&ndash;24</span></li>
      </ul>
    </div>
  </section>
</div>

<section class="home-card home-news">
  <h2>News</h2>
  {% assign latest_news = site.data.news | sort: "index" | reverse %}
  <div class="timeline">
    {% for item in latest_news limit: 3 %}
    <div class="timeline__item">
      {% assign date_parts = item.date | split: ' ' %}
      <span class="timeline__date">
        {% if date_parts.size == 2 %}
          <span>{{ date_parts[0] | escape }}</span>
          <span>{{ date_parts[1] | escape }}</span>
        {% else %}
          {{ item.date | escape }}
        {% endif %}
      </span>
      <div>
        <strong>{{ item.title }}</strong>
        <p>{{ item.content }}</p>
      </div>
    </div>
    {% endfor %}
  </div>
</section>
<div class="home-grid">
  <section class="home-card">
    <h2>Education</h2>
    <div class="detail-stack">
      <div class="detail-item">
        <strong>University of Warwick</strong>
        <span>PhD in Computer Science, 2024 &ndash; present</span>
      </div>
      <div class="detail-item">
        <strong>The University of Hong Kong</strong>
        <span>MSc in Computer Science, 2022 &ndash; 2023</span>
      </div>
      <div class="detail-item">
        <strong>Zhejiang University of Technology</strong>
        <span>BSc in Information and Computing Science, minor in Computer Science and Technology, 2018 &ndash; 2022</span>
      </div>
    </div>
  </section>

  <section class="home-card">
    <h2>Academic Service</h2>
    <div class="detail-stack">
      <div class="detail-item">
        <strong>Workshop Program Chair</strong>
        <span>CVPR International Workshop on Vision Intelligence for Real-world Challenges (AI4RWC), 2026</span>
      </div>
      {% for review in site.data.reviewing limit: 2 %}
        <div class="detail-item">
          <strong>Conference Reviewer &middot; {{ review.year }}</strong>
          <span>{{ review.conferences | join: ", " }}</span>
        </div>
      {% endfor %}
    </div>
  </section>
</div>

<section class="home-card">
  <h2>Patents</h2>
  <div class="detail-stack">
    <div class="detail-item">
      <strong><a href="https://patents.google.com/patent/CN115457124A">A method for calibrating the longitude and latitude of aerial image pixels</a></strong>
      <span>Patent No. CN115457124A</span>
    </div>
    <div class="detail-item">
      <strong><a href="https://patents.google.com/patent/CN107512239A">A Remote Ischemic Preconditioning Training System and Method</a></strong>
      <span>Patent No. CN107512239A, co-inventor</span>
    </div>
    <div class="detail-item">
      <strong><a href="https://patents.google.com/patent/CN108461158A">A Passenger Seat Belt Status Monitoring System</a></strong>
      <span>Patent No. CN108461158A</span>
    </div>
  </div>
</section>
