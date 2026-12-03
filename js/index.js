const { mathRoot } = $.idCamelToKebab;

const trapezoidProperties = [
    "Has 1 pair of <b>non-parallel</b> sides (the legs).",
    "Has 1 pair of <b>parallel sides</b> (the bases).",
    "<b>Consecutive angles</b> of the <b>same leg</b> are <b>supplementary</b>."
];

const kiteProperties = [
    "Has 2 distinct, <b>congruent</b>, <b>adjacent</b> sides.",
    "Has 2 diagonals, longer one being the <b>line of symmetry</b>.",
    "1 pair of opposite angles are <b>congruent</b> (located where non-equal sides meet).",
    "The diagonals are <b>perpendicular<b>.",
    "The longer diagonal bisects the <b>opposite angles</b>.",
    "The longer diagonal bisects the <b>other diagonal</b>."
];

const isoscelesTrapezoid = [
    "<b>Legs</b> (non-parallel sides) are <b>congruent</b> (equal).",
    "<b>Base angles</b> are <b>congruent</b> (the top two angles match and the bottom two angles match).",
    "<b>Adjacent angles</b> between the parallel bases <b>add up to 180\u00B0</b> (supplementary).",
    "<b>Diagonals</b> are <b>congruent</b>."
];

const kiteProperties2 = [
    "Two pairs of adjacent sides are <b>congruent</b>.",
    "One pair of opposite angles (between the unequal sides) is <b>congruent</b>.",
    "Diagonals intersect at a <b>90\u00B0 angle</b> (perpendicular).",
    "The main diagonal <b>bisects</b> (cuts in half) the cross diagonal and the angles at its ends."
];

const proving = [
    `Start with "<b>Given</b>": Every proof begins with the information stated in the problem (Reason: Given).`,
    `
    Unpack vocabulary words: Look for keywords in the Given and translate them into congruent parts:<br>
	<tab></tab>\u21B3 "<b>Midpoint</b>" => Definition of Midpoint <br><tab></tab><tab></tab>(gives two equal segments).<br>
	<tab></tab>\u21B3 "<b>Bisects</b>" => Definition of Segment/Angle Bisector (gives two equal parts).<br>
	<tab></tab>\u21B3 "<b>Perpendicular</b>" => Definition of Perpendicular Lines <br><tab></tab><tab></tab>(gives 90\u00B0 right angles).
    `,
    `
    Look for hidden "free" parts in the diagram:<br>
	<tab></tab>\u21B3 Shared side/angle => Reflexive Property (BD \u2245 BD).<br>
	<tab></tab>\u21B3 Bowtie/X-intersection => Vertical Angles Theorem.<br>
	<tab></tab>\u21B3 Parallel lines => Alternate Interior Angles Theorem
    `,
    `
    Conclude the proof:<br>
    <tab></tab>\u21B3 Always the same as the very thing you're trying to <br><tab></tab><tab></tab>prove.<br>
	<tab></tab>\u21B3 Use SSS, SAS, ASA, AAS, or HL to prove (\u25B3ABC \u2245 <br><tab></tab><tab></tab>\u25B3DEF).<br>
	<tab></tab>\u21B3 If the proof asks for a single side or angle (not a <br><tab></tab><tab></tab>triangle), add one final step using CPCTC.
    `
];

function insertList(array){
    const { ul } = $.element;

    array.forEach(property => {
        const { li } = $.element;
        li.innerHTML = property;
        ul.appendChild(li);
    });

    mathRoot.appendChild(ul);
}

const addToRoot = (string, newLineBreak=true) => mathRoot.innerHTML += newLineBreak ? string.replaceAll("\n","<br>") : string;

