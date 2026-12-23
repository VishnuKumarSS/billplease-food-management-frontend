import { kindOf } from "@/lib/dish";

const INK = "#1f1f23";
const line = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" };
const toast = { stroke: "#cf8238", strokeWidth: 2, strokeLinecap: "round", fill: "none" };

/** Light on the steel rim. */
const Shine = () => (
  <path d="M13.5 45A49.5 49.5 0 0 1 32 19M39 15A49.5 49.5 0 0 1 45 12.8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
);

const Plate = () => (
  <>
    <circle cx="60" cy="60" r="54" fill="#e6e9ed" {...line} />
    <circle cx="60" cy="60" r="45" fill="#f6f7f9" stroke="#c3c9d0" strokeWidth="1.5" />
    <Shine />
  </>
);

const Bowl = ({ x, y, r = 12, fill }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#e6e9ed" {...line} />
    <circle cx={x} cy={y} r={r - 3.5} fill={fill} />
  </>
);
const COCONUT = "#fffaf0";
const SAMBAR = "#e98b4c";
const MINT = "#9dc48a";

const Leaf = ({ x, y, turn = 0 }) => (
  <path
    transform={`translate(${x} ${y}) rotate(${turn})`}
    d="M-7 0Q0-6 7 0Q0 6-7 0Z"
    fill="#7dab68"
    stroke={INK}
    strokeWidth="1.4"
    strokeLinejoin="round"
  />
);

