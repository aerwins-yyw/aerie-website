---
title: Workflow or agent? How AI systems are put together
summary: "An AI system is either a workflow, where the steps are fixed in code, or an agent, where the model decides its own next step. Start with the simplest version that works, and add steps or freedom only when they clearly help."
date: 2026-12-21
order: 1
topic: agentic-ai
takeaways:
  - "In a workflow, a person fixes the steps in code. In an agent, the model chooses its next step, uses a tool, looks at the result and repeats."
  - Start with one well-written request to the model. Add steps, or give it freedom, only when you can show that the result gets better.
  - "Five common workflow patterns: chaining, routing, running in parallel, a manager handing out tasks, and a writer-and-reviewer loop."
  - Agents fit open-ended jobs with a clear test of success, like fixing code until the tests pass. They cost more, and mistakes can pile up.
  - "The tools you give a model deserve as much care as its instructions: clear descriptions, examples, and inputs that are hard to get wrong."
sources:
  - title: Anthropic, Building effective agents (Erik Schluntz and Barry Zhang, December 2024)
    url: https://www.anthropic.com/research/building-effective-agents
  - title: Model Context Protocol, an open standard for connecting models to tools and data
    url: https://modelcontextprotocol.io/
zh:
  title: 工作流还是智能体？AI 系统是怎么搭起来的
  summary: AI 系统分两种：工作流的步骤由代码写死；智能体则由模型自己决定下一步。先用最简单、能用的方案，只有在确实变好时才增加步骤或放权。
  takeaways:
    - 工作流里，人用代码定好步骤；智能体里，模型自己选下一步、用工具、看结果、再循环。
    - 先用一次写好的模型请求。只有能证明效果更好时，才增加步骤或给它更多自主权。
    - 五种常见工作流模式：串联、分流、并行、主管分派任务、写手与审稿人循环。
    - 智能体适合开放式、有明确成功标准的任务，比如改代码直到测试通过。但它更贵，错误也会累积。
    - 给模型的工具和给它的指令同样重要：说明清楚、附上例子、让输入不容易出错。
---

An online shop gets two hundred customer emails a day. Where is my order? Can I return this? The zip broke after a week. The owner wants AI to help. Should they build an "AI agent"?

Maybe not. In a widely read guide, Anthropic, the company behind Claude, says the teams that succeed usually build simple pieces they can combine, not complicated systems. Their first piece of advice is to find the simplest solution that works, and to add complexity only when needed.

This note follows that guide. It explains the two ways an AI system can be put together, and how to choose between them.

## The idea, in plain words

Everything starts with one building block: a language model with extras. It can **search** for information, use **tools** (look up an order, send an email) and **remember** things between steps.

There are then two ways to arrange the work:

- **A workflow.** A person decides the steps in advance and writes them in code. The model does the thinking inside each step, but the order of steps is fixed.
- **An agent.** The model decides the steps itself. It picks a tool, looks at the result, decides what to do next, and keeps going until the job is done or a limit is reached.

Anthropic uses **agentic systems** as the name for both.

> [!TIP] A quick way to tell them apart
> Ask who decides what happens next. If the answer is your code, it is a workflow. If the answer is the model, it is an agent.

Workflows are predictable and easier to check. Agents are flexible, but slower, more expensive and harder to predict. For many jobs, neither is needed: one good request to the model, with the right information included, is enough.

## Five workflow patterns

The guide names five patterns that come up again and again. Here they are on the shop's inbox:

1. **Chaining.** Steps in a fixed order, each using the last one's output. *Shop:* write a reply, then translate it for overseas customers.
2. **Routing.** Sort the input, then send it to the right handler. *Shop:* returns go to one set of instructions, delivery questions to another.
3. **Parallel.** Several calls at once, then combine the results. *Shop:* one call writes the reply while another checks it for rude or risky wording.
4. **Manager and workers.** One model splits the task and hands out the parts. *Shop:* "compare these five suppliers" becomes five research tasks.
5. **Writer and reviewer.** One model drafts, another critiques, repeat. *Shop:* a reviewer sends a refund reply back until it states the policy correctly.

Routing has a money-saving bonus: easy questions can go to a small, cheap model and hard ones to a stronger model.

The difference between "parallel" and "manager and workers" matters. In parallel work, you decide the parts in advance. A manager decides the parts after reading the task, because you could not have known them beforehand.

## A worked example

Back to the shop. A sensible build, from simple to complex:

1. **One request.** Paste the return policy into the instructions and ask the model to draft replies that a person approves. This alone might handle most emails.
2. **Routing.** If return emails and delivery emails need very different handling, sort them first and give each type its own instructions.
3. **An agent, for one job only.** "Where is my order?" needs a look at the order system, maybe the courier's tracking page, maybe a follow-up question to the customer. The steps differ every time, so let the model choose them, with tools that can only *read* order data.

Notice that refunds never go to an agent. Sending money is hard to undo, so a person approves it.

## When an agent makes sense

Agents suit jobs where you cannot predict the number of steps, and where success is easy to check. The guide picks two promising examples:

- **Customer support**, where the conversation needs real data and actions, and success means "the problem was solved".
- **Coding**, where automated tests say whether the fix works, so the agent can keep trying until they pass.

The risks are cost and **compounding errors**. One wrong step early on can steer every later step in the wrong direction. The guide's advice is to test agents in a safe, closed-off setting, and to add limits such as a maximum number of steps and points where a person checks the work.

## Where it goes wrong

- **Reaching for an agent first.** It feels modern, but a fixed workflow is cheaper, faster and easier to debug.
- **Hiding the work in a framework.** Ready-made agent libraries save time, but they can hide what is actually sent to the model. The guide suggests starting with direct calls, which often take only a few lines of code.
- **Sloppy tools.** The model only knows a tool through its description. In Anthropic's own coding agent, the model kept getting file locations wrong, until the team changed the tool to require the full location every time. After that, the errors stopped. They say they spent more time on the tools than on the main instructions.

> [!NOTE] Three principles from the guide
> Keep the design simple. Show the agent's plan, so people can see what it is doing. Describe and test its tools as carefully as you would design a screen for a human.

## What I'm still unsure about

The guide is from December 2024, and agent tooling has changed fast since. Anthropic itself now points readers to newer material. The patterns seem durable; the specific models and frameworks it names will date. I would like to know where the line between "workflow" and "agent" sits in practice, since many real systems are a workflow with one small agent inside.
