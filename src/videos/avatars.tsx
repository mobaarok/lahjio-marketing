// Flat SVG avatars shared by Dialogue, Skit and the season thumbnails.
import React from 'react';
import {C} from '../theme';
import {Kind} from './dialogs';

export const Person: React.FC<{kind: Kind; size: number; talk: number; f: number; uid: string}> = ({kind, size, talk, f, uid}) => {
  const mouth = 2 + 7 * talk * (0.45 + 0.55 * Math.abs(Math.sin(f * 0.85)));
  const pid = `gh-${uid}`;
  const cid = `cl-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <defs>
        <pattern id={pid} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#fff" />
          <path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#dc2626" />
        </pattern>
        <clipPath id={cid}>
          <circle cx="100" cy="100" r="100" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${cid})`}>
        <circle cx="100" cy="100" r="100" fill={kind === 'saudi' ? '#ffeee8' : kind === 'worker' ? '#dbeafe' : kind === 'driver' ? '#fef9c3' : kind === 'builder' ? '#ffedd5' : '#eeecff'} />
        {kind === 'builder' ? (
          <>
            {/* the viewer as a site worker: blue shirt, hi-vis vest, orange hard hat, light beard */}
            <path d="M30 200 Q34 158 100 152 Q166 158 170 200Z" fill="#1e40af" />
            <path d="M44 200 Q46 166 82 156 L92 200Z M156 200 Q154 166 118 156 L108 200Z" fill="#facc15" />
            <path d="M48 182 L88 178 M152 182 L112 178" stroke="#e5e7eb" strokeWidth="6" />
            <ellipse cx="100" cy="106" rx="36" ry="42" fill="#a86b3c" />
            <path d="M66 114 Q70 148 100 150 Q130 148 134 114 Q126 136 100 138 Q74 136 66 114Z" fill="#2b1a10" opacity="0.85" />
            <path d="M60 84 Q62 42 100 40 Q138 42 140 84Z" fill="#f97316" />
            <path d="M96 41 h8 v43 h-8Z" fill="#ea580c" />
            <path d="M50 84 Q100 74 150 84 Q152 94 140 92 Q100 84 60 92 Q48 94 50 84Z" fill="#ea580c" />
            <path d="M80 98 h12 M108 98 h12" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
            <circle cx="86" cy="108" r="4.5" fill="#1f2937" />
            <circle cx="114" cy="108" r="4.5" fill="#1f2937" />
            <ellipse cx="100" cy="128" rx="8" ry={mouth} fill="#7f1d1d" />
          </>
        ) : kind === 'driver' ? (
          <>
            {/* the viewer as a taxi driver: grey shirt, black cap with a yellow checker band, moustache */}
            <path d="M30 200 Q34 158 100 152 Q166 158 170 200Z" fill="#475569" />
            <path d="M82 152 L100 178 L118 152 L110 150 L100 164 L90 150Z" fill="#f8fafc" />
            <ellipse cx="100" cy="106" rx="36" ry="42" fill="#a86b3c" />
            <path d="M64 94 Q62 70 100 68 Q138 70 136 94 Q120 84 100 84 Q80 84 64 94Z" fill="#111827" />
            <path d="M62 80 Q64 46 100 44 Q136 46 138 80Z" fill="#1f2937" />
            {Array.from({length: 10}).map((_, i) => (
              <g key={i}>
                <rect x={62 + i * 7.6} y={70} width={3.8} height={5} fill={i % 2 ? '#111827' : '#facc15'} />
                <rect x={65.8 + i * 7.6} y={70} width={3.8} height={5} fill={i % 2 ? '#facc15' : '#111827'} />
                <rect x={62 + i * 7.6} y={75} width={3.8} height={5} fill={i % 2 ? '#facc15' : '#111827'} />
                <rect x={65.8 + i * 7.6} y={75} width={3.8} height={5} fill={i % 2 ? '#111827' : '#facc15'} />
              </g>
            ))}
            <path d="M58 82 Q100 74 150 84 Q152 94 138 92 Q100 86 60 90Z" fill="#111827" />
            <path d="M80 96 h12 M108 96 h12" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
            <circle cx="86" cy="106" r="4.5" fill="#1f2937" />
            <circle cx="114" cy="106" r="4.5" fill="#1f2937" />
            <path d="M84 120 Q100 112 116 120 Q100 124 84 120Z" fill="#1f1308" />
            <ellipse cx="100" cy="130" rx="8" ry={mouth} fill="#7f1d1d" />
          </>
        ) : kind === 'worker' ? (
          <>
            {/* the viewer as a customer: blue collared work shirt, short hair, light beard */}
            <path d="M30 200 Q34 158 100 152 Q166 158 170 200Z" fill="#1d4ed8" />
            <path d="M80 152 L100 182 L120 152 L112 150 L100 166 L88 150Z" fill="#dbeafe" />
            <ellipse cx="100" cy="104" rx="36" ry="42" fill="#a86b3c" />
            <path d="M66 112 Q70 146 100 148 Q130 146 134 112 Q126 134 100 136 Q74 134 66 112Z" fill="#2b1a10" opacity="0.85" />
            <path d="M62 96 Q58 58 100 56 Q142 58 138 96 Q130 74 100 74 Q70 74 62 96Z" fill="#111827" />
            <path d="M80 94 h12 M108 94 h12" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
            <circle cx="86" cy="104" r="4.5" fill="#1f2937" />
            <circle cx="114" cy="104" r="4.5" fill="#1f2937" />
            <ellipse cx="100" cy="126" rx="8" ry={mouth} fill="#7f1d1d" />
          </>
        ) : kind === 'saudi' ? (
          <>
            <path d="M44 92 Q40 150 22 200 L178 200 Q160 150 156 92 Z" fill={`url(#${pid})`} />
            <path d="M34 200 Q36 160 100 154 Q164 160 166 200Z" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <ellipse cx="100" cy="104" rx="37" ry="43" fill="#d9a066" />
            <path d="M64 108 Q68 150 100 153 Q132 150 136 108 Q128 132 100 134 Q72 132 64 108Z" fill="#3b2617" />
            <path d="M54 98 Q56 46 100 44 Q144 46 146 98 Q124 72 100 72 Q76 72 54 98Z" fill={`url(#${pid})`} />
            <ellipse cx="100" cy="60" rx="42" ry="11" fill="none" stroke="#111827" strokeWidth="6" />
            <ellipse cx="100" cy="54" rx="38" ry="9" fill="none" stroke="#111827" strokeWidth="5" />
            <path d="M78 90 h14 M108 90 h14" stroke="#3b2617" strokeWidth="4" strokeLinecap="round" />
            <circle cx="86" cy="101" r="4.5" fill="#1f2937" />
            <circle cx="114" cy="101" r="4.5" fill="#1f2937" />
            <ellipse cx="100" cy="124" rx="9" ry={mouth} fill="#7f1d1d" />
          </>
        ) : (
          <>
            <path d="M30 200 Q34 158 100 152 Q166 158 170 200Z" fill={C.green} />
            <path d="M82 154 L100 176 L118 154 Z" fill="#fff" />
            <ellipse cx="100" cy="104" rx="36" ry="42" fill="#a86b3c" />
            <path d="M64 92 Q62 66 100 64 Q138 66 136 92 Q120 80 100 80 Q80 80 64 92Z" fill="#111827" />
            <path d="M60 82 Q62 44 100 42 Q138 44 140 82Z" fill="#3b30c4" />
            <path d="M56 84 Q100 74 156 84 Q158 94 144 92 Q100 84 60 92Z" fill="#13102b" />
            {/* mini smile logo on the cap */}
            <rect x="90" y="52" width="20" height="20" rx="5" fill={C.mint} />
            <circle cx="97" cy="60" r="1.6" fill={C.ink} />
            <circle cx="103" cy="60" r="1.6" fill={C.ink} />
            <path d="M94.5 63 Q94.5 68 100 68 Q105.5 68 105.5 63" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M80 94 h12 M108 94 h12" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
            <circle cx="86" cy="104" r="4.5" fill="#1f2937" />
            <circle cx="114" cy="104" r="4.5" fill="#1f2937" />
            <path d="M86 117 Q100 110 114 117 Q100 121 86 117Z" fill="#1f1308" />
            <ellipse cx="100" cy="128" rx="8" ry={mouth} fill="#7f1d1d" />
          </>
        )}
      </g>
    </svg>
  );
};
