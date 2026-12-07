# Project rules

- Decode rejected user-management function responses in `src/lib/userManagementError.ts` before displaying an error, including errors from a user setting their own password; this keeps the actual rejection visible and password warnings consistent across create, edit, and delete.