addToRoot(`\
<h3 id="overview">Overview for topics that are included in the Term Exam:</h3>\
<p>\

<a href="#com1">1. Trapezoid & Kite Properties (3pts.)</a>
Analyze the relationships of the properties of trapezoids and kites by looking at how their sides, angles, and diagonals relate to each other.

<a href="#com2">2. Reasoning & Quadrilateral Problems (3pts.)</a>
Solve problems using the properties of trapezoids and kites. Tell the difference between inductive reasoning (using patterns) and deductive reasoning (using facts and rules) when making proofs.

<a href="#com3">3. Triangle Congruence & CPCTC (3pts.)</a>
Use geometry rules to prove that two triangles are congruent (identical). Apply CPCTC (Corresponding Parts of Congruent Triangles are Congruent) to show that matching parts of congruent triangles are equal.

<a href="#com4">4. Special Triangle Theorems (3pts.)</a>
Solve geometric problems using specific rules for right triangles, isosceles triangles, perpendicular bisectors, and triangle midlines.

<a href="#com5">5. Constructions & Two-Column Proofs (10pts.)</a>
Draw geometric figures (like segments, angles, and triangle centers) and explain why each step works. Write formal two-column proofs to show that triangles or their matching parts are congruent, containing statements and reasons.

<a href="#com6">6. Modeling & Basic Quadratic Graphs (4pts.)</a>
Use quadratic equations to represent real-world situations. Graph basic quadratic equations on a coordinate plane.

<a href="#com7">7. Parabola Features & Equation Forms (13pts.)</a>
Identify key parts of a parabola, such as its vertex (turning point), intercepts, and direction, from a graph or equation. Convert quadratic equations between standard form and vertex form.

<a href="#com8">8. Graphing & Transforming Parabolas (4pts.)</a>
Sketch the graph of a quadratic equation. Explain how changing the numbers (a, h, and k) in vertex form shifts, stretches, or flips the curve.

<a href="#com9">9. Finding Zeros & Solving Quadratic Equations (4pts.)</a>
Sketch the graph of a quadratic equation. Explain how changing the numbers (a, h, and k) in vertex form shifts, stretches, or flips the curve.

<a href="#com10"10">10. Quadratic Word Problems (3pts.)</a>
Apply quadratic functions and equations to solve real-life word problems.
</p>
<h4 id="com1"><a href="#overview">1. Trapezoid & Kite Properties (3pts.)</a></h4>\
<h4 class="aqua">1.1. Trapezoid: </h4>\
<img src="imgs/Trapezoid.png" class="trapezoid">
`);

insertList(trapezoidProperties);

addToRoot(`
<h4 class="aqua">1.2. Kite: </h4>\
<img src="imgs/Kite.png" class="kite">
`);

insertList(kiteProperties);

addToRoot(`
<h4 id="com2"><a href="#overview">2. Reasoning & Quadrilateral Problems (3pts.)</a></h4>\
<h4 class="aqua">2.1. Isosceles Trapezoid: </h4>\
<img src="imgs/isosceles-trapezoid.png" class="trapezoid">
`);

insertList(isoscelesTrapezoid);

addToRoot(`
<p>Trapezoid Midsegment (Median) Formula:</p>\
<img src="imgs/median-formula.png" class="formula"><br>
<h4 class="aqua">2.2. Kite: </h4>\
`);

insertList(kiteProperties2);

addToRoot(`
<br>
<h4 class="aqua">2.3. Inductive vs. Deductive Reasoning</h4>
<div class="grid" style="--column: 2";>
    <p><b>Feature</b></p>
    <p><b>Inductive Reasoning</b></p>
    <p><b>Deductive Reasoning</b></p>

    <p><b>How it works</b></p>
    <p>Starts with <b>specific</b> examples / patterns to form a <b>general</b> rule.</p>
    <p>Starts with <b>general</b> rules / facts / theorems to reach a <b>specific</b> conclusion.</p>

    <p><b>Reliability</b></p>
    <p>Conclusion is probable (can be proven false with one counter example).</p>
    <p>Conclusion is guaranteed true (if the starting facts are true).</p>

    <p><b>Example</b></p>
    <p>"I measured 3 triangles and their angles added up to 180\u00B0. Therefore, all triangles have 180\u00B0."</p>
    <p>"All kites have perpendicular diagonals. Shape ABCD is a kite. Therefore, its diagonals form a 90\u00B0 angle."</p>
</div>
`, false);

