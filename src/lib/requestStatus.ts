/** States a contact request or quote goes through, in the order they are offered in the panel. */
export const REQUEST_STATUSES = [
  { value: "pending", label: "Pendiente" },
  { value: "read", label: "Leída" },
  { value: "in_progress", label: "En proceso" },
  { value: "responded", label: "Respondida" },
  { value: "closed", label: "Cerrada" },
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number]["value"];

/** Spanish name of a state; an unknown value is shown as it is rather than hidden. */
export const requestStatusLabel = (status: string | null | undefined): string =>
  REQUEST_STATUSES.find((item) => item.value === status)?.label ?? status ?? "Sin estado";
