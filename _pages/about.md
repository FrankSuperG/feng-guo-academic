---
layout: about
title: About
seo_title: Feng Guo | Battery Modelling & State Estimation | VITO & UHasselt
description: "Feng Guo is an FWO Senior Postdoctoral Fellow at VITO and Hasselt University working on electrochemical battery models, state estimation and fault diagnosis."
last_modified_at: 2026-12-29
permalink: /
subtitle: FWO Senior Postdoctoral Fellow · Joint Postdoc at VITO & UHasselt (Belgium)
footer_fixed: false

hero:
  role: FWO Senior Postdoctoral Fellow
  membership: IEEE Senior Member
  title: Feng Guo
  headline: Physics-Informed Battery Intelligence
  lead: I develop electrochemical models that help battery management systems estimate charge, detect sensor faults and track how lithium-ion cells age.
  affiliations: VITO & Hasselt University (UHasselt), Belgium<br>Visiting Researcher · WMG, University of Warwick
  metrics:
    - key: published_accepted
      label: published & accepted papers
    - key: citations
      label: Google Scholar citations
    - key: h_index
      label: h-index
    - key: preprints
      label: preprints
  actions:
    - label: Publications
      url: /publications/
      icon: fa-solid fa-book-open
    - label: CV
      url: /cv/
      icon: fa-solid fa-file-lines
    - label: Open Source
      url: /repositories/
      icon: fa-brands fa-github
  links:
    - label: Google Scholar
      url: https://scholar.google.com/citations?user=z2SHUxkAAAAJ&hl=en
      icon: ai ai-google-scholar-square ai-1x
    - label: ORCID
      url: https://orcid.org/0000-0002-5141-8672
      icon: ai ai-orcid-square ai-1x
    - label: VITO
      url: https://vito.be/en/about-vito/employees/feng-guo
      icon: fa-solid fa-building
    - label: UHasselt
      url: https://www.uhasselt.be/en/who-is-who/feng-guo
      icon: fa-solid fa-graduation-cap
    - label: GitHub
      url: https://github.com/FrankSuperG
      icon: fa-brands fa-github
    - label: ResearchGate
      url: https://www.researchgate.net/profile/Feng-Guo-20
      icon: fa-brands fa-researchgate
    - label: LinkedIn
      url: https://www.linkedin.com/in/feng-guo-a3187a259/
      icon: fa-brands fa-linkedin

research_interests:
  - id: research-modelling
    step: MODEL
    icon: fa-wave-square
    title: Control-oriented electrochemical battery modelling
    description: I simplify electrochemical models for real-time control while retaining the effects of temperature and lithium transport.
    paper: guo2026_cpc
    paper_label: CPG-SPMT model
  - id: research-estimation
    step: ESTIMATE
    icon: fa-crosshairs
    title: Battery state estimation and parameter identification
    description: I use operating data to identify model parameters and Kalman filters to estimate state of charge (SOC) as conditions change.
    paper: guo2026_apen_bolt
    paper_label: BOLT parameter estimation
  - id: research-safety
    step: PROTECT
    icon: fa-shield-halved
    title: Battery safety, fault diagnosis, and fault-tolerant control
    description: I study how to distinguish sensor faults from changes inside the cell and how ageing affects safe operation.
    paper: guo2026_ensm_voltage_sensors
    paper_label: Voltage sensor faults
  - id: research-learning
    step: LEARN
    icon: fa-brain
    title: Physics-guided AI for battery management systems
    description: I combine Kalman filtering with machine learning to correct errors that an electrochemical model alone cannot explain.
    paper: guo2026_pgkl
    paper_label: Residual Kalman learning

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p><strong>Email:</strong> <a href="mailto:feng.guo@vito.be">feng.guo@vito.be</a></p>

selected_papers: false
social: false

announcements:
  enabled: false

latest_posts:
  enabled: false
---

<section class="home-section home-section--research" aria-labelledby="research-interests">
  <h2 id="research-interests">Research Interests</h2>
  <p class="research-intro">In a lithium iron phosphate (LFP) cell, voltage can stay nearly constant as the battery discharges. How much charge is left, and can we still tell if a voltage sensor fails?</p>
  {% include research-framework.liquid %}
  <div class="research-grid">
    {% for interest in page.research_interests %}
      <article id="{{ interest.id }}">
        <div class="research-meta">
          <i class="fa-solid {{ interest.icon }} research-icon" aria-hidden="true"></i>
          <span class="research-index">0{{ forloop.index }} · {{ interest.step }}</span>
        </div>
        <h3>{{ interest.title }}</h3>
        <p>{{ interest.description }}</p>
        <a class="research-paper" href="{{ '/publications/' | relative_url }}#{{ interest.paper }}">{{ interest.paper_label }} <span aria-hidden="true">&rarr;</span></a>
      </article>
    {% endfor %}
  </div>
</section>