/** A mound of rice. The grains sit on a sunflower spiral, so they never clump. */
const Rice = ({ fill, grain, children }) => (
  <>
    <path
      d="M60 25C74 23 88 32 92 45C98 58 94 74 84 84C74 94 56 97 43 90C29 84 23 70 26 55C28 39 43 27 60 25Z"
      fill={fill}
      {...line}
    />
    {Array.from({ length: 34 }, (_, i) => {
      const turn = i * 137.5;
      const far = 5.1 * Math.sqrt(i + 0.6);
      const x = 60 + far * Math.cos((turn * Math.PI) / 180);
      const y = 60 + far * Math.sin((turn * Math.PI) / 180);
      return (
        <path
          key={i}
          d="M-2.6 0H2.6"
          transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(turn * 1.7) % 180})`}
          stroke={grain}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    })}
    {children}
  </>
);

const Cup = ({ fill, foam, bubbles = false }) => (
  <g transform="translate(60 60) scale(1.08) translate(-60 -60)">
    <circle cx="60" cy="60" r="50" fill="#e6e9ed" {...line} />
    <circle cx="60" cy="60" r="42" fill="#f6f7f9" stroke="#c3c9d0" strokeWidth="1.5" />
    <g transform="translate(60 60) scale(0.926) translate(-60 -60)">
      <Shine />
    </g>
    <circle cx="60" cy="60" r="31" fill="#e6e9ed" {...line} />
    <circle cx="60" cy="60" r="25.5" fill={foam} stroke={INK} strokeWidth="1.5" />
    <path d="M44 63C43 51 53 42 64 44C75 46 80 57 75 67C70 77 58 79 51 73C47 70 45 67 44 63Z" fill={fill} />
    {bubbles &&
      [[52, 50, 3], [58, 47, 2], [70, 70, 2.6], [64, 74, 1.8], [74, 63, 1.8]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={foam} />
      ))}
  </g>
);

const roll = (filled) => (
  <>
    <Plate />
    <Bowl x={42} y={35} fill={COCONUT} />
    <Bowl x={80} y={87} r={13} fill={SAMBAR} />
    <g transform="rotate(-24 60 62)">
      <path d="M12 50Q8 62 12 74H106Q112 62 106 50Z" fill="#f4bd68" {...line} />
      <path d="M12 58H104" stroke="#f9d696" strokeWidth="5" strokeLinecap="round" />
      <path d="M24 67H40M50 69H58M68 66H88M34 53H44M74 53H82" {...toast} />
      <ellipse cx="106.5" cy="62" rx="5" ry="12" fill={filled ? "#f5d978" : "#dc9a4b"} {...line} />
      {filled && <path d="M104 57H109M104.5 63H108.500M105 68H108" stroke="#c98a2b" strokeWidth="1.8" strokeLinecap="round" />}
    </g>
  </>
);

const DRAWINGS = {
  masalaDosa: roll(true),
  dosa: (
    <>
      <Plate />
      <Bowl x={33} y={43} fill={COCONUT} />
      <Bowl x={87} y={43} fill={MINT} />
      <path d="M60 14L95 84Q60 101 25 84Z" fill="#f4bd68" {...line} />
      <path d="M60 14L73 91.5" {...line} fill="none" strokeWidth="1.6" />
      <path d="M52 48Q57 50 62 48M44 64Q53 68 62 66M37 79Q50 85 64 83M75 62L80 60M78 78L86 75" {...toast} />
    </>
  ),
  ravaDosa: (
    <>
      <Plate />
      <Bowl x={46} y={32} fill={COCONUT} />
      <Bowl x={74} y={32} fill={SAMBAR} />
      <path d="M13 53Q17 49 22 52L98 52Q104 49 107 53C108 80 86 101 60 101C34 101 12 80 13 53Z" fill="#f4bd68" {...line} />
      <path d="M24 60C27 78 42 90 60 90C78 90 93 78 96 60" {...toast} strokeDasharray="7 6" />
      {[[34, 61, 3], [47, 66, 2.4], [58, 60, 3], [71, 66, 2.6], [84, 61, 3], [41, 76, 2.6], [54, 77, 3.2], [66, 78, 2.2], [78, 74, 3]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff3d9" stroke="#cf8238" strokeWidth="1.4" />
      ))}
    </>
  ),
  uthappam: (
    <>
      <Plate />
      <circle cx="60" cy="60" r="37" fill="#eeb05c" {...line} />
      <circle cx="60" cy="60" r="31" fill="#fbe3b2" />
      {[[48, 46, 10], [72, 50, 70], [58, 64, 130], [44, 68, 200], [74, 74, 300], [60, 83, 20]].map(([x, y, turn]) => (
        <path key={x} transform={`translate(${x} ${y}) rotate(${turn})`} d="M-6 2A6.5 6.5 0 0 1 6 2" fill="none" stroke="#b9688a" strokeWidth="2.6" strokeLinecap="round" />
      ))}
      {[[60, 38], [38, 56], [82, 62], [52, 78], [67, 58]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.3" fill="#7dab68" />
      ))}
      {[[53, 55], [70, 40], [66, 71], [40, 78]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.3" fill="#dd6b4a" />
      ))}
    </>
  ),
  idli: (
    <>
      <Plate />
      {[[43, 42], [77, 42], [43, 77]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="17.5" fill="#fffdf8" {...line} />
          <circle cx={x} cy={y} r="11.5" fill="#f7f1e4" />
          <circle cx={x - 1.5} cy={y - 1.5} r="10" fill="#fffdf8" />
        </g>
      ))}
      <Bowl x={77} y={77} r={16} fill={SAMBAR} />
      <Leaf x={77} y={77} turn={-30} />
    </>
  ),
  vada: (
    <>
      <Plate />
      <Bowl x={80} y={38} r={13} fill={COCONUT} />
      {[[43, 49], [70, 76]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0-21C9-22 19-15 21-5C23 6 16 18 5 21C-6 23-18 17-21 6C-23-6-13-20 0-21Z" fill="#dc9a4b" {...line} />
          <circle r="6" fill="#f6f7f9" {...line} />
          <path d="M-13-6Q-10-12-4-14M8-14Q14-10 15-4M-13 8Q-9 14-3 15M11 10L14 5" stroke="#a9622a" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </>
  ),
  pongal: (
    <>
      <Plate />
      <Rice fill="#f8dd86" grain="#e8bf55">
        {[[50, 45, 20], [73, 56, 120], [52, 73, 260]].map(([x, y, turn]) => (
          <path key={x} transform={`translate(${x} ${y}) rotate(${turn})`} d="M-8 1C-7-7 7-7 8 1C8 4 4 4 3 2C1-1-1-1-3 2C-4 4-8 4-8 1Z" fill="#fff0cf" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        ))}
        <Leaf x={67} y={39} turn={30} />
        <Leaf x={38} y={60} turn={100} />
        <path d="M60 58h.01M70 74h.01M44 54h.01M80 46h.01M62 85h.01" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      </Rice>
    </>
  ),
  lemonRice: (
    <>
      <Plate />
      <Rice fill="#fbe795" grain="#e6cb5e">
        {[[48, 48, 30], [72, 48, 100], [60, 63, 160], [44, 72, 60], [76, 73, 20]].map(([x, y, turn]) => (
          <ellipse key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${turn})`} rx="5" ry="3.4" fill="#d9975a" stroke={INK} strokeWidth="1.4" />
        ))}
        <Leaf x={60} y={39} turn={10} />
        <Leaf x={60} y={82} turn={150} />
      </Rice>
    </>
  ),
  rice: (
    <>
      <Plate />
      <Rice fill="#fffdf8" grain="#ddd4c3">
        <Leaf x={54} y={50} turn={20} />
        <Leaf x={70} y={68} turn={110} />
      </Rice>
    </>
  ),
  biryani: (
    <>
      <Plate />
      <Rice fill="#f3b765" grain="#fbe6bd">
        {[[50, 48], [71, 65]].map(([x, y]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="10" ry="8" fill="#fffdf8" {...line} />
            <circle cx={x} cy={y} r="4" fill="#f5b83d" />
          </g>
        ))}
        <Leaf x={70} y={43} turn={40} />
        <Leaf x={48} y={74} turn={150} />
      </Rice>
    </>
  ),
  bread: (
    <>
      <Plate />
      <Bowl x={86} y={40} r={14} fill={SAMBAR} />
      <circle cx="54" cy="65" r="31" fill="#f6d9a0" {...line} />
      <path d="M54 65C58 60 64 66 59 71C52 77 43 70 45 61C48 50 64 48 70 58C76 70 66 83 53 83C40 83 33 72 34 61" {...toast} />
    </>
  ),
  curry: (
    <>
      <circle cx="60" cy="60" r="50" fill="#e6e9ed" {...line} />
      <circle cx="60" cy="60" r="41" fill={SAMBAR} stroke={INK} strokeWidth="1.5" />
      <path d="M36 62C42 44 66 38 76 52C84 65 66 80 54 72C46 66 54 56 62 60" fill="none" stroke="#fbe3c0" strokeWidth="4" strokeLinecap="round" />
      <Leaf x={78} y={74} turn={-40} />
      <Leaf x={46} y={42} turn={30} />
    </>
  ),
  coffee: <Cup fill="#a56b41" foam="#ecd0a8" bubbles />,
  drink: <Cup fill="#f3a65a" foam="#f8c78c" />,
  plate: (
    <>
      <Plate />
      <path d="M44 38V50Q44 56 48 56Q52 56 52 50V38M48 38V84" fill="none" {...line} />
      <path d="M72 58V84M72 38C66 38 65 45 65 49C65 55 68 58 72 58C76 58 79 55 79 49C79 45 78 38 72 38Z" fill="#e6e9ed" {...line} />
    </>
  ),
};

/** A drawing of the dish seen from above, picked from the words in its name. */
const Dish = ({ name, className = "" }) => (
  <svg viewBox="0 0 120 120" className={`shrink-0 ${className}`} aria-hidden="true">
    {DRAWINGS[kindOf(name)]}
  </svg>
);

export default Dish;
