import { subHeading } from "./sections";

export type Stop = { name: string; body: string; price?: string };

// The course: a dashed line with a waypoint at each stop. The first waypoint is
// filled coral (one of the three places coral is allowed); the others are outlined.
// On phones the price drops below the text.
export function Course({ stops }: { stops: readonly Stop[] }) {
  return (
    <ol data-course className="mt-12 ml-2 border-l-[1.5px] border-dashed border-course">
      {stops.map((stop, i) => (
        <li
          key={stop.name}
          data-first-stop={i === 0 ? true : undefined}
          className={`relative grid grid-cols-1 items-start gap-x-8 gap-y-2 pb-11 pl-10 last:pb-0 sm:grid-cols-[minmax(0,1fr)_auto] before:absolute before:top-[7px] before:-left-2 before:size-[13px] before:rounded-full before:border-[1.5px] before:content-[''] ${
            i === 0 ? "before:border-coral before:bg-coral" : "before:border-foam before:bg-deep"
          }`}
        >
          <div>
            <h3 className={`${subHeading} text-[23px] leading-[1.25]`}>{stop.name}</h3>
            <p className="mt-1.5 max-w-[56ch]">{stop.body}</p>
          </div>
          {stop.price && (
            <span data-price className="font-mono text-[19px] font-medium whitespace-nowrap text-foam tabular-nums">
              {stop.price}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
