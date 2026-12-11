export type Mark = 0 | 1 | 2 | "na";

export type RubricItem = {
  id: string;
  text: string;
  critical?: boolean;
  naOk?: boolean;
};

export type Criterion = {
  id: string;
  code: string;
  title: string;
  weight: number;
  weightLabel: string;
  lead: string;
  items: RubricItem[];
};

export type Header = {
  fecha: string;
  hora: string;
  finca: string;
  lote: string;
  operario: string;
  cedula: string;
  evaluador: string;
  cargoEvaluador: string;
  equipoCodigo: string;
  equipoDetalle: string;
  elemento: string;
  terreno: string;
  labor: string;
};

export type Draft = {
  header: Header;
  marks: Record<string, Mark>;
  notes: Record<string, string>;
  observaciones: string;
  plan: string;
  retro: boolean;
};

export type SavedEval = {
  id: string;
  savedAt: string;
  draft: Draft;
};

export type Verdict = "aprobado" | "plan" | "no-aprobado";

export type CriticalFail = {
  id: string;
  text: string;
  criterion: string;
};

export type CategoryScore = {
  id: string;
  title: string;
  weight: number;
  weightLabel: string;
  percent: number | null;
  answered: number;
  applicable: number;
  complete: boolean;
};

export type ScoreReport = {
  answered: number;
  applicable: number;
  partialPercent: number | null;
  officialPercent: number | null;
  verdict: Verdict | null;
  criticalFails: CriticalFail[];
  categories: CategoryScore[];
};

export const ELEMENTOS = [
  "Cabeza de nylon",
  "Cuchilla de 2 puntas",
  "Cuchilla de 3 puntas",
  "Disco",
] as const;

export const TERRENOS = [
  { value: "plano", label: "Plano" },
  { value: "leve", label: "Pendiente leve" },
  { value: "fuerte", label: "Pendiente fuerte" },
  { value: "humedo", label: "Terreno húmedo" },
] as const;

