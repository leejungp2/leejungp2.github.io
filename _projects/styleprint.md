---
title: StylePrint
description: AI interface that turns UI reference images into reviewable React/Tailwind designs.
group: research
order: 2
# TODO(Jung): confirm role and timeline.
role: Designer & Developer
timeline: 2026
context: Frontend course final project
tools: [React, Tailwind CSS]
thumbnail: /assets/img/projects/style-print.webp
thumbnail_animation: /assets/img/projects/styleprint-motion.webp
links:
  - label: Repo
    url: https://github.com/leejungp2/style-print
    icon: github
  - label: Video
    url: /assets/video/styleprint-film.mp4
    icon: video
---

## Overview

StylePrint helps users upload UI reference images, extract visual style facets,
and generate new React/Tailwind UI code from the selected references.

## What I Did

- Built an interface for combining design signals from multiple UI reference images.
- Structured extracted design intent into facets such as color, typography, layout, spacing, and component style.
- Used an IntentSpec layer to keep provenance, conflicts, repairs, and coherence checks visible.
- Focused on making AI-generated UI easier to inspect, judge, and iterate on.
