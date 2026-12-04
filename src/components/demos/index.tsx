import type { DemoId } from "@/types";
import { BookingCalendar } from "./booking-calendar";
import { CurrencyPricing } from "./currency-pricing";
import { JobTracker } from "./job-tracker";

/** Maps a project's `demo` id to its interactive component. Add new demos here. */
export const demos: Record<DemoId, { title: string; description: string; Component: () => React.JSX.Element }> = {
  "booking-calendar": {
    title: "Availability calendar",
    description:
      "Pick a check-in and check-out date to price a stay. Switch on stop sale mode to close dates, as a hotelier would.",
    Component: BookingCalendar,
  },
  "currency-pricing": {
    title: "Multi-currency pricing",
    description: "Change the currency, agent markup and length of stay to see the sell price update live.",
    Component: CurrencyPricing,
  },
  "job-tracker": {
    title: "Daily target and reply rate",
    description:
      "Log an application to move today's progress, or change a status to see the reply and interview rates update, as on the JobSeeky dashboard.",
    Component: JobTracker,
  },
};
