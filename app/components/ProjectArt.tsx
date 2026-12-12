// Small, scalable project covers. Keep the linework in the SVG coordinate system.
const stars = [
  [26, 30],
  [47, 55],
  [61, 16],
  [157, 25],
  [176, 40],
  [135, 15],
  [30, 74],
  [155, 81],
  [84, 89],
];

function Network() {
  return (
    <>
      <g fill="none" stroke="#5b72ee" strokeWidth="0.9">
        <path d="M0 36H22L38 52H81M0 26H28L44 42H80M24 108V86L49 61H92M48 108V84L65 67H88M200 17H161L138 40H113M200 30H166L147 49H124M200 85H166L140 59H129M200 96H159L132 69H117" />
        {[
          [22, 36],
          [38, 52],
          [28, 26],
          [49, 61],
          [65, 67],
          [161, 17],
          [166, 30],
          [166, 85],
          [159, 96],
        ].map(([x, y]) => (
          <rect key={x + "-" + y} x={x - 2} y={y - 2} width="4" height="4" fill="#fff" />
        ))}
      </g>
      <g className="art-hover">
        <path
          stroke="#131831"
          strokeWidth="2"
          fill="#2248fa"
          d="M100 14L128 25V54L125 64L118 75L100 89L82 75L75 64L72 54V25Z"
        />
        <path fill="#5479ff" d="M100 16L74 26V54L77 64L84 74L100 87Z" />
        <path
          fill="none"
          stroke="#c4d9ff"
          strokeWidth="1"
          d="M100 20L123 29V53L120 62L114 72L100 82L86 72L80 62L77 53V29Z"
        />
        <path
          fill="white"
          stroke="#111530"
          strokeWidth="2"
          d="M81 49L91 40H109L119 49L109 58H91Z"
        />
        <circle cx="100" cy="49" r="9" fill="#111530" />
        <circle cx="103" cy="46" r="3" fill="#fff" />
      </g>
    </>
  );
}
function Landscape() {
  const points = (row: number) =>
    Array.from({ length: 41 }, (_, index) => {
      const x = index * 5,
        y =
          58 +
          row * 2 -
          34 * Math.exp(-(((x - 119 + row * 1.3) / 24) ** 2 + ((row - 7) / 8) ** 2)) -
          18 * Math.exp(-(((x - 49) / 23) ** 2 + ((row - 13) / 6) ** 2)) +
          Math.cos(x / 14 + row / 3) * 4;
      return x + "," + y.toFixed(1);
    }).join(" ");
  return (
    <>
      <circle cx="100" cy="49" r="32" fill="#ffac52" className="art-hover" />
      {Array.from({ length: 26 }, (_, row) => (
        <polygon
          key={row}
          stroke="#422008"
          strokeWidth=".75"
          fill={row % 3 ? "#ffba6e" : "#ffdfaa"}
          points={points(row) + " 200,114 0,114"}
        />
      ))}
      <path d="M119 19V5" stroke="#311e11" strokeDasharray="2 2" />
      <circle cx="119" cy="19" r="3" fill="#fff" stroke="#301b12" strokeWidth="1.5" />
    </>
  );
}
function Satellite() {
  return (
    <>
      <circle cx="112" cy="168" r="93" fill="#79c9b5" stroke="#1a3737" strokeWidth="1.5" />
      <path
        fill="#226158"
        d="M51 98L80 81H91L84 88L100 93L94 100H80L78 106H54ZM121 76L150 84L168 95L172 104H138L130 92L113 89Z"
      />
      <path
        d="M99 62Q117 59 116 43M102 68Q124 65 122 44"
        fill="none"
        stroke="#33776a"
        strokeWidth="1.5"
      />
      <g className="art-hover">
        <g transform="translate(94 43) rotate(-26)" stroke="#102732" strokeWidth="1.7">
          <path fill="#fff" d="M-42 -2H42V2H-42Z" />
          {[-49, 17].map((x) => (
            <g key={x} transform={`translate(${x})`}>
              <path fill="#2458a1" d="M0 -10h32v20H0Z" />
              <path
                fill="none"
                stroke="#a7d9ff"
                strokeWidth=".9"
                d="M0 0H32M8 -10V10M16 -10V10M24 -10V10"
              />
            </g>
          ))}
          <path fill="#fff" d="M-9 -13H9V12H-9Z" />
          <path fill="#eab553" d="M-9 -6H9V8H-9Z" />
          <path fill="#fff" d="M-12 12Q0 25 12 12ZM0 -13V-23" />
          <circle cy="-24" r="2" fill="#fff" />
        </g>
      </g>
    </>
  );
}

export function ProjectArt({ slug }: { slug: string }) {
  return (
    <div className={"cover " + slug} aria-hidden="true">
      <svg viewBox="0 0 200 104" fill="currentColor">
        {stars.map(([x, y], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) scale(${i % 3 ? 0.6 : 1})`}
            d="M-1 -4H1V-1H4V1H1V4H-1V1H-4V-1H-1Z"
          />
        ))}
        {slug === "niryukti" ? <Landscape /> : slug === "sarpulse" ? <Satellite /> : <Network />}
      </svg>
    </div>
  );
}
