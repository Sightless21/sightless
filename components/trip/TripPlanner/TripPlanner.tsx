"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  CATEGORIES,
  DEFAULT_PLAN,
  DEFAULT_START,
  DEFAULT_TRIP_CODE,
  PLACES,
  PLACES_BY_ID,
  computeSchedule,
  decodePlanCode,
  directionsUrl,
  encodePlanCode,
  formatMinutes,
  mapsUrl,
  parseMinutes,
  type PlanItem,
  type TripPlace,
} from "@/lib/trip-data";
import { SnowCanvas } from "./SnowCanvas";
import { useMounted } from "./useMounted";
import styles from "./TripPlanner.module.css";

type DragKind = "plan" | "list";

type DragState = {
  kind: DragKind;
  pointerId: number;
  ghost: HTMLElement;
  offsetY: number;
  height: number;
  i: number;
  id: string;
  target: number;
  cleanup: () => void;
};

const TABS = [{ c: "ทั้งหมด", n: PLACES.length }].concat(
  CATEGORIES.map((c) => ({ c, n: PLACES.filter((p) => p.c === c).length })),
);

type InitialTrip = { start: string; plan: PlanItem[] };

function loadInitialTrip(): InitialTrip {
  try {
    const saved =
      decodePlanCode(window.location.hash) ??
      decodePlanCode(localStorage.getItem("xmas"));
    if (saved) return saved;
  } catch {
    // storage or URL may be unavailable; use the default plan
  }
  return { start: DEFAULT_START, plan: DEFAULT_PLAN };
}

export function TripPlanner({ fontClass }: { fontClass: string }) {
  const mounted = useMounted();
  const initial = useMemo(() => (mounted ? loadInitialTrip() : null), [mounted]);
  return (
    <TripPlannerBoard
      key={mounted ? "live" : "ssr"}
      live={mounted}
      initial={initial}
      fontClass={fontClass}
    />
  );
}