addToRoot(`
<h4 id="com3"><a href="#overview">3. Triangle Congruence & CPCTC (3pts.)</a></h4>\
<h4 class="aqua">3.1. Undefined vs. Defined Terms</h4>\
<p>\
<b>Undefined Terms (described, not formally defined):</b>
• Point (location)
• Line (straight path extending endlessly)
• Plane (flat surface extending endlessly)

<b>Defined Terms (built from undefined terms):</b>
• Midpoint: Divides a segment into two equal parts.
• Angle Bisector: A ray that divides an angle into two equal angles.
• Perpendicular Lines: Lines that intersect to form 90\u00B0 right angles.
</p>
<h4 class="aqua">3.2. Common Postulates & Theorems:</h4>\
<p>\
• Reflexive Property: A side or angle is congruent to itself (AB \u2245 AB). Used when two triangles share a side or angle.
• Vertical Angles Theorem: Opposite angles formed by two intersecting lines are always congruent.
• Segment / Angle Addition Postulate: The sum of the parts equals the whole (AB + BC = AC).
• Alternate Interior Angles Theorem: When parallel lines are cut by a transversal, the inside "Z-angles" are congruent.
</p>
`);

addToRoot(`\
<h4 class="aqua">3.3. Triangle Congruence</h4>
<div class="grid" style="--column: 2";>
    <p><b>Rule</b></p>
    <p><b>Meaning</b></p>
    <p><b>Visual Clue</b></p>

    <p><b>SSS</b> <i>(Side-Side-Side) Postulate</i></p>
    <p>All 3 sides of one triangle equal all 3 sides of the other.</p>
    <p>Three matching side tick marks.</p>

    <p><b>SAS</b> <i>(Side-Angle-Side) Postulate</i></p>
    <p>2 sides and the included angle (the angle between those two sides) match.</p>
    <p>Angle is wedged right between the two marked sides.</p>

    <p><b>ASA</b> <i>(Angle-Side-Angle) Postulate</i></p>
    <p>2 angles and the included side (the side between those two angles) match.</p>
    <p>Side connects the two marked angles.</p>

    <p><b>AAS</b> <i>(Angle-Angle-Side) Theorem</i></p>
    <p>2 angles and a non-included side (a side not between the two angles) match.</p>
    <p>Two angles in a row, then a side outside them.</p>

    <p><b>HL</b> <i>(Hypotenuse-Leg) Theorem</i></p>
    <p>The triangle is a right triangle, and the hypotenuse (the longest side) and any of the two legs match.</p>
    <p>Right triangle, tick marks for the matching hyponetuse and leg.</p>
</div>
`, false);

addToRoot(`\
<p><i>Do note that congruence postulates/theorems such as AAA (Angle-Angle-Angle) and SSA (Side-Side-Angle) do NOT prove triangle congruence! (not real postulates/theorems)</i></p> 
<h4 class="aqua">3.4. CPCTC</h4>\
<p>\
Stands for: <b>Corresponding Parts of Congruent Triangles are Congruent</b>.

When to use it: <b>ONLY AFTER</b> you have already proved two triangles are congruent using SSS, SAS, ASA, or AAS. 
Once the triangles are proven identical, CPCTC lets you conclude that any other matching sides or angles are also equal.
</p>\

<h4 id="com4"><a href="#overview">4. Special Triangle Theorems (3pts.)</a></h4>\
<h4 class="aqua">4.1. Isosceles Triangle Theorem</h4>\
<p>\
An isosceles triangle has at least two equal sides (legs) and one base.

<b>Base Angles Theorem</b>: If two sides of a triangle are congruent, then the angles opposite those sides (the base angles) are also congruent.
<b>Converse</b>: If two angles of a triangle are congruent, then the sides opposite them are congruent.
</p>
<h4 class="aqua">4.2. Perpendicular Bisector Theorem</h4>\
<p>\
A perpendicular bisector is a line that cuts a segment into two equal halves at a 90\u00B0 angle.

<b>Theorem</b>: Any point located on the perpendicular bisector of a segment is equidistant (the exact same distance) from both endpoints of that segment.
<b>Converse</b>: If a point is equidistant from the endpoints of a segment, it lies on the segment's perpendicular bisector.
</p>
<h4 class="aqua">4.3. Triangle Midline (Midsegment) Theorem</h4>\
<p>\
A midline (or midsegment) connects the midpoints of two sides of a triangle. It has two key properties:

<b>Parallel</b>: It is always parallel to the third side (the base).
<b>Half-Length</b>: Its length is always half the length of the third side.
</p>
`);

