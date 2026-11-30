import { ALL_CLIENTS } from "../content";

const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

function monthIndex(iso: string) {
  const [year, month] = iso.split("-").map(Number);
  return year * 12 + month - 1;
}

export function ClientTimeline() {
  const starts = ALL_CLIENTS.map((client) => monthIndex(client.startMonth));
  const first = Math.min(...starts);
  const months = Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => first + i);
  const ticks = [
    ...new Set([0, Math.floor(months.length / 3), Math.floor((2 * months.length) / 3), months.length - 1]),
  ];
  return (
    <figure className="client-timeline">
      <figcaption className="eyebrow">Client teams over time</figcaption>
      <div className="timeline-bars" aria-hidden="true">
        {months.map((month) => (
          <i
            key={month}
            style={{ height: (100 * starts.filter((start) => start <= month).length) / starts.length + "%" }}
          />
        ))}
      </div>
      <div className="timeline-ticks">
        {ticks.map((i) => (
          <span key={i}>
            {monthLabel.format(Date.UTC(Math.floor(months[i] / 12), months[i] % 12, 1)).replace(" ", " ’")}
          </span>
        ))}
      </div>
    </figure>
  );
}
