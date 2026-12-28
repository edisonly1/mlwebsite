---
title: "Two Ways to Lose Half a Derivative"
author: akshaj-agadi
description: "Two different bugs give me 3 when I ask for the derivative of x × x at x = 3. To tell them apart I need to know what the program makes of x × x + x."
tags:
- independent-notes
- code-notebook
related:
  label: Related note
  post: false-alarms
---

<section class="mlnote">
<div class="copy"><p>Suppose you have a square three inches on a side that you want to make a hundredth of an inch wider. I can think of two perfectly reasonable answers to the question of how much bigger the area gets, depending on whether the thing still has to be a square.</p>
<p>If we leave the height at three inches, we get a rectangle with an area of 9.03 square inches. In the case of the square the height grows along with the width and we end up at 9.0601, about twice the increase.</p>
<p>One way to estimate the derivative (how fast the area is changing as we widen the shape) is to divide the extra area by the extra width. With a hundredth of an inch to work with, we get 3 for the rectangle and 6.01 for the square. The narrower we make that extra strip, the closer our estimate gets to 6.</p>
<h3>Two bugs with the same answer</h3>
<p>A tool called <em>autograd</em> works backward through a calculation to get derivatives. For the square, <code>x × x</code>, it has to count the same input twice, once as the width and once as the height. At <code>x = 3</code> each contributes 3.</p>
<p>There are at least two ways to get 3 here when we ought to get 6. We could throw away the second <code>x</code> on the grounds that we’ve seen it already, or we could do both calculations and write the second 3 right over the first. It’s hard to tell which bug you’ve got by looking at a square.</p>
<figure style="max-width:680px"><div class="snap"><img src="{{ '/images/blog/gradient.svg' | relative_url }}" alt="At x = 3, each occurrence in the product contributes three. The direct addition contributes one." decoding="async"></div><figcaption>Follow each arrow back to x. The multiplication uses x twice, so two contributions of 3 arrive at the same place before we add the 1 from the other branch.<small>y = x × x + x</small></figcaption></figure>
<p>Another variation is to use <code>x × x + x</code>. The extra <code>x</code> contributes 1, giving us 3 + 3 + 1 = 7. Losing a duplicate leaves us with 3 + 1 = 4, and overwriting gives us either 1 or 3, depending on which contribution we happened to write down last.</p>
<details class="worked extra"><summary>Build the small autograd engine in Python</summary><p>For each operation, the engine needs to remember how much each input contributes to the derivative. I used a tuple of pairs in <code>__mul__</code> because a dictionary keyed by <code>x</code> would lose one of the two entries for the square.</p><pre class="python"><code>class Value:
    def __init__(self, data, edges=()):
        self.data = data
        self.edges = edges
        self.grad = 0.0

    def __add__(self, other):
        return Value(self.data + other.data, ((self, 1), (other, 1)))

    def __mul__(self, other):
        return Value(self.data * other.data,
                     ((self, other.data), (other, self.data)))</code></pre><p>Try printing <code>(x * x).edges</code>. You’ll see <code>(x, 3)</code> twice because a small change to <code>x</code> affects both the left and right sides of the multiplication.</p><h3>When should we drop duplicates?</h3><p>Consider <code>z = x * x</code> followed by <code>z + z</code>. There’s one multiplication here, so we want to work backward through it once, after we’ve accounted for both uses of <code>z</code>.</p><p>I use <code>seen</code> to visit each operation once and <code>edges</code> to keep track of each use of an input. Add the following method to <code>Value</code>.</p><pre class="python"><code>    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v in seen:
                return
            seen.add(v)
            for u, _ in v.edges:
                visit(u)
            order.append(v)
        visit(self)
        for v in order:
            v.grad = 0.0
        self.grad = 1.0
        for v in reversed(order):
            for u, local in v.edges:
                u.grad += v.grad * local</code></pre><p>We start at the output with a gradient of 1. Working backward through <code>z + z</code> adds 1 to <code>z.grad</code> twice. By the time we reach the multiplication, the gradient we’re passing back is 2.</p><p>Try changing <code>+=</code> to <code>=</code> on the last line. The derivative of <code>x * x</code> at 3 comes out to 3. To tell this bug apart from the dictionary bug, add another <code>x</code> to the expression. The derivative of <code>x * x + x</code> should be <code>2*x + 1 = 7</code>.</p><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Version</th>
