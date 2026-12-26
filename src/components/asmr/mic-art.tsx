import type { MicId } from "@/lib/asmr/play/catalog";

export const micLabels: Record<MicId, string> = {
  ku100: "Neumann KU 100",
  threedio: "3Dio",
  tascam: "Tascam DR-05X",
  yeti: "Blue Yeti",
  stereo: "Stereo 2D",
  silicone: "Soft Ear",
  canal: "In-Ear Pair",
  xy: "X/Y 90°",
  ortf: "ORTF Pair",
  ms: "Mid / Side",
  ribbon: "Ribbon",
  tube: "Tube Condenser",
  dynamic: "Broadcast Dynamic",
  shotgun: "Shotgun",
  boundary: "Boundary Mic",
};

const metal = "url(#mic-metal)",
  black = "url(#mic-black)",
  grid = "url(#mic-mesh)",
  copper = "#eba573";
const sides = [-1, 1];

function Ear({ side, light }: { side: number; light: boolean }) {
  return (
    <g transform={`translate(${side * 72} 0) scale(${side} 1)`}>
      <path
        d="M-9 11 C-13 -9 -14 -23 -1 -26 C15 -29 17 -13 13 -2 C11 5 7 10 6 17 Q4 28 -4 24 Q-11 22 -9 11Z"
        fill={light ? "url(#mic-ivory)" : black}
        stroke={light ? "#fff5de" : "#978b7f"}
        strokeWidth=".8"
      />
      <g stroke={light ? "#ae8c73" : "#91867b"} strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M-7 -9 C-9 -24 12 -27 10 -10 Q9 -3 5 3 L2 12" />
        <path d="M-4 -14 C5 -11 7 -4 1 1 C-3 4 6 10 -3 14 M3 -8 L5 -14" />
      </g>
      <ellipse rx="3.3" ry="4.6" fill="#171311" stroke={copper} strokeWidth=".7" />
    </g>
  );
}

function Head() {
  return (
    <>
      <path d="M-29 32 L-32 62 H32 L29 32" fill={black} stroke="#60564c" />
      <path
        d="M-63 -5 C-62 -54 -45 -80 0 -80 S62 -54 63 -5 L55 19 L30 49 Q0 64 -30 49 L-55 19Z"
        fill="url(#mic-head)"
        stroke="#766c60"
      />
      {sides.map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path
            d="M0 -24 L15 -31 L49 -24 L37 -15 L14 -15 L6 -19 L10 6 L0 12Z"
            fill="#161616"
            opacity=".68"
          />
          <path
            d="M6 -19 L14 -15 L37 -15 L46 -19 L43 4 L13 29 L0 24 L0 12 L10 6Z"
            fill="#82766a"
            opacity={s < 0 ? 0.25 : 0.1}
          />
          <path d="M11 9 L28 34 L20 44" stroke="#aaa093" opacity=".27" fill="none" />
          <path d="M58 -19 L64 -18 L65 19 L53 21Z" fill={black} />
        </g>
      ))}
      <path d="M-5 -20 L0 -23 L7 5 L0 10 L-10 6Z" fill="#6e665c" />
      <path d="M0 -21 L7 5 L0 10Z" fill="#242222" />
      <path d="M-13 25 Q0 22 13 25 L0 27Z" fill="#121212" />
      <path d="M-14 33 Q0 37 14 33" stroke="#877b70" fill="none" opacity=".45" />
      {sides.map((s) => (
        <Ear key={s} side={s} light={false} />
      ))}
    </>
  );
}

function Binaural() {
  return (
    <>
      <rect x="-9" y="22" width="18" height="40" fill={metal} />
      <rect x="-18" y="26" width="36" height="10" rx="3" fill={black} />
      <rect x="-56" y="-26" width="112" height="52" rx="6" fill={black} stroke="#897b6e" />
      <rect x="-43" y="-20" width="86" height="40" rx="4" fill="#171717" stroke="#4a4640" />
      {sides.map((s) => (
        <g key={s}>
          <ellipse cx={s * 60} rx="14" ry="40" fill="url(#mic-ivory)" stroke="#ead8be" />
          <Ear side={s} light />
          <circle cx={s * 33} cy="-13" r="2" fill={metal} />
          <circle cx={s * 33} cy="13" r="2" fill={metal} />
        </g>
      ))}
      <text y="5" fill="#eee0cf" fontSize="15" fontWeight="600" textAnchor="middle">
        3Dio
      </text>
      <circle cy="14" r="1.5" fill={copper} />
    </>
  );
}

