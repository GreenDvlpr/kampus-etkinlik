import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { apiDateToInput } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

export function EditEventPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setLoadError("Kayıt bulunamadı.");
      return;
    }

    let ignore = false;
    setLoading(true);
    setLoadError("");

    getEventById(id)
      .then((item) => {
        if (!ignore) {
          setEvent(item);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setLoadError(getErrorMessage(err));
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

  if (loadError || !event) {
    return (
      <>
        <div className="hata-kutusu" role="alert">
          {loadError || "Kayıt bulunamadı."}
        </div>
        <p style={{ marginTop: "1rem" }}>
          <Link to="/admin" className="btn btn-liste">
            &larr; Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  if (!user || event.owner !== user._id) {
    return (
      <>
        <div className="hata-kutusu" role="alert">
          Bu etkinlik size ait değil. Yalnızca kendi etkinliğinizi düzenleyebilirsiniz.
        </div>
        <p style={{ marginTop: "1rem" }}>
          <Link to="/admin" className="btn btn-liste">
            &larr; Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  async function handleUpdate(data: EventFormData) {
    if (!event) return;
    setApiError("");
    try {
      await updateEvent(event._id, data);
      navigate("/admin");
    } catch (err) {
      setApiError(getErrorMessage(err));
    }
  }

  return (
    <div className="form-kart">
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: apiDateToInput(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        apiError={apiError}
        onSubmit={handleUpdate}
      />
    </div>
  );
}

export default EditEventPage;
