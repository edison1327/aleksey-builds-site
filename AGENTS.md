# Project rules

- Decode rejected user-management function responses in `src/lib/userManagementError.ts` before displaying an error, including errors from a user setting their own password; this keeps the actual rejection visible and password warnings consistent across create, edit, and delete.
- Show toasts through `@/hooks/use-toast` or `toast` from `@/components/ui/sonner`, never `sonner` directly; both pass text through `src/lib/localizeMessage.ts`, so raw English backend messages reach users in Spanish.
- Home page section texts, order and visibility come from `home_sections` through `src/hooks/useHomeSections.ts`; never hardcode a home heading or button, so the panel stays the single place to edit them.
- Links to a catalogue page (`/maquinaria`, `/vehiculos`) in menus, footer, hero and suggestions pass through `src/hooks/useCatalogAvailability.ts`; a catalogue with no active items must not be offered anywhere on the public site.
- Request and quote states live in `src/lib/requestStatus.ts` (mirrored by the `contact_messages_status_allowed` check) and are changed or commented through `src/components/admin/RequestTracking.tsx`; this keeps one state list and one history (`contact_message_events`) for Mensajes and Cotizaciones.
- The browser-tab icon is set only by `src/hooks/useSiteFavicon.ts` (mounted in `AppShell`) from `site_settings.favicon_url`; adding icon links elsewhere leaves the built-in icon winning.
