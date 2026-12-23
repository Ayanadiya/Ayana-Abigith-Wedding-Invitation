const base = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const PinIcon = () => (<svg {...base} strokeWidth="1.7"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></svg>);
export const CalendarIcon = () => (<svg {...base} strokeWidth="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>);
export const DownloadIcon = () => (<svg {...base} strokeWidth="1.8"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14" /></svg>);
export const ShareIcon = () => (<svg {...base} strokeWidth="1.8"><circle cx="6" cy="12" r="2.6" /><circle cx="17.5" cy="6" r="2.6" /><circle cx="17.5" cy="18" r="2.6" /><path d="M8.3 10.8l7-3.6M8.3 13.2l7 3.6" /></svg>);
export const FlowerIcon = () => (
  <svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true">
    <g fill="none" stroke="#a23a58" strokeWidth="1.2">
      {[0, 72, 144, 216, 288].map((r) => (<ellipse key={r} cx="20" cy="9" rx="4.5" ry="8" transform={`rotate(${r} 20 20)`} />))}
    </g>
    <circle cx="20" cy="20" r="2.4" fill="#a23a58" />
  </svg>
);
