// Labels and rules of the employee view (/mi-trabajo); AdminHR stores the same values.

export const EMPLOYEE_PORTAL_PATH = "/mi-trabajo";

/** ISO weekdays, Monday first. */
export const WEEKDAYS = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
  { value: 7, label: "Domingo" },
] as const;

export const LEAVE_TYPES = [
  { value: "vacation", label: "Vacaciones" },
  { value: "sick", label: "Enfermedad" },
  { value: "personal", label: "Personal" },
  { value: "unpaid", label: "Sin goce de haber" },
] as const;

export const LEAVE_STATUS: Record<string, string> = {
  pending: "Pendiente",
  approved: "Aprobado",
  rejected: "Rechazado",
};

export const EMPLOYEE_STATUS: Record<string, string> = {
  active: "Activo",
  on_leave: "De permiso",
  terminated: "Cesado",
};

export const LEAVE_REASON_MAX = 500;
export const MAX_LEAVE_DAYS = 60;

export const leaveTypeLabel = (value: string): string => LEAVE_TYPES.find((t) => t.value === value)?.label ?? value;

/** Inclusive days between two ISO dates; 0 when one is missing or the range is reversed. */
export const leaveDays = (start: string, end: string): number => {
  if (!start || !end) return 0;
  const diff = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  if (!Number.isFinite(diff) || diff < 0) return 0;
  return Math.round(diff / 86_400_000) + 1;
};

export interface LeaveRequestInput {
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
}

/** Why an employee's leave request cannot be sent, or null when it can. `today` is an ISO date. */
export const leaveRequestError = (input: LeaveRequestInput, today: string): string | null => {
  if (!LEAVE_TYPES.some((t) => t.value === input.leaveType)) return "Elige el tipo de permiso.";
  if (!input.startDate || !input.endDate) return "Indica la fecha de inicio y la de fin.";
  if (input.startDate < today) return "La fecha de inicio no puede ser anterior a hoy.";
  if (input.endDate < input.startDate) return "La fecha de fin no puede ser anterior al inicio.";
  if (leaveDays(input.startDate, input.endDate) > MAX_LEAVE_DAYS) return `Un permiso no puede superar los ${MAX_LEAVE_DAYS} días.`;
  if (input.reason.trim().length > LEAVE_REASON_MAX) return `El motivo admite hasta ${LEAVE_REASON_MAX} caracteres.`;
  return null;
};

/** "08:00:00" -> "08:00". */
export const shortTime = (time: string | null | undefined): string => (time ?? "").slice(0, 5);

/** Path to return to after signing in; only same-site paths are accepted. */
export const safeNextPath = (next: string | null | undefined): string | null =>
  next && /^\/[A-Za-z0-9\-_/]*$/.test(next) && !next.startsWith("//") ? next : null;
