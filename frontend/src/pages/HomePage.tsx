import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";

export function HomePage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getUpcomingEvents()
      .then((list) => {
        if (!ignore) {
          setEvents(list.slice(0, 2));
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

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan 2 Etkinlik</h2>

      {loading ? (
        <p className="durum-yukleniyor">Yükleniyor...</p>
      ) : error ? (
        <div className="hata-kutusu" role="alert">
          {error}
        </div>
      ) : (
        <EventList events={events} emptyText="Henüz etkinlik yok." />
      )}

      <p className="tumunu-gor">
        <Link className="btn btn-tumunu-gor" to="/events">
          Tüm etkinlikleri gör
        </Link>
      </p>
    </>
  );
}

export default HomePage;