export const CRITERIA: Criterion[] = [
  {
    id: "preop",
    code: "01",
    title: "Inspección preoperacional",
    weight: 0.2,
    weightLabel: "20%",
    lead: "El equipo está apto antes de encender. Se califica lo revisado en el sitio, no lo que el operario dice haber hecho.",
    items: [
      {
        id: "preop-1",
        critical: true,
        text: "Protector del elemento de corte instalado, firme y sin grietas.",
      },
      {
        id: "preop-2",
        text: "Disco, cuchilla o cabeza de nylon sin fisuras, bien apretados y aptos para el material.",
      },
      {
        id: "preop-3",
        text: "Arnés, gancho y barra de apoyo sin cortes; hebillas y ajuste operativos.",
      },
      {
        id: "preop-4",
        text: "Empuñaduras firmes; el acelerador regresa solo y el bloqueo del gatillo funciona.",
      },
      {
        id: "preop-5",
        critical: true,
        text: "Interruptor de parada probado y operativo antes de iniciar la labor.",
      },
      {
        id: "preop-6",
        text: "Sin fugas de combustible; tapa bien cerrada y sin derrame en el equipo ni en la ropa.",
      },
      {
        id: "preop-7",
        text: "Filtro de aire y silenciador presentes, sin rotura ni obstrucción evidente.",
      },
      {
        id: "preop-8",
        critical: true,
        text: "Área libre en un radio de 15 m: sin personas, animales, cables ni elementos sueltos.",
      },
    ],
  },
  {
    id: "postura",
    code: "02",
    title: "Postura ergonómica",
    weight: 0.15,
    weightLabel: "15%",
    lead: "El peso del equipo va en el arnés. La espalda no hace el trabajo de las piernas.",
    items: [
      {
        id: "postura-1",
        text: "Arnés ajustado: el peso cae en cadera y hombros; el equipo no cuelga de los brazos.",
      },
      {
        id: "postura-2",
        text: "La altura de corte permite el tronco erguido; no se agacha de cintura para alcanzar.",
      },
      {
        id: "postura-3",
        text: "Rodillas ligeramente flexionadas y pies separados al ancho de los hombros.",
      },
      {
        id: "postura-4",
        text: "Se desplaza con los pies; no estira el cuerpo ni cruza las piernas para alcanzar.",
      },
      {
        id: "postura-5",
        text: "Las dos manos permanecen en las empuñaduras; muñecas en posición neutra.",
      },
      {
        id: "postura-6",
        text: "Los giros se hacen con los pies, sin torcer solamente la columna.",
      },
      {
        id: "postura-7",
        text: "En el traslado lleva el equipo con el arnés o el motor apagado; no arrastra el disco ni lo cuelga de un hombro.",
      },
    ],
  },
  {
    id: "epp",
    code: "03",
    title: "Uso correcto de EPP",
    weight: 0.25,
    weightLabel: "25%",
    lead: "El EPP está puesto durante la tarea, en buen estado y sin holguras que puedan enredarse.",
    items: [
      {
        id: "epp-1",
        critical: true,
        text: "Casco con careta o visor facial bajado durante el corte.",
      },
      {
        id: "epp-2",
        critical: true,
        text: "Protección auditiva puesta todo el tiempo que el motor está encendido.",
      },
      {
        id: "epp-3",
        text: "Guantes en buen estado, cubriendo la palma, sin holgura que se enrede.",
      },
      {
        id: "epp-4",
        critical: true,
        text: "Botas de seguridad cerradas, de caña que cubre el tobillo y con puntera.",
      },
      {
        id: "epp-5",
        critical: true,
        text: "Piernas protegidas con pantalón anticorte, chaparreras o polainas; sin piel expuesta.",
      },
      {
        id: "epp-6",
        text: "Camisa de manga larga ajustada; sin ropa suelta, bufanda, capucha colgando ni joyas.",
      },
      {
        id: "epp-7",
        text: "Cabello recogido y fuera de la cara; nada que pueda engancharse con el equipo.",
      },
    ],
  },
  {
    id: "tecnica",
    code: "04",
    title: "Técnica de corte",
    weight: 0.25,
    weightLabel: "25%",
    lead: "Se observa el arranque, el sector de corte, el avance y la distancia con otras personas.",
    items: [
      {
        id: "tecnica-1",
        critical: true,
        text: "Arranca con el equipo apoyado, el elemento de corte libre y el cuerpo fuera de la línea de giro.",
      },
      {
        id: "tecnica-2",
        text: "Corta con el sector del disco que proyecta el residuo lejos del cuerpo, con avance controlado.",
      },
      {
        id: "tecnica-3",
        text: "No fuerza, clava ni golpea el elemento de corte contra el suelo o la maleza densa.",
      },
      {
        id: "tecnica-4",
        critical: true,
        text: "El corte permanece por debajo de la cintura; no dirige el disco hacia los pies ni hacia arriba.",
      },
      {
        id: "tecnica-5",
        critical: true,
        text: "Mantiene a otras personas fuera del radio de 15 m mientras opera.",
      },
      {
        id: "tecnica-6",
        text: "Esquiva piedras, alambre, tocones y objetos ocultos; detiene el avance si el disco los toca.",
      },
      {
        id: "tecnica-7",
        text: "Usa un régimen de motor estable, sin acelerar en vacío ni a fondo de forma innecesaria.",
      },
      {
        id: "tecnica-8",
        naOk: true,
        text: "En pendiente se ubica de lado, con base estable, y no corta cuesta abajo hacia sus pies.",
      },
    ],
  },
  {
    id: "apagado",
    code: "05",
    title: "Apagado seguro del equipo",
    weight: 0.15,
    weightLabel: "15%",
    lead: "El motor se apaga con el interruptor y nadie se acerca hasta que el disco está quieto.",
    items: [
      {
        id: "apagado-1",
        text: "Suelta el acelerador y deja estabilizar el ralentí antes de cortar el encendido.",
      },
      {
        id: "apagado-2",
        critical: true,
        text: "Apaga con el interruptor de parada; no ahoga el motor ni suelta el equipo en marcha.",
      },
      {
        id: "apagado-3",
        critical: true,
        text: "Espera a que el disco se detenga por completo antes de soltar el arnés o acercar las manos.",
      },
      {
        id: "apagado-4",
        text: "Lo deja en superficie estable, con el filo fuera del paso y sin quedar expuesto en zona de tránsito.",
      },
      {
        id: "apagado-5",
        text: "No toca el silenciador, el cilindro ni otras partes calientes.",
      },
      {
        id: "apagado-6",
        text: "Deja el equipo en condición segura de pausa o almacenamiento y comunica cualquier novedad de la máquina.",
      },
      {
        id: "apagado-7",
        text: "El área queda libre de fragmentos peligrosos y el equipo no obstruye el paso.",
      },
    ],
  },
];

