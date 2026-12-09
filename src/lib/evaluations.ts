import { emptyDraft, emptyHeader, type Draft, type SavedEval } from "@/lib/rubric";

const KEY = "villazon-eto-guadana-v1";
const DRAFT_KEY = "villazon-eto-draft-v1";

type Store = { v: 1; records: SavedEval[] };

export type DraftEnvelope = { editingId: string | null; draft: Draft };

export function loadRecords(): SavedEval[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Store;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.records)) return [];
    return parsed.records.filter((r) => r && typeof r.id === "string" && r.draft);
  } catch {
    return [];
  }
}

export function saveRecords(records: SavedEval[]) {
  const payload: Store = { v: 1, records };
  localStorage.setItem(KEY, JSON.stringify(payload));
}

export function loadDraftEnvelope(): DraftEnvelope | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DraftEnvelope>;
    if (!parsed?.draft?.header || typeof parsed.draft.marks !== "object" || !parsed.draft.marks) {
      return null;
    }
    const base = emptyDraft();
    return {
      editingId: typeof parsed.editingId === "string" ? parsed.editingId : null,
      draft: {
        ...base,
        ...parsed.draft,
        header: { ...emptyHeader(), ...parsed.draft.header },
        marks: parsed.draft.marks,
        notes: parsed.draft.notes ?? {},
        observaciones: parsed.draft.observaciones ?? "",
        plan: parsed.draft.plan ?? "",
        retro: Boolean(parsed.draft.retro),
      },
    };
  } catch {
    return null;
  }
}

export function saveDraftEnvelope(envelope: DraftEnvelope) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(envelope));
}

export function isDraftEmpty(draft: ReturnType<typeof emptyDraft>) {
  const h = draft.header;
  const text = [h.finca, h.lote, h.operario, h.cedula, h.evaluador, h.labor, h.equipoDetalle, h.equipoCodigo]
    .some((v) => v.trim());
  return (
    !text &&
    !h.elemento &&
    !h.terreno &&
    !h.hora &&
    !draft.retro &&
    !draft.observaciones.trim() &&
    !draft.plan.trim() &&
    Object.keys(draft.marks).length === 0 &&
    Object.values(draft.notes).every((n) => !n.trim())
  );
}
