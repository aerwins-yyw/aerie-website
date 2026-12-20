---
title: What are the main types of machine learning?
summary: "Machine learning means a computer finds patterns in examples instead of following rules a person wrote. The main types differ in what the examples come with: answers (supervised), no answers (unsupervised), or rewards for actions (reinforcement)."
date: 2026-12-20
order: 3
topic: data-science
takeaways:
  - Machine learning finds rules from examples. Ordinary software follows rules a person wrote by hand.
  - "Supervised learning learns from examples with answers. It sorts things into groups (classification) or predicts a number (regression)."
  - Unsupervised learning has no answers. It finds structure on its own, such as groups of similar customers or unusual transactions.
  - Reinforcement learning learns by trial and error, from rewards for good actions.
  - Large language models are mostly trained self-supervised, predicting the next word in huge amounts of text, then refined with human feedback.
sources:
  - title: Google, Introduction to Machine Learning
    url: https://developers.google.com/machine-learning/intro-to-ml/what-is-ml
  - title: Sutton and Barto, Reinforcement Learning, An Introduction (2nd edition, free online)
    url: http://incompleteideas.net/book/the-book-2nd.html
  - title: Self-supervised learning (Wikipedia overview)
    url: https://en.wikipedia.org/wiki/Self-supervised_learning
zh:
  title: 机器学习有哪几种？
  summary: 机器学习是让计算机从例子中找规律，而不是执行人写好的规则。主要类型的区别在于例子附带了什么：答案（监督学习）、没有答案（无监督学习）、或行动的奖励（强化学习）。
  takeaways:
    - 普通软件执行人写的规则；机器学习从例子中自己找出规则。
    - 监督学习从带答案的例子中学习，用来分类或预测数值。
    - 无监督学习没有答案，自己发现结构，比如相似的客户群或异常交易。
    - 强化学习靠试错，从行动得到的奖励中学习。
    - 大语言模型主要靠自监督学习：在海量文本中预测下一个词，再用人类反馈进一步调整。
---

Think about how you would teach a computer to spot spam emails. One way is to write rules: "if the subject contains FREE MONEY, mark it as spam". Spammers simply change the wording, and you are writing rules forever.

The other way is to show the computer thousands of emails that people have already marked as spam or not spam, and let it work out the patterns itself. That is **machine learning**: the computer learns the rules from examples. The result is called a **model**.

The main types of machine learning differ in one thing: **what comes with the examples**.

> [!TIP] A quick way to tell them apart
> Each example comes with the right answer: supervised. No answers at all: unsupervised. The computer acts and gets rewards: reinforcement.

## Supervised learning: examples with answers

Every example comes with the right answer, called a **label**. The model learns to connect inputs to answers, then applies that to new cases.

It does two kinds of job:

- **Classification** puts things into groups. Is this email spam? Is this transaction fraud? Which product category is this photo?
- **Regression** predicts a number. What price will this house sell for? How many croissants will we sell on Saturday?

| Email | Has a link | Known sender | Spam? |
|---|---|---|---|
| 1 | yes | no | yes |
| 2 | no | yes | no |
| 3 | yes | yes | no |
| 4 | yes | no | yes |

After enough rows like these, the model can label email number 5 on its own. Most machine learning used in business today is supervised.

## Unsupervised learning: examples without answers

There are no labels. The model's job is to find structure that nobody pointed out.

- **Clustering** groups similar things. A shop might discover three kinds of customer: weekday regulars, weekend families and occasional big spenders. Nobody defined these groups in advance.
- **Anomaly detection** flags what does not fit, such as an unusual payment on a card.
- **Dimensionality reduction** squeezes many columns into a few that keep most of the information, which makes data easier to see and to use.

The catch: the model finds groups, but a person has to decide whether they mean anything.

## Reinforcement learning: learning from rewards

Here there is no table of examples. An **agent** takes actions in an environment, receives a **reward** or penalty, and gradually learns which actions pay off over time. This is how computers have learned to play games like Go at a superhuman level, and how robots can learn to walk.

The idea of an agent that acts, sees the result and adjusts is the link to the agentic AI systems covered in the other half of this hub.

## Where large language models fit

Chat assistants are built on **large language models**. They are trained mostly through **self-supervised learning**: the label comes from the data itself. Hide the next word in a sentence, ask the model to predict it, and repeat across a huge amount of text. Nobody had to label anything by hand.

The models are then refined with methods that include **reinforcement learning from human feedback**, where people rate answers and the model learns to give the kind of answers they prefer. One product often combines several types of learning.

You may also meet **semi-supervised learning**, which uses a small labelled set together with a large unlabelled one. It is useful when labelling is expensive.

## Where it goes wrong

- **Bad labels, bad model.** If past loan decisions were unfair, a supervised model trained on them learns the unfairness too.
- **Clusters are not truths.** An unsupervised model will always find groups, even in data where no meaningful groups exist.
- **Rewards get gamed.** A reinforcement learner optimises exactly what it is rewarded for, which may not be what you meant.

## Questions to explore next

- How do you check whether a model is actually good, and not just memorising its examples?
- When is a simple rule better than machine learning?
