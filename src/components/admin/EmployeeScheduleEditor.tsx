import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/sonner";
import { WEEKDAYS, shortTime } from "@/lib/employeePortal";

interface DayRow {
  works: boolean;
  start: string;
  end: string;
  note: string;
}

const blankWeek = (): Record<number, DayRow> =>
  Object.fromEntries(WEEKDAYS.map((d) => [d.value, { works: false, start: "08:00", end: "17:00", note: "" }]));

/** Weekly work schedule of one employee; the employee sees it in "Mi trabajo". */
const EmployeeScheduleEditor = ({ employeeId }: { employeeId: string }) => {
  const [week, setWeek] = useState<Record<number, DayRow>>(blankWeek);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    supabase
      .from("employee_schedules")
      .select("weekday, start_time, end_time, note")
      .eq("employee_id", employeeId)
      .then(({ data, error }) => {
        if (cancelled) return;
        const next = blankWeek();
        (data ?? []).forEach((row) => {
          next[row.weekday] = { works: true, start: shortTime(row.start_time), end: shortTime(row.end_time), note: row.note ?? "" };
        });
        setWeek(next);
        setLoading(false);
        if (error) toast.error("No se pudo cargar el horario.");
      });
    return () => {
      cancelled = true;
    };
  }, [employeeId]);

  const setDay = (day: number, patch: Partial<DayRow>) => setWeek((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));

  const save = async () => {
    const working = WEEKDAYS.filter((d) => week[d.value].works);
    const bad = working.find((d) => !week[d.value].start || !week[d.value].end || week[d.value].start === week[d.value].end);
    if (bad) {
      toast.error(`Revisa las horas del ${bad.label.toLowerCase()}: la entrada y la salida no pueden ser iguales.`);
      return;
    }
    setSaving(true);
    const off = WEEKDAYS.filter((d) => !week[d.value].works).map((d) => d.value);
    const rows = working.map((d) => ({
      employee_id: employeeId,
      weekday: d.value,
      start_time: week[d.value].start,
      end_time: week[d.value].end,
      note: week[d.value].note.trim() || null,
    }));
    const removed = off.length
      ? await supabase.from("employee_schedules").delete().eq("employee_id", employeeId).in("weekday", off)
      : { error: null };
    const saved = rows.length
      ? await supabase.from("employee_schedules").upsert(rows, { onConflict: "employee_id,weekday" })
      : { error: null };
    setSaving(false);
    const error = removed.error ?? saved.error;
    if (error) toast.error(error.message);
    else toast.success("Horario guardado");
  };

  if (loading) return <div className="flex justify-center py-4"><Loader2 className="h-5 w-5 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {WEEKDAYS.map((d) => {
          const row = week[d.value];
          return (
            <div key={d.value} className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 sm:grid-cols-[9rem_7rem_7rem_1fr]">
              <label className="flex items-center gap-2 text-sm font-medium">
                <Switch checked={row.works} onCheckedChange={(works) => setDay(d.value, { works })} aria-label={`Trabaja el ${d.label.toLowerCase()}`} />
                {d.label}
              </label>
              {row.works ? (
                <>
                  <Input type="time" value={row.start} aria-label={`Entrada del ${d.label.toLowerCase()}`} onChange={(e) => setDay(d.value, { start: e.target.value })} />
                  <Input type="time" value={row.end} aria-label={`Salida del ${d.label.toLowerCase()}`} onChange={(e) => setDay(d.value, { end: e.target.value })} className="col-start-2 sm:col-start-auto" />
                  <Input value={row.note} maxLength={200} placeholder="Nota (obra, turno...)" aria-label={`Nota del ${d.label.toLowerCase()}`}
                    onChange={(e) => setDay(d.value, { note: e.target.value })} className="col-start-2 sm:col-start-auto" />
                </>
              ) : (
                <span className="text-sm text-muted-foreground sm:col-span-3">Descanso</span>
              )}
            </div>
          );
        })}
      </div>
      <Button type="button" size="sm" variant="secondary" onClick={save} disabled={saving}>
        {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Guardar horario
      </Button>
    </div>
  );
};

export default EmployeeScheduleEditor;
