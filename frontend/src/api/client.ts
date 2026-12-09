import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) {
    return err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.";
  }

  if (!err.response) {
    return "Sunucuya ulaşılamadı.";
  }

  const { status, data } = err.response;

  if (status === 401) return "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";
  if (status === 409) return "Bu e-posta zaten kayıtlı.";

  const apiMessage =
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    typeof (data as { error?: { message?: unknown } }).error?.message === "string"
      ? (data as { error: { message: string } }).error.message
      : undefined;

  return apiMessage || "İstek başarısız oldu.";
}

export default client;
