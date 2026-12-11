import { useEffect, useMemo, useState, type ReactNode } from "react";
import { FolderOpen, Printer, TriangleAlert } from "lucide-react";
import logo from "@/assets/villazon-logo.png";
import {
  isDraftEmpty,
  loadDraftEnvelope,
  loadRecords,
  saveDraftEnvelope,
  saveRecords,
} from "@/lib/evaluations";
import {
  CRITERIA,
  ELEMENTOS,
  MARK_LABEL,
  TERRENOS,
  effectiveMark,
  emptyDraft,
  exampleDraft,
  folioOf,
  formatDate,
  formatPct,
  liveFolio,
  missingToSave,
  scoreDraft,
  todayISO,
  verdictDetail,
  verdictLabel,
  type Draft,
  type Header,
  type Mark,
  type RubricItem,
  type SavedEval,
  type ScoreReport,
  type Verdict,
} from "@/lib/rubric";

const LABORES = [
  "Plateo",
  "Limpieza de canales",
  "Desyerbe",
  "Bordeo de lotes",
  "Mantenimiento de guardarrayas",
];

const SCORE_MARKS: Mark[] = [2, 1, 0];

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function formatTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function verdictTone(verdict: Verdict | null) {
  if (verdict === "aprobado") return "bg-field-deep text-sheet";
  if (verdict === "plan") return "bg-gold text-ink";
  if (verdict === "no-aprobado") return "bg-rust text-sheet";
  return "bg-paper text-ink";
}

function markTone(mark: Mark, on: boolean) {
  if (!on) return "border-line bg-sheet text-ink";
  if (mark === 2) return "border-field-deep bg-field-deep text-sheet";
  if (mark === 1) return "border-gold bg-gold text-ink";
  if (mark === 0) return "border-rust bg-rust text-sheet";
  return "border-ink bg-ink text-sheet";
}

function shownPercent(report: ScoreReport) {
  if (report.officialPercent !== null) return formatPct(report.officialPercent);
  if (report.partialPercent !== null) return formatPct(report.partialPercent);
  return null;
}

type ConfirmState =
  | { kind: "new" }
  | { kind: "example" }
  | { kind: "delete"; id: string };

