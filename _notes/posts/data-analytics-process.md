---
title: How does data analysis work, step by step?
summary: "Analysis is a loop with six steps: ask a clear question, collect data, clean it, explore it, analyse it, then share the answer so someone can act. Most of the effort goes into the steps before the analysis."
date: 2026-12-20
order: 2
topic: data-science
takeaways:
  - "The six steps: ask, collect, clean, explore, analyse, share. Acting on the answer usually raises the next question."
  - A vague question produces a vague answer. "Why did weekend sales drop in March?" beats "look at our sales".
  - Cleaning is not a chore before the real work. It is where you learn what the data actually measures.
  - Analysis answers four kinds of question. What happened, why it happened, what will happen, and what we should do.
sources:
  - title: Google Data Analytics Professional Certificate (the ask, prepare, process, analyse, share, act framework)
    url: https://www.coursera.org/professional-certificates/google-data-analytics
  - title: CRISP-DM, the cross-industry standard process for data mining (Wikipedia overview)
    url: https://en.wikipedia.org/wiki/Cross-industry_standard_process_for_data_mining
zh:
  title: 数据分析到底是怎么做的？
  summary: 数据分析是一个循环：提出清晰的问题、收集数据、清洗、探索、分析，最后把答案讲清楚让人行动。大部分功夫花在分析之前。
  takeaways:
    - 六个步骤：提问、收集、清洗、探索、分析、分享。行动之后，往往又会产生新的问题。
    - 模糊的问题只能得到模糊的答案。问题越具体，答案越有用。
    - 清洗数据不是杂活，而是弄清数据到底在衡量什么的过程。
    - 分析回答四类问题：发生了什么、为什么、将会怎样、应该怎么做。
---

A café owner notices that March sales were lower than February. They open the spreadsheet, make a chart and see the line going down. Now what?

A chart is not an answer. Getting from "sales went down" to "here is what to do" follows a sequence that analysts use again and again.

## The six steps

1. **Ask.** Turn a worry into a question that a decision depends on. "Why did March sales drop, and should we change anything for April?"
2. **Collect.** Find the data that could answer it: the till records, the opening hours, the menu changes, the weather, the calendar.
3. **Clean.** Fix what is broken. Remove duplicate transactions, spot days the shop was closed, make sure "Iced Latte" and "iced latte" count as one item.
4. **Explore.** Look before you conclude. Break sales down by day, by item and by hour, and look for the part that changed.
5. **Analyse.** Test the explanations you found. Compare like with like, check whether a difference is bigger than normal week-to-week noise, and build a model if you need a prediction.
6. **Share.** Explain the answer so the owner can act on it: one clear finding, the evidence, and a recommendation.

Acting on the answer is the point of all this, and it usually raises the next question. That is why the process is drawn as a loop, not a line.

> [!NOTE] Same journey, different names
> Google's analytics course calls the steps *ask, prepare, process, analyse, share, act*. The industry standard CRISP-DM calls them *business understanding, data understanding, data preparation, modelling, evaluation, deployment*. They describe the same journey.

## A worked example

Exploring the café's March data shows that orders fell 15%, but not evenly:

| | February | March | Change |
|---|---|---|---|
| Weekday mornings | 410 orders | 405 orders | about the same |
| Weekend afternoons | 380 orders | 265 orders | down 30% |
| **Total** | **790 orders** | **670 orders** | **down 15%** |

So the drop is concentrated in weekend afternoons. The calendar then shows that in March, a road near the café was closed on weekends for construction. The question has moved from "why are sales down?" to "how do weekend customers reach us during the closure?" That is something the owner can act on.

Notice that the answer came from **exploring and asking why**, not from a complicated model.

## Four kinds of question

Analysts often group questions by how far they reach:

- **Descriptive**: what happened? *Orders fell 15% in March.*
- **Diagnostic**: why did it happen? *Weekend afternoon visits fell during the road closure.*
- **Predictive**: what is likely to happen? *April will be similar until the road reopens.*
- **Prescriptive**: what should we do? *Run a weekend delivery offer until then.*

Each step is harder than the one before and needs more care with the evidence.

## Where it goes wrong

- **Skipping the question.** "Let's see what the data says" tends to produce many charts and no decision.
- **Trusting raw data.** A single duplicated import can double a month's sales. Cleaning catches it.
- **Confusing correlation with cause.** The road closure is a strong explanation, but it should be checked, for example against another branch with no closure.
- **Ending at the chart.** If nobody changes anything, the analysis did not finish.

## Questions to explore next

- How do you tell whether a 15% drop is meaningful, and not just a normal bad month?
- When is a simple breakdown enough, and when do you actually need machine learning?