function Capsule() {
  return (
    <>
      <rect x="-13" y="-34" width="26" height="51" rx="11" fill={metal} stroke="#b2a799" />
      <rect x="-12" y="-33" width="24" height="33" rx="10" fill={grid} />
      <rect x="-13" y="-7" width="26" height="5" fill={metal} />
      <rect x="-12" y="2" width="24" height="3" fill="#292727" />
      <rect x="-10" y="11" width="20" height="21" rx="3" fill={black} />
    </>
  );
}

function Recorder() {
  return (
    <>
      {sides.map((s) => (
        <g key={s} transform={`translate(${22 * s} -41) rotate(${27 * s}) scale(.79)`}>
          <Capsule />
        </g>
      ))}
      <rect x="-32" y="-31" width="64" height="96" rx="9" fill={black} stroke="#86796a" />
      <rect x="-27" y="-27" width="54" height="88" rx="5" fill="#222223" />
      <text y="-18" textAnchor="middle" fontSize="7" fill="#e6dcd3" letterSpacing="1">
        TASCAM
      </text>
      <rect
        x="-22"
        y="-13"
        width="44"
        height="23"
        rx="2"
        fill="#bfcdaf"
        stroke="#080909"
        strokeWidth="2"
      />
      <text y="-4" textAnchor="middle" fill="#343a31" fontSize="6" fontFamily="monospace">
        00:00:00
      </text>
      <path d="M-17 0H15 M-17 4H9" stroke="#3c4a37" strokeWidth="2" strokeDasharray="2 1" />
      <circle cy="37" r="15" fill={black} stroke="#938e85" />
      <circle cy="37" r="9" fill="#18191a" stroke="#817768" />
      <path d="M-2 33 L4 37 L-2 41Z" fill="#e9ded3" />
      <circle cx="16" cy="17" r="4" fill="#d05640" stroke="#a89f94" />
      <rect x="-19" y="14" width="7" height="6" rx="1" fill="#807970" />
    </>
  );
}

function Yeti() {
  return (
    <>
      <ellipse cy="59" rx="47" ry="7" fill={metal} />
      <rect x="-13" y="42" width="26" height="17" fill={metal} />
      <path
        d="M-39 -4V26Q-39 44 -21 44H21Q39 44 39 26V-4"
        fill="none"
        stroke={metal}
        strokeWidth="8"
      />
      {sides.map((s) => (
        <rect
          key={s}
          x={s * 38 - 10}
          y="-11"
          width="20"
          height="15"
          rx="4"
          fill={black}
          stroke="#8d8073"
        />
      ))}
      <rect x="-27" y="-78" width="54" height="111" rx="26" fill={metal} stroke="#c3b9af" />
      <rect x="-26" y="-77" width="52" height="66" rx="25" fill={grid} />
      <rect x="-27" y="-34" width="54" height="69" rx="9" fill={metal} />
      <path d="M-27 -29 H27" stroke="#453e39" strokeWidth="2" />
      <ellipse cy="-17" rx="13" ry="7" fill={black} stroke="#dfd6cd" />
      <text y="-14" textAnchor="middle" fill="#e9e0d5" fontSize="8" fontStyle="italic">
        Yeti
      </text>
      <circle cy="-2" r="4" fill="#252424" />
      <circle cy="-2" r="1.5" fill="#ef7750" />
      <circle cy="17" r="10" fill={black} stroke="#77716a" />
      <path d="M0 8V13" stroke="#faf3e7" />
    </>
  );
}

function Stereo() {
  return (
    <>
      <rect x="-6" y="26" width="12" height="34" fill={black} />
      <rect x="-51" y="25" width="102" height="9" rx="4" fill={metal} />
      {sides.map((s) => (
        <g key={s} transform={`translate(${s * 36} -9) rotate(${s * 20}) scale(1.35)`}>
          <Capsule />
        </g>
      ))}
      <rect x="-13" y="21" width="26" height="17" rx="4" fill={black} stroke="#837464" />
      <text y="33" fontSize="10" textAnchor="middle" fill={copper}>
        2D
      </text>
    </>
  );
}

function Base() {
  return (
    <>
      <ellipse cy="60" rx="35" ry="5" fill={black} stroke="#83786c" />
      <rect x="-6" y="20" width="12" height="40" fill={metal} />
    </>
  );
}

