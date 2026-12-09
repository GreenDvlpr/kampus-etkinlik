import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

export function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    getEvents({
      search: searchText,
      category,
    })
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
  }, [searchText, category]);

  const hasFilter = searchText.trim() !== "" || category !== "";

  return (
    <>
      <EventFilter
        searchText={searchText}
        category={category}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />

      {loading ? (
        <p className="durum-yukleniyor">Yükleniyor...</p>
      ) : error ? (
        <div className="hata-kutusu" role="alert">
          {error}
        </div>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc-bilgisi">
              {events.length} etkinlik listeleniyor.
            </p>
          )}
          <EventList
            events={events}
            emptyText={
              hasFilter
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
            }
          />
        </>
      )}
    </>
  );
}

export default EventsPage;
