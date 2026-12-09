export function formatDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    const isYearFirst = parts[0].length === 4;
    const year = parseInt(isYearFirst ? parts[0] : parts[2], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(isYearFirst ? parts[2] : parts[0], 10);
    const d = new Date(year, month, day);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  }
  return dateStr;
}

// API ("GG-AA-YYYY") -> <input type="date"> ("YYYY-AA-GG")
export function apiDateToInput(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length === 3 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return apiDate;
}

// <input type="date"> ("YYYY-AA-GG") -> API ("GG-AA-YYYY")
export function inputDateToApi(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return inputDate;
}