export function EtoApp() {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [records, setRecords] = useState<SavedEval[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [view, setView] = useState<"form" | "archive">("form");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [gapsOpen, setGapsOpen] = useState(false);
  const [openNote, setOpenNote] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);

  const report = useMemo(() => scoreDraft(draft), [draft]);
  const gaps = useMemo(() => missingToSave(draft, report), [draft, report]);
  const folio = editingId ? liveFolio(editingId, draft.header.fecha) : null;

  useEffect(() => {
    const saved = loadDraftEnvelope();
    setRecords(loadRecords());
    if (saved) {
      const next = saved.draft;
      if (!next.header.fecha) next.header = { ...next.header, fecha: todayISO() };
      setDraft(next);
      setEditingId(saved.editingId);
    } else {
      setDraft((current) => ({
        ...current,
        header: { ...current.header, fecha: todayISO() },
      }));
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveDraftEnvelope({ editingId, draft });
  }, [ready, editingId, draft]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!confirm) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setConfirm(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirm]);

  function patchHeader<K extends keyof Header>(key: K, value: Header[K]) {
    setDraft((current) => ({ ...current, header: { ...current.header, [key]: value } }));
  }

  function toggleMark(item: RubricItem, mark: Mark) {
    setDraft((current) => {
      const marks = { ...current.marks };
      if (marks[item.id] === mark) delete marks[item.id];
      else marks[item.id] = mark;
      return { ...current, marks };
    });
  }

  function setNote(id: string, value: string) {
    setDraft((current) => ({ ...current, notes: { ...current.notes, [id]: value } }));
  }

  function revealGaps() {
    setGapsOpen(true);
    setView("form");
    window.requestAnimationFrame(() => {
      const missed = document.querySelector("[data-missing='true']");
      const target = missed ?? document.getElementById("cierre");
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function persist() {
    if (gaps.length) {
      revealGaps();
      return;
    }
    const id = editingId ?? crypto.randomUUID();
    const record: SavedEval = { id, savedAt: new Date().toISOString(), draft };
    const next = [record, ...records.filter((item) => item.id !== id)].sort((a, b) =>
      b.savedAt.localeCompare(a.savedAt),
    );
    saveRecords(next);
    setRecords(next);
    setEditingId(id);
    setGapsOpen(false);
    setNotice(`Guardada ${liveFolio(id, draft.header.fecha)}`);
  }

  function doNew() {
    const next = emptyDraft();
    next.header.fecha = todayISO();
    setDraft(next);
    setEditingId(null);
    setView("form");
    setGapsOpen(false);
    setOpenNote(null);
    setNotice(null);
    setConfirm(null);
    window.scrollTo({ top: 0 });
  }

  function doExample() {
    setDraft(exampleDraft());
    setEditingId(null);
    setView("form");
    setGapsOpen(false);
    setOpenNote(null);
    setNotice("Ejemplo de plateo cargado. Revise el puntaje y, si quiere, guárdelo.");
    setConfirm(null);
    window.scrollTo({ top: 0 });
  }

  function askNew() {
    if (isDraftEmpty(draft)) doNew();
    else setConfirm({ kind: "new" });
  }

  function askExample() {
    if (isDraftEmpty(draft)) doExample();
    else setConfirm({ kind: "example" });
  }

  function openRecord(record: SavedEval) {
    setDraft(structuredClone(record.draft));
    setEditingId(record.id);
    setView("form");
    setGapsOpen(false);
    setOpenNote(null);
    setNotice(null);
    window.scrollTo({ top: 0 });
  }

  function doDelete(id: string) {
    const next = records.filter((record) => record.id !== id);
    saveRecords(next);
    setRecords(next);
    if (editingId === id) setEditingId(null);
    setConfirm(null);
    setNotice("Evaluación quitada del archivo de este navegador");
  }

  const filtered = records.filter((record) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    const header = record.draft.header;
    const blob = [header.operario, header.finca, header.lote, header.cedula, folioOf(record)]
      .join(" ")
      .toLowerCase();
    return blob.includes(needle);
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-6">
      <div className="no-print mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={askNew}
          className="min-h-11 border border-sheet/40 px-3 text-sm text-sheet"
        >
          Nueva
        </button>
        <button
          type="button"
          onClick={askExample}
          className="min-h-11 border border-sheet/40 px-3 text-sm text-sheet"
        >
          Ejemplo
        </button>
        <button
          type="button"
          onClick={() => setView(view === "archive" ? "form" : "archive")}
          className="inline-flex min-h-11 items-center gap-2 border border-sheet/40 px-3 text-sm text-sheet"
        >
          <FolderOpen className="size-4" aria-hidden />
          {view === "archive" ? "Volver al formato" : `Archivo (${records.length})`}
        </button>
        {view === "form" && (
          <>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-11 items-center gap-2 border border-sheet/40 px-3 text-sm text-sheet sm:ml-auto"
            >
              <Printer className="size-4" aria-hidden />
              Imprimir
            </button>
            <button
              type="button"
              onClick={persist}
              className="min-h-11 bg-gold px-4 text-sm font-medium text-ink"
            >
              {folio ? "Actualizar" : "Guardar"}
            </button>
          </>
        )}
      </div>

      {notice && (
        <p role="status" className="no-print mb-4 bg-gold px-4 py-3 text-sm font-medium text-ink">
          {notice}
        </p>
      )}

      {view === "archive" ? (
        <Archive
          records={filtered}
          total={records.length}
          query={query}
          onQuery={setQuery}
          onOpen={openRecord}
          onDelete={(id) => setConfirm({ kind: "delete", id })}
        />
      ) : (
        <div className="lg:flex lg:items-start lg:gap-4">
          <article className="sheet min-w-0 flex-1 rounded-lg border border-line bg-sheet shadow-lg">
            <header className="rounded-t-lg bg-field-deep text-sheet">
              <div className="flex items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6">
                <img
                  src={logo}
                  alt="Logotipo de Villazon SAS"
                  width={96}
                  height={96}
                  className="h-16 w-16 shrink-0 rounded-md ring-1 ring-gold sm:h-24 sm:w-24"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm tracking-widest text-gold">VILLAZON SAS</p>
                  <h1 className="font-display text-3xl leading-none sm:text-5xl">
                    Evaluación técnica operativa
                  </h1>
                  <p className="mt-1 text-sm text-paper">
                    Guadañadora · se califica lo observado en la labor
                  </p>
                  <p className="mt-1 font-display text-lg tracking-wide text-gold sm:hidden">ETO-GDA-01</p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="font-display text-3xl leading-none text-gold">ETO-GDA-01</p>
                  <p className="mt-1 text-sm text-paper">Versión 01</p>
                  <p className="text-sm text-paper">Seguridad y salud en el trabajo</p>
                  {folio && <p className="mt-2 font-display text-xl text-sheet">{folio}</p>}
                </div>
              </div>
              <div className="h-1.5 bg-gold" />
            </header>

            <div className="px-4 py-5 sm:px-6 sm:py-6">
              {folio && (
                <p className="no-print mb-4 text-sm text-muted">
                  Editando {folio}. Actualizar reemplaza este registro en el archivo.
                </p>
              )}

              <h2 className="font-display text-2xl uppercase tracking-wide text-field-deep">
                Datos de la evaluación
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Fecha" missing={gapsOpen && !draft.header.fecha}>
                  <input
                    type="date"
                    value={draft.header.fecha}
                    onChange={(event) => patchHeader("fecha", event.target.value)}
                    className={inputClass(gapsOpen && !draft.header.fecha)}
                  />
                </Field>
                <Field label="Hora">
                  <input
                    type="time"
                    value={draft.header.hora}
                    onChange={(event) => patchHeader("hora", event.target.value)}
                    className={inputClass(false)}
                  />
                </Field>
                <Field label="Lugar de trabajo" missing={gapsOpen && !draft.header.finca.trim()}>
                  <input
                    value={draft.header.finca}
                    onChange={(event) => patchHeader("finca", event.target.value)}
                    placeholder="Nombre del lugar de trabajo"
                    className={inputClass(gapsOpen && !draft.header.finca.trim())}
                  />
                </Field>
                <Field label="Área específica">
                  <input
                    value={draft.header.lote}
                    onChange={(event) => patchHeader("lote", event.target.value)}
                    placeholder="Área, zona o frente"
                    className={inputClass(false)}
                  />
                </Field>
                <Field label="Operario" missing={gapsOpen && !draft.header.operario.trim()}>
                  <input
                    value={draft.header.operario}
                    onChange={(event) => patchHeader("operario", event.target.value)}
                    className={inputClass(gapsOpen && !draft.header.operario.trim())}
                  />
                </Field>
                <Field label="Cédula">
                  <input
                    value={draft.header.cedula}
                    onChange={(event) => patchHeader("cedula", event.target.value)}
                    inputMode="numeric"
                    className={inputClass(false)}
                  />
                </Field>
                <Field label="Quien evalúa" missing={gapsOpen && !draft.header.evaluador.trim()}>
                  <input
                    value={draft.header.evaluador}
                    onChange={(event) => patchHeader("evaluador", event.target.value)}
                    className={inputClass(gapsOpen && !draft.header.evaluador.trim())}
                  />
                </Field>
                <Field label="Cargo">
                  <input
                    value={draft.header.cargoEvaluador}
                    onChange={(event) => patchHeader("cargoEvaluador", event.target.value)}
                    placeholder="Supervisor, SST, capataz"
                    className={inputClass(false)}
                  />
                </Field>
                <Field label="Labor">
                  <input
                    value={draft.header.labor}
                    onChange={(event) => patchHeader("labor", event.target.value)}
                    list="labores-conocidas"
                    placeholder="Plateo, canales, desyerbe"
                    className={inputClass(false)}
                  />
                  <datalist id="labores-conocidas">
                    {LABORES.map((labor) => (
                      <option key={labor} value={labor} />
                    ))}
                  </datalist>
                </Field>
                <Field
                  label="Código del equipo"
                  missing={
                    gapsOpen && !draft.header.equipoCodigo.trim() && !draft.header.equipoDetalle.trim()
                  }
                >
                  <input
                    value={draft.header.equipoCodigo}
                    onChange={(event) => patchHeader("equipoCodigo", event.target.value)}
                    placeholder="Ej. GD-014"
                    className={inputClass(
                      gapsOpen && !draft.header.equipoCodigo.trim() && !draft.header.equipoDetalle.trim(),
                    )}
                  />
                </Field>
                <Field label="Marca y modelo" className="sm:col-span-2">
                  <input
                    value={draft.header.equipoDetalle}
                    onChange={(event) => patchHeader("equipoDetalle", event.target.value)}
                    placeholder="Ej. Stihl FS 280"
                    className={inputClass(false)}
                  />
                </Field>
              </div>

              <div className="mt-4 grid gap-4">
                <ChoiceGroup
                  label="Elemento de corte"
                  value={draft.header.elemento}
                  invalid={gapsOpen && !draft.header.elemento}
                  options={ELEMENTOS.map((item) => ({ value: item, label: item }))}
                  onChange={(value) => patchHeader("elemento", value)}
                />
                <ChoiceGroup
                  label="Terreno"
                  value={draft.header.terreno}
                  invalid={gapsOpen && !draft.header.terreno}
                  options={TERRENOS.map((item) => ({ value: item.value, label: item.label }))}
                  onChange={(value) => patchHeader("terreno", value)}
                />
              </div>
              {draft.header.terreno === "plano" && (
                <p className="mt-2 text-sm text-muted">
                  En terreno plano, el ítem de corte en pendiente queda como no aplica.
                </p>
              )}

              <section className="mt-6 bg-paper p-4">
                <h2 className="font-display text-2xl uppercase tracking-wide">Escala</h2>
                <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <dt className="font-display text-2xl leading-none">2 · Cumple</dt>
                    <dd className="mt-1 text-sm">Se observa bien y de forma consistente durante la labor.</dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl leading-none">1 · Parcial</dt>
                    <dd className="mt-1 text-sm">Hay una falla puntual, corregible en el sitio.</dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl leading-none">0 · No cumple</dt>
                    <dd className="mt-1 text-sm">No se observa, o la desviación es clara.</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm">
                  Aprobado desde 85. Entre 70 y 84,9 queda aprobado con plan de mejora. Por debajo de 70,
                  o con un ítem crítico en no cumple, no se aprueba y no se autoriza seguir la labor. N/A
                  solo aplica al ítem de pendiente.
                </p>
              </section>

              <div className="no-print sticky top-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 border-y border-line bg-sheet px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden">
                <div>
                  <p className="font-display text-3xl leading-none">
                    {shownPercent(report) ?? "—"}
                    {shownPercent(report) ? "%" : ""}
                  </p>
                  <p className="text-sm text-muted">
                    {report.verdict
                      ? verdictLabel(report.verdict)
                      : `${report.answered} de ${report.applicable} ítems`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={persist}
                  className="min-h-11 bg-field-deep px-4 text-sm font-medium text-sheet"
                >
                  {folio ? "Actualizar" : "Guardar"}
                </button>
              </div>

              <div className="mt-6 space-y-8">
                {CRITERIA.map((criterion) => (
                  <section key={criterion.id} aria-labelledby={`titulo-${criterion.id}`}>
                    <div className="sticky top-20 z-10 -mx-4 border-b border-line bg-sheet px-4 py-3 print:static sm:-mx-6 sm:px-6 lg:top-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2
                          id={`titulo-${criterion.id}`}
                          className="font-display text-2xl uppercase leading-none tracking-wide sm:text-3xl"
                        >
                          <span className="mr-2 text-field-deep">{criterion.code}</span>
                          {criterion.title}
                        </h2>
                        <p className="shrink-0 font-display text-xl text-field-deep">{criterion.weightLabel}</p>
                      </div>
                      <p className="mt-1 text-sm text-muted">{criterion.lead}</p>
                    </div>
                    <div>
                      {criterion.items.map((item, index) => {
                        const effective = effectiveMark(item, draft.marks[item.id], draft.header.terreno);
                        const missing = gapsOpen && effective === undefined;
                        const note = draft.notes[item.id] ?? "";
                        const showNote = openNote === item.id || note.trim().length > 0;
                        const choices: Mark[] = item.naOk ? [...SCORE_MARKS, "na"] : SCORE_MARKS;
                        return (
                          <div
                            key={item.id}
                            data-missing={missing ? "true" : undefined}
                            className={cx("avoid-break border-b border-line py-3", missing && "bg-paper")}
                          >
                            <div
                              className={cx(item.critical && effective === 0 && "border-l-4 border-l-rust pl-3")}
                            >
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                              <div className="min-w-0 sm:pr-4">
                                <p className="text-sm sm:text-base">
                                  <span className="mr-2 font-display text-field-deep">
                                    {criterion.code}.{index + 1}
                                  </span>
                                  {item.text}
                                </p>
                                {item.critical && (
                                  <p className="mt-1 font-display text-sm uppercase tracking-wide text-rust">
                                    Crítico
                                  </p>
                                )}
                              </div>
                              <div
                                role="group"
                                aria-label={`Calificación ${criterion.code}.${index + 1}`}
                                className={cx(
                                  "no-print grid gap-1",
                                  item.naOk ? "grid-cols-4 sm:w-72 sm:shrink-0" : "grid-cols-3 sm:w-56 sm:shrink-0",
                                )}
                              >
                                {choices.map((mark) => (
                                  <button
                                    key={String(mark)}
                                    type="button"
                                    aria-pressed={effective === mark}
                                    onClick={() => toggleMark(item, mark)}
                                    className={cx(
                                      "flex min-h-11 flex-col items-center justify-center rounded-md border px-1",
                                      markTone(mark, effective === mark),
                                    )}
                                  >
                                    <span className="font-display text-lg leading-none">
                                      {mark === "na" ? "N/A" : mark}
                                    </span>
                                    <span className="text-xs leading-tight">
                                      {mark === "na" ? "No aplica" : MARK_LABEL[mark]}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="only-print">
                              <div className="mt-2 flex flex-wrap gap-3">
                              {choices.map((mark) => (
                                <span key={String(mark)} className="inline-flex items-center gap-1 text-sm">
                                  <span
                                    className={cx(
                                      "inline-block h-3 w-3 border border-ink",
                                      effective === mark && "bg-ink",
                                    )}
                                  />
                                  {mark === "na" ? "N/A" : `${mark} ${MARK_LABEL[mark]}`}
                                </span>
                              ))}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setOpenNote(openNote === item.id ? null : item.id)}
                              className="no-print mt-1 min-h-11 text-sm text-field-deep"
                            >
                              {showNote ? "Nota de campo" : "Añadir nota"}
                            </button>
                            {showNote && (
                              <textarea
                                value={note}
                                onChange={(event) => setNote(item.id, event.target.value)}
                                rows={2}
                                placeholder="Lo que vio, en una frase"
                                className="no-print mt-1 w-full rounded-md border border-line bg-sheet px-3 py-2 text-sm"
                              />
                            )}
                            {note.trim() && <p className="only-print mt-1 text-sm">Nota: {note}</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <section id="cierre" className="scroll-mt-20 mt-8 border-t border-line pt-6">
                <h2 className="font-display text-2xl uppercase tracking-wide">Cierre</h2>
                <div className="mt-4 grid gap-4">
                  <Field label="Observaciones">
                    <textarea
                      value={draft.observaciones}
                      onChange={(event) =>
                        setDraft((current) => ({ ...current, observaciones: event.target.value }))
                      }
                      rows={4}
                      placeholder="Qué hizo bien y cuál fue la desviación principal"
                      className={inputClass(false)}
                    />
                  </Field>
                  <Field
                    label="Plan de mejora"
                    missing={gapsOpen && gaps.some((gap) => gap.startsWith("Plan de mejora"))}
                  >
                    <textarea
                      value={draft.plan}
                      onChange={(event) => setDraft((current) => ({ ...current, plan: event.target.value }))}
                      rows={3}
                      placeholder="Obligatorio si el resultado no es aprobado"
                      className={inputClass(gapsOpen && gaps.some((gap) => gap.startsWith("Plan de mejora")))}
                    />
                  </Field>
                </div>

                <label
                  data-missing={gapsOpen && !draft.retro ? "true" : undefined}
                  className={cx(
                    "mt-4 flex min-h-11 items-start gap-3 border p-3",
                    gapsOpen && !draft.retro ? "border-rust bg-paper" : "border-line",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={draft.retro}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, retro: event.target.checked }))
                    }
                    className="mt-1 size-5 accent-field-deep"
                  />
                  <span>
                    <span className="block font-medium">Retroalimentación hecha en el sitio</span>
                    <span className="block text-sm text-muted">
                      El operario ya conoce el resultado y lo que debe corregir.
                    </span>
                  </span>
                </label>

                <ResultTable report={report} />

                {gapsOpen && gaps.length > 0 && (
                  <div className="no-print mt-4 border border-rust p-3">
                    <p className="font-display text-xl text-rust">Falta esto para guardar</p>
                    <ul className="mt-2 list-disc pl-5 text-sm">
                      {gaps.map((gap) => (
                        <li key={gap}>{gap}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="no-print mt-4">
                  <button
                    type="button"
                    onClick={persist}
                    className="min-h-11 bg-field-deep px-4 text-sm font-medium text-sheet"
                  >
                    {folio ? "Actualizar evaluación" : "Guardar evaluación"}
                  </button>
                </div>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <Signature
                    caption="Firma del operario"
                    name={draft.header.operario}
                    detail={draft.header.cedula}
                  />
                  <Signature
                    caption="Firma de quien evalúa"
                    name={draft.header.evaluador}
                    detail={draft.header.cargoEvaluador}
                  />
                </div>

                <p className="mt-8 text-sm text-muted">
                  Villazon SAS · Formato ETO-GDA-01 · Evaluación técnica operativa de guadañadora
                </p>
                <p className="no-print text-sm text-muted">
                  Lo guardado queda en este navegador. Imprima si necesita dejar el registro en el lugar de trabajo.
                </p>
              </section>
            </div>
          </article>

          <aside className="no-print sticky top-4 mt-4 hidden w-72 shrink-0 lg:mt-0 lg:block">
            <ScorePanel report={report} folio={folio} gaps={gaps} gapsOpen={gapsOpen} onSave={persist} />
          </aside>
        </div>
      )}

      {confirm && (
        <div
          className="no-print fixed inset-0 z-30 flex items-end justify-center bg-ink/40 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div className="w-full max-w-md bg-sheet p-5 shadow-lg">
            <h2 id="confirm-title" className="font-display text-3xl leading-none">
              {confirm.kind === "delete"
                ? "¿Quitar esta evaluación?"
                : confirm.kind === "example"
                  ? "¿Cargar el ejemplo?"
                  : "¿Empezar una evaluación nueva?"}
            </h2>
            <p className="mt-3 text-sm">
              {confirm.kind === "delete"
                ? "Se borra solo del archivo de este navegador. No se puede deshacer."
                : confirm.kind === "example"
                  ? "Se reemplaza el formulario por una evaluación de plateo ya diligenciada, para ver cómo cierra el puntaje."
                  : "Se limpia el formulario. Si todavía no la guardó, esta copia se pierde. Lo que ya esté en el archivo sigue ahí."}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (confirm.kind === "delete") doDelete(confirm.id);
                  else if (confirm.kind === "example") doExample();
                  else doNew();
                }}
                className={cx(
                  "min-h-11 px-4 text-sm font-medium text-sheet",
                  confirm.kind === "delete" ? "bg-rust" : "bg-field-deep",
                )}
              >
                {confirm.kind === "delete" ? "Quitar" : confirm.kind === "example" ? "Cargar ejemplo" : "Sí, nueva"}
              </button>
              <button
                type="button"
                onClick={() => setConfirm(null)}
                className="min-h-11 border border-line px-4 text-sm"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function inputClass(invalid: boolean) {
  return cx(
    "w-full min-h-11 rounded-md border bg-sheet px-3 py-2 text-base text-ink placeholder:text-muted",
    invalid ? "border-rust" : "border-line",
  );
}

function Field({
  label,
  children,
  className,
  missing,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  missing?: boolean;
}) {
  return (
    <label className={cx("block", className)} data-missing={missing ? "true" : undefined}>
      <span className="mb-1 block font-display text-sm uppercase tracking-wide text-field-deep">{label}</span>
      {children}
    </label>
  );
}

function ChoiceGroup({
  label,
  value,
  options,
  onChange,
  invalid,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  invalid?: boolean;
}) {
  return (
    <fieldset data-missing={invalid ? "true" : undefined}>
      <legend className="mb-2 font-display text-sm uppercase tracking-wide text-field-deep">{label}</legend>
      <div className={cx("flex flex-wrap gap-2", invalid && "rounded-md ring-2 ring-rust")}>
        {options.map((option) => {
          const on = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(option.value)}
              className={cx(
                "min-h-11 rounded-md border px-3 text-sm",
                on ? "border-field-deep bg-field-deep text-sheet" : "border-line bg-sheet text-ink",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ResultTable({ report }: { report: ScoreReport }) {
  const percent = shownPercent(report);
  return (
    <div className="mt-6 border border-line">
      <div className="flex flex-wrap items-end justify-between gap-3 bg-paper px-4 py-3">
        <div>
          <p className="font-display text-sm uppercase tracking-wide text-muted">
            {report.officialPercent !== null ? "Puntaje oficial" : "Avance"}
          </p>
          <p className="font-display text-5xl leading-none">
            {percent ?? "—"}
            {percent ? "%" : ""}
          </p>
        </div>
        <p className={cx("px-3 py-2 font-display text-2xl uppercase leading-none", verdictTone(report.verdict))}>
          {report.verdict ? verdictLabel(report.verdict) : "En curso"}
        </p>
      </div>
      {report.verdict && <p className="px-4 py-3 text-sm">{verdictDetail(report.verdict)}</p>}
      <table className="w-full text-sm">
        <tbody>
          {report.categories.map((category) => (
            <tr key={category.id} className="border-t border-line">
              <th scope="row" className="px-4 py-2 text-left font-medium">
                {category.title}
              </th>
              <td className="px-2 py-2 text-right text-muted">{category.weightLabel}</td>
              <td className="px-4 py-2 text-right font-display text-xl">
                {category.complete && category.percent !== null
                  ? `${formatPct(category.percent)}%`
                  : `${category.answered}/${category.applicable}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {report.criticalFails.length > 0 && (
        <div className="border-t border-rust px-4 py-3">
          <p className="flex items-center gap-2 font-display text-lg text-rust">
            <TriangleAlert className="size-4" aria-hidden />
            Ítem crítico en no cumple
          </p>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {report.criticalFails.map((fail) => (
              <li key={fail.id}>
                {fail.criterion}: {fail.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ScorePanel({
  report,
  folio,
  gaps,
  gapsOpen,
  onSave,
}: {
  report: ScoreReport;
  folio: string | null;
  gaps: string[];
  gapsOpen: boolean;
  onSave: () => void;
}) {
  const percent = shownPercent(report);
  return (
    <div className="border border-line bg-sheet p-4 shadow-lg">
      <p className="font-display text-sm uppercase tracking-widest text-field-deep">
        {folio ?? "Borrador"}
      </p>
      <p className="mt-2 font-display text-sm uppercase tracking-wide text-muted">
        {report.officialPercent !== null ? "Puntaje oficial" : "Avance"}
      </p>
      <p className="font-display text-6xl leading-none">
        {percent ?? "—"}
        <span className="text-3xl">{percent ? "%" : ""}</span>
      </p>
      <p className={cx("mt-3 px-3 py-2 text-center font-display text-2xl uppercase", verdictTone(report.verdict))}>
        {report.verdict ? verdictLabel(report.verdict) : "En curso"}
      </p>
      {report.verdict && <p className="mt-3 text-sm">{verdictDetail(report.verdict)}</p>}
      <p className="mt-3 text-sm text-muted">
        {report.answered} de {report.applicable} ítems calificados
      </p>
      <ul className="mt-4 space-y-3">
        {report.categories.map((category) => (
          <li key={category.id}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm">{category.title}</span>
              <span className="font-display text-xl leading-none">
                {category.complete && category.percent !== null
                  ? formatPct(category.percent)
                  : `${category.answered}/${category.applicable}`}
              </span>
            </div>
            <div className="mt-1 h-1 overflow-hidden bg-line">
              <div className="h-full bg-field" style={{ width: `${category.percent ?? 0}%` }} />
            </div>
          </li>
        ))}
      </ul>
      {report.criticalFails.length > 0 && (
        <p className="mt-4 flex items-start gap-2 text-sm text-rust">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          Hay ítem crítico en no cumple. Al cerrar, el resultado será no aprobado.
        </p>
      )}
      {gapsOpen && gaps.length > 0 && (
        <ul className="mt-4 list-disc pl-4 text-sm text-rust">
          {gaps.map((gap) => (
            <li key={gap}>{gap}</li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={onSave}
        className="mt-4 min-h-11 w-full bg-gold text-sm font-medium text-ink"
      >
        {folio ? "Actualizar" : "Guardar"}
      </button>
      <p className="mt-3 text-sm text-muted">
        85 aprueba. De 70 a 84,9 aprueba con plan. Un crítico en cero no aprueba.
      </p>
    </div>
  );
}

function Signature({ caption, name, detail }: { caption: string; name: string; detail: string }) {
  return (
    <div className="avoid-break">
      <div className="h-14 border-b border-ink" />
      <p className="mt-2 text-sm">{caption}</p>
      <p className="font-medium">{name || "\u00A0"}</p>
      {detail && <p className="text-sm text-muted">{detail}</p>}
    </div>
  );
}

function Archive({
  records,
  total,
  query,
  onQuery,
  onOpen,
  onDelete,
}: {
  records: SavedEval[];
  total: number;
  query: string;
  onQuery: (value: string) => void;
  onOpen: (record: SavedEval) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section className="rounded-lg border border-line bg-sheet shadow-lg">
      <header className="rounded-t-lg bg-field-deep px-4 py-5 text-sheet sm:px-6">
        <p className="font-display text-sm tracking-widest text-gold">VILLAZON SAS</p>
        <h1 className="font-display text-4xl leading-none">Archivo de evaluaciones</h1>
        <p className="mt-2 text-sm text-paper">
          {total === 0
            ? "Todavía no hay registros en este navegador."
            : `${total} ${total === 1 ? "evaluación guardada" : "evaluaciones guardadas"} en este navegador.`}
        </p>
      </header>
      <div className="h-1.5 bg-gold" />
      <div className="p-4 sm:p-6">
        <input
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Buscar por operario, lugar de trabajo o folio"
          className={inputClass(false)}
        />
        {records.length === 0 ? (
          <p className="mt-6 text-sm text-muted">
            {total === 0
              ? "Cuando guarde una evaluación va a aparecer aquí, con el folio, el puntaje y el concepto."
              : "Ninguna evaluación coincide con esa búsqueda."}
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {records.map((record) => {
              const score = scoreDraft(record.draft);
              const percent =
                score.officialPercent !== null ? `${formatPct(score.officialPercent)}%` : "Incompleta";
              return (
                <li key={record.id} className="flex items-stretch gap-2 py-3">
                  <button
                    type="button"
                    onClick={() => onOpen(record)}
                    className="min-h-11 min-w-0 flex-1 text-left"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-xl">{folioOf(record)}</span>
                      <span className="font-display text-2xl">{percent}</span>
                    </span>
                    <span className="mt-1 block font-medium">{record.draft.header.operario || "Sin operario"}</span>
                    <span className="block text-sm text-muted">
                      {[record.draft.header.finca, record.draft.header.lote].filter(Boolean).join(" · ") ||
                        "Sin lugar de trabajo"}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
                      <span>
                        {formatDate(record.draft.header.fecha)} · {formatTime(record.savedAt)}
                      </span>
                      {score.verdict && (
                        <span className={cx("px-2 py-0.5 font-display uppercase", verdictTone(score.verdict))}>
                          {verdictLabel(score.verdict)}
                        </span>
                      )}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(record.id)}
                    className="min-h-11 self-center px-2 text-sm text-rust"
                  >
                    Quitar
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