function SoftEar() {
  return (
    <>
      <Base />
      <rect x="-65" y="-12" width="130" height="24" rx="9" fill={metal} />
      <rect x="-34" y="-29" width="68" height="58" rx="20" fill={black} stroke="#867462" />
      <circle r="17" fill="#100f0f" stroke={copper} />
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <rect
          key={x}
          x={x - 1}
          y={-10 + Math.abs(i - 2) * 3}
          width="2"
          height={20 - Math.abs(i - 2) * 6}
          fill={copper}
          rx="1"
        />
      ))}
      {sides.map((s) => (
        <g key={s}>
          <rect
            x={s * 60 - 13}
            y="-36"
            width="26"
            height="72"
            rx="13"
            fill="#bf886c"
            stroke="#ffc9a6"
          />
          <Ear side={s} light />
        </g>
      ))}
    </>
  );
}

function InEar() {
  return (
    <>
      {sides.map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M70 8C90 46 35 40 9 60L7 69" stroke="#a69d92" strokeWidth="3" fill="none" />
          <path
            d="M69 14C82 10 92 -18 75 -31C59 -44 39 -25 46 -7L52 11Q58 26 69 14Z"
            fill={black}
            stroke="#b4aca0"
          />
          <circle cx="72" r="12" fill={metal} />
          <circle cx="72" r="9" fill={grid} stroke={copper} />
          <circle cx="55" cy="-17" r="3" fill={s < 0 ? "#6cadc4" : copper} />
        </g>
      ))}
      <rect x="-12" y="51" width="24" height="16" rx="5" fill={black} stroke="#847468" />
    </>
  );
}

function Pair({ cross }: { cross: boolean }) {
  return (
    <>
      <Base />
      <rect x="-48" y="20" width="96" height="8" rx="4" fill={black} stroke="#a38f79" />
      {sides.map((s) => (
        <g
          key={s}
          transform={`translate(${s * (cross ? 13 : 37)} -5) rotate(${s * (cross ? -45 : 55)})`}
        >
          <rect x="-10" y="-49" width="20" height="91" fill={cross ? black : metal} rx="5" />
          <rect x="-10" y="-49" width="20" height="23" rx="3" fill={grid} stroke="#b7aa99" />
          <rect x="-10" y="-24" width="20" height="3" fill={copper} />
          <rect x="-13" y="22" width="26" height="9" rx="2" fill={black} stroke="#776f65" />
        </g>
      ))}
      <circle cy="24" r="6" fill={metal} />
    </>
  );
}

function MidSide() {
  return (
    <>
      <Base />
      <g transform="translate(0 -28) rotate(90) scale(1.4)">
        <Capsule />
      </g>
      <g transform="translate(0 2) scale(1.15)">
        <Capsule />
      </g>
      <rect x="-16" y="18" width="32" height="14" fill={black} rx="3" />
      <text textAnchor="middle" y="28" fontSize="8" fill={copper}>
        M/S
      </text>
    </>
  );
}

function Ribbon() {
  return (
    <>
      <Base />
      <path
        d="M-35 -19V16Q-35 36 -15 36H15Q35 36 35 16V-19"
        fill="none"
        stroke={metal}
        strokeWidth="7"
      />
      <rect x="-27" y="-72" width="54" height="96" rx="20" fill={metal} stroke="#aba293" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x="-21" y={-58 + i * 6} width="42" height="4" rx="2" fill="#19191a" />
      ))}
      <rect x="-4" y="-66" width="8" height="78" fill={metal} />
      <circle cy="12" r="6" fill={copper} stroke="#382519" />
    </>
  );
}

function Tube() {
  return (
    <>
      <Base />
      <rect
        x="-25"
        y="-74"
        width="50"
        height="112"
        rx="21"
        fill="url(#mic-brass)"
        stroke="#e2c498"
      />
      <rect x="-23" y="-72" width="46" height="57" rx="19" fill={grid} />
      <rect x="-25" y="-24" width="50" height="63" rx="5" fill="url(#mic-brass)" />
      <path d="M-25 -20H25 M-25 32H25" stroke="#4b3827" strokeWidth="2" />
      <path d="M0 -10L9 0L0 10L-9 0Z" fill={black} stroke="#eed0a2" />
      <ellipse cy="22" rx="39" ry="7" fill="none" stroke="#918173" strokeWidth="3" />
      <path
        d="M-38 22L-25 42L-17 24 M38 22L25 42L17 24"
        stroke="#b3a690"
        fill="none"
        strokeWidth="2"
      />
    </>
  );
}

