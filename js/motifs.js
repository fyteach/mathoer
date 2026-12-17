/**
 * Line drawings for the book covers.
 * Each takes an accent color and draws in the middle of the 180 x 240 cover.
 */
window.QCC_OER_MOTIFS = {
  "algebra-grid": (accent) => `
    <g stroke="${accent}" stroke-opacity="0.22" stroke-width="1">
    <line x1="42" y1="112" x2="138" y2="112"/><line x1="42" y1="128" x2="138" y2="128"/><line x1="42" y1="144" x2="138" y2="144"/><line x1="42" y1="176" x2="138" y2="176"/>
    <line x1="42" y1="112" x2="42" y2="176"/><line x1="58" y1="112" x2="58" y2="176"/><line x1="74" y1="112" x2="74" y2="176"/><line x1="106" y1="112" x2="106" y2="176"/><line x1="122" y1="112" x2="122" y2="176"/><line x1="138" y1="112" x2="138" y2="176"/>
    </g>
    <line x1="34" y1="160" x2="146" y2="160" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.3"/>
    <line x1="90" y1="106" x2="90" y2="184" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.3"/>
    <line x1="38" y1="170" x2="142" y2="118" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="58" cy="160" r="3.4" fill="${accent}"/><circle cx="90" cy="144" r="3.4" fill="${accent}"/>
  `,
  "parabola": (accent) => `
    <line x1="26" y1="168" x2="154" y2="168" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <line x1="90" y1="108" x2="90" y2="188" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <path d="M 38 116 Q 90 218 142 116" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="90" cy="167" r="3.2" fill="${accent}"/>
  `,
  "exponential": (accent) => `
    <line x1="26" y1="176" x2="154" y2="176" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <line x1="56" y1="106" x2="56" y2="188" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <path d="M 28 173 C 74 172, 108 162, 138 106" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 56 176 C 72 146, 98 128, 150 120" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="4 3"/>
  `,
  "trig-wave": (accent) => `
    <circle cx="56" cy="148" r="24" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
    <line x1="56" y1="148" x2="73" y2="131" stroke="${accent}" stroke-width="1.8"/>
    <path d="M 86 148 Q 100 116 114 148 T 142 148 T 164 148" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="26" y1="148" x2="164" y2="148" stroke="${accent}" stroke-opacity="0.25" stroke-width="1"/>
  `,
  "integral": (accent) => `
    <path d="M 34 166 C 60 112, 106 118, 146 140 L 146 176 L 34 176 Z" fill="${accent}" fill-opacity="0.16"/>
    <path d="M 26 172 C 56 108, 106 114, 152 142" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="24" y1="176" x2="156" y2="176" stroke="${accent}" stroke-opacity="0.4" stroke-width="1"/>
    <line x1="58" y1="138" x2="58" y2="176" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="120" y1="127" x2="120" y2="176" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 2"/>
  `,
  "surface-mesh": (accent) => `
    <path d="M 32 152 Q 90 114 148 152" fill="none" stroke="${accent}" stroke-width="2"/>
    <path d="M 32 164 Q 90 126 148 164" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5"/>
    <path d="M 32 176 Q 90 138 148 176" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.2"/>
    <path d="M 52 138 Q 90 178 128 138" fill="none" stroke="${accent}" stroke-opacity="0.7" stroke-width="1.4"/>
    <path d="M 68 128 Q 90 162 112 128" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2"/>
  `,
  "slope-field": (accent) => `
    <g stroke="${accent}" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round">
    <line x1="36" y1="126" x2="46" y2="120"/><line x1="66" y1="126" x2="76" y2="122"/><line x1="96" y1="126" x2="106" y2="128"/><line x1="126" y1="126" x2="136" y2="133"/>
    <line x1="36" y1="148" x2="46" y2="142"/><line x1="66" y1="148" x2="76" y2="144"/><line x1="96" y1="148" x2="106" y2="150"/><line x1="126" y1="148" x2="136" y2="155"/>
    <line x1="36" y1="170" x2="46" y2="164"/><line x1="66" y1="170" x2="76" y2="166"/><line x1="96" y1="170" x2="106" y2="172"/><line x1="126" y1="170" x2="136" y2="177"/>
    </g>
    <path d="M 30 164 C 62 134, 100 130, 148 164" fill="none" stroke="${accent}" stroke-width="2.4"/>
  `,
  "matrix-vectors": (accent) => `
    <path d="M 48 118 H 38 V 176 H 48" fill="none" stroke="${accent}" stroke-width="2"/>
    <path d="M 132 118 H 142 V 176 H 132" fill="none" stroke="${accent}" stroke-width="2"/>
    <circle cx="66" cy="134" r="3" fill="${accent}"/><circle cx="90" cy="134" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="114" cy="134" r="3" fill="${accent}" fill-opacity="0.45"/>
    <circle cx="66" cy="148" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="90" cy="148" r="3" fill="${accent}"/><circle cx="114" cy="148" r="3" fill="${accent}" fill-opacity="0.45"/>
    <circle cx="66" cy="162" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="90" cy="162" r="3" fill="${accent}" fill-opacity="0.45"/><circle cx="114" cy="162" r="3" fill="${accent}"/>
  `,
  "discrete-graph": (accent) => `
    <g stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5">
    <line x1="48" y1="132" x2="90" y2="118"/><line x1="90" y1="118" x2="134" y2="134"/>
    <line x1="48" y1="132" x2="64" y2="170"/><line x1="90" y1="118" x2="114" y2="168"/>
    <line x1="64" y1="170" x2="114" y2="168"/><line x1="134" y1="134" x2="114" y2="168"/>
    <line x1="48" y1="132" x2="114" y2="168"/>
    </g>
    <circle cx="48" cy="132" r="5" fill="${accent}"/><circle cx="90" cy="118" r="5" fill="${accent}"/>
    <circle cx="134" cy="134" r="5" fill="${accent}"/><circle cx="64" cy="170" r="5" fill="${accent}"/>
    <circle cx="114" cy="168" r="5" fill="${accent}"/>
  `,
  "bell-curve": (accent) => `
    <path d="M 28 174 C 54 174, 68 118, 90 118 C 112 118, 126 174, 152 174 Z" fill="${accent}" fill-opacity="0.18"/>
    <path d="M 28 174 C 54 174, 68 118, 90 118 C 112 118, 126 174, 152 174" fill="none" stroke="${accent}" stroke-width="2.4"/>
    <line x1="90" y1="114" x2="90" y2="178" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="24" y1="174" x2="156" y2="174" stroke="${accent}" stroke-opacity="0.4" stroke-width="1"/>
  `,
  "code-brackets": (accent) => `
    <path d="M 56 124 L 38 146 L 56 168" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 124 124 L 142 146 L 124 168" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="98" y1="120" x2="82" y2="172" stroke="${accent}" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>
    <line x1="34" y1="184" x2="92" y2="184" stroke="${accent}" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
    <line x1="102" y1="184" x2="146" y2="184" stroke="${accent}" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
  `,
  "terminal": (accent) => `
    <rect x="40" y="114" width="100" height="66" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>
    <line x1="40" y1="128" x2="140" y2="128" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
    <circle cx="49" cy="121" r="2" fill="${accent}"/><circle cx="57" cy="121" r="2" fill="${accent}" fill-opacity="0.6"/><circle cx="65" cy="121" r="2" fill="${accent}" fill-opacity="0.35"/>
    <path d="M 50 138 L 58 145 L 50 152" fill="none" stroke="${accent}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="66" y1="152" x2="84" y2="152" stroke="${accent}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="50" y1="166" x2="112" y2="166" stroke="${accent}" stroke-opacity="0.4" stroke-width="2" stroke-linecap="round"/>
  `,
  "database-tables": (accent) => `
    <ellipse cx="90" cy="122" rx="40" ry="11" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.8"/>
    <path d="M 50 122 V 168 C 50 174, 130 174, 130 168 V 122" fill="none" stroke="${accent}" stroke-width="1.8"/>
    <path d="M 50 138 C 50 144, 130 144, 130 138" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.4"/>
    <path d="M 50 153 C 50 159, 130 159, 130 153" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.4"/>
  `,
  "binary-circuit": (accent) => `
    <rect x="64" y="124" width="52" height="44" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>
    <text x="90" y="150" text-anchor="middle" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">0101</text>
    <g stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5" stroke-linecap="round">
    <line x1="34" y1="136" x2="64" y2="136"/><line x1="34" y1="156" x2="64" y2="156"/>
    <line x1="116" y1="136" x2="146" y2="136"/><line x1="116" y1="156" x2="146" y2="156"/>
    <line x1="80" y1="108" x2="80" y2="124"/><line x1="100" y1="108" x2="100" y2="124"/>
    <line x1="80" y1="168" x2="80" y2="184"/><line x1="100" y1="168" x2="100" y2="184"/>
    </g>
    <circle cx="34" cy="136" r="2.6" fill="${accent}"/><circle cx="146" cy="156" r="2.6" fill="${accent}"/>
  `,
  "binary-tree": (accent) => `
    <g stroke="${accent}" stroke-opacity="0.6" stroke-width="1.6">
    <line x1="90" y1="120" x2="58" y2="146"/><line x1="90" y1="120" x2="122" y2="146"/>
    <line x1="58" y1="146" x2="42" y2="174"/><line x1="58" y1="146" x2="74" y2="174"/>
    <line x1="122" y1="146" x2="106" y2="174"/><line x1="122" y1="146" x2="138" y2="174"/>
    </g>
    <circle cx="90" cy="120" r="5.5" fill="${accent}"/>
    <circle cx="58" cy="146" r="5" fill="${accent}"/><circle cx="122" cy="146" r="5" fill="${accent}"/>
    <circle cx="42" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/><circle cx="74" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/>
    <circle cx="106" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/><circle cx="138" cy="174" r="4.2" fill="${accent}" fill-opacity="0.8"/>
  `,
  "geometry-lattice": (accent) => `
    <polygon points="90,114 134,138 118,176 62,176 46,138" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"/>
    <polygon points="90,126 120,144 108,170 72,170 60,144" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
    <circle cx="90" cy="148" r="3" fill="${accent}"/>
  `
};
