import type { CampusEvent } from "../../types/campus-event";
import EventCard from "./EventCard";

export interface EventListProps {
  events: CampusEvent[];
  emptyText?: string;
}

export function EventList({
  events,
  emptyText = "Henüz etkinlik yok.",
}: EventListProps) {
  if (events.length === 0) {
    return <p className="sonuc">{emptyText}</p>;
  }

  return (
    <section className="etkinlik-grid iki-sutun">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </section>
  );
}

export default EventList;
