export type TripPlace = {
  id: string;
  c: string;
  n: string;
  la: number;
  ln: number;
  d: number;
  o: string;
  z: string;
  t: string;
};

export type PlanItem = {
  id: string;
  d: number;
};

export type ItineraryRow = {
  place: TripPlace;
  x: PlanItem;
  leg: number;
  km: number;
  go: number;
  end: number;
  wait: number;
  from: TripPlace | undefined;
};

// id|หมวด|ชื่อ|lat|lng|นาที|เปิด|ปิด|รายละเอียด
const RAW = `tsu|เที่ยว|TSUTAYA BOOKSTORE One Bangkok|13.7266|100.5465|120|10:00|22:00|เลือกหนังสือให้กันเป็นของขวัญ
fam|มื้ออาหาร|Fam Time Steak and Pasta|13.7268|100.5468|90|10:00|22:00|Parade ชั้น 3 สเต๊ก พาสต้า พิซซ่า
zaab|มื้ออาหาร|Zaab Eli|13.7264|100.5462|75|10:00|22:00|The Storeys ชั้น B1 อาหารอีสาน
ginger|มื้ออาหาร|Ginger Farm Kitchen|13.7267|100.5467|90|10:00|22:00|Parade ชั้น 3 อาหารเหนือ อาจเกิน 1,000 บาท/2 คน
museum|เที่ยว|พิพิธภัณฑ์ชาวบางกอก|13.727|100.5185|45|10:00|16:00|บ้านเก่า เข้าฟรี ปิดวันจันทร์
church|เที่ยว|อาสนวิหารอัสสัมชัญ|13.7232|100.5141|25||17:00|วันคริสต์มาสอาจมีพิธี เข้าอย่างสำรวม
tcdc|คริสต์มาส|ตลาดคริสต์มาส ไปรษณีย์กลาง (TCDC)|13.727|100.5157|45|13:00|21:00|Bangkok Christmas Weekend 24–27 ธ.ค. ลงทะเบียนบัตรที่หน้างาน
icon|คริสต์มาส|ไฟคริสต์มาส ICONSIAM|13.7266|100.5105|45|18:30||วันสุดท้าย โชว์ 18:30, 19:30, 20:30 ข้ามเรือจากสาทร
choir|คริสต์มาส|ประสานเสียง One Bangkok Park|13.727|100.547|45|18:30|20:00|คอรัสคริสต์มาสและตลาดในสวน
wh30|เที่ยว|Warehouse 30|13.7281|100.5145|45|09:00|18:00|โกดังเก่า แกลเลอรี ร้านดีไซน์
river|เที่ยว|River City Bangkok|13.7298|100.5132|45|10:00|20:00|งานศิลป์ ของเก่า ริมแม่น้ำ
corner|คาเฟ่|The Corner House|13.7325|100.5142|40|08:00|23:59|ตึกร้อยปี คาเฟ่ ร้านแผ่นเสียง
hsk|คาเฟ่|Hong Sieng Kong|13.7345|100.512|45|10:00|20:00|คาเฟ่โกดังเก่าริมน้ำ ตลาดน้อย
sarnies|คาเฟ่|Sarnies ซอยเจริญกรุง 44|13.7219|100.5145|45|||กาแฟในตึกแถวอิฐเก่า
feng|มื้ออาหาร|Feng Zhu เกี๊ยวซ่า ซอย 30|13.728|100.5152|40|11:00|19:00|เกี๊ยวซ่าหน้าชีสและไข่กุ้ง
prachak|มื้ออาหาร|เป็ดย่างประจักษ์|13.7215|100.515|45|08:30|20:30|ร้านเก่าบางรัก งบเบา
jok|มื้ออาหาร|โจ๊กปรินซ์ บางรัก|13.722|100.5152|30|15:00|23:00|รอบบ่าย โจ๊กหมู
broc|มื้ออาหาร|Broccoli Revolution|13.722|100.5165|60|11:00|21:00|มังสวิรัติ
howler|มื้อเย็น|Howler Bar & Grill|13.7255|100.5133|90|17:00|23:59|ริมน้ำ เห็นไฟ ICONSIAM จองโต๊ะริมน้ำ 064 437 0267
e8020|มื้อเย็น|80/20 ซอยเจริญกรุง 26|13.7295|100.515|120|18:00|23:00|ร้านมิชลิน บรรยากาศเดต ต้องจอง`;

