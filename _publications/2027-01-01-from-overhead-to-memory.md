---
title: "From Overhead to Memory: Consolidating Visual Evidence into Timestamps for Temporal-Aware Token Compression in Streaming Video LLMs"
collection: publications
research_area: "VLM"
permalink: /publication/from-overhead-to-memory/
order: 6.75
project_name: "TEC"
excerpt: "We use timestamps to remember visual details that would otherwise disappear when a streaming video model discards tokens."
date: 2027-01-01
venue: "Under review"
authors: "Jiaqi Li, Guangming Wang, Shuntian Zheng, Xiaoman Lu, Hoang Hai Pham, Shuyan Zhang, Yue Wen, Yixian Shen, Yongbo Chen, Sai Gu, Hesheng Wang, Yu Guan"
google_scholar_citation_id: "ru2ps-0AAAAJ:maZDTaKrznsC"
paperurl: "https://arxiv.org/pdf/2611.41777"
projecturl: "https://jiaqili404.github.io/TEC/"
codeurl: "https://github.com/JiaqiLi404/TEC"
citation: 'Li, J., Wang, G., Zheng, S., et al. (2026). &quot;From Overhead to Memory: Consolidating Visual Evidence into Timestamps for Temporal-Aware Token Compression in Streaming Video LLMs.&quot; <i>arXiv:2611.41777</i>.'
---

Streaming video models need to remember both what happened and when. Dropping visual tokens saves memory but can erase details needed to answer a question later.

CoverFold keeps tokens that capture changes and folds similar observations into them. Timestamp Evidence Consolidation (TEC) stores additional visual details in the timestamp tokens the model already uses. Neither step requires retraining. On ten-minute streams, the combined approach processes frames 4.6 times as fast as the unpruned model.
