import { useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";

export function AdminPage() {
  const { user } = useAuth();
  const { events, loading, error, deleteEvent } = useEvents();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (deletingId) return;
    if (!window.confirm(`"${title}" silinsin mi?`)) return;

    setDeletingId(id);
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>

      <p style={{ marginBottom: "1rem" }}>
        <Link to="/admin/new" className="btn btn-tumunu-gor">
          + Yeni etkinlik
        </Link>
      </p>

      {actionError && (
        <div
          className="hata-kutusu"
          role="alert"
          style={{ marginBottom: "1rem", marginTop: 0 }}
        >
          {actionError}
        </div>
      )}

      {loading ? (
        <p className="durum-yukleniyor">Yükleniyor...</p>
      ) : error ? (
        <div className="hata-kutusu" role="alert">
          {error}
        </div>
      ) : events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = user !== null && event.owner === user._id;
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">
                    {formatDate(event.date)} {event.time}
                  </td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/${event._id}/edit`}
                          className="btn btn-guncelle"
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sil buton-sil"
                          disabled={deletingId === event._id}
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          {deletingId === event._id ? "Siliniyor..." : "Sil"}
                        </button>
                      </>
                    ) : (
                      <span className="yetki-bilgi">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AdminPage;