function Dynamic() {
  return (
    <>
      <Base />
      <path
        d="M-35 -16V27Q-35 42 -20 42H20Q35 42 35 27V-16"
        fill="none"
        stroke="#77726d"
        strokeWidth="5"
      />
      <rect x="-24" y="-36" width="48" height="69" rx="8" fill={black} stroke="#625e59" />
      <rect x="-29" y="-75" width="58" height="71" rx="21" fill="url(#mic-head)" stroke="#847d74" />
      <rect x="-28" y="-74" width="56" height="69" rx="20" fill={grid} opacity=".63" />
      {sides.map((s) => (
        <rect
          key={s}
          x={s * 33 - 8}
          y="-18"
          width="16"
          height="14"
          rx="4"
          fill={black}
          stroke="#8e8780"
        />
      ))}
      <path d="M-20 3H20" stroke={copper} />
      <rect x="-8" y="11" width="16" height="11" rx="3" fill="#151414" stroke="#76716a" />
    </>
  );
}

function Shotgun() {
  return (
    <>
      <Base />
      <g transform="rotate(26)">
        <rect x="-10" y="-81" width="20" height="128" rx="5" fill={black} stroke="#817972" />
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={i} x="-8" y={-75 + i * 5} width="16" height="2.7" rx="1" fill="#070707" />
        ))}
        <rect x="-10" y="3" width="20" height="3" fill={copper} />
        <rect x="-14" y="15" width="28" height="13" rx="4" fill={black} stroke="#938678" />
        <path
          d="M-14 18L-24 6V28L-14 24 M14 18L24 6V28L14 24"
          stroke="#be6b50"
          strokeWidth="3"
          fill="none"
        />
      </g>
    </>
  );
}

function Boundary() {
  return (
    <>
      <path d="M0 -30Q0 -62 50 -65" fill="none" stroke="#70665b" strokeWidth="4" />
      <path d="M-33 -32H33L55 26Q56 43 0 45Q-56 43 -55 26Z" fill={black} stroke="#887e76" />
      <path d="M-32 -35H32L55 20Q55 35 0 37Q-55 35 -55 20Z" fill={metal} />
      <path
        d="M-30 -32H30L47 15Q47 25 0 26Q-47 25 -47 15Z"
        fill={grid}
        stroke="#393431"
        strokeWidth="4"
      />
      <rect x="-14" y="28" width="28" height="3" rx="1" fill={copper} />
    </>
  );
}

const designs = {
  silicone: SoftEar,
  canal: InEar,
  xy: () => <Pair cross />,
  ortf: () => <Pair cross={false} />,
  ms: MidSide,
  ribbon: Ribbon,
  tube: Tube,
  dynamic: Dynamic,
  shotgun: Shotgun,
  boundary: Boundary,
  ku100: Head,
  threedio: Binaural,
  tascam: Recorder,
  yeti: Yeti,
  stereo: Stereo,
};
export function MicArt({ mic }: { mic: MicId }) {
  const Design = designs[mic];
  return (
    <g transform="translate(180 128)" pointerEvents="none" aria-hidden="true">
      <defs>
        <linearGradient id="mic-brass">
          <stop stopColor="#805529" />
          <stop offset=".33" stopColor="#f4cf93" />
          <stop offset=".84" stopColor="#a47038" />
          <stop offset="1" stopColor="#dfa45d" />
        </linearGradient>
        <linearGradient id="mic-metal">
          <stop stopColor="#534e48" />
          <stop offset=".18" stopColor="#c2bbb2" />
          <stop offset=".36" stopColor="#eee6dd" />
          <stop offset=".76" stopColor="#787570" />
          <stop offset="1" stopColor="#bbb0a3" />
        </linearGradient>
        <linearGradient id="mic-black">
          <stop stopColor="#171619" />
          <stop offset=".28" stopColor="#4d4b49" />
          <stop offset=".8" stopColor="#161617" />
          <stop offset="1" stopColor="#383536" />
        </linearGradient>
        <radialGradient id="mic-head" cx=".32" cy=".2" r=".8">
          <stop stopColor="#726e67" />
          <stop offset=".65" stopColor="#3e3d3c" />
          <stop offset="1" stopColor="#161719" />
        </radialGradient>
        <linearGradient id="mic-ivory">
          <stop stopColor="#a69683" />
          <stop offset=".36" stopColor="#fff6eb" />
          <stop offset="1" stopColor="#c6b3a0" />
        </linearGradient>
        <pattern id="mic-mesh" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0L3 3M3 0L0 3" stroke="#171719" strokeWidth="1.1" />
        </pattern>
      </defs>
      <ellipse cy="64" rx="60" ry="6" fill="#090806" opacity=".6" />
      <Design />
    </g>
  );
}
