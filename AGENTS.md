# Project rules

- Decode rejected user-management function responses in `src/lib/userManagementError.ts` before displaying an error, including errors from a user setting their own password; this keeps the actual rejection visible and password warnings consistent across create, edit, and delete.
- Show toasts through `@/hooks/use-toast` or `toast` from `@/components/ui/sonner`, never `sonner` directly; both pass text through `src/lib/localizeMessage.ts`, so raw English backend messages reach users in Spanish.
- Home page section texts, order and visibility come from `home_sections` through `src/hooks/useHomeSections.ts`; never hardcode a home heading or button, so the panel stays the single place to edit them.
- Links to a catalogue page (`/maquinaria`, `/vehiculos`) in menus, footer, hero and suggestions pass through `src/hooks/useCatalogAvailability.ts`; a catalogue with no active items must not be offered anywhere on the public site.
