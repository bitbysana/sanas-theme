import { $$, make } from "./dom.mjs";

const NS = "http://www.w3.org/2000/svg";

const shape = (tag, attrs = {}, parent) => {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
  parent?.append(node);
  return node;
};

const label = (parent, text, attrs) => {
  shape("text", attrs, parent).textContent = text;
};

const tone = (number) => `var(--chart-${number})`;

const writer = ({ prefix = "", suffix = "" }) => {
  const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
  const exact = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
  return {
    axis: (value) => prefix + compact.format(value) + suffix,
    full: (value) => prefix + exact.format(value) + suffix,
  };
};

const niceTop = (max) => {
  const power = 10 ** Math.floor(Math.log10(max));
  const step = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((n) => n * power >= max);
  return step * power;
};

const curve = (points) =>
  points.reduce((path, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = points[i - 1];
    const middle = (px + x) / 2;
    return `${path} C${middle} ${py} ${middle} ${y} ${x} ${y}`;
  }, "");

const fade = (svg, number, from, to) => {
  const id = `fade-${Math.random().toString(36).slice(2, 9)}`;
  const gradient = shape("linearGradient", { id, x1: 0, x2: 0, y1: 0, y2: 1 }, shape("defs", {}, svg));
  shape("stop", { offset: 0, "stop-color": tone(number), "stop-opacity": from }, gradient);
  shape("stop", { offset: 1, "stop-color": tone(number), "stop-opacity": to }, gradient);
  return `url(#${id})`;
};

const tooltip = (box) => {
  const tip = make("div", "chart-tip");
  tip.hidden = true;
  box.append(tip);

  return {
    hide: () => (tip.hidden = true),
    show: (title, lines, x, y) => {
      const heading = make("b", "", title);
      const rows = lines.map(([name, value, number]) => {
        const row = make("p");
        const swatch = make("span", "swatch");
        swatch.style.setProperty("--tone", tone(number));
        row.append(swatch, name, make("b", "", value));
        return row;
      });

      tip.replaceChildren(heading, ...rows);
      tip.hidden = false;
      const left = x + tip.offsetWidth + 18 > box.clientWidth ? x - tip.offsetWidth - 14 : x + 14;
      const top = Math.max(0, Math.min(y - tip.offsetHeight / 2, box.clientHeight - tip.offsetHeight));
      tip.style.transform = `translate(${Math.max(0, left)}px, ${top}px)`;
    },
  };
};

const axes = (svg, { width, height, labels, format, top, x }) => {
  const frame = { left: 44, right: width - 8, top: 10, bottom: height - 28 };
  const y = (value) => frame.bottom - (value / top) * (frame.bottom - frame.top);

  [0, 0.25, 0.5, 0.75, 1].forEach((part) => {
    const line = y(top * part);
    shape("line", { class: "gridline", x1: frame.left, x2: frame.right, y1: line, y2: line }, svg);
    label(svg, format.axis(top * part), { x: frame.left - 10, y: line + 4, "text-anchor": "end" });
  });

  const every = Math.ceil(labels.length / Math.max(2, Math.floor((frame.right - frame.left) / 46)));
  labels.forEach((text, i) => {
    if (i % every === 0) label(svg, text, { x: x(i, frame), y: height - 6, "text-anchor": "middle" });
  });

  return { ...frame, y };
};

const watch = (svg, count, find, enter, leave) => {
  svg.addEventListener("pointermove", (event) => {
    const spot = event.clientX - svg.getBoundingClientRect().left;
    enter(Math.max(0, Math.min(count - 1, find(spot))));
  });
  svg.addEventListener("pointerleave", leave);
  svg.addEventListener("pointercancel", leave);
};

const line = (box, svg, config, { width, height }) => {
  const { labels, series } = config;
  const format = writer(config);
  const tip = tooltip(box);
  const top = niceTop(Math.max(...series.flatMap(({ values }) => values)));
  const x = (i, { left, right }) => left + 10 + (i * (right - left - 20)) / (labels.length - 1);
  const frame = axes(svg, { width, height, labels, format, top, x });

  const cross = shape("line", { class: "cross", y1: frame.top, y2: frame.bottom, visibility: "hidden" }, svg);

  const marks = series.map(({ values, tone: number, previous, area }) => {
    const points = values.map((value, i) => [x(i, frame), frame.y(value)]);
    const path = curve(points);

    if (area) {
      const fill = `${path} L${points.at(-1)[0]} ${frame.bottom} L${points[0][0]} ${frame.bottom}Z`;
      shape("path", { d: fill, fill: fade(svg, number, 0.24, 0) }, svg);
    }

    shape("path", { d: path, class: previous ? "series previous" : "series", stroke: tone(number) }, svg);
    return shape("circle", { class: "marker", r: 5, fill: tone(number), visibility: "hidden" }, svg);
  });

  const leave = () => {
    tip.hide();
    [cross, ...marks].forEach((node) => node.setAttribute("visibility", "hidden"));
  };

  watch(
    svg,
    labels.length,
    (spot) => Math.round(((spot - frame.left - 10) / (frame.right - frame.left - 20)) * (labels.length - 1)),
    (i) => {
      const spot = x(i, frame);
      cross.setAttribute("x1", spot);
      cross.setAttribute("x2", spot);
      marks.forEach((mark, s) => {
        mark.setAttribute("cx", spot);
        mark.setAttribute("cy", frame.y(series[s].values[i]));
      });
      [cross, ...marks].forEach((node) => node.setAttribute("visibility", "visible"));
      tip.show(
        labels[i],
        series.map(({ name, values, tone: number }) => [name, format.full(values[i]), number]),
        spot,
        frame.y(series[0].values[i]),
      );
    },
    leave,
  );
};

