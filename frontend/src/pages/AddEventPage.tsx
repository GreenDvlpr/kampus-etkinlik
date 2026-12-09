import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { EventFormData } from "../types/campus-event";
import { getErrorMessage } from "../api/client";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: "",
};

export function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  async function handleCreate(data: EventFormData) {
    setApiError("");
    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setApiError(getErrorMessage(err));
    }
  }

  return (
    <div className="form-kart">
      <h2 className="bolum-baslik">Etkinlik Ekle</h2>
      <EventForm
        initialData={emptyForm}
        submitText="Kaydet"
        apiError={apiError}
        onSubmit={handleCreate}
      />
    </div>
  );
}

export default AddEventPage;