addToRoot(`
<h4 id="com5"><a href="#overview">5. Geometric Constructions & Two-Column Proofs (10pts.)</a></h4><br>
<h4 class="aqua">5.1. Triangle Secondary Parts & Centers</h4>
<div class="grid" style="--column: 3;">
    <p><b>Secondary Part</b></p>
    <p><b>What It Does</b></p>
    <p><b>Triangle Center</b></p>
    <p><b>Key Property</b></p>

    <p>Perpendicular Bisector</p>
    <p>Cuts a side in half at a 90\u00B0 angle (doesn't have to hit a vertex).</p>
    <p>Circum-center</p>
    <p>Equidistant from all 3 vertices (corners).</p>

    <p>Angle Bisector</p>
    <p>Cuts a vertex angle into two equal angles.</p>
    <p>Incenter</p>
    <p>Equidistant from all 3 sides (always inside the triangle).</p>

    <p>Median</p>
    <p>Connects a vertex to the midpoint of the opposite side.</p>
    <p>Centroid</p>
    <p>Center of gravity, and divides each median into a 2:1 ratio.</p>

    <p>Altitude</p>
    <p>Goes from a vertex perpendicular 90\u00B0 to the opposite side.</p>
    <p>Ortho-center</p>
    <p>Represents the triangle's height, and can fall outside obtuse triangles.</p>
</div>
`, false);

addToRoot(`
<h4 class="aqua">5.2. How to Build a Two-Column Proof</h4>\
<p>
A two-column proof has Statements (what is true) on the left and Reasons (why it is true) on the right.

Take note that these proofs always:
`);

insertList(proving);

addToRoot(`
<br>
<h4 class="aqua">Example: </h4>
<p>
Given: <i>M</i> is the midpoint of <i>AB</i>, and <i>AM \u2245 BM</i> with <i>CM</i> \u22A5 <i>AB</i>.<br>
Prove: <i>\u2220A \u2245 \u2220B</i>
</p>
<div class="grid" style="--column: 1;">
    <p><b>Statements</b></p>
    <p><b>Reasons</b></p>

    <p>1. <i>M</i> is the midpoint of <i>AB</i>, and <i>CM \u22A5 AB</i></p>
    <p>1. Given</p>

    <p>2. <i>AM \u2245 BM</i></p>
    <p>2. Definition of Midpoint</p>

    <p>3. <i>\u2220CMA and \u2220CMB</i> are right angles</p>
    <p>3. Definition of Perpendicular Lines</p>

    <p>4. <i>\u2220CMA \u22A5 \u2220CMB</i></p>
    <p>4. All Right Angles Are Congruent</p>

    <p>5. <i>CM \u2245 CM</i></p>
    <p>5. Reflexive Property</p>

    <p>6. <i>\u2220CMA \u2245 \u2220CMB</i></p>
    <p>6. SAS Congruence Postulate</p>

    <p>7. <i>\u2220A \u2245 \u2220B</i></p>
    <p>7. CPCTC</p>
</div>
`, false);

addToRoot(`
<h4 id="com6"><a href="#overview">6. Modeling & Basic Quadratic Graphs (4pts.)</a></h4>\
<h4 class="aqua">6.1. Recognizing Quadratic Relationships</h4>
<p>\
A relationship is quadratic if the highest exponent of the variable is 2 (x<sup>2</sup>)).
Standard form of a quadratic equation: <i>ax<sup>2</sup> + bx + c = 0</i>
Note that <i>x</i> is a variable, and <i>a, b, and c</i> are real numbers, and x \u2260 0.
</p>
`);

addToRoot(`
<h4 class="aqua">6.2. Graphing Basic Quadratic Equations</h4>
<p>The graph of any quadratic function is a U-shaped curve called a <b>parabola</b>.</p>
<div class="grid" style="--column: 2;">
    <p><b>Equation Form</b></p>
    <p><b>Vertex (Turning Point)</b></p>
    <p><b>How It Moves from <i>y = x<sup>2</sup></i></b></p>

    <p><i>y = ax<sup>2</sup></i></p>
    <p><i>(0, 0)</i></p>
    <p>Basic parabola centered at the origin. Opens up if <i>a > 0</i>, down if <i>a < 0</i>.</p>

    <p><i>y = ax<sup>2</sup> + b</i></p>
    <p><i>(0, b)</i></p>
    <p>Shifts up <i>b</i> units if <i>+b</i> or down <i>b</i> units if <i>-b</i>.</p>

    <p><i>y = a(x - b)<sup>2</sup></i></p>
    <p><i>(b, 0)</i></p>
    <p>Shifts right <i>b</i> units if <i>x - b</i> or left <i>b</i> units if <i>x + b</i>. (Reversed basically)</p>
</div>
`, false);

