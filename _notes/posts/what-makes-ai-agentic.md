---
title: What makes an AI system "agentic"?
summary: "An agentic AI system works in several steps instead of one: it plans, uses tools, checks its own work and tries again. How agentic it is depends on how much it decides for itself. Building one well means measuring where it fails."
date: 2026-12-21
order: 1
topic: agentic-ai
takeaways:
  - A plain AI request writes the answer in one go. An agentic system works in steps, like a person who outlines, researches, drafts and revises.
  - "Agentic is a scale, not a yes or no. It runs from steps fixed in code, to choosing among given tools, to deciding almost everything itself."
  - "Four common patterns: reflection (check and improve its own work), tool use, planning, and several agents working as a team."
  - Reflection works best with outside feedback, such as running the code or counting the words, not only the model's own opinion.
  - "To improve a system, collect its mistakes, count which step causes most of them, and fix that step first."
sources:
  - title: DeepLearning.AI, Agentic AI (course by Andrew Ng)
    url: https://www.deeplearning.ai/courses/agentic-ai
  - title: Madaan and others, Self-Refine, Iterative Refinement with Self-Feedback (2023)
    url: https://arxiv.org/abs/2303.17651
  - title: Wang and others, Executable Code Actions Elicit Better LLM Agents (2024)
    url: https://arxiv.org/abs/2402.01030
  - title: Du and others, Improving Factuality and Reasoning in Language Models through Multiagent Debate (2023)
    url: https://arxiv.org/abs/2305.14325
zh:
  title: 什么样的 AI 系统才算"智能体式"？
  summary: 智能体式 AI 不是一次给出答案，而是分步骤完成：先规划、用工具、检查自己的结果、再改进。它有多"智能体"，取决于它能自己决定多少。要做好，就要衡量它在哪里出错。
  takeaways:
    - 普通的 AI 请求一口气写完答案；智能体式系统分步骤做事，像人一样先列提纲、查资料、写初稿、再修改。
    - 智能体程度是一个光谱：从步骤全写死在代码里，到在给定工具中选择，再到几乎全部自己决定。
    - 四种常见模式：反思（检查并改进自己的结果）、使用工具、规划、多个智能体分工合作。
    - 反思最好借助外部反馈，比如真正运行代码、统计字数，而不只是让模型自己评价。
    - 想改进系统，先收集它的错误，数一数哪一步出错最多，优先修那一步。
---

Ask an AI to write an essay and it will start at the first word and keep going to the last, without stopping to look anything up or reread what it wrote. Imagine asking a person to write that way, never pressing backspace. The result would be passable at best.

A person does it differently. They make an outline, look up what they don't know, write a draft, read it back, and fix the weak parts. An **agentic** AI system works the same way: in several steps, with the model deciding some of them itself.

These are my notes from the Agentic AI course by Andrew Ng at DeepLearning.AI, rewritten in plain words.

## The idea, in plain words

An agentic workflow is a process where an AI app takes **several steps** to finish a task, instead of answering in one go. The steps can include searching the web, running a calculation, checking a draft, or handing part of the job to another AI.

Is a given system an "agent"? The course suggests a more useful question: **how much does it decide for itself?**

- **Less autonomous.** A person fixed every step in code: search, then read, then write. The AI only writes the text inside each step.
- **Semi-autonomous.** The AI makes some choices, such as which of the given tools to use, or which search results are worth reading.
- **Highly autonomous.** The AI decides most steps itself, and may even write new tools as it goes.

More freedom is not automatically better. It is harder to predict and to check.

## Four common patterns

**1. Reflection.** The AI reviews its own work and improves it, like a writer reading their draft. It works much better with **outside feedback**. Code can be run, and the error message shows what to fix. A word-count tool can show that a caption is too long. A web search can check whether a date is right.

**2. Tool use.** The model can't look things up or calculate reliably on its own, so it is given tools: web search, a calculator or code runner, email, a calendar, a database.

**3. Planning.** Faced with a request like "Do you have round sunglasses in stock under $100?", the AI first writes a plan: find round sunglasses, check which are in stock, keep those under $100. Then it carries out the plan step by step. Research in the course shows that letting the model **write and run code** as its plan often works better than a fixed menu of small tools.

**4. Several agents.** A big task can be split between specialists, like a marketing team: a researcher who looks up trends, a designer who makes the images, and a writer who turns it into copy. A "manager" agent can decide who does what.

> [!TIP] Where to start
> Reflection and tool use are the easiest patterns to get right. Planning and teams of agents are more powerful but harder to control, so add them when the simpler patterns are not enough.

## A worked example

A shop uses AI to answer "Where is my order?" emails in three steps:

1. The AI turns the email into a search of the orders database.
2. The database returns the order.
3. The AI writes a reply to the customer.

The replies are often wrong. Should the team switch models? Rewrite the reply instructions? The course's answer: **don't guess, count.** Take 50 emails where something went wrong, look at what happened at each step (this record is called a **trace**), and note which step broke.

In the course's version of this example, the counts look like this:

| Step | Share of bad emails with a problem here |
|---|---|
| AI writes the database search | 75% |
| Database returns the order | 4% |
| AI writes the reply | 30% |

The shares add up to more than 100% because one email can go wrong at more than one step.

The reply sounds like the problem, because that is what the customer sees. But three out of four failures start earlier, at the database search. That is where the effort should go first.

## How to build one

The course gives a working rhythm:

1. **Start rough.** Build a simple version end to end, quickly.
2. **Look at the outputs.** Read real results and notice what you wish were better.
3. **Count the errors** by step, as above.
4. **Build a small test** of about 20 examples for the problems you found, and rerun it after each change.

There are two kinds of test. Some can be checked by **code**: is the extracted date correct, is the caption under ten words? Others need judgement, such as whether a chart is clear. For those, a second AI can act as **judge**, and it grades more consistently with a checklist ("has a title", "axes are labelled") than with "rate this from 1 to 5".

## Where it goes wrong

- **Improving the wrong step.** Without counting errors, teams polish the part they can see, not the part that breaks.
- **Reflection without feedback.** Asking a model "is this good?" helps a little. Giving it real evidence, like an error message or a failed test, helps much more.
- **Building tests too early.** You can't know what to test until you have seen the system fail. Look first, then measure.
- **Forgetting time and cost.** Every extra step adds waiting time and fees. Timing each step shows which ones to speed up, run in parallel, or hand to a cheaper model.

## What I'm still unsure about

The course's examples are small and clean. I don't yet know how many examples a test needs before you can trust it, or how to judge the judge: if an AI grades the work, something still has to check that its grades are right.
