// Builds static/logo.svg (tight crop), static/logo-head.svg (head only, for the favicon and header) and assets/motu-avatar.png (centred in a circle for a profile picture; needs ImageMagick) from the same shapes.
// Each outline is a filled shape whose width ramps like a pen stroke. Points below were traced from the original full drawing.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const ease = (t) => Math.sin((Math.min(Math.max(t, 0), 1) * Math.PI) / 2);
const r = (n) => Math.round(n * 10) / 10;
const K = 1.2; // the avatar is framed wider than the logo, so strokes are a little heavier to look the same

function outline(points, width, cuts = {}) {
	const dist = points.map((_, i) => points.slice(1, i + 1).reduce((sum, p, j) => sum + Math.hypot(p[0] - points[j][0], p[1] - points[j][1]), 0));
	const total = dist[dist.length - 1];
	const left = [], right = [];
	points.forEach((p, i) => {
		const a = points[Math.max(i - 1, 0)], b = points[Math.min(i + 1, points.length - 1)];
		const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
		const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
		const h = (width(dist[i], total) * K) / 2;
		let off = 0;
		const cut = i === 0 ? cuts.start : i === points.length - 1 ? cuts.end : undefined;
		if (cut) {
			// Slide the two edge points along the stroke so the end lies on the join line `cut` instead of being square.
			const dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len;
			off = -(nx * h * cut[1] - ny * h * cut[0]) / (dx * cut[1] - dy * cut[0]);
		}
		const tx = (b[0] - a[0]) / len, ty = (b[1] - a[1]) / len;
		left.push([p[0] + nx * h + tx * off, p[1] + ny * h + ty * off]);
		right.push([p[0] - nx * h - tx * off, p[1] - ny * h - ty * off]);
	});
	return `M${[...left, ...right.reverse()].map((q) => `${r(q[0])} ${r(q[1])}`).join("L")}Z`;
}
const pen = (full, ramp, from = 0.12, endRamp = 0, endFrom = 0.12) => (s, total) =>
	full * (ramp ? from + (1 - from) * ease(s / ramp) : 1) * (endRamp ? endFrom + (1 - endFrom) * ease((total - s) / endRamp) : 1);
const line = (a, b) => {
	const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10));
	return Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
};
const path = (...pts) => pts.slice(1).flatMap((p, i) => line(pts[i], p).slice(i ? 1 : 0));

const arc = [];
for (let deg = 78; deg >= -282.5; deg -= 4) {
	const t = (deg * Math.PI) / 180;
	arc.push([500 + 208 * Math.cos(t), 401.5 + 208.5 * Math.sin(t)]);
}

// Key points (logo coordinates).
const neckL = [425, 603], neckL2 = [411, 662], shoulderL = [160, 820], elbowL = [40, 1153], elbowLIn = [195, 1270];
const neckR = [588, 598], neckR2 = [600, 664], shoulderR = [893, 795], elbowR = [1070, 1173], elbowRIn = [902, 1254];
const handTop = [233, 987], handTopEnd = [318, 977];

// Where two strokes meet at a corner, both are cut along the bisector so their outlines join without a notch.
const join = (p, a, b) => {
	const ua = [a[0] - p[0], a[1] - p[1]], ub = [b[0] - p[0], b[1] - p[1]];
	const la = Math.hypot(...ua), lb = Math.hypot(...ub);
	const w = [ua[0] / la + ub[0] / lb, ua[1] / la + ub[1] / lb];
	const lw = Math.hypot(...w);
	return [w[0] / lw, w[1] / lw];
};
const jNeckL = join(neckL2, neckL, shoulderL), jNeckR = join(neckR2, neckR, shoulderR);
const jElL = join(elbowL, shoulderL, elbowLIn), jElR = join(elbowR, shoulderR, elbowRIn), jElLi = join(elbowLIn, elbowL, [548, 1169]);
const jHand = join(handTop, handTopEnd, [165, 1108]);

const cornerEase = (width, full, length) => (s, total) => {
	const t = Math.min(s / length, 1), f = 1 - t * t * (3 - 2 * t);
	return width(s, total) * (1 - f) + full * f;
};