<th style="text-align: right;">Output</th>
<th style="text-align: right;">Gradient at 3</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Replace <code>+=</code> with <code>=</code></td>
<td style="text-align: right;">12</td>
<td style="text-align: right;">3</td>
</tr>
<tr class="even">
<td>Turn the edge list into a dictionary</td>
<td style="text-align: right;">12</td>
<td style="text-align: right;">4</td>
</tr>
<tr class="odd">
<td>Keep both edges and accumulate</td>
<td style="text-align: right;">12</td>
<td style="text-align: right;">7</td>
</tr>
</tbody>
</table></div><p>With <code>=</code>, each contribution overwrites the previous one, so we keep whichever arrives last, in this case 3. The dictionary version keeps the 1 from the addition and one of the 3s from the multiplication, giving us 4.</p></details>
<details class="worked"><summary>Run the engine twice on the same expression in Python</summary><p>Both calls should give 7. If you delete the two lines that clear the gradients, the second call gives 20 because the intermediate product carries its old gradient into the next calculation.</p><pre class="python"><code>class Value:
    def __init__(self, data, edges=()):
        self.data = data
        self.edges = edges
        self.grad = 0.0

    def __add__(self, other):
        return Value(self.data + other.data, ((self, 1), (other, 1)))

    def __mul__(self, other):
        return Value(self.data * other.data,
                     ((self, other.data), (other, self.data)))

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v in seen:
                return
            seen.add(v)
            for u, _ in v.edges:
                visit(u)
            order.append(v)
        visit(self)
        for v in order:
            v.grad = 0.0
        self.grad = 1.0
        for v in reversed(order):
            for u, local in v.edges:
                u.grad += v.grad * local

x = Value(3)
result = x * x + x
for _ in range(2):
    result.backward()
    print(x.grad)</code></pre><p><strong>Output</strong></p><pre><code>7.0
7.0</code></pre></details>
<div class="followup" data-demonstration="2"><p style="font-size:inherit;line-height:inherit">Run the calculation four times without resetting the gradients and you might expect to see 7, 14, 21 and 28. To see where that prediction goes wrong, print the gradient at the multiplication alongside the one at x.</p>
<div class="table" tabindex="0"><table><thead><tr><th>Call</th><th>Gradient at x × x</th><th>Gradient at x</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>7</td></tr><tr><td>2</td><td>2</td><td>20</td></tr><tr><td>3</td><td>3</td><td>39</td></tr><tr><td>4</td><td>4</td><td>64</td></tr></tbody></table></div>
<p>Where did 20 come from? On the second call, the multiplication still has a 1 left over from the first call. It gets another 1, so it now passes 6 down each of its two arrows. Add those to the old 7 and the extra 1 from the addition and you get 20. Resetting the gradients everywhere, including at x itself, brings all four answers back to 7.</p>
<details class="worked extra"><summary>Run the broken version four times</summary><pre class="python"><code># Deliberately broken version. Gradients are kept between calls.
class Value:
    def __init__(self, data, edges=()):
        self.data = data
        self.edges = edges
        self.grad = 0.0

    def __add__(self, other):
        return Value(self.data + other.data, ((self, 1), (other, 1)))

    def __mul__(self, other):
        return Value(self.data * other.data,
                     ((self, other.data), (other, self.data)))

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v in seen:
                return
            seen.add(v)
            for u, _ in v.edges:
                visit(u)
            order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            for u, local in v.edges:
                u.grad += v.grad * local

x = Value(3)
product = x * x
result = product + x
for _ in range(4):
    result.backward()
    print(x.grad, product.grad)</code></pre></details></div>
<p class="ref"><em>Further reading</em> · Andrej Karpathy’s <a href="https://github.com/karpathy/micrograd">micrograd</a> extends the same idea to a small neural network.</p></div>
</section>
