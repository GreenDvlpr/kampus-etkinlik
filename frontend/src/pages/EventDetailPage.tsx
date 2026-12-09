import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";

export function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError("Etkinlik bulunamadı.");
      return;
    }

    let ignore = false;
    setLoading(true);
    setError("");
    setEvent(null);

    getEventById(id)
      .then((item) => {
        if (!ignore) {
          setEvent(item);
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
  }, [id]);

  if (loading) {
    return <p className="durum-yukleniyor">Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <>
        <div className="hata-kutusu" role="alert">
          {error || "Etkinlik bulunamadı."}
        </div>
        <p style={{ marginTop: "1rem" }}>
          <Link to="/events" className="btn btn-liste">
            &larr; Listeye dön
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} />
    </>
  );
}

export default EventDetailPage;