addToRoot(`
<h4 class="aqua">6.3. Standard Way To Graph</h4>\
<p>\
1. Find and plot the vertex using the table above.
2. Pick two <i>x</i>-values to the left and two <i>x</i>-values to the right of the vertex and solve for <i>y</i>.
3. Plot the 5 points and connect them with a smooth U-curve (never a sharp "V").
</p>
`)

addToRoot(`
<h4 id="com7"><a href="#overview">7. Parabola Features & Transforming Quadratic Forms (13pts.)</a></h4>
<h4 class="aqua">7.1. Key Features of a Parabola</h4>
<p>Given a parabola in <i>Vertex Form</i>, <i>y = a(x - h)<sup>2</sup> + k</i>:</p>
<div class="grid" style="--column: 2;">
    <p><b>Feature</b></p>
    <p><b>How to Find It</b></p>
    <p><b>Example:<br><i>y = 2(x - 3)<sup>2</sup> - 8</i></b></p>

    <p><b>Opening Direction</b></p>
    <p>
    Look at the sign of <i>a</i>:<br>
    \u21B3 <i>a > 0</i> (positive): Opens Upward<br>
    \u21B3 <i>a < 0</i> (negative): Opens Downward
    </p>
    <p><i>a = 2 > 0 =></i> Opens Upward</p>

    <p><b>Vertex</b></p>
    <p><i>(h, k)</i> — Flip the sign inside parentheses, keep the sign outside.</p>
    <p><i>(3, -8)</i></p>

    <p><b>Axis of Symmetry (AoS)</b></p>
    <p>Vertical line cutting the parabola in half: <i>x = h</i></p>
    <p><i>x = 3</i></p>

    <p><b>Minimum / Maximum Value</b></p>
    <p>
    Always the <i>y</i>-value of the vertex (<i>k</i>):<br>
    \u21B3 Opens Up => </i> <b>Minimum</b> at <i>y = k</i><br>
    \u21B3 Opens Down => </i> <b>Maximum</b> at <i>y = k</i>
    </p>
    <p><b>Minimum</b> value of <i>-8</i></p>

    <p><b>Zeros / x-intercepts</b></p>
    <p>Set <i>y = 0</i> and solve for <i>x</i> (points where graph crosses the x-axis).</p>
    <p><i>0 = 2(x-3)<sup>2</sup> - 8 => x = 1, 5<br>Points: <i>(1, 0)</i> and <i>(5, 0)</i></i></p>

    <p><b>y-intercept</b></p>
    <p>Set <i>x = 0</i> and solve for <i>y</i> (point where graph crosses the y-axis).</p>
    <p><i>y = 2(0-3)<sup>2</sup> - 8 = 10 => (0, 10)</i></p>

    <p><b>Increasing & Decreasing Intervals</b></p>
    <p>
    Read the graph left to right, split at <i>x = h</i>:<br>
    \u21B3 Opens Up: Decreasing on <i>(-\u221E, h)</i>, Increasing on <i>(h, \u221E)</i><br>
    \u21B3 Opens Down: Increasing on <i>(-\u221E, h)</i>, Decreasing on <i>(h, \u221E)</i>
    </p>
    <p>
    Decreasing: <i>(-\u221E, 3)</i><br>
    Increasing: <i>(3, \u221E)</i>
    </p>
</div>
`, false);

