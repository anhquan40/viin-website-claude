import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { CommunityActivity } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { getLocationById } from "@/data/locations";

export function ActivityCard({ activity }: { activity: CommunityActivity }) {
  const location = getLocationById(activity.locationId);

  return (
    <Link
      href={`/community/${activity.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_32px_-16px_rgba(10,10,11,0.18)]"
    >
      <Badge tone={activity.isUpcoming ? "brand" : "default"} className="w-fit">
        {activity.type}
      </Badge>

      <h3 className="font-semibold tracking-tight text-ink group-hover:underline underline-offset-4">
        {activity.title}
      </h3>

      <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">
        {activity.summary}
      </p>

      <div className="mt-auto flex flex-col gap-1.5 pt-2 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(activity.date)}
        </span>
        {location && (
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {location.city}
          </span>
        )}
      </div>
    </Link>
  );
}