const shapes = [
	outline(arc, pen(10, 110, 0.06, 70, 0.15)),
	outline(line(neckL, neckL2), pen(12.5, 40, 0.6), { end: jNeckL }),
	outline(line(neckR, neckR2), pen(12.5, 40, 0.6), { end: jNeckR }),
	outline(line(neckL2, shoulderL), pen(11, 0, 1, 60, 0.2), { start: jNeckL }),
	outline(line(neckR2, shoulderR), pen(11, 0, 1, 60, 0.2), { start: jNeckR }),
	// Upper arms and elbows.
	// Upper arms and elbows.
	outline(line(shoulderL, elbowL), pen(10.5, 80, 0.2, 40, 0.5), { end: jElL }),
	outline(line(shoulderR, elbowR), pen(10.5, 80, 0.2, 40, 0.5), { end: jElR }),
	outline(line(elbowL, elbowLIn), pen(11, 0, 1, 40, 0.3), { start: jElL, end: jElLi }),
	outline(line(elbowR, elbowRIn), pen(11, 0, 1, 40, 0.3), { start: jElR }),
	// Crossed forearms: the left one passes behind the right one.
	outline(line(elbowLIn, [548, 1169]), pen(11.5, 0, 1, 80, 0.15), { start: jElLi }),
	outline(path([493, 1007], [740, 934], [847, 975], [825, 1072]), pen(11.5, 90, 0.15, 60, 0.25)),
	outline(line(handTopEnd, [937, 1092]), pen(11.5, 70, 0.15, 50, 0.2)),
	// The top of the hand starts at the full width of the stroke beside it and eases into its taper, so the corner flows.
	outline(line(handTop, handTopEnd), cornerEase(pen(12, 30, 0.35, 30, 0.35), 11.5, 50), { start: jHand }),
	outline(path(handTop, [165, 1108], [137, 1133], [254, 1086]), pen(11.5, 0, 1, 40, 0.15), { start: jHand }),
	outline(line([254, 1086], elbowRIn), pen(11.5, 70, 0.15, 50, 0.3)),
	// Bridge of the sunglasses.
	outline(Array.from({ length: 13 }, (_, i) => { const t = (Math.PI * i) / 12; return [500 - 22 * Math.cos(t), 392 - 21 * Math.sin(t)]; }), pen(10, 16, 0.4, 16, 0.4))
];

// The figure ends along the lower edges of the crossed arms.
const body = [neckL, neckL2, shoulderL, elbowL, elbowLIn, [548, 1163], elbowRIn, elbowR, shoulderR, neckR2, neckR];
const art = `	<path fill="#fee492" d="M${body.map((p) => p.join(" ")).join("L")}Z"/>
	<ellipse fill="#fee492" cx="500" cy="401.5" rx="208" ry="208.5"/>
	<path fill="#22201d" d="${shapes.join("")}"/>
	<ellipse fill="#030304" cx="411.5" cy="403" rx="66.5" ry="65"/>
	<ellipse fill="#030304" cx="588.5" cy="403" rx="66.5" ry="65"/>`;
// Head only: the round head with the sunglasses, no neck or body. Same shapes and colours as the full figure.
const headArt = `	<ellipse fill="#fee492" cx="500" cy="401.5" rx="208" ry="208.5"/>
	<path fill="#22201d" d="${shapes[0]}${shapes[shapes.length - 1]}"/>
	<ellipse fill="#030304" cx="411.5" cy="403" rx="66.5" ry="65"/>
	<ellipse fill="#030304" cx="588.5" cy="403" rx="66.5" ry="65"/>`;
const render = (viewBox, content = art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Motu">
	<title>Motu</title>
${content}
</svg>
`;
// Logo: the figure fills a square frame. Avatar: a circle of radius 725 centred on the figure at (555, 727).
writeFileSync(new URL("../static/logo.svg", import.meta.url), render("0 172 1110 1110"));
// Head: a square frame centred on the head (500, 401.5) with a small even margin.
writeFileSync(new URL("../static/logo-head.svg", import.meta.url), render("272 173.5 456 456", headArt));
execFileSync("magick", ["-density", "300", "-background", "none", "svg:-", "-resize", "1024x1024", new URL("../assets/motu-avatar.png", import.meta.url).pathname.replace(/^\/(\w:)/, "$1")], { input: render("-170 2 1450 1450") });
console.log("wrote static/logo.svg, static/logo-head.svg and assets/motu-avatar.png");