<section class="home-section home-open-research" aria-labelledby="home-open-title">
  <div class="home-section-heading">
    <div>
      <p class="home-kicker">Open Research</p>
      <h2 id="home-open-title">Open-source Software & Datasets</h2>
    </div>
    <a class="home-inline-link" href="{{ '/repositories/' | relative_url }}">All resources <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
  </div>
  <div class="home-resource-grid">
    <article class="home-resource">
      {% include figure.liquid path="assets/img/cpg-spmt-logo.png" width="280" height="160" sizes="(max-width: 900px) 420px, 250px" alt="CPG-SPMT logo" loading="lazy" %}
      <span class="home-resource-type">Open-source model</span>
      <h3>CPG-SPMT</h3>
      <p>Control-oriented, parameter-grouped electrochemical modelling with thermal effects.</p>
      <div class="home-resource-links">
        <a class="home-resource-destination" href="{{ site.data.open_resources.cpg_spmt.github }}" target="_blank" rel="noopener noreferrer" aria-label="CPG-SPMT on GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
        <a class="home-resource-destination" href="https://doi.org/{{ site.data.open_resources.cpg_spmt.doi }}" target="_blank" rel="noopener noreferrer" aria-label="CPG-SPMT on Zenodo, DOI {{ site.data.open_resources.cpg_spmt.doi }}"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> Zenodo DOI</a>
      </div>
    </article>
    <article class="home-resource">
      {% include figure.liquid path="assets/img/battery-model-atlas-logo.png" width="280" height="160" sizes="(max-width: 900px) 420px, 250px" alt="Electrochemical Battery Model Atlas logo" loading="lazy" %}
      <span class="home-resource-type">Reproducibility guide</span>
      <h3>Battery Model Atlas</h3>
      <p>A curated guide to public electrochemical battery models and reproducible workflows.</p>
      <div class="home-resource-links">
        <a class="home-resource-destination" href="{{ site.data.open_resources.model_atlas.github }}" target="_blank" rel="noopener noreferrer" aria-label="Electrochemical Battery Model Atlas on GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
        <a class="home-resource-destination" href="https://doi.org/{{ site.data.open_resources.model_atlas.doi }}" target="_blank" rel="noopener noreferrer" aria-label="Electrochemical Battery Model Atlas on Zenodo, DOI {{ site.data.open_resources.model_atlas.doi }}"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> Zenodo DOI</a>
      </div>
    </article>
    <article class="home-resource">
      {% include figure.liquid path="assets/img/ebatp-logo.png" width="280" height="160" sizes="(max-width: 700px) 90vw, 350px" alt="E-BatP logo" loading="lazy" %}
      <span class="home-resource-type">Open parameter library · FWO {{ site.data.open_resources.fwo_grant }}</span>
      <h3>E-BatP</h3>
      <p>Find electrode OCP curves, diffusion and kinetic parameters for DFN/P2D, SPM and SPMe models.</p>
      <div class="home-resource-links">
        <a class="home-resource-destination" href="{{ site.data.open_resources.ebatp.github }}" target="_blank" rel="noopener noreferrer" aria-label="E-BatP on GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
        <a class="home-resource-destination" href="https://doi.org/{{ site.data.open_resources.ebatp.doi }}" target="_blank" rel="noopener noreferrer" aria-label="E-BatP on Zenodo, DOI {{ site.data.open_resources.ebatp.doi }}"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> Zenodo DOI</a>
      </div>
    </article>
    <article class="home-resource">
      {% include figure.liquid path="assets/img/batfa-logo.png" width="280" height="160" sizes="(max-width: 700px) 90vw, 350px" alt="Battery Failure Atlas logo" loading="lazy" %}
      <span class="home-resource-type">Failure data and diagnostics · FWO {{ site.data.open_resources.fwo_grant }}</span>
      <h3>Battery Failure Atlas</h3>
      <p>Explore BMS and CAN logs and check which battery faults were confirmed by inspection or repair.</p>
      <div class="home-resource-links">
        <a class="home-resource-destination" href="{{ site.data.open_resources.batfa.github }}" target="_blank" rel="noopener noreferrer" aria-label="Battery Failure Atlas on GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
        <a class="home-resource-destination" href="https://doi.org/{{ site.data.open_resources.batfa.doi }}" target="_blank" rel="noopener noreferrer" aria-label="Battery Failure Atlas on Zenodo, DOI {{ site.data.open_resources.batfa.doi }}"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> Zenodo DOI</a>
      </div>
    </article>
    <a class="home-resource" href="https://zenodo.org/records/21853137" target="_blank" rel="noopener noreferrer">
      {% include figure.liquid path="assets/img/robobatt-dataset.jpg" class="home-resource-image--square" width="160" height="160" sizes="160px" alt="RoboBATT dataset logo" loading="lazy" %}
      <span class="home-resource-type">Open dataset</span>
      <h3>RoboBATT</h3>
      <p>Real-world robot battery and actuator telemetry for battery systems research.</p>
      <span class="home-resource-destination"><i class="fa-solid fa-database" aria-hidden="true"></i> Zenodo <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
    </a>
  </div>
</section>

<section class="home-section home-section--collab">
  <div class="home-collab-copy">
    <p class="home-kicker">Connect</p>
    <h2>Collaboration</h2>
    <p>
      I welcome collaboration on electrochemical model reduction, battery state estimation, physics-informed machine learning, fault-tolerant control, and open-source tools for battery research.
    </p>
  </div>
  <a class="text-link-strong" href="mailto:feng.guo@vito.be"><i class="fa-regular fa-envelope" aria-hidden="true"></i> feng.guo@vito.be <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
</section>