const bars = (box, svg, config, { width, height }) => {
  const { labels, series } = config;
  const format = writer(config);
  const tip = tooltip(box);
  const top = niceTop(Math.max(...series.flatMap(({ values }) => values)));
  const slot = ({ left, right }) => (right - left) / labels.length;
  const x = (i, frame) => frame.left + slot(frame) * (i + 0.5);
  const frame = axes(svg, { width, height, labels, format, top, x });
  const wide = Math.min(20, (slot(frame) * 0.62) / series.length);

  const groups = labels.map((_, i) => {
    const group = shape("g", { class: "bar" }, svg);
    series.forEach(({ values, tone: number }, s) => {
      const left = x(i, frame) + (s - series.length / 2) * (wide + 2) + 1;
      const up = frame.y(values[i]);
      const round = Math.min(4, wide / 2, frame.bottom - up);
      const d = `M${left} ${frame.bottom}V${up + round}q0 ${-round} ${round} ${-round}h${wide - round * 2}q${round} 0 ${round} ${round}V${frame.bottom}Z`;
      shape("path", { d, fill: tone(number) }, group);
    });
    return group;
  });

  watch(
    svg,
    labels.length,
    (spot) => Math.floor((spot - frame.left) / slot(frame)),
    (i) => {
      box.classList.add("active");
      groups.forEach((group, g) => group.classList.toggle("on", g === i));
      tip.show(
        labels[i],
        series.map(({ name, values, tone: number }) => [name, format.full(values[i]), number]),
        x(i, frame) + wide,
        frame.y(series[0].values[i]),
      );
    },
    () => {
      box.classList.remove("active");
      tip.hide();
    },
  );
};

const ring = (box, svg, config, { width, height }) => {
  const format = writer(config);
  const tip = tooltip(box);
  const total = config.parts.reduce((sum, { value }) => sum + value, 0);
  const size = Math.min(width, height) / 2 - 4;
  const thick = Math.max(16, size * 0.2);
  const reach = size - thick / 2;
  const middle = [width / 2, height / 2];

  const centre = make("div", "centre");
  centre.append(make("b", "", format.full(total)), make("span", "small", config.caption));
  box.append(centre);

  let turn = -Math.PI / 2;
  config.parts.forEach(({ name, value, tone: number }) => {
    const sweep = (value / total) * Math.PI * 2;
    const space = 1.5 / reach;
    const at = (angle) => [middle[0] + reach * Math.cos(angle), middle[1] + reach * Math.sin(angle)];
    const [from, to] = [at(turn + space), at(turn + sweep - space)];
    const slice = shape(
      "path",
      {
        class: "slice",
        fill: "none",
        stroke: tone(number),
        "stroke-width": thick,
        d: `M${from} A${reach} ${reach} 0 ${sweep > Math.PI ? 1 : 0} 1 ${to}`,
      },
      svg,
    );

    const spot = at(turn + sweep / 2);
    slice.addEventListener("pointerenter", () => {
      box.classList.add("active");
      slice.classList.add("on");
      tip.show(name, [["Share", `${Math.round((value / total) * 100)}%`, number]], ...spot);
    });
    slice.addEventListener("pointerleave", () => {
      box.classList.remove("active");
      slice.classList.remove("on");
      tip.hide();
    });
    turn += sweep;
  });
};

const spark = (box, svg, { values, tone: number }, { width, height }) => {
  const low = Math.min(...values);
  const span = Math.max(...values) - low || 1;
  const points = values.map((value, i) => [
    3 + (i * (width - 6)) / (values.length - 1),
    height - 5 - ((value - low) / span) * (height - 10),
  ]);
  const path = curve(points);

  shape("path", { d: `${path} L${width - 3} ${height} L3 ${height}Z`, fill: fade(svg, number, 0.2, 0) }, svg);
  shape("path", { d: path, class: "series", stroke: tone(number) }, svg);
};

const kinds = { line, bars, ring, spark };

const draw = (box) => {
  const size = { width: box.clientWidth, height: box.clientHeight };
  if (!size.width) return;

  const config = JSON.parse(box.dataset.chart);
  const svg = shape("svg", { viewBox: `0 0 ${size.width} ${size.height}`, "aria-hidden": "true" });
  box.classList.remove("active");
  box.replaceChildren(svg);
  kinds[config.kind](box, svg, config, size);
};

const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => draw(target)));

$$("[data-chart]").forEach((box) => observer.observe(box));

$$("[data-chart-switch]").forEach((group) =>
  group.addEventListener("click", (event) => {
    const button = event.target.closest("[data-chart-config]");
    if (!button) return;

    const box = document.getElementById(group.dataset.chartSwitch).querySelector("[data-chart]");
    $$("button", group).forEach((item) => item.setAttribute("aria-pressed", item === button));
    box.dataset.chart = button.dataset.chartConfig;
    draw(box);
  }),
);
