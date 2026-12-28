import { IconChevronLeft } from "@/components/ui/icons/IconChevronLeft";
import { IconChevronRight } from "@/components/ui/icons/IconChevronRight";
import { formatChallengeDate, getTodayDate, shiftDateUTC } from "@/lib/utils";
import { copy } from "@/lib/copy";
import { DateNavStep } from "./DateNavStep";

interface DateNavProps {
  date: string;
  gameNumber: number;
}

/**
 * Steps between daily challenges: one slim pill, "#12 · 22 ديسمبر" between
 * the previous and next arrows. There is nothing before game #1 and nothing
 * after today.
 */
export function DateNav({ date, gameNumber }: DateNavProps) {
  const previous = gameNumber > 1 ? shiftDateUTC(date, -1) : null;
  const next = date < getTodayDate() ? shiftDateUTC(date, 1) : null;

  return (
    <nav
      aria-label={copy.days.nav}
      className="flex h-8 items-center rounded-full border-2 border-ink bg-surface shadow-ledge-sm"
    >
      <DateNavStep date={previous} label={copy.days.previous}>
        <IconChevronRight width={16} height={16} />
      </DateNavStep>
      <span className="px-1 text-[13px] font-semibold whitespace-nowrap tabular-nums">
        <span className="hidden text-muted min-[400px]:inline">#{gameNumber} · </span>
        {formatChallengeDate(date)}
      </span>
      <DateNavStep date={next} label={copy.days.next}>
        <IconChevronLeft width={16} height={16} />
      </DateNavStep>
    </nav>
  );
}
