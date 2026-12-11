import { formatTime, hours, type Slot } from "~/lib/clinic";

const dashes =
  "bg-[repeating-linear-gradient(90deg,rgb(13_12_11/0.45)_0_5px,transparent_5px_10px)]";

const hourLabel = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

// The clinic's session times laid on one hour scale, so a morning batch, an
// afternoon batch and a full day can be compared at a glance. The coloured dot
// is when to arrive, the dashes are the wait before riding, and the ink bar
// is time on the bike. The text beside each bar says the same thing for
// anyone not looking at the drawing.
export default function DayChart({ slots }: { slots: Slot[] }) {
  if (!slots.length) return null;

  const first = Math.floor(Math.min(...slots.map((s) => hours(s.report))));
  const last = Math.ceil(Math.max(...slots.map((s) => hours(s.end))));
  const span = last - first;
  const at = (time: string | number) =>
    ((typeof time === "number" ? time : hours(time)) - first) / span * 100;
  const ticks = Array.from({ length: span + 1 }, (_, i) => first + i);
  const lastTick = ticks.length - 1;
  // Long days get a label every other hour on phones. The final hour always
  // shows, so the one before it gives way when the two would touch.
  const hideOnPhone = (i: number) =>
    span > 5 && i !== lastTick && (i % 2 === 1 || (lastTick % 2 === 1 && i === lastTick - 1));

  return (
    <div>
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {slots.map((slot) => (
          <li
            key={`${slot.label}-${slot.start}`}
            className="grid gap-3 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-8"
          >
            <div>
              <p className="font-semibold">{slot.label}</p>
              <p className="mt-0.5 text-sm text-gravel">
                Report by {formatTime(slot.report)}. Ride{" "}
                {formatTime(slot.start)} to {formatTime(slot.end)}.
              </p>
            </div>
            <div aria-hidden="true" className="relative h-4">
              {ticks.map((h) => (
                <span
                  key={h}
                  className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-ink/15"
                  style={{ left: `${at(h)}%` }}
                />
              ))}
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink/10" />
              <div
                className={`absolute top-1/2 h-0.5 -translate-y-1/2 ${dashes}`}
                style={{ left: `${at(slot.report)}%`, width: `${at(slot.start) - at(slot.report)}%` }}
              />
              <div
                className="draw absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink"
                style={{ left: `${at(slot.start)}%`, width: `${at(slot.end) - at(slot.start)}%` }}
              />
              <span
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-white"
                style={{ left: `${at(slot.report)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="sm:grid sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
        <div className="hidden sm:block" />
        <div className="relative mt-2.5 h-4 text-[0.6875rem] font-semibold uppercase tabular-nums tracking-wider text-gravel">
          {ticks.map((h, i) => (
            <span
              key={h}
              className={`absolute whitespace-nowrap ${
                i === 0 ? "" : i === lastTick ? "-translate-x-full" : "-translate-x-1/2"
              } ${hideOnPhone(i) ? "hidden sm:block" : ""}`}
              style={{ left: `${at(h)}%` }}
            >
              {hourLabel(h)}
            </span>
          ))}
        </div>
      </div>

      <ul aria-hidden="true" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gravel">
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-accent" />
          Report time
        </li>
        <li className="flex items-center gap-2">
          <span className={`h-0.5 w-6 ${dashes}`} />
          Before the ride
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-6 rounded-full bg-ink" />
          On the bike
        </li>
      </ul>
    </div>
  );
}
