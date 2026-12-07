import { useTheme } from "next-themes";
import { Toaster as Sonner, toast as sonnerToast } from "sonner";
import { localizeMessage } from "@/lib/localizeMessage";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

type ToastFn = (message: unknown, data?: Record<string, unknown>) => string | number;

/** Shows the toast with its text in the user's language, never raw server English. */
const localized = (fn: ToastFn, isError = false): ToastFn => (message, data) =>
  fn(
    localizeMessage(message, isError),
    data && "description" in data ? { ...data, description: localizeMessage(data.description, isError) } : data,
  );

const toast = Object.assign(localized(sonnerToast as ToastFn), sonnerToast, {
  error: localized(sonnerToast.error as ToastFn, true),
  success: localized(sonnerToast.success as ToastFn),
  info: localized(sonnerToast.info as ToastFn),
  warning: localized(sonnerToast.warning as ToastFn),
  message: localized(sonnerToast.message as ToastFn),
  loading: localized(sonnerToast.loading as ToastFn),
}) as typeof sonnerToast;

export { Toaster, toast };