function TripPlannerBoard({
  fontClass,
  live,
  initial,
}: {
  fontClass: string;
  live: boolean;
  initial: InitialTrip | null;
}) {
  const [plan, setPlan] = useState<PlanItem[]>(() =>
    (initial?.plan ?? DEFAULT_PLAN).map((x) => ({ ...x })),
  );
  const [start, setStart] = useState(initial?.start ?? DEFAULT_START);
  const [tab, setTab] = useState("ทั้งหมด");
  const [query, setQuery] = useState("");
  const [snowOn, setSnowOn] = useState(true);
  const [outOpen, setOutOpen] = useState(false);
  const [outText, setOutText] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [listDragId, setListDragId] = useState<string | null>(null);
  const [dropActive, setDropActive] = useState(false);

  const dropActiveRef = useRef(false);
  const dragRef = useRef<DragState | null>(null);
  const routeRef = useRef<HTMLDivElement>(null);
  const outRef = useRef<HTMLTextAreaElement>(null);

  const schedule = useMemo(() => computeSchedule(start, plan), [start, plan]);

  // Save every change in this browser (only for the live client tree).
  useEffect(() => {
    if (!live) return;
    try {
      localStorage.setItem("xmas", encodePlanCode(start, plan));
    } catch {
      // storage may be blocked; ignore
    }
  }, [live, start, plan]);

  // Remove any ghost and listeners if the page unmounts mid-drag.
  useEffect(
    () => () => {
      dragRef.current?.cleanup();
      dragRef.current = null;
    },
    [],
  );

  useEffect(() => {
    if (outOpen && outRef.current) outRef.current.focus();
  }, [outOpen]);

  function addPlace(id: string) {
    const place = PLACES_BY_ID[id];
    if (!place) return;
    setPlan((prev) =>
      prev.some((x) => x.id === id) ? prev : [...prev, { id, d: place.d }],
    );
  }

  function removePlace(id: string) {
    setPlan((prev) => prev.filter((x) => x.id !== id));
  }

  function moveItem(from: number, to: number) {
    setPlan((prev) => {
      if (from < 0 || from >= prev.length || to < 0 || to >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      if (!moved) return prev;
      next.splice(to, 0, moved);
      return next;
    });
  }

  function changeDuration(i: number, delta: number) {
    setPlan((prev) =>
      prev.map((x, idx) =>
        idx === i ? { ...x, d: Math.max(15, x.d + delta) } : x,
      ),
    );
  }

  function resetPlan() {
    const parsed = decodePlanCode(DEFAULT_TRIP_CODE);
    setStart(parsed?.start ?? DEFAULT_START);
    setPlan((parsed?.plan ?? DEFAULT_PLAN).map((x) => ({ ...x })));
    setMessage(null);
  }

  function startNow() {
    setStart(
      new Date()
        .toLocaleTimeString("en-GB", { timeZone: "Asia/Bangkok" })
        .slice(0, 5),
    );
  }

  async function sharePlan() {
    const text =
      "เดตคริสต์มาสของเรา 🎄\n" +
      schedule.map((r) => formatMinutes(r.go) + " " + r.place.n).join("\n") +
      "\nรหัสแผน: " +
      encodePlanCode(start, plan);
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
    }
    setOutOpen(true);
    setOutText(text);
    try {
      await navigator.clipboard.writeText(text);
      setMessage("คัดลอกแล้ว วางใน LINE ได้เลย");
    } catch {
      setMessage("กดค้างที่ข้อความเพื่อคัดลอก");
    }
  }

  function loadPlan() {
    if (!outOpen) {
      setOutOpen(true);
      setOutText("");
      setMessage(null);
      return;
    }
    const parsed = decodePlanCode(outText);
    if (parsed) {
      setStart(parsed.start);
      setPlan(parsed.plan.map((x) => ({ ...x })));
      setOutOpen(false);
      setOutText("");
      setMessage(null);
    } else {
      setMessage("ไม่พบรหัสแผนในข้อความ");
    }
  }

  function beginDrag(
    pointerId: number,
    clientY: number,
    kind: DragKind,
    source: HTMLElement,
    index: number,
    id: string,
  ) {
    const r = source.getBoundingClientRect();
    const ghost = source.cloneNode(true) as HTMLElement;
    ghost.className = `${styles.card} ${styles.ghost}`;
    ghost.removeAttribute("data-snow");
    ghost.removeAttribute("data-plan-item");
    ghost.style.width = `${r.width}px`;
    ghost.style.height = `${r.height}px`;
    ghost.style.left = `${r.left}px`;
    ghost.style.top = `${r.top}px`;
    document.body.appendChild(ghost);
    document.body.classList.add(styles.bodyDragging);

    const state: DragState = {
      kind,
      pointerId,
      ghost,
      offsetY: clientY - r.top,
      height: r.height,
      i: index,
      id,
      target: -1,
      cleanup: () => {},
    };
    dragRef.current = state;

    if (kind === "plan") setDragIndex(index);
    else setListDragId(id);

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      ev.preventDefault();
      const top = ev.clientY - state.offsetY;
      ghost.style.top = `${top}px`;
      const center = top + state.height / 2;

      if (kind === "plan") {
        const cards = Array.from(
          routeRef.current?.querySelectorAll<HTMLElement>(
            "[data-plan-item]",
          ) ?? [],
        );
        let target = 0;
        cards.forEach((c, j) => {
          if (j === state.i) return;
          const b = c.getBoundingClientRect();
          if (center > b.top + b.height / 2) target++;
        });
        if (target !== state.i) {
          const from = state.i;
          state.i = target;
          setPlan((prev) => {
            if (from < 0 || from >= prev.length) return prev;
            const next = [...prev];
            const [moved] = next.splice(from, 1);
            if (!moved) return prev;
            next.splice(Math.min(target, next.length), 0, moved);
            return next;
          });
          setDragIndex(target);
        }
      } else {
        const zone = routeRef.current;
        if (zone) {
          const b = zone.getBoundingClientRect();
          const over =
            ev.clientX >= b.left - 20 &&
            ev.clientX <= b.right + 20 &&
            ev.clientY >= b.top - 30 &&
            ev.clientY <= b.bottom + 40;
          if (over !== dropActiveRef.current) {
            dropActiveRef.current = over;
            setDropActive(over);
          }
          if (over) {
            const cards = Array.from(
              zone.querySelectorAll<HTMLElement>("[data-plan-item]"),
            );
            let idx = cards.length;
            for (let j = 0; j < cards.length; j++) {
              const cb = cards[j].getBoundingClientRect();
              if (center < cb.top + cb.height / 2) {
                idx = j;
                break;
              }
            }
            state.target = idx;
          } else {
            state.target = -1;
          }
        }
      }

      const edge = 64;
      if (ev.clientY < edge) window.scrollBy(0, -12);
      else if (ev.clientY > window.innerHeight - edge) window.scrollBy(0, 12);
    };

    const finish = (commit: boolean) => {
      if (dragRef.current !== state) return;
      dragRef.current = null;
      state.cleanup();
      if (commit && kind === "list" && state.target >= 0) {
        const place = PLACES_BY_ID[id];
        if (place) {
          const target = state.target;
          setPlan((prev) => {
            if (prev.some((x) => x.id === id)) return prev;
            const next = [...prev];
            next.splice(Math.min(target, next.length), 0, {
              id,
              d: place.d,
            });
            return next;
          });
        }
      }
      dropActiveRef.current = false;
      setDropActive(false);
      setDragIndex(null);
      setListDragId(null);
    };

    const onUp = (ev: PointerEvent) => {
      if (ev.pointerId === pointerId) finish(true);
    };
    const onCancel = (ev: PointerEvent) => {
      if (ev.pointerId === pointerId) finish(false);
    };

    state.cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      ghost.remove();
      document.body.classList.remove(styles.bodyDragging);
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  }

  function handlePlanPointerDown(
    e: ReactPointerEvent<HTMLSpanElement>,
    index: number,
    id: string,
  ) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const source = e.currentTarget.closest<HTMLElement>("[data-plan-item]");
    if (!source) return;
    e.preventDefault();
    beginDrag(e.pointerId, e.clientY, "plan", source, index, id);
  }

  function handleListPointerDown(
    e: ReactPointerEvent<HTMLSpanElement>,
    id: string,
  ) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const source = e.currentTarget.closest<HTMLElement>("[data-list-item]");
    if (!source) return;
    e.preventDefault();
    beginDrag(e.pointerId, e.clientY, "list", source, 0, id);
  }

  const filtered = useMemo(() => {
    const qq = query.trim().toLowerCase();
    return PLACES.filter(
      (p) =>
        (tab === "ทั้งหมด" || p.c === tab) &&
        (!qq || `${p.n} ${p.t} ${p.c}`.toLowerCase().includes(qq)),
    );
  }, [tab, query]);

  const groups =
    tab === "ทั้งหมด"
      ? CATEGORIES.map((c) => ({
          c,
          items: filtered.filter((p) => p.c === c),
        })).filter((g) => g.items.length)
      : [{ c: tab, items: filtered }];

  const listCard = (p: TripPlace) => {
    const has = plan.some((x) => x.id === p.id);
    return (
      <div
        key={p.id}
        data-list-item
        className={`${styles.card} ${styles.listCard} ${
          has ? styles.inplan : ""
        } ${listDragId === p.id ? styles.dragging : ""}`}
      >
        <div className={styles.head}>
          <h3 className={styles.placeTitle}>{p.n}</h3>
          {has ? <span className={styles.badge}>อยู่ในแผน</span> : null}
        </div>
        <p className={styles.meta}>
          {p.c} · {p.d} นาที
          {p.o || p.z ? ` · ${p.o || ""}–${p.z || ""}` : ""}
        </p>
        <p>{p.t}</p>
        <div className={styles.row}>
          {has ? (
            <button
              type="button"
              className={styles.on}
              onClick={() => removePlace(p.id)}
            >
              เอาออกจากแผน
            </button>
          ) : (
            <>
              <button type="button" onClick={() => addPlace(p.id)}>
                เพิ่มในแผน
              </button>
              <span
                className={styles.handle}
                role="button"
                tabIndex={0}
                aria-label="ลากไปวางในแผน"
                title="ลากไปวางในแผน"
                onContextMenu={(e) => e.preventDefault()}
                onPointerDown={(e) => handleListPointerDown(e, p.id)}
              >
                ⠿
              </span>
            </>
          )}
          <a target="_blank" rel="noopener noreferrer" href={mapsUrl(p.n)}>
            แผนที่
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className={`${styles.root} ${fontClass}`}>
      <SnowCanvas on={snowOn} />

      <header className={styles.header} data-snow="1" data-k="head">
        <h1 className={styles.headerTitle}>เดตคริสต์มาสของเรา 🎄</h1>
        <p>ศุกร์ 25 ธันวาคม 2026 จาก One Bangkok สู่ริมเจ้าพระยา</p>
      </header>

      <div className={styles.card} data-snow="1" data-k="ctl">
        <div className={styles.row}>
          <label className={styles.label}>
            เริ่ม{" "}
            <input
              type="time"
              value={start}
              onChange={(e) => {
                if (e.target.value) setStart(e.target.value);
              }}
            />
          </label>
          <button type="button" onClick={startNow}>
            เริ่มตอนนี้
          </button>
          <button type="button" onClick={() => setSnowOn((v) => !v)}>
            {snowOn ? "หยุดหิมะ" : "ให้หิมะตก"}
          </button>
          <button type="button" onClick={resetPlan}>
            แผนแนะนำ
          </button>
        </div>
        <p aria-live="polite">
          {schedule.length
            ? `${schedule.length} จุด · ${formatMinutes(
                parseMinutes(start),
              )}–${formatMinutes(
                schedule[schedule.length - 1].end,
              )} น. · บันทึกในเครื่องอัตโนมัติ`
            : "ยังไม่มีจุด เลือกเพิ่มด้านล่าง"}
          {message ? ` · ${message}` : ""}
        </p>
        <div className={styles.row}>
          <button type="button" onClick={sharePlan}>
            แชร์แผน
          </button>
          <button type="button" onClick={loadPlan}>
            เปิดแผนจากรหัส
          </button>
        </div>
        <textarea
          ref={outRef}
          className={styles.out}
          rows={6}
          hidden={!outOpen}
          value={outText}
          onChange={(e) => setOutText(e.target.value)}
          placeholder="วางรหัสแผนที่นี่ แล้วกดปุ่มเดิมอีกครั้ง"
        />
      </div>

      <h2 className={styles.sectionTitle}>แผนของเรา</h2>
      <p className={styles.hint}>
        ลากปุ่ม ⠿ เพื่อจัดลำดับ หรือกดลูกศรขึ้น–ลง บันทึกอัตโนมัติในเครื่อง
      </p>
      <div
        ref={routeRef}
        className={`${styles.route} ${dropActive ? styles.drop : ""}`}
      >
        {schedule.length === 0 ? (
          <p className={styles.empty}>
            ยังไม่มีจุด ลากการ์ดจากด้านล่างมาวางที่นี่ หรือกด “เพิ่มในแผน”
          </p>
        ) : (
          schedule.map((r, i) => {
            const { place: p, x } = r;
            const warnings = [
              p.z && r.end > parseMinutes(p.z) ? `เกินเวลาปิด ${p.z}` : "",
              r.wait > 10 ? `ว่างรอ ${r.wait} นาที` : "",
            ]
              .filter(Boolean)
              .join(" · ");
            return (
              <Fragment key={p.id}>
                {r.from ? (
                  <p className={styles.leg}>
                    ↓ ราว {r.leg} นาที{" "}
                    {r.km > 2
                      ? "(MRT/BTS หรือรถ)"
                      : r.km > 0.4
                        ? "(เดินหรือเรือ/รถ)"
                        : "(เดิน)"}{" "}
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={directionsUrl(r.from.n, p.n)}
                    >
                      นำทาง
                    </a>
                  </p>
                ) : null}
                <div
                  data-plan-item
                  data-snow="1"
                  data-k={p.id}
                  className={`${styles.card} ${
                    dragIndex === i ? styles.dragging : ""
                  }`}
                >
                  <div className={styles.head}>
                    <span
                      className={styles.handle}
                      role="button"
                      tabIndex={0}
                      aria-label="ลากเพื่อจัดลำดับ"
                      title="ลากเพื่อจัดลำดับ"
                      onContextMenu={(e) => e.preventDefault()}
                      onPointerDown={(e) =>
                        handlePlanPointerDown(e, i, p.id)
                      }
                    >
                      ⠿
                    </span>
                    <span className={styles.time}>
                      {formatMinutes(r.go)}–{formatMinutes(r.end)}
                    </span>
                    <button
                      type="button"
                      className={styles.mini}
                      aria-label="เลื่อนขึ้น"
                      disabled={i === 0}
                      onClick={() => moveItem(i, i - 1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className={styles.mini}
                      aria-label="เลื่อนลง"
                      disabled={i === plan.length - 1}
                      onClick={() => moveItem(i, i + 1)}
                    >
                      ↓
                    </button>
                  </div>
                  <h3 className={styles.placeTitle}>{p.n}</h3>
                  <p>{p.t}</p>
                  {warnings ? <p className={styles.warn}>{warnings}</p> : null}
                  <div className={styles.row}>
                    <span className={styles.durWrap}>
                      <button
                        type="button"
                        aria-label="ลดเวลา 15 นาที"
                        onClick={() => changeDuration(i, -15)}
                      >
                        −15
                      </button>
                      <span className={styles.dur}>{x.d} นาที</span>
                      <button
                        type="button"
                        aria-label="เพิ่มเวลา 15 นาที"
                        onClick={() => changeDuration(i, 15)}
                      >
                        +15
                      </button>
                    </span>
                    <button
                      type="button"
                      onClick={() => removePlace(p.id)}
                    >
                      เอาออก
                    </button>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={mapsUrl(p.n)}
                    >
                      แผนที่
                    </a>
                  </div>
                </div>
              </Fragment>
            );
          })
        )}
      </div>

      <h2 className={styles.sectionTitle}>เลือกเพิ่ม</h2>
      <input
        className={styles.search}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ค้นหาชื่อร้าน อาหาร หรือหมวด"
        aria-label="ค้นหาสถานที่"
      />
      <div className={styles.row} role="tablist" aria-label="หมวดสถานที่">
        {TABS.map((t) => (
          <button
            key={t.c}
            type="button"
            role="tab"
            aria-selected={tab === t.c}
            className={tab === t.c ? styles.on : ""}
            onClick={() => setTab(t.c)}
          >
            {t.c} <small>{t.n}</small>
          </button>
        ))}
      </div>
      <div>
        {filtered.length === 0 ? (
          <p className={styles.empty}>ไม่พบสถานที่ที่ค้นหา</p>
        ) : (
          groups.map((g) => (
            <Fragment key={g.c}>
              {tab === "ทั้งหมด" ? (
                <p className={styles.group}>{g.c}</p>
              ) : null}
              {g.items.map(listCard)}
            </Fragment>
          ))
        )}
      </div>

      <p className={styles.footnote}>
        เวลาเดินทางเป็นค่าประมาณ เช็ก Maps อีกครั้ง มื้อเย็นคืนคริสต์มาสควรโทรจองก่อน
        จุดที่ไม่ระบุเวลาเปิดคือยังไม่ได้ยืนยัน ลากการ์ดจากรายการด้านบนไปวางในแผนได้
      </p>
    </div>
  );
}
