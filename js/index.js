const { mathRoot } = $.idCamelToKebab;

const trapezoidProperties = [
    "Has 1 pair of non-parallel sides (the legs).",
    "Has 1 pair of parallel sides (the bases).",
    "Consecutive angles of the same leg are supplementary."
];

const kiteProperties = [
    "Has 2 distinct, congruent, adjacent sides.",
    "Has 2 diagonals, longer one being the line of symmetry.",
    "1 pair of opposite angles are congruent (located where non-equal sides meet).",
    "The diagonals are perpendicular.",
    "The longer diagonal bisects the opposite angles.",
    "The longer diagonal bisects the other."
];

const isoscelesTrapezoid = [
    "Legs (non-parallel sides) are congruent (equal).",
    "Base angles are congruent (the top two angles match and the bottom two angles match).",
    "Adjacent angles between the parallel bases add up to 180\u00B0(supplementary).",
    "Diagonals are congruent."
];

const kiteProperties2 = [
    "Two pairs of adjacent sides are congruent.",
    "One pair of opposite angles (between the unequal sides) is congruent.",
    "Diagonals intersect at a 90\u00B0 angle (perpendicular).",
    "The main diagonal bisects (cuts in half) the cross diagonal and the angles at its ends."
];

function insertList(array){
    const { ul } = $.element;

    array.forEach(property => {
        const { li } = $.element;
        li.textContent = property;
        ul.appendChild(li);
    });

    mathRoot.appendChild(ul);
}

const addToRoot = (string, newLineBreak=true) => mathRoot.innerHTML += newLineBreak ? string.replaceAll("\n","<br>") : string;
 

addToRoot(`\
<h3>Overview for topics that are included in the Term Exam:</h3>\
<p>\

<b>Trapezoid & Kite Properties (3pts.)</b>
Analyze the relationships of the properties of trapezoids and kites by looking at how their sides, angles, and diagonals relate to each other.

<b>Reasoning & Quadrilateral Problems (3pts.)</b>
Solve problems using the properties of trapezoids and kites. Tell the difference between inductive reasoning (using patterns) and deductive reasoning (using facts and rules) when making proofs.

<b>Triangle Congruence & CPCTC (3pts.)</b>
Use geometry rules to prove that two triangles are congruent (identical). Apply CPCTC (Corresponding Parts of Congruent Triangles are Congruent) to show that matching parts of congruent triangles are equal.

<b>Special Triangle Theorems (3pts.)</b>
Solve geometric problems using specific rules for right triangles, isosceles triangles, perpendicular bisectors, and triangle midlines.

<b>Constructions & Two-Column Proofs (10pts.)</b>
Draw geometric figures (like segments, angles, and triangle centers) and explain why each step works. Write formal two-column proofs to show that triangles or their matching parts are congruent, containing statements and reasons.

<b>Modeling & Basic Quadratic Graphs (4pts.)</b>
Use quadratic equations to represent real-world situations. Graph basic quadratic equations on a coordinate plane.

<b>Parabola Features & Equation Forms (13pts.)</b>
Identify key parts of a parabola, such as its vertex (turning point), intercepts, and direction, from a graph or equation. Convert quadratic equations between standard form and vertex form.

<b>Graphing & Transforming Parabolas (4pts.)</b>
Sketch the graph of a quadratic equation. Explain how changing the numbers (a, h, and k) in vertex form shifts, stretches, or flips the curve.

<b>Quadratic Word Problems (3pts.)</b>
Apply quadratic functions and equations to solve real-life word problems.
</p>
`);

addToRoot(`\
<h4>Trapezoid & Kite Properties</h4>\
<h5>Trapezoid: </h5>\
<img src="imgs/Trapezoid.png" class="trapezoid">
`);

insertList(trapezoidProperties);

addToRoot(`
<h5>Kite: </h5>\
<img src="imgs/Kite.png" class="kite">
`);

insertList(kiteProperties);

addToRoot(`
<h4>Reasoning & Quadrilateral Problems</h4>\
<h5>Isosceles Trapezoid: </h5>\
`);

insertList(isoscelesTrapezoid);

addToRoot(`
<p>Trapezoid Midsegment (Median) Formula:</p>
<img src="imgs/median-formula.png">
<h5>Kite: </h5>\
`);

insertList(kiteProperties2);

addToRoot(`
<br>
<h5>Inductive vs. Deductive Reasoning</h5>
<div class="grid">
    <p><b>Feature</b></p>
    <p><b>Inductive Reasoning</b></p>
    <p><b>Deductive Reasoning</b></p>

    <p><b>How it works</b></p>
    <p>Starts with specific examples/patterns to form a general rule.</p>
    <p>Starts with general rules/facts/theorems to reach a specific conclusion.</p>

    <p><b>Reliability</b></p>
    <p>Conclusion is probable (can be proven false with one counterexample).</p>
    <p>Conclusion is guaranteed true (if the starting facts are true).</p>

    <p><b>Example</b></p>
    <p>"I measured 3 triangles and their angles added up to 180\u00B0. Therefore, all triangles have 180\u00B0."</p>
    <p>"All kites have perpendicular diagonals. Shape ABCD is a kite. Therefore, its diagonals form a 90\u00B0 angle."</p>
</div>
`, false);

addToRoot(`
<h4>Triangle Congruence & CPCTC</h4>\
<h5>Undefined vs. Defined Terms</h5>\
<p>\
<b>Undefined Terms (described, not formally defined):</b>

• Point (location)
• Line (straight path extending endlessly)
• Plane (flat surface extending endlessly).

<b>Defined Terms (built from undefined terms):</b>

• Midpoint: Divides a segment into two equal parts.
• Angle Bisector: A ray that divides an angle into two equal angles.
• Perpendicular Lines: Lines that intersect to form 90\u00B0 right angles.
</p>
<h5>Common Postulates & Theorems:</h5>\
<p>
• Reflexive Property: A side or angle is congruent to itself (AB \u2245 AB). Used when two triangles share a side or angle.
• Vertical Angles Theorem: Opposite angles formed by two intersecting lines are always congruent.
• Segment / Angle Addition Postulate: The sum of the parts equals the whole (AB + BC = AC).
• Alternate Interior Angles Theorem: When parallel lines are cut by a transversal, the inside "Z-angles" are congruent.
</p>
`);

addToRoot(`\
<h5>Triangle Congruence</h5>
<div class="grid">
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