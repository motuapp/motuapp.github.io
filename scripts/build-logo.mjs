// Builds static/logo.svg: each outline is a filled shape whose width ramps up from the stroke's start, like a pen stroke.
import { writeFileSync } from "node:fs";

const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// Ease-out ramp: widens right from the tip, with no thin plateau.
const ease = (t) => Math.sin((Math.min(Math.max(t, 0), 1) * Math.PI) / 2);
const r = (n) => Math.round(n * 10) / 10;

/** Turns a centre line into a closed outline; `width(s, total)` gives the width at distance s along a line of length total. */
function outline(points, width) {
	const dist = points.map((_, i) => points.slice(1, i + 1).reduce((sum, p, j) => sum + Math.hypot(p[0] - points[j][0], p[1] - points[j][1]), 0));
	const total = dist[dist.length - 1];
	const left = [], right = [];
	points.forEach((p, i) => {
		const a = points[Math.max(i - 1, 0)], b = points[Math.min(i + 1, points.length - 1)];
		const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
		const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
		const h = width(dist[i], total) / 2;
		left.push([p[0] + nx * h, p[1] + ny * h]);
		right.push([p[0] - nx * h, p[1] - ny * h]);
	});
	const pts = [...left, ...right.reverse()].map((q) => `${r(q[0])} ${r(q[1])}`);
	return `M${pts.join("L")}Z`;
}

/** Full width `full`, easing in from `from` over `ramp` units at the start and out to `endFrom` over `endRamp` at the end; 0 keeps that end blunt. */
const pen = (full, ramp, from = 0.12, endRamp = 0, endFrom = 0.12) => (s, total) =>
	full * (ramp ? from + (1 - from) * ease(s / ramp) : 1) * (endRamp ? endFrom + (1 - endFrom) * ease((total - s) / endRamp) : 1);

const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const line = (a, b) => {
	const n = Math.ceil(len(a, b) / 10);
	return Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
};

// Head: a loop starting thin at the seam beside the neck, ending just past it.
const arc = [];
for (let deg = 78; deg >= -282.5; deg -= 4) {
	const t = (deg * Math.PI) / 180;
	arc.push([500 + 208 * Math.cos(t), 401.5 + 208.5 * Math.sin(t)]);
}

const shoulderL = [[411, 662], [160, 820]], shoulderR = [[600, 664], [893, 795]];
const shapes = [
	outline(arc, pen(10, 110, 0.06, 70, 0.15)),
	// The neck lines and the short top of the forearm stay blunt, as drawn.
	outline(line([425, 603], [411, 662]), () => 12.5),
	outline(line([588, 598], [600, 664]), () => 12.5),
	// Shoulders start full at the neck and come to a point at the corner; arms start at a point there and widen.
	outline(line(...shoulderL), pen(11, 0, 1, 60, 0.2)),
	outline(line(...shoulderR), pen(11, 0, 1, 60, 0.2)),
	outline(line([160, 820], [79, 1040]), pen(10.5, 80, 0.2, 40, 0.5)),
	outline(line([893, 795], [1008, 1040]), pen(10.5, 80, 0.2, 40, 0.5)),
	// Crossed arms.
	outline(line([206, 1040], [232, 986]), pen(11.5, 0, 1, 40, 0.15)),
	outline(line([232, 986], [320, 973]), () => 12),
	outline(line([320, 973], [615, 1030]), pen(11.5, 70, 0.15, 50, 0.3)),
	outline(line([493, 1000], [735, 931]), pen(11.5, 70, 0.15, 50, 0.2)),
	outline(line([735, 931], [838, 970]), pen(11.5, 55, 0.15, 35, 0.25)),
	outline(line([838, 970], [826, 1040]), pen(11.5, 40, 0.2, 40, 0.4)),
	// Bridge of the sunglasses.
	outline(Array.from({ length: 13 }, (_, i) => { const t = (Math.PI * i) / 12; return [500 - 22 * Math.cos(t), 392 - 21 * Math.sin(t)]; }), pen(10, 16, 0.4, 16, 0.4))
];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="Motu">
	<title>Motu</title>
	<path fill="#fee492" d="M425 603 411 662 160 820 79 1040H1008L893 795 600 664 588 598Z"/>
	<ellipse fill="#fee492" cx="500" cy="401.5" rx="208" ry="208.5"/>
	<!-- outlines are filled shapes so each stroke can taper like a pen stroke -->
	<path fill="#22201d" d="${shapes.join("")}"/>
	<ellipse fill="#030304" cx="411.5" cy="403" rx="66.5" ry="65"/>
	<ellipse fill="#030304" cx="588.5" cy="403" rx="66.5" ry="65"/>
</svg>
`;
writeFileSync(new URL("../static/logo.svg", import.meta.url), svg);
console.log(`logo.svg ${svg.length} bytes`);
