---
layout: note
title: LangChain & LangGraph Study
description: Hands-on study of building LLM applications with LangChain and LangGraph, from prompt chains and RAG to multi-agent workflows.
permalink: /notes/langchain/
format: Hands-on study
timeline: February – August 2025
noindex: true
sitemap: false
links:
  - label: Study Materials (KOR)
    url: https://wikidocs.net/book/14314
    icon: link
  - label: Project Code
    url: https://github.com/leejungp2/langchain-dart-prj
    icon: github
  - label: Project Demo (KOR)
    url: https://youtu.be/1YPSAPS8o2U
    icon: video
---

## Overview

I worked through TeddyNote's *LangChain Note*, an open online guide to LangChain
and LangGraph, by re-implementing its notebooks. Along the way I built a
multi-page Streamlit app and finished with LangChain-DART, an assistant for
asking questions about Korean corporate disclosures.

## Coverage

| Part | Topics | When |
|---|---|---|
| LangChain Basics | Chains, prompt templates, output parsers, model configuration | Feb 2025 |
| Retrieval-Augmented Generation | Web-loader RAG pipeline, advanced RAG techniques | Mar 2025 |
| Streamlit LLM Apps | Chat app template, RAG with evaluation, PDF and local (Ollama) RAG, multimodal input, multi-turn chat, CSV analysis agents, ReAct agent | Mar – May 2025 |
| LangGraph Core Features | Graph building, chatbots, agents with memory, streaming, human-in-the-loop, state customization, tool nodes, branching | Jul – Aug 2025 |
| LangGraph RAG Structures | Naive RAG, groundedness checks, web search, query rewriting, agentic RAG, adaptive RAG | Jul – Aug 2025 |
| LangGraph Use Cases | Agent simulation, prompt generation, CRAG, Self-RAG, plan-and-execute, multi-agent collaboration and supervisors, hierarchical agent teams, SQL agent, research assistant | Jul 2025 |

## Project: LangChain-DART

A Streamlit assistant built on Korea's DART electronic disclosure system. Users
look up or upload a company's disclosures and ask questions in natural language
to find financial and market information quickly. It combines the DART API,
LangChain prompts and tools, and a Streamlit interface.
