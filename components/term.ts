const zone = "Europe/Istanbul";
const calendar = new Intl.DateTimeFormat("tr-TR", {
  timeZone: zone,
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
// Ayın 10'unu izleyen günlere denk gelebilecek hareketli tatiller.
// İlan edilen özel kapanışlar veya takvim farkları buradan düzeltilebilir.
const overrides: Record<string, boolean> = {};
const lunar = new Intl.DateTimeFormat("en-GB-u-ca-islamic-umalqura", {
  timeZone: zone,
  month: "numeric",
  day: "numeric",
});
function parts(format: Intl.DateTimeFormat, date: Date) {
  const values = format.formatToParts(date);
  const get = (field: string) =>
    Number(values.find((x) => x.type === field)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}
function isClosed(date: Date) {
  if ([0, 6].includes(date.getUTCDay())) return true;
  const iso = date.toISOString().slice(0, 10);
  if (iso in overrides) return overrides[iso];
  const { day, month } = parts(lunar, date);
  return (month === 10 && day <= 3) || (month === 12 && day >= 10 && day <= 13);
}
export function deadlineFor(year: number, month: number) {
  const d = new Date(Date.UTC(year, month - 1, 10));
  if ([0, 6].includes(d.getUTCDay())) {
    do {
      d.setUTCDate(d.getUTCDate() + 1);
    } while (isClosed(d));
  }
  return d;
}
export function nextTerm(now: Date) {
  const { year, month, day } = parts(calendar, now);
  const current = deadlineFor(year, month);
  const end =
    day > current.getUTCDate() ? deadlineFor(year, month + 1) : current;
  return {
    title:
      end.toLocaleDateString("tr-TR", {
        timeZone: zone,
        month: "long",
        year: "numeric",
      }) + " grubu",
    deadline: end.toLocaleDateString("tr-TR", {
      timeZone: zone,
      day: "numeric",
      month: "long",
    }),
    iso: end.toISOString().slice(0, 10),
  };
}