addToRoot(`
<h4 class="aqua">7.2. Transforming Quadratic Equation Forms</h4>
<p>\
To review, these are the forms of quadratic equations:
Standard Form: <i>y = ax<sup>2</sup> + bx + c</i>
Vertex Form: <i>y = a(x-h)<sup>2</sup> + k</i>
</p>
<h4 class="aqua">7.2.1. Standard Form => Vertex Form</h4>
<p>\
1. Group terms that include <i>x</i>.
2. Take the coefficient of the linear term (<i>b</i>), halve it, then square it.
3. Add the solution inside the parenthesis and subtract the solution outside of it.
4. Factor the trinomial (<i>x<sup>2</sup> + bx + c</i> => (x + \u221Ac)<sup>2</sup>)
5. Simplify, take note of the linear term's (<i>b</i>) polarity for <i>h</i>'s polarity.

<b>Example</b>:<i>
y = x<sup>2</sup> - 6x + 5</i>
y = (x<sup>2</sup> - 6x ___) + 5 ___
6 / 2 = 3<sup>2</sup> = 9
y = (x<sup>2</sup> - 6x + 9) + 5 - 9
y = (x - 3)<sup>2</sup> - 4 <small>*Remember to take note of the b's polarity!*</small>
</i>

<b>(Optional Review) Example (when <i>a</i> \u2260 0)</b>:<i>
h = -(b/2a)
y = 2x<sup>2</sup> - 12x + 11
h = -(-12/2(2))
h = -(-12/4)
h = -(-3)
h = 3
x = h
y = 2(3)<sup>2</sup> - 12(3) + 11
y = 2(9) - 36 + 11
y = 18 - 36 + 11
y = -7
y = k
k = -7

a = 2, h = 3, k = -7
y = 2(x - 3)<sup>2</sup> - 7
</i>
<h4 class="aqua">7.2.2. Vertex Form => Standard Form</h4>
<p>\
1. Expand the squared binomial using this formula:
<tab></tab>\u21B3 <i>(x \u00B1 y)<sup>2</sup> = x<sup>2</sup> + 2xy + y<sup>2</sup></i>
2. Apply the distributive property of equality if <i>a</i> is greater than 1.
3. Simplify.

<b>Example</b>:<i>
y = (x - 3)<sup>2</sup> - 4
(x - 3)<sup>2</sup> => x<sup>2</sup> - 6x + 9
y = x<sup>2</sup> - 6x + 9 - 4
y = x<sup>2</sup> - 6x + 5</i>
</i></p>
`);

addToRoot(`
<h4 id="com8"><a href="#overview">8. Effects of Parameters (<i>a, h, k</i>) towards a Parabola (4pts.)</a></h4>
<p>Starting from the parent function <i>y = x<sup>2</sup></i>, every parameter in Vertex Form, <i>y = a(x - h)<sup>2</sup> + k</i>, controls a specific transformation:</p>
<div class="grid" style="--column: 2;">
    <p><b>Parameter</b></p>
    <p><b>What It Controls</b></p>
    <p><b>Effect on the Parabola</b></p>

    <p><b>Sign of <i>a</i></b></p>
    <p><b>Reflection (Flip)</b></p>
    <p>
    <i>If a > 0</i>: Opens upward.<br>
    <i>If a < 0</i>: Opens downward.
    </p>

    <p><b>Size of <i>|a|</i></b></p>
    <p><b>Width (Stretch / Shrink)</b></p>
    <p>
    If <i>|a| > 1</i>: Graph gets narrower (vertical stretch).<br>
    If <i>0 < |a| < 1</i>: Graph gets wider (vertical shrink / compression).
    </p>

    <p><b><i>h</i></b></p>
    <p><b>Horizontal Shift (Left / Right)</b></p>
    <p>
    If <i>x - h</i>: Shifts right by <i>h</i> units.<br>
    If <i>x + h</i>: Shifts left by <i>h</i> units.<br>
    (Also shifts the Axis of Symmetry to <i>x = h</i>).
    </p>

    <p><b><i>k</i></b></p>
    <p><b>Vertical Shift (Up / Down)</b></p>
    <p>
    If <i>+k</i>: Shifts up by <i>k</i> units.<br>
    If <i>-k</i>: Shifts down by <i>k</i> units.<br>
    (Also shifts the minimum/maximum value to <i>y = k</i>).
    </p>
</div>
`, false);

