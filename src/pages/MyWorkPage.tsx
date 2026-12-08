import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { format, subDays } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarClock, CalendarOff, IdCard, Loader2, LogOut, Send } from "lucide-react";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  EMPLOYEE_PORTAL_PATH,
  EMPLOYEE_STATUS,
  LEAVE_REASON_MAX,
  LEAVE_STATUS,
  LEAVE_TYPES,
  WEEKDAYS,
  leaveDays,
  leaveRequestError,
  leaveTypeLabel,
  shortTime,
} from "@/lib/employeePortal";

const day = (iso: string | null) => (iso ? format(new Date(`${iso}T00:00:00`), "d MMM yyyy", { locale: es }) : "—");
const todayIso = () => format(new Date(), "yyyy-MM-dd");

const Field = ({ label, value }: { label: string; value: string | null | undefined }) => (
  <div>
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="font-medium break-words">{value || "—"}</dd>
  </div>
);

const Centered = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-dvh flex items-center justify-center px-4">{children}</div>
);

/** Employee view: own record, work schedule with recent attendance, and leave requests. No panel access needed. */
const MyWorkPage = () => {
  const { user, isLoading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [leave, setLeave] = useState({ leaveType: "vacation", startDate: "", endDate: "", reason: "" });
  const [leaveError, setLeaveError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) navigate(`/portal/login?next=${EMPLOYEE_PORTAL_PATH}`);
  }, [user, authLoading, navigate]);

  const employeeQuery = useQuery({
    queryKey: ["my-employee", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("employees")
        .select("id, code, full_name, document, role, phone, email, address, hire_date, status, emergency_contact")
        .eq("user_id", user!.id)
        .order("created_at")
        .limit(1);
      if (error) throw error;
      return data?.[0] ?? null;
    },
  });
  const employee = employeeQuery.data;

  const workQuery = useQuery({
    queryKey: ["my-work", employee?.id],
    enabled: !!employee,
    queryFn: async () => {
      const since = format(subDays(new Date(), 30), "yyyy-MM-dd");
      const [schedule, entries, leaves] = await Promise.all([
        supabase.from("employee_schedules").select("weekday, start_time, end_time, note").eq("employee_id", employee!.id),
        supabase
          .from("time_entries")
          .select("id, entry_date, check_in, check_out, hours, approved")
          .eq("employee_id", employee!.id)
          .gte("entry_date", since)
          .order("entry_date", { ascending: false }),
        supabase
          .from("leave_requests")
          .select("id, leave_type, start_date, end_date, days, reason, status, review_notes, created_at")
          .eq("employee_id", employee!.id)
          .order("start_date", { ascending: false }),
      ]);
      const error = schedule.error ?? entries.error ?? leaves.error;
      if (error) throw error;
      return { schedule: schedule.data ?? [], entries: entries.data ?? [], leaves: leaves.data ?? [] };
    },
  });

  const requestLeave = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("leave_requests").insert({
        employee_id: employee!.id,
        leave_type: leave.leaveType,
        start_date: leave.startDate,
        end_date: leave.endDate,
        reason: leave.reason.trim() || null,
        status: "pending",
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Solicitud enviada", description: "Queda pendiente hasta que la revisen." });
      setLeave({ leaveType: "vacation", startDate: "", endDate: "", reason: "" });
      queryClient.invalidateQueries({ queryKey: ["my-work", employee?.id] });
    },
    onError: (err: Error) => toast({ title: "No se pudo enviar la solicitud", description: err.message, variant: "destructive" }),
  });

  const submitLeave = (e: React.FormEvent) => {
    e.preventDefault();
    const error = leaveRequestError(leave, todayIso());
    setLeaveError(error ?? "");
    if (!error) requestLeave.mutate();
  };

  if (authLoading || !user || employeeQuery.isLoading) {
    return <Centered><Loader2 className="h-8 w-8 animate-spin text-primary" /></Centered>;
  }

  const head = (
    <Helmet>
      <title>Mi trabajo | ALEKSEY</title>
      <meta name="robots" content="noindex" />
    </Helmet>
  );

  if (employeeQuery.isError || !employee) {
    return (
      <div className="min-h-dvh bg-background">
        {head}
        <section className="pt-32 pb-20">
          <div className="container mx-auto px-4">
            <Card className="max-w-lg mx-auto">
              <CardHeader>
                <CardTitle>{employeeQuery.isError ? "No se pudo cargar tu ficha" : "Tu cuenta aún no tiene ficha de empleado"}</CardTitle>
                <CardDescription>
                  {employeeQuery.isError
                    ? "Vuelve a intentarlo en unos minutos."
                    : `Iniciaste sesión como ${user.email}. Pide a administración que vincule esta cuenta con tu ficha para ver tus datos, horarios y permisos.`}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button variant="secondary" asChild><Link to="/">Ir al inicio</Link></Button>
                <Button variant="outline" onClick={async () => { await signOut(); navigate("/"); }}>
                  <LogOut className="h-4 w-4 mr-1" /> Cerrar sesión
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const work = workQuery.data;
  const scheduleByDay = new Map((work?.schedule ?? []).map((s) => [s.weekday, s]));
  const hoursMonth = (work?.entries ?? []).reduce((sum, e) => sum + Number(e.hours || 0), 0);
  const requestedDays = leaveDays(leave.startDate, leave.endDate);

  return (
    <div className="min-h-dvh bg-background">
      {head}
      <section className="pt-32 pb-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">Mi trabajo</h1>
              <p className="text-secondary-foreground/80 mt-1 break-words">
                {employee.full_name} · <span className="capitalize">{employee.role}</span>
              </p>
            </div>
            <Button variant="outline" onClick={async () => { await signOut(); navigate("/"); }}>
              <LogOut className="h-4 w-4 mr-1" /> Cerrar sesión
            </Button>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <Tabs defaultValue="datos">
            <TabsList className="grid grid-cols-3 w-full max-w-lg">
              <TabsTrigger value="datos"><IdCard className="h-4 w-4 mr-1 hidden sm:inline" /> Mis datos</TabsTrigger>
              <TabsTrigger value="horario"><CalendarClock className="h-4 w-4 mr-1 hidden sm:inline" /> Horario</TabsTrigger>
              <TabsTrigger value="permisos"><CalendarOff className="h-4 w-4 mr-1 hidden sm:inline" /> Permisos</TabsTrigger>
            </TabsList>

            <TabsContent value="datos" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex flex-wrap items-center gap-2">
                    {employee.full_name}
                    <Badge variant={employee.status === "active" ? "default" : "secondary"}>
                      {EMPLOYEE_STATUS[employee.status] ?? employee.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>Si algún dato no es correcto, avisa a administración para que lo corrija.</CardDescription>
                </CardHeader>
                <CardContent>
                  <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm">
                    <Field label="Código" value={employee.code} />
                    <Field label="Cargo" value={employee.role} />
                    <Field label="Documento" value={employee.document} />
                    <Field label="Teléfono" value={employee.phone} />
                    <Field label="Correo" value={employee.email} />
                    <Field label="Fecha de ingreso" value={employee.hire_date ? day(employee.hire_date) : null} />
                    <Field label="Dirección" value={employee.address} />
                    <Field label="Contacto de emergencia" value={employee.emergency_contact} />
                  </dl>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="horario" className="mt-4 space-y-4">
              {workQuery.isLoading ? (
                <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
              ) : workQuery.isError ? (
                <p className="text-sm text-destructive">No se pudo cargar tu horario. Recarga la página.</p>
              ) : (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Horario semanal</CardTitle>
                      {scheduleByDay.size === 0 && <CardDescription>Aún no te han asignado un horario.</CardDescription>}
                    </CardHeader>
                    {scheduleByDay.size > 0 && (
                      <CardContent>
                        <ul className="divide-y">
                          {WEEKDAYS.map((d) => {
                            const s = scheduleByDay.get(d.value);
                            return (
                              <li key={d.value} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5 text-sm">
                                <span className="font-medium w-28">{d.label}</span>
                                {s ? (
                                  <span className="flex-1 text-right sm:text-left">
                                    {shortTime(s.start_time)} – {shortTime(s.end_time)}
                                    {s.note && <span className="block text-xs text-muted-foreground sm:inline sm:ml-3">{s.note}</span>}
                                  </span>
                                ) : (
                                  <span className="flex-1 text-right sm:text-left text-muted-foreground">Descanso</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </CardContent>
                    )}
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Asistencia de los últimos 30 días</CardTitle>
                      <CardDescription>
                        {work!.entries.length === 0 ? "No hay registros en este periodo." : `${hoursMonth.toFixed(1)} horas registradas.`}
                      </CardDescription>
                    </CardHeader>
                    {work!.entries.length > 0 && (
                      <CardContent>
                        <ul className="divide-y">
                          {work!.entries.map((e) => (
                            <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                              <span className="font-medium">{day(e.entry_date)}</span>
                              <span className="text-muted-foreground">
                                {e.check_in ? format(new Date(e.check_in), "HH:mm") : "—"} – {e.check_out ? format(new Date(e.check_out), "HH:mm") : "en curso"}
                              </span>
                              <span>{Number(e.hours || 0).toFixed(1)} h</span>
                              <Badge variant={e.approved ? "default" : "outline"}>{e.approved ? "Aprobado" : "Por aprobar"}</Badge>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    )}
                  </Card>
                </>
              )}
            </TabsContent>

            <TabsContent value="permisos" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Solicitar un permiso</CardTitle>
                  <CardDescription>Administración la revisa y verás aquí la respuesta.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={submitLeave} className="grid gap-4 sm:grid-cols-3" noValidate>
                    <div className="space-y-1.5">
                      <Label htmlFor="leave-type">Tipo</Label>
                      <Select value={leave.leaveType} onValueChange={(leaveType) => setLeave({ ...leave, leaveType })}>
                        <SelectTrigger id="leave-type"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {LEAVE_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="leave-start">Desde</Label>
                      <Input id="leave-start" type="date" min={todayIso()} value={leave.startDate}
                        onChange={(e) => setLeave({ ...leave, startDate: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="leave-end">Hasta</Label>
                      <Input id="leave-end" type="date" min={leave.startDate || todayIso()} value={leave.endDate}
                        onChange={(e) => setLeave({ ...leave, endDate: e.target.value })} />
                    </div>
                    <div className="space-y-1.5 sm:col-span-3">
                      <Label htmlFor="leave-reason">Motivo</Label>
                      <Textarea id="leave-reason" rows={3} maxLength={LEAVE_REASON_MAX} value={leave.reason}
                        onChange={(e) => setLeave({ ...leave, reason: e.target.value })} />
                    </div>
                    <div className="sm:col-span-3 flex flex-wrap items-center gap-3">
                      <Button type="submit" disabled={requestLeave.isPending}>
                        {requestLeave.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        Enviar solicitud
                      </Button>
                      {requestedDays > 0 && <span className="text-sm text-muted-foreground">{requestedDays} día{requestedDays > 1 ? "s" : ""}</span>}
                      {leaveError && <p className="text-sm text-destructive" role="alert">{leaveError}</p>}
                    </div>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Mis permisos</CardTitle></CardHeader>
                <CardContent>
                  {workQuery.isLoading ? (
                    <div className="flex justify-center py-6"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
                  ) : workQuery.isError ? (
                    <p className="text-sm text-destructive">No se pudieron cargar tus permisos. Recarga la página.</p>
                  ) : work!.leaves.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Todavía no has solicitado permisos.</p>
                  ) : (
                    <ul className="divide-y">
                      {work!.leaves.map((l) => (
                        <li key={l.id} className="py-3 text-sm space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-medium">{leaveTypeLabel(l.leave_type)}</span>
                            <Badge variant={l.status === "approved" ? "default" : l.status === "rejected" ? "destructive" : "outline"}>
                              {LEAVE_STATUS[l.status] ?? l.status}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">
                            {day(l.start_date)} – {day(l.end_date)}
                            {l.days != null && ` · ${Number(l.days)} día${Number(l.days) === 1 ? "" : "s"}`}
                          </p>
                          {l.reason && <p className="break-words">{l.reason}</p>}
                          {l.review_notes && <p className="text-xs text-muted-foreground break-words">Respuesta: {l.review_notes}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MyWorkPage;
