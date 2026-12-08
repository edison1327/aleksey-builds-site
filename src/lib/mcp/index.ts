import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listMyRequestsTool from "./tools/list-my-requests";
import getRequestTrackingTool from "./tools/get-request-tracking";
import listEquipmentTool from "./tools/list-equipment";
import listServicesTool from "./tools/list-services";
import listProjectsTool from "./tools/list-projects";

// Vite inlines the stable ref; the published SUPABASE_URL may be a proxy.
const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "aleksey-builds-web",
  title: "Aleksey Builds Web",
  version: "0.1.0",
  instructions:
    "Herramientas de ALEKSEY Ingeniería y Construcción. Permiten consultar las solicitudes y cotizaciones propias de quien inició sesión, su seguimiento, y el catálogo publicado de maquinaria, vehículos, servicios y proyectos. Todas son de solo lectura.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listMyRequestsTool, getRequestTrackingTool, listEquipmentTool, listServicesTool, listProjectsTool],
});
