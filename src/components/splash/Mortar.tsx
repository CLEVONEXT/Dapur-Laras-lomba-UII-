export function MortarBack() {
  return (
    <g>
      <ellipse cx="200" cy="318" rx="125" ry="14" fill="#56382E" opacity=".18" />
      <ellipse cx="200" cy="190" rx="148" ry="50" fill="#7A5A4E" stroke="#3B241D" strokeWidth="5" />
      <ellipse cx="200" cy="190" rx="130" ry="38" fill="#3F2A23" />
    </g>
  );
}

export default function Mortar() {
  return (
    <g>
      <path d="M52 190H70A130 38 0 0 0 330 190H348C344 270 290 316 200 316S56 270 52 190Z"
        fill="#5E423A" stroke="#3B241D" strokeWidth="5" strokeLinejoin="round" />
      <path d="M62 206C85 232 140 240 200 240S315 232 338 206" fill="none" stroke="#8A6B5E" strokeWidth="7" strokeLinecap="round" />
      {[[100,262,5],[120,280,3],[292,266,4],[270,288,6],[150,294,3]].map(([x,y,r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#3F2A23" opacity=".55" />
      ))}
    </g>
  );
}