addToRoot(`
<h4 id="com9"><a href="#overview">9. Finding Zeros & Solving Quadratic Equations (4pts.)</a></h4>
<h4 class="aqua">9.1. Finding Zeros Graphically vs. Algebraically</h4>\
<p>\
The zeros of a quadratic function are the x-intercepts, and the <i>x</i>-values where <i>y = 0</i> (where the parabola crosses or touches the x-axis).
<b>Graphically (From a Graph)</b>:
<tab></tab>\u21B3 2 zeros: Parabola crosses the x-axis at two points.
<tab></tab>\u21B3 1 zero: Vertex sits directly on the x-axis.
<tab></tab>\u21B3 0 zeros: Parabola stays completely above or below the x-axis.
<b>Algebraically (From Factored Form <i>y = a(x - r<sub>1</sub>)(x - r<sub>2</sub>)</i>)</b>:
Set each factor equal to <i>0</i> and solve (Zero Product Property).
Example:
<i>y = (x - 4)(x + 2)
<tab></tab>\u21B3 x - 4 = 0</i> and <i>x + 2 = 0
<tab></tab><tab></tab>\u21B3</i> Zeros: <i>x = 4</i> and <i>x = -2</i>
<h4 class="aqua">9.2. Three Algebraic Methods to Solve Quadratic Equations</h4>\
<h4>9.2.1. Extracting Square Roots</h4>\
<p>\
Best used when: There is no <i>bx</i> term (equation looks like <i>ax<sup>2</sup> + c = 0</i> or <i>a(x - h)<sup>2</sup> = k</i>).
Steps: Isolate the squared term, take the square root of both sides, and include <i>\u00B1</i>.
Example: Solve <i>2x<sup>2</sup> - 18 = 0
2x<sup>2</sup>=18
<tab></tab>\u21B3 x<sup>2</sup>=9
<tab></tab><tab></tab>\u21B3 x=\u00B1\u221A9
<tab></tab><tab></tab><tab></tab>\u21B3 x= 3, -3</i>
</p>
<h4>9.2.2. Factoring</h4>\
<p>\
Best used when: The equation is set to <i>0</i> (<i>ax<sup>2</sup> + bx + c = 0</i>) and factors cleanly into integers.
Steps: Set equation to <i>0</i>, factor into two binomials, and set each factor equal to <i>0</i>.
Example: Solve <i>x<sup>2</sup> - 5x - 14 = 0</i>
1. Find two numbers that multiply to <i>-14</i> and add to <i>-5</i>: 
<tab></tab>\u21B3 <i>-7</i> and <i>+2</i>.
2. Factor: <i>(x - 7)(x + 2) = 0</i>
3. Solve each factor: <i>x = 7, -2</i>
</p>
<h4>9.2.3. Using the Quadratic Formula</h4>\
<p>\
Best used when: The equation cannot be factored easily (works on every quadratic equation).
Formula: For <i>ax<sup>2</sup> + bx + c = 0</i>:
</p>
<img src="imgs/quadratic-formula.png" class="q-formula">
<p>Example: 3x<sup>2</sup> - 13x + 4 = 0</p>\
<img src="imgs/q-formula-example.jfif" class="q-formula-example">

<h4 id="com10"><a href="#overview">10. Quadratic Word Problems (3pts.)</a></h4>\
<p>\
When analyzing a quadratic word problem, <b>start by identifying what the variables x and y represent</b> in the story (such as time and height, or width and area), then <b>look closely at what the question is actually asking you to find.</b> 
If the problem uses key words like <i>maximum, minimum, highest, lowest, or peak</i>, it is asking for the vertex (h, k), in where h tells you <i>when</i> or <i>at what measurement it happens</i>, and k gives you the actual maximum or minimum amount. 
On the other hand, if the problem asks when something <i>hits the ground, reaches zero, or asks you to find the dimensions</i> for a given area or total, you need to set up an equation and solve for the zeros (roots), making sure to discard any negative answers that wouldn't make sense in real life (like negative time or negative length).

<b>Example: The product of two consecutive positive integers is <i>72</i>. Find the numbers.</b><i>
Let x be the first integer, then the second integer is x + 1
Meaning:
x = x
y = x + 1
x * y = 72

Then the solution would be: 
x(x + 1) = 72
x<sup>2</sup> + x = 72
x<sup>2</sup> + x - 72 = 0
9 + (-8) = 1
9 * -8 = 72
(x + 9)(x - 8) = 0
<tab></tab>\u21B3 x = -9 or x = 8.
Since they must be positive, the numbers are 8 and 9.
</i></p>
<button id="downloadButton"><a href="Math 9 2nd Term Exam Reviewer.pdf" download="math-reviewer-by-criss.pdf">Download Reviewer!</a></button>

<b>That's all! Thank you for using this website / reviewer and I hope for y'all to have high scores! :D
<i>Sincerely, Criss Larsen C. Cayanan
</i></b>
`);