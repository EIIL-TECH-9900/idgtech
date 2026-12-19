export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow">
      {steps.map((s, i) => (
        <li key={s}>
          <svg width="100%" height="58" aria-hidden="true">
            <path d="M0 28h2000" stroke="#60718d" strokeDasharray="4 4" />
            <path
              d="M0 27 24 14 48 27 24 40ZM0 33 24 46 48 33"
              stroke="#74acff"
              fill="#15387c"
            />
            <circle r="3" cx="24" cy="27" fill="white" />
          </svg>
          <small>0{i + 1}</small>
          {s}
        </li>
      ))}
    </ol>
  );
}
