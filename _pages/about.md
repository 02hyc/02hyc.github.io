---
permalink: /
layout: home
author_profile: false
excerpt: "Yanchen Huang is a computer science Ph.D. student at Westlake University and Zhejiang University, currently interning at Baidu."
intro: "I’m pursuing a Ph.D. in computer science at Westlake University and Zhejiang University and currently interning at Baidu. I study spiking transformers and write about how to evaluate research ideas proposed by language models."
redirect_from:
  - /about/
  - /about.html
---

<section id="experience" class="home-section">
  <h2>Experience</h2>
  {% include academic.html %}
</section>

<section id="publications" class="home-section">
  <h2>Publications</h2>

{% include publications.html
  title="Enhancing spiking transformers with temporal feedback coding and global-local dynamic neurons"
  authors="Zeqi Zheng, Zizheng Zhu, Yingchao Yu, Changze Lv, <strong>Yanchen Huang</strong>, Junfeng Tang, Zhaofei Yu, Luziwei Leng, Yaochu Jin"
  paper_url="https://doi.org/10.1016/j.neunet.2026.109338"
  conference="Neural Networks, 2026"
%}

{% include publications.html
  image_path="/images/SpiLiFormer.png"
  title="SpiLiFormer: Enhancing Spiking Transformers with Lateral Inhibition"
  authors="Zeqi Zheng*, <strong>Yanchen Huang*</strong>, Yingchao Yu, Zizheng Zhu, Junfeng Tang, Zhaofei Yu, Yaochu Jin"
  paper_url="https://arxiv.org/pdf/2503.15986"
  code_url="https://github.com/KirinZheng/SpiLiFormer"
  conference="ICCV 2025"
  presentation_type="Poster"
  description="* Equal contribution. We use lateral inhibition to help spiking transformers focus on relevant tokens."
%}
</section>

<section id="writing" class="home-section" aria-labelledby="writing-heading">
  <h2 id="writing-heading">Writing</h2>
  <article class="publication writing-publication">
    <a class="publication-image" href="https://02hyc.github.io/Blog/posts/ideaeval/" aria-label="Read IdeaEval: Impact-Oriented Evaluation of Scientific Hypothesis Generation">
      <img src="{{ '/images/ideaeval-overview.svg' | relative_url }}" alt="IdeaEval research network showing shared prior literature, human and AI proposals, and pairwise evaluation." width="900" height="362" loading="lazy">
    </a>
    <div class="publication-details">
      <h3 class="publication-title"><a href="https://02hyc.github.io/Blog/posts/ideaeval/">IdeaEval: Impact-Oriented Evaluation of Scientific Hypothesis Generation</a></h3>
      <p class="publication-description">Lessons from evaluating AI-generated research ideas: scientific impact, citation-based calibration, and the limits of LLM judges.</p>
    </div>
  </article>
</section>

<section id="education" class="home-section">
  <h2>Education</h2>
  {% include education.html %}
</section>
