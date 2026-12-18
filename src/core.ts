// ARA 2001 — Home Robot Task Planner. Local-first, zero dependencies.
export interface Input {
  tasks: number;
  avg_minutes: number;
  rooms: number;
  no_go_zones: number;
  window_hours: number;
  charging_min: number;
  priority_tasks: number;
}
export interface Metric { key: string; value: number; unit: string }
export interface Result { metrics: Metric[]; warnings: string[]; verdict: string }

export const DEMO: Input = {"tasks": 8, "avg_minutes": 15, "rooms": 5, "no_go_zones": 2, "window_hours": 4, "charging_min": 45, "priority_tasks": 3};

export function clamp(v: number, lo: number, hi: number): number { return Math.max(lo, Math.min(hi, v)); }
export function m(key: string, value: number, unit: string): Metric {
  return { key, value: Math.round(value * 100) / 100, unit };
}

export function compute(input: Input): Result {
  if (input.tasks <= 0 || input.avg_minutes <= 0 || input.window_hours <= 0) throw new Error("tasks, avg_minutes and window_hours must be positive");
  const work = input.tasks * input.avg_minutes;
  const trips = Math.max(0, input.tasks - 1) + input.no_go_zones;
  const travel = trips * 2.5;
  const cycles = Math.ceil(work / 110);
  const charging = Math.max(0, cycles - 1) * input.charging_min;
  const total = work + travel + charging;
  const windowMin = input.window_hours * 60;
  const use = (total / windowMin) * 100;
  const conflicts = Math.round(input.no_go_zones * 0.8 + Math.max(0, input.priority_tasks - 2) + (use > 90 ? 2 : 0));
  const idle = Math.max(0, windowMin - total);
  const warnings: string[] = [];
  if (use > 85) warnings.push("window_tight");
  if (input.no_go_zones >= 4) warnings.push("nogo_many");
  if (input.charging_min >= 90) warnings.push("charging_long");
  const verdict = use <= 80 ? "fits" : use <= 100 ? "tight" : "over";
  return { metrics: [m("total_minutes", total, "min"), m("window_use_pct", use, "%"), m("room_trips", trips, ""), m("conflicts", conflicts, ""), m("idle_minutes", idle, "min"), m("battery_cycles", cycles, "")], warnings, verdict };
}
