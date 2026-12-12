---
layout: page
permalink: /publications/
title: Publications
academic_style: true
section_key: publications
page_intro: Papers, preprints and talks on battery modelling, state estimation and control.
footer_fixed: false
seo_title: Feng Guo Publications | Battery Models, Estimation & Safety
description: "Browse Feng Guo’s papers, preprints and talks on lithium-ion battery modelling, state estimation and safety, with DOI, arXiv and SSRN links."
last_modified_at: 2026-12-12
nav: true
nav_order: 2
---

{% include research-metrics.liquid %}

{% include bib_search.liquid %}

<section class="pub-section" id="works" aria-label="Papers, preprints and talks">
  <div class="publications">
    {% bibliography --query @* --group_by year %}
  </div>
</section>
