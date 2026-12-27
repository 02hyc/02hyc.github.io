---
permalink: /
layout: home
author_profile: false
excerpt: "Yanchen Huang is a research intern at ERNIE Research, a computer science Ph.D. student at Westlake University and Zhejiang University, and a student at Shanghai Innovation Institute. His research focuses on large language model evaluation."
redirect_from:
  - /about/
  - /about.html
---

<section id="journey" class="home-section">
  <h2 id="experience">Journey</h2>
  {% include academic.html %}
</section>

<section id="news" class="home-section">
  <h2>News</h2>
  {% include news.html %}
  <button type="button" class="news-more" aria-expanded="false" aria-controls="news-items" hidden>Show all news items</button>
</section>

<section id="publications" class="home-section">
  <h2>Publications</h2>
  {% include papers.html %}
</section>

<section id="writing" class="home-section" aria-labelledby="writing-heading">
  <h2 id="writing-heading">Blogs</h2>
  {% include writing.html %}
</section>

<section id="education" class="home-section">
  <h2>Education</h2>
  {% include education.html %}
</section>