export const MARK_LABEL: Record<Mark, string> = {
  2: "Cumple",
  1: "Parcial",
  0: "No cumple",
  na: "N/A",
};

export function emptyHeader(): Header {
  return {
    fecha: "",
    hora: "",
    finca: "",
    lote: "",
    operario: "",
    cedula: "",
    evaluador: "",
    cargoEvaluador: "",
    equipoCodigo: "",
    equipoDetalle: "",
    elemento: "",
    terreno: "",
    labor: "",
  };
}

export function emptyDraft(): Draft {
  return {
    header: emptyHeader(),
    marks: {},
    notes: {},
    observaciones: "",
    plan: "",
    retro: false,
  };
}

export function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatDate(iso: string) {
  if (!iso) return "Sin fecha";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

export function liveFolio(id: string, fecha: string) {
  const compact = (fecha || "sinfec").replaceAll("-", "");
  return `ETO-${compact}-${id.slice(0, 4).toUpperCase()}`;
}

export function folioOf(rec: SavedEval) {
  return liveFolio(rec.id, rec.draft.header.fecha);
}

export function effectiveMark(
  item: RubricItem,
  raw: Mark | undefined,
  terreno: string,
): Mark | undefined {
  if (raw === 0 || raw === 1 || raw === 2 || raw === "na") return raw;
  if (item.naOk && terreno === "plano") return "na";
  return undefined;
}

export function allItems() {
  return CRITERIA.flatMap((c) => c.items.map((item) => ({ item, criterion: c })));
}

export function scoreDraft(draft: Draft): ScoreReport {
  const categories: CategoryScore[] = [];
  const criticalFails: CriticalFail[] = [];
  let answered = 0;
  let applicable = 0;
  let partialEarned = 0;
  let partialWeight = 0;
  let officialEarned = 0;
  let officialWeight = 0;
  let complete = true;

  for (const criterion of CRITERIA) {
    let catEarned = 0;
    let catAnswered = 0;
    let catApplicable = 0;

    for (const item of criterion.items) {
      const mark = effectiveMark(item, draft.marks[item.id], draft.header.terreno);
      if (mark === "na") continue;
      catApplicable += 1;
      applicable += 1;
      if (mark === undefined) {
        complete = false;
        continue;
      }
      catAnswered += 1;
      answered += 1;
      catEarned += mark;
      if (item.critical && mark === 0) {
        criticalFails.push({
          id: item.id,
          text: item.text,
          criterion: criterion.title,
        });
      }
    }

    const share = criterion.weight / Math.max(criterion.items.length, 1);

    if (catAnswered > 0) {
      const ratio = catEarned / (catAnswered * 2);
      partialEarned += ratio * (share * catAnswered);
      partialWeight += share * catAnswered;
    }

    const catComplete = catAnswered === catApplicable;
    if (catApplicable === 0) {
      /* criterio entero en N/A: sale del ponderado */
    } else if (catComplete) {
      const ratio = catEarned / (catApplicable * 2);
      officialEarned += ratio * criterion.weight;
      officialWeight += criterion.weight;
    } else {
      complete = false;
    }

    categories.push({
      id: criterion.id,
      title: criterion.title,
      weight: criterion.weight,
      weightLabel: criterion.weightLabel,
      percent: catAnswered === 0 ? null : (catEarned / (catAnswered * 2)) * 100,
      answered: catAnswered,
      applicable: catApplicable,
      complete: catComplete,
    });
  }

  const partialPercent = partialWeight > 0 ? (partialEarned / partialWeight) * 100 : null;
  const officialPercent =
    complete && officialWeight > 0 ? (officialEarned / officialWeight) * 100 : null;

  let verdict: Verdict | null = null;
  if (officialPercent !== null) {
    const shown = Math.round(officialPercent * 10) / 10;
    if (criticalFails.length > 0 || shown < 70) verdict = "no-aprobado";
    else if (shown < 85) verdict = "plan";
    else verdict = "aprobado";
  }

  return {
    answered,
    applicable,
    partialPercent,
    officialPercent,
    verdict,
    criticalFails,
    categories,
  };
}

export function formatPct(n: number) {
  const r = Math.round(n * 10) / 10;
  const s = Number.isInteger(r) ? String(r) : r.toFixed(1);
  return s.replace(".", ",");
}

export function verdictLabel(v: Verdict) {
  if (v === "aprobado") return "Aprobado";
  if (v === "plan") return "Aprobado con plan";
  return "No aprobado";
}

export function verdictDetail(v: Verdict) {
  if (v === "aprobado") return "Estándar cumplido. El operario puede continuar la labor.";
  if (v === "plan")
    return "Puede continuar con acompañamiento. Deje el plan de mejora por escrito antes de cerrar la jornada.";
  return "No autorizar la operación hasta corregir las desviaciones y repetir la evaluación.";
}

export function exampleDraft(): Draft {
  const marks: Record<string, Mark> = {};
  for (const { item } of allItems()) marks[item.id] = 2;
  marks["preop-7"] = 1;
  marks["postura-2"] = 1;
  marks["postura-6"] = 1;
  marks["tecnica-3"] = 1;
  marks["tecnica-7"] = 0;
  marks["tecnica-8"] = 2;
  marks["apagado-6"] = 1;

  return {
    header: {
      fecha: todayISO(),
      hora: "07:40",
      finca: "La María",
      lote: "Lote 12 — canal norte",
      operario: "José Hernán Rojas",
      cedula: "1.015.448.332",
      evaluador: "Marta Lucía Peña",
      cargoEvaluador: "Supervisora SST",
      equipoCodigo: "GD-014",
      equipoDetalle: "Stihl FS 280",
      elemento: "Cuchilla de 3 puntas",
      terreno: "leve",
      labor: "Plateo",
    },
    marks,
    notes: {
      "tecnica-7": "Acelera a fondo en tramos ya limpios. Se corrige en el sitio.",
      "preop-7": "Filtro con polvo. Se pide limpieza al cierre de la mañana.",
    },
    observaciones:
      "Conoce el arranque y el EPP. La desviación principal es el régimen del motor y una flexión de tronco al rematar el borde del canal.",
    plan: "Acompañar el siguiente plateo y verificar filtro limpio más aceleración estable. Repetir ítems de postura al día siguiente.",
    retro: true,
  };
}

export function missingToSave(draft: Draft, report: ScoreReport) {
  const gaps: string[] = [];
  if (!draft.header.fecha) gaps.push("Fecha de la evaluación");
  if (!draft.header.finca.trim()) gaps.push("Lugar de trabajo");
  if (!draft.header.operario.trim()) gaps.push("Nombre del operario");
  if (!draft.header.evaluador.trim()) gaps.push("Nombre de quien evalúa");
  if (!draft.header.elemento) gaps.push("Elemento de corte");
  if (!draft.header.terreno) gaps.push("Condición del terreno");
  if (!draft.header.equipoDetalle.trim() && !draft.header.equipoCodigo.trim())
    gaps.push("Identificación del equipo (código o marca)");
  if (report.officialPercent === null) {
    const left = report.applicable - report.answered;
    gaps.push(left === 1 ? "Falta 1 ítem por calificar" : `Faltan ${left} ítems por calificar`);
  }
  if (!draft.retro) gaps.push("Confirmación de retroalimentación en el sitio");
  if (report.verdict && report.verdict !== "aprobado" && draft.plan.trim().length < 8)
    gaps.push("Plan de mejora (obligatorio si no queda aprobado)");
  return gaps;
}
