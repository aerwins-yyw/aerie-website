---
title: What kinds of data are there?
summary: Data can be sorted two ways. By shape, it is structured, semi-structured or unstructured. By what its values mean, it is a category, a ranking or a measurement. Both decide what you can do with it.
date: 2026-12-20
order: 1
topic: data-science
takeaways:
  - "By shape: structured data fits a table, semi-structured data has labels but no fixed table, unstructured data is text, images and sound."
  - Categories have no order, rankings have an order but uneven gaps, and only true measurements can be averaged with confidence.
  - Numbers are not always quantities. A postcode or a 1-to-5 rating is stored as a number but should not be averaged like a price.
  - Knowing the type of each column tells you which charts, summaries and models make sense.
sources:
  - title: S. S. Stevens, On the Theory of Scales of Measurement, Science (1946)
    url: https://doi.org/10.1126/science.103.2684.677
  - title: Level of measurement (Wikipedia overview)
    url: https://en.wikipedia.org/wiki/Level_of_measurement
  - title: IBM, Structured vs. unstructured data
    url: https://www.ibm.com/think/topics/structured-vs-unstructured-data
zh:
  title: 数据有哪几种？
  summary: 数据可以从两个角度分类：按形态分为结构化、半结构化和非结构化；按数值的含义分为类别、等级和测量值。类型决定了你能怎么用它。
  takeaways:
    - 结构化数据能放进表格；半结构化数据有标签但没有固定表格；非结构化数据是文字、图片和声音。
    - 类别没有顺序，等级有顺序但间距不等，只有真正的测量值才适合求平均。
    - 数字不一定代表数量。邮编和1到5分的评分虽然是数字，却不能像价格那样求平均。
    - 先弄清每一列的类型，才知道该用什么图表、统计和模型。
---

Picture one online order from a bakery. There is a row in a spreadsheet: order number, date, item, quantity, price. There is a confirmation email. There is a photo the customer sent of the cake they want copied. And there is a five-star review.

All of it is data, and each piece needs different handling. Before analysing anything, it helps to ask two questions about it: **what shape is it in**, and **what do its values mean**?

## Lens 1: the shape of the data

**Structured data** fits neatly into rows and columns, where every row has the same fields. Spreadsheets and databases hold this kind. It is the easiest to count, filter and chart.

**Semi-structured data** has labels, but not a fixed table. An email has a sender, a date and a subject line, followed by free text. Data that apps send each other, often in a format called JSON, works the same way: labelled pieces, but not every record has the same ones.

**Unstructured data** has no built-in fields at all: the text of a review, a photo, a voice message, a video. People understand it easily. Computers need extra work, often machine learning, to turn it into something countable, such as "this review is positive".

## Lens 2: what the values mean

This lens matters more than it first appears. Statisticians usually describe four levels:

| Level | What it is | Bakery example | What you can do |
|---|---|---|---|
| Nominal | Categories with no order | Payment method: cash, card, transfer | Count, find the most common |
| Ordinal | Categories with an order, uneven gaps | Size: small, medium, large. Star ratings | Rank, find the middle value |
| Interval | Equal gaps, but zero is not "nothing" | Oven temperature in °C | Add, subtract, average |
| Ratio | Equal gaps and a true zero | Price, weight, number of items | Everything, including "twice as much" |

You will also hear a simpler split. **Qualitative** (or categorical) data covers the first two rows. **Quantitative** (or numerical) data covers the last two. Quantities can be **discrete**, meaning they are counted in whole steps like 3 croissants, or **continuous**, meaning they can take any value, like 2.37 kg of flour.

## A worked example

Five customers rate the bakery: 5, 5, 5, 5 and 1 stars. The average is 4.2.

But is the gap between 1 and 2 stars the same as the gap between 4 and 5? Nobody knows. Ratings are ordinal, so the average treats them as more precise than they are. The middle value (the median) is 5, and the honest summary is "four people loved it, one person had a bad time". That leads to a far more useful question: what happened to that one customer?

> [!TIP] Rule of thumb
> For ratings and other rankings, report the middle value and how the answers are spread. An average alone can hide what is going on.

## Where it goes wrong

- **Numbers that are not quantities.** Postcodes, phone numbers and product codes are stored as digits, yet an "average postcode" means nothing. They are nominal.
- **Coded categories.** A survey stores "male = 1, female = 2". A tool may happily compute an average of 1.6. The number is meaningless.
- **Unstructured data left out.** Analysis often uses only the tidy spreadsheet, because it is easy. The reasons customers give, buried in reviews and emails, are left out.

## Questions to explore next

- How do you turn unstructured text, like reviews, into structured data you can count? (This is where machine learning comes in.)
- Data also differs by time: a snapshot of many customers on one day, or one shop tracked every day for a year. How does that change the analysis?
