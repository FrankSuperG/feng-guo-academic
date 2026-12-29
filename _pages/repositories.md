---
layout: page
permalink: /repositories/
title: Repositories
academic_style: true
section_key: repositories
page_intro: Models, parameters, failure cases and robot telemetry for reproducible battery research.
footer_fixed: false
seo_title: Feng Guo | Open-Source Battery Models & Datasets
description: "Explore Feng Guo’s open battery research tools: CPG-SPMT, the Electrochemical Battery Model Atlas, E-BatP, Battery Failure Atlas and RoboBATT."
last_modified_at: 2026-12-29
nav: true
nav_order: 4
---

<div class="repo-showcase">
  <article class="repo-card" id="cpg-spmt" itemscope itemtype="https://schema.org/SoftwareSourceCode">
    {% include figure.liquid path="assets/img/cpg-spmt-logo.png" width="240" height="180" sizes="(max-width: 700px) 280px, 240px" alt="CPG-SPMT logo" loading="lazy" %}
    <div>
      <p class="repo-eyebrow">Control-oriented model implementation</p>
      <h2 itemprop="name">CPG-SPMT</h2>
      <p itemprop="description">
        A control-oriented parameter-grouped single particle model with thermal effects for efficient lithium-ion battery simulation, state estimation, and BMS control workflows.
      </p>
      <ul>
        <li>Parabolic approximation for efficient SPM state-space implementation</li>
        <li>14 grouped parameters, including temperature-dependent activation-energy terms</li>
        <li>Calibrated with BOLT on 24 conditions across 8 temperatures and 3 drive cycles</li>
      </ul>
      <div class="repo-actions">
        <a itemprop="codeRepository" href="{{ site.data.open_resources.cpg_spmt.github }}" class="repo-link" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <span>View repository</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="https://doi.org/{{ site.data.open_resources.cpg_spmt.doi }}" class="repo-link repo-link--secondary" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <span>Zenodo DOI {{ site.data.open_resources.cpg_spmt.doi }}</span>
        </a>
        <a class="repo-link repo-link--secondary" href="{{ '/publications/' | relative_url }}#guo2026_cpc">CPG-SPMT paper</a>
      </div>
    </div>
  </article>

  <article class="repo-card" id="model-atlas">
    {% include figure.liquid path="assets/img/battery-model-atlas-logo.png" width="240" height="180" sizes="(max-width: 700px) 280px, 240px" alt="Electrochemical Battery Model Atlas logo" loading="lazy" %}
    <div>
      <p class="repo-eyebrow">Reproducibility atlas</p>
      <h2>Electrochemical Battery Model Atlas</h2>
      <p>
        A curated, reproducibility-focused guide to public electrochemical battery model repositories and workflows, covering DFN/P2D, SPM, SPMe, thermal coupling, and degradation models.
      </p>
      <ul>
        <li>Indexes 21 public battery modelling projects</li>
        <li>Documents at least one reproduced core example for 18 projects, with commands and results</li>
        <li>Includes model pages, numerical-method notes, reproduction dashboards, and a staged reading roadmap</li>
      </ul>
      <div class="repo-actions">
        <a href="{{ site.data.open_resources.model_atlas.github }}" class="repo-link" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <span>View repository</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="https://doi.org/{{ site.data.open_resources.model_atlas.doi }}" class="repo-link repo-link--secondary" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <span>Zenodo DOI {{ site.data.open_resources.model_atlas.doi }}</span>
        </a>
      </div>
    </div>
  </article>

  <article class="repo-card" id="e-batp">
    {% include figure.liquid path="assets/img/ebatp-logo.png" width="240" height="180" sizes="(max-width: 700px) 280px, 240px" alt="E-BatP: Electrochemical Battery Parameters logo" loading="lazy" %}
    <div>
      <p class="repo-eyebrow">Open electrochemical parameter library</p>
      <h2>E-BatP — Electrochemical Battery Parameters</h2>
      <p>A Python library and searchable catalog of lithium-ion battery parameters for DFN/P2D, SPM and SPMe models.</p>
      <ul>
        <li>19 cell or study packages and 90 electrode open-circuit potential records across 13 material labels</li>
        <li>1,041 other parameter records, including diffusion, kinetics, geometry and thermal properties</li>
        <li>Cell-matching notes, source licenses and links to supporting full-cell experiments</li>
      </ul>
      <p>Research Foundation – Flanders (FWO) · Grant <strong>{{ site.data.open_resources.fwo_grant }}</strong></p>
      <div class="repo-actions">
        <a href="{{ site.data.open_resources.ebatp.github }}" class="repo-link" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <span>View repository</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="https://doi.org/{{ site.data.open_resources.ebatp.doi }}" class="repo-link repo-link--secondary" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <span>Zenodo DOI {{ site.data.open_resources.ebatp.doi }}</span>
        </a>
      </div>
    </div>
  </article>

  <article class="repo-card" id="battery-failure-atlas">
    {% include figure.liquid path="assets/img/batfa-logo.png" width="240" height="180" sizes="(max-width: 700px) 280px, 240px" alt="Battery Failure Atlas (BatFA) logo" loading="lazy" %}
    <div>
      <p class="repo-eyebrow">Battery failure data and diagnostics</p>
      <h2>Battery Failure Atlas (BatFA)</h2>
      <p>A searchable catalog of battery system faults that connects field reports and laboratory tests with diagnostic evidence.</p>
      <ul>
        <li>106 findings from 70 sources, covering cells, connections, sensors, actuators and charging systems</li>
        <li>Eight downloadable BMS and CAN recordings indexed by timing, plus five gateway and controller logs</li>
        <li>Separate filters for recording windows and repair evidence, with CSV tables, SQLite and offline search</li>
      </ul>
      <p>Research Foundation – Flanders (FWO) · Grant <strong>{{ site.data.open_resources.fwo_grant }}</strong></p>
      <div class="repo-actions">
        <a href="{{ site.data.open_resources.batfa.github }}" class="repo-link" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <span>View repository</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="https://doi.org/{{ site.data.open_resources.batfa.doi }}" class="repo-link repo-link--secondary" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <span>Zenodo DOI {{ site.data.open_resources.batfa.doi }}</span>
        </a>
      </div>
    </div>
  </article>

  <article class="repo-card repo-card--featured" id="robobatt" itemscope itemtype="https://schema.org/Dataset">
    {% include figure.liquid path="assets/img/robobatt-dataset.jpg" class="repo-dataset-icon" width="180" height="180" sizes="180px" alt="RoboBATT robot battery and actuator telemetry dataset icon" loading="lazy" %}
    <div>
      <p class="repo-eyebrow">Open robot battery dataset · Zenodo</p>
      <h2 itemprop="name">RoboBATT: Multirate Robot Battery and Actuator Telemetry Traces</h2>
      <p itemprop="description">
        Two approximately 4.3-hour scripted operating records from an AGIBOT G2 Pro mobile dual-arm robot, linking multirate actuator telemetry with pack-level measurements from two parallel 48 V, 17 Ah lithium iron phosphate batteries.
      </p>
      <p class="repo-byline">
        <span itemprop="creator" itemscope itemtype="https://schema.org/Person"><span itemprop="name">Feng Guo</span></span> and <span itemprop="creator" itemscope itemtype="https://schema.org/Person"><span itemprop="name">Hongxing Liu</span></span> · Version 1.0.0 · Published 8 August 2026 · CC BY 4.0
      </p>
      <ul>
        <li>Native-cadence 22-channel joint-drive messages and pack-level BMS reports</li>
        <li>Aligned 10 Hz tables covering current, voltage, SOC, SOH, temperature, joint, and chassis states</li>
        <li>Reproducible catalogues of 5,920 counter-phase arm cycles and 127 telemetry-derived macrocycles</li>
        <li>Includes field dictionaries, validation records, analysis code, checksums, and battery duty-cycle profiles</li>
      </ul>
      <meta itemprop="version" content="1.0.0" />
      <meta itemprop="datePublished" content="2026-08-08" />
      <div class="repo-actions">
        <a href="https://zenodo.org/records/21853137" class="repo-link" target="_blank" rel="noopener noreferrer" itemprop="url">
          <i class="fa-solid fa-database"></i>
          <span>View dataset</span>
        </a>
        <a href="https://doi.org/10.5281/zenodo.21853137" class="repo-link repo-link--secondary" target="_blank" rel="noopener noreferrer" itemprop="sameAs">
          <i class="fa-solid fa-fingerprint"></i>
          <span>DOI 10.5281/zenodo.21853137</span>
        </a>
        <a itemprop="license" href="https://creativecommons.org/licenses/by/4.0/" class="repo-link repo-link--secondary" target="_blank" rel="license noopener noreferrer">
          <i class="fa-solid fa-scale-balanced"></i>
          <span>CC BY 4.0</span>
        </a>
      </div>
    </div>
  </article>
</div>
