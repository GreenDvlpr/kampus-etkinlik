import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  CampusEvent,
  Category,
  EventFormData,
  EventPayload,
} from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import * as eventService from "../api/event-service";
import { inputDateToApi } from "../utils/format-date";

export interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventFormData) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: inputDateToApi(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let ignore = false;

    eventService
      .getEvents()
      .then((list) => {
        if (!ignore) {
          setEvents(list);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function addEvent(data: EventFormData): Promise<CampusEvent> {
    const created = await eventService.createEvent(toPayload(data));
    setEvents((prev) => [...prev, created]);
    return created;
  }

  async function updateEvent(
    id: string,
    data: EventFormData
  ): Promise<CampusEvent> {
    const updated = await eventService.updateEvent(id, toPayload(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
    return updated;
  }

  async function deleteEvent(id: string): Promise<void> {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents(): EventsContextValue {
  const value = useContext(EventsContext);
  if (value === null) {
    throw new Error("EventsProvider yok");
  }
  return value;
}

export default EventsProvider;