export const PLACES: TripPlace[] = RAW.split("\n").map((line) => {
  const [id, c, n, la, ln, d, o, z, t] = line.split("|");
  return { id, c, n, la: +la, ln: +ln, d: +d, o, z, t };
});

export const PLACES_BY_ID: Record<string, TripPlace> = Object.fromEntries(
  PLACES.map((p) => [p.id, p]),
);

export const CATEGORIES: string[] = Array.from(new Set(PLACES.map((p) => p.c)));

export const DEFAULT_TRIP_CODE =
  "p-1000-tsu120-fam90-museum45-church25-tcdc45-wh3045-river45-icon45-howler90";

export function parseMinutes(t: string): number {
  return +t.slice(0, 2) * 60 + +t.slice(3);
}

export function formatMinutes(n: number): string {
  return [Math.floor(n / 60) % 24, n % 60]
    .map((x) => String(x).padStart(2, "0"))
    .join(":");
}

export function encodePlanCode(start: string, plan: PlanItem[]): string {
  return "p-" + start.replace(":", "") + plan.map((x) => "-" + x.id + x.d).join("");
}

export function decodePlanCode(
  source: string | null | undefined,
): { start: string; plan: PlanItem[] } | null {
  if (!source) return null;
  const found = (source.match(/p-\d{4}[a-z0-9-]*/) || [""])[0];
  const parts = found.split("-");
  if (parts.length < 2) return null;
  if (!/^\d{4}$/.test(parts[1])) return null;
  const start = parts[1].slice(0, 2) + ":" + parts[1].slice(2);
  // ids may contain digits, so match known ids
  const plan = parts
    .slice(2)
    .map((segment) => {
      const place = PLACES.find((p) => segment.startsWith(p.id));
      return place
        ? { id: place.id, d: +segment.slice(place.id.length) || place.d }
        : null;
    })
    .filter((item): item is PlanItem => item !== null);
  return { start, plan };
}

const defaultTrip = decodePlanCode(DEFAULT_TRIP_CODE);
export const DEFAULT_START = defaultTrip?.start ?? "10:00";
export const DEFAULT_PLAN: PlanItem[] = defaultTrip?.plan ?? [];

export function mapsUrl(query: string): string {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

export function directionsUrl(origin: string, destination: string): string {
  return (
    "https://www.google.com/maps/dir/?api=1&origin=" +
    encodeURIComponent(origin) +
    "&destination=" +
    encodeURIComponent(destination)
  );
}

export function computeSchedule(start: string, plan: PlanItem[]): ItineraryRow[] {
  let t = parseMinutes(start);
  let prev: TripPlace | undefined;
  const rows: ItineraryRow[] = [];
  for (const x of plan) {
    const place = PLACES_BY_ID[x.id];
    if (!place) continue;
    let leg = 0;
    let km = 0;
    if (prev) {
      km = Math.hypot((place.la - prev.la) * 111, (place.ln - prev.ln) * 108);
      leg = km > 2 ? Math.round(25 + km * 5) : Math.max(3, Math.round(km * 19));
    }
    const go = Math.max(t + leg, place.o ? parseMinutes(place.o) : 0);
    const end = go + x.d;
    rows.push({
      place,
      x,
      leg,
      km,
      go,
      end,
      wait: go - t - leg,
      from: prev,
    });
    t = end;
    prev = place;
  }
  return rows;
}
