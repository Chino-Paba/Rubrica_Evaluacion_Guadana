import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Printer, r as FolderOpen, t as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-ClfELM8U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var villazon_logo_default = "/assets/villazon-logo-B6V_PpcR.png";
var ELEMENTOS = [
	"Cabeza de nylon",
	"Cuchilla de 2 puntas",
	"Cuchilla de 3 puntas",
	"Disco"
];
var TERRENOS = [
	{
		value: "plano",
		label: "Plano"
	},
	{
		value: "leve",
		label: "Pendiente leve"
	},
	{
		value: "fuerte",
		label: "Pendiente fuerte"
	},
	{
		value: "humedo",
		label: "Terreno húmedo"
	}
];
var CRITERIA = [
	{
		id: "preop",
		code: "01",
		title: "Inspección preoperacional",
		weight: .2,
		weightLabel: "20%",
		lead: "El equipo está apto antes de encender. Se califica lo revisado en el sitio, no lo que el operario dice haber hecho.",
		items: [
			{
				id: "preop-1",
				critical: true,
				text: "Protector del elemento de corte instalado, firme y sin grietas."
			},
			{
				id: "preop-2",
				text: "Disco, cuchilla o cabeza de nylon sin fisuras, bien apretados y aptos para el material."
			},
			{
				id: "preop-3",
				text: "Arnés, gancho y barra de apoyo sin cortes; hebillas y ajuste operativos."
			},
			{
				id: "preop-4",
				text: "Empuñaduras firmes; el acelerador regresa solo y el bloqueo del gatillo funciona."
			},
			{
				id: "preop-5",
				critical: true,
				text: "Interruptor de parada probado y operativo antes de iniciar la labor."
			},
			{
				id: "preop-6",
				text: "Sin fugas de combustible; tapa bien cerrada y sin derrame en el equipo ni en la ropa."
			},
			{
				id: "preop-7",
				text: "Filtro de aire y silenciador presentes, sin rotura ni obstrucción evidente."
			},
			{
				id: "preop-8",
				critical: true,
				text: "Área libre en un radio de 15 m: sin personas, animales, cables ni elementos sueltos."
			}
		]
	},
	{
		id: "postura",
		code: "02",
		title: "Postura ergonómica",
		weight: .15,
		weightLabel: "15%",
		lead: "El peso del equipo va en el arnés. La espalda no hace el trabajo de las piernas.",
		items: [
			{
				id: "postura-1",
				text: "Arnés ajustado: el peso cae en cadera y hombros; el equipo no cuelga de los brazos."
			},
			{
				id: "postura-2",
				text: "La altura de corte permite el tronco erguido; no se agacha de cintura para alcanzar."
			},
			{
				id: "postura-3",
				text: "Rodillas ligeramente flexionadas y pies separados al ancho de los hombros."
			},
			{
				id: "postura-4",
				text: "Se desplaza con los pies; no estira el cuerpo ni cruza las piernas para alcanzar."
			},
			{
				id: "postura-5",
				text: "Las dos manos permanecen en las empuñaduras; muñecas en posición neutra."
			},
			{
				id: "postura-6",
				text: "Los giros se hacen con los pies, sin torcer solamente la columna."
			},
			{
				id: "postura-7",
				text: "En el traslado lleva el equipo con el arnés o el motor apagado; no arrastra el disco ni lo cuelga de un hombro."
			}
		]
	},
	{
		id: "epp",
		code: "03",
		title: "Uso correcto de EPP",
		weight: .25,
		weightLabel: "25%",
		lead: "El EPP está puesto durante la tarea, en buen estado y sin holguras que puedan enredarse.",
		items: [
			{
				id: "epp-1",
				critical: true,
				text: "Casco con careta o visor facial bajado durante el corte."
			},
			{
				id: "epp-2",
				critical: true,
				text: "Protección auditiva puesta todo el tiempo que el motor está encendido."
			},
			{
				id: "epp-3",
				text: "Guantes en buen estado, cubriendo la palma, sin holgura que se enrede."
			},
			{
				id: "epp-4",
				critical: true,
				text: "Botas de seguridad cerradas, de caña que cubre el tobillo y con puntera."
			},
			{
				id: "epp-5",
				critical: true,
				text: "Piernas protegidas con pantalón anticorte, chaparreras o polainas; sin piel expuesta."
			},
			{
				id: "epp-6",
				text: "Camisa de manga larga ajustada; sin ropa suelta, bufanda, capucha colgando ni joyas."
			},
			{
				id: "epp-7",
				text: "Cabello recogido y fuera de la cara; nada que pueda engancharse con el equipo."
			}
		]
	},
	{
		id: "tecnica",
		code: "04",
		title: "Técnica de corte",
		weight: .25,
		weightLabel: "25%",
		lead: "Se observa el arranque, el sector de corte, el avance y la distancia con otras personas.",
		items: [
			{
				id: "tecnica-1",
				critical: true,
				text: "Arranca con el equipo apoyado, el elemento de corte libre y el cuerpo fuera de la línea de giro."
			},
			{
				id: "tecnica-2",
				text: "Corta con el sector del disco que proyecta el residuo lejos del cuerpo, con avance controlado."
			},
			{
				id: "tecnica-3",
				text: "No fuerza, clava ni golpea el elemento de corte contra el suelo o la maleza densa."
			},
			{
				id: "tecnica-4",
				critical: true,
				text: "El corte permanece por debajo de la cintura; no dirige el disco hacia los pies ni hacia arriba."
			},
			{
				id: "tecnica-5",
				critical: true,
				text: "Mantiene a otras personas fuera del radio de 15 m mientras opera."
			},
			{
				id: "tecnica-6",
				text: "Esquiva piedras, alambre, tocones y objetos ocultos; detiene el avance si el disco los toca."
			},
			{
				id: "tecnica-7",
				text: "Usa un régimen de motor estable, sin acelerar en vacío ni a fondo de forma innecesaria."
			},
			{
				id: "tecnica-8",
				naOk: true,
				text: "En pendiente se ubica de lado, con base estable, y no corta cuesta abajo hacia sus pies."
			}
		]
	},
	{
		id: "apagado",
		code: "05",
		title: "Apagado seguro del equipo",
		weight: .15,
		weightLabel: "15%",
		lead: "El motor se apaga con el interruptor y nadie se acerca hasta que el disco está quieto.",
		items: [
			{
				id: "apagado-1",
				text: "Suelta el acelerador y deja estabilizar el ralentí antes de cortar el encendido."
			},
			{
				id: "apagado-2",
				critical: true,
				text: "Apaga con el interruptor de parada; no ahoga el motor ni suelta el equipo en marcha."
			},
			{
				id: "apagado-3",
				critical: true,
				text: "Espera a que el disco se detenga por completo antes de soltar el arnés o acercar las manos."
			},
			{
				id: "apagado-4",
				text: "Lo deja en superficie estable, con el filo fuera del paso y sin quedar expuesto en zona de tránsito."
			},
			{
				id: "apagado-5",
				text: "No toca el silenciador, el cilindro ni otras partes calientes."
			},
			{
				id: "apagado-6",
				text: "Deja el equipo en condición segura de pausa o almacenamiento y comunica cualquier novedad de la máquina."
			},
			{
				id: "apagado-7",
				text: "El área queda libre de fragmentos peligrosos y el equipo no obstruye el paso."
			}
		]
	}
];
var MARK_LABEL = {
	2: "Cumple",
	1: "Parcial",
	0: "No cumple",
	na: "N/A"
};
function emptyHeader() {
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
		labor: ""
	};
}
function emptyDraft() {
	return {
		header: emptyHeader(),
		marks: {},
		notes: {},
		observaciones: "",
		plan: "",
		retro: false
	};
}
function todayISO() {
	const d = /* @__PURE__ */ new Date();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${d.getFullYear()}-${m}-${day}`;
}
function formatDate(iso) {
	if (!iso) return "Sin fecha";
	const [y, m, d] = iso.split("-").map(Number);
	if (!y || !m || !d) return iso;
	return new Intl.DateTimeFormat("es-CO", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	}).format(new Date(y, m - 1, d));
}
function liveFolio(id, fecha) {
	return `ETO-${(fecha || "sinfec").replaceAll("-", "")}-${id.slice(0, 4).toUpperCase()}`;
}
function folioOf(rec) {
	return liveFolio(rec.id, rec.draft.header.fecha);
}
function effectiveMark(item, raw, terreno) {
	if (raw === 0 || raw === 1 || raw === 2 || raw === "na") return raw;
	if (item.naOk && terreno === "plano") return "na";
}
function allItems() {
	return CRITERIA.flatMap((c) => c.items.map((item) => ({
		item,
		criterion: c
	})));
}
function scoreDraft(draft) {
	const categories = [];
	const criticalFails = [];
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
			if (mark === void 0) {
				complete = false;
				continue;
			}
			catAnswered += 1;
			answered += 1;
			catEarned += mark;
			if (item.critical && mark === 0) criticalFails.push({
				id: item.id,
				text: item.text,
				criterion: criterion.title
			});
		}
		const share = criterion.weight / Math.max(criterion.items.length, 1);
		if (catAnswered > 0) {
			const ratio = catEarned / (catAnswered * 2);
			partialEarned += ratio * (share * catAnswered);
			partialWeight += share * catAnswered;
		}
		const catComplete = catAnswered === catApplicable;
		if (catApplicable === 0) {} else if (catComplete) {
			const ratio = catEarned / (catApplicable * 2);
			officialEarned += ratio * criterion.weight;
			officialWeight += criterion.weight;
		} else complete = false;
		categories.push({
			id: criterion.id,
			title: criterion.title,
			weight: criterion.weight,
			weightLabel: criterion.weightLabel,
			percent: catAnswered === 0 ? null : catEarned / (catAnswered * 2) * 100,
			answered: catAnswered,
			applicable: catApplicable,
			complete: catComplete
		});
	}
	const partialPercent = partialWeight > 0 ? partialEarned / partialWeight * 100 : null;
	const officialPercent = complete && officialWeight > 0 ? officialEarned / officialWeight * 100 : null;
	let verdict = null;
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
		categories
	};
}
function formatPct(n) {
	const r = Math.round(n * 10) / 10;
	return (Number.isInteger(r) ? String(r) : r.toFixed(1)).replace(".", ",");
}
function verdictLabel(v) {
	if (v === "aprobado") return "Aprobado";
	if (v === "plan") return "Aprobado con plan";
	return "No aprobado";
}
function verdictDetail(v) {
	if (v === "aprobado") return "Estándar cumplido. El operario puede continuar la labor.";
	if (v === "plan") return "Puede continuar con acompañamiento. Deje el plan de mejora por escrito antes de cerrar la jornada.";
	return "No autorizar la operación hasta corregir las desviaciones y repetir la evaluación.";
}
function exampleDraft() {
	const marks = {};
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
			labor: "Plateo"
		},
		marks,
		notes: {
			"tecnica-7": "Acelera a fondo en tramos ya limpios. Se corrige en el sitio.",
			"preop-7": "Filtro con polvo. Se pide limpieza al cierre de la mañana."
		},
		observaciones: "Conoce el arranque y el EPP. La desviación principal es el régimen del motor y una flexión de tronco al rematar el borde del canal.",
		plan: "Acompañar el siguiente plateo y verificar filtro limpio más aceleración estable. Repetir ítems de postura al día siguiente.",
		retro: true
	};
}
function missingToSave(draft, report) {
	const gaps = [];
	if (!draft.header.fecha) gaps.push("Fecha de la evaluación");
	if (!draft.header.finca.trim()) gaps.push("Finca");
	if (!draft.header.operario.trim()) gaps.push("Nombre del operario");
	if (!draft.header.evaluador.trim()) gaps.push("Nombre de quien evalúa");
	if (!draft.header.elemento) gaps.push("Elemento de corte");
	if (!draft.header.terreno) gaps.push("Condición del terreno");
	if (!draft.header.equipoDetalle.trim() && !draft.header.equipoCodigo.trim()) gaps.push("Identificación del equipo (código o marca)");
	if (report.officialPercent === null) {
		const left = report.applicable - report.answered;
		gaps.push(left === 1 ? "Falta 1 ítem por calificar" : `Faltan ${left} ítems por calificar`);
	}
	if (!draft.retro) gaps.push("Confirmación de retroalimentación en el sitio");
	if (report.verdict && report.verdict !== "aprobado" && draft.plan.trim().length < 8) gaps.push("Plan de mejora (obligatorio si no queda aprobado)");
	return gaps;
}
var KEY = "villazon-eto-guadana-v1";
var DRAFT_KEY = "villazon-eto-draft-v1";
function loadRecords() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.records)) return [];
		return parsed.records.filter((r) => r && typeof r.id === "string" && r.draft);
	} catch {
		return [];
	}
}
function saveRecords(records) {
	const payload = {
		v: 1,
		records
	};
	localStorage.setItem(KEY, JSON.stringify(payload));
}
function loadDraftEnvelope() {
	try {
		const raw = localStorage.getItem(DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed?.draft?.header || typeof parsed.draft.marks !== "object" || !parsed.draft.marks) return null;
		const base = emptyDraft();
		return {
			editingId: typeof parsed.editingId === "string" ? parsed.editingId : null,
			draft: {
				...base,
				...parsed.draft,
				header: {
					...emptyHeader(),
					...parsed.draft.header
				},
				marks: parsed.draft.marks,
				notes: parsed.draft.notes ?? {},
				observaciones: parsed.draft.observaciones ?? "",
				plan: parsed.draft.plan ?? "",
				retro: Boolean(parsed.draft.retro)
			}
		};
	} catch {
		return null;
	}
}
function saveDraftEnvelope(envelope) {
	localStorage.setItem(DRAFT_KEY, JSON.stringify(envelope));
}
function isDraftEmpty(draft) {
	const h = draft.header;
	return ![
		h.finca,
		h.lote,
		h.operario,
		h.cedula,
		h.evaluador,
		h.labor,
		h.equipoDetalle,
		h.equipoCodigo
	].some((v) => v.trim()) && !h.elemento && !h.terreno && !h.hora && !draft.retro && !draft.observaciones.trim() && !draft.plan.trim() && Object.keys(draft.marks).length === 0 && Object.values(draft.notes).every((n) => !n.trim());
}
var LABORES = [
	"Plateo",
	"Limpieza de canales",
	"Desyerbe",
	"Bordeo de lotes",
	"Mantenimiento de guardarrayas"
];
var SCORE_MARKS = [
	2,
	1,
	0
];
function cx(...parts) {
	return parts.filter(Boolean).join(" ");
}
function formatTime(iso) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	return new Intl.DateTimeFormat("es-CO", {
		hour: "2-digit",
		minute: "2-digit"
	}).format(d);
}
function verdictTone(verdict) {
	if (verdict === "aprobado") return "bg-field-deep text-sheet";
	if (verdict === "plan") return "bg-gold text-ink";
	if (verdict === "no-aprobado") return "bg-rust text-sheet";
	return "bg-paper text-ink";
}
function markTone(mark, on) {
	if (!on) return "border-line bg-sheet text-ink";
	if (mark === 2) return "border-field-deep bg-field-deep text-sheet";
	if (mark === 1) return "border-gold bg-gold text-ink";
	if (mark === 0) return "border-rust bg-rust text-sheet";
	return "border-ink bg-ink text-sheet";
}
function shownPercent(report) {
	if (report.officialPercent !== null) return formatPct(report.officialPercent);
	if (report.partialPercent !== null) return formatPct(report.partialPercent);
	return null;
}
function EtoApp() {
	const [draft, setDraft] = (0, import_react.useState)(emptyDraft);
	const [records, setRecords] = (0, import_react.useState)([]);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("form");
	const [ready, setReady] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [gapsOpen, setGapsOpen] = (0, import_react.useState)(false);
	const [openNote, setOpenNote] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const report = (0, import_react.useMemo)(() => scoreDraft(draft), [draft]);
	const gaps = (0, import_react.useMemo)(() => missingToSave(draft, report), [draft, report]);
	const folio = editingId ? liveFolio(editingId, draft.header.fecha) : null;
	(0, import_react.useEffect)(() => {
		const saved = loadDraftEnvelope();
		setRecords(loadRecords());
		if (saved) {
			const next = saved.draft;
			if (!next.header.fecha) next.header = {
				...next.header,
				fecha: todayISO()
			};
			setDraft(next);
			setEditingId(saved.editingId);
		} else setDraft((current) => ({
			...current,
			header: {
				...current.header,
				fecha: todayISO()
			}
		}));
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		saveDraftEnvelope({
			editingId,
			draft
		});
	}, [
		ready,
		editingId,
		draft
	]);
	(0, import_react.useEffect)(() => {
		if (!notice) return;
		const timer = window.setTimeout(() => setNotice(null), 4200);
		return () => window.clearTimeout(timer);
	}, [notice]);
	(0, import_react.useEffect)(() => {
		if (!confirm) return;
		function onKey(event) {
			if (event.key === "Escape") setConfirm(null);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [confirm]);
	function patchHeader(key, value) {
		setDraft((current) => ({
			...current,
			header: {
				...current.header,
				[key]: value
			}
		}));
	}
	function toggleMark(item, mark) {
		setDraft((current) => {
			const marks = { ...current.marks };
			if (marks[item.id] === mark) delete marks[item.id];
			else marks[item.id] = mark;
			return {
				...current,
				marks
			};
		});
	}
	function setNote(id, value) {
		setDraft((current) => ({
			...current,
			notes: {
				...current.notes,
				[id]: value
			}
		}));
	}
	function revealGaps() {
		setGapsOpen(true);
		setView("form");
		window.requestAnimationFrame(() => {
			(document.querySelector("[data-missing='true']") ?? document.getElementById("cierre"))?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		});
	}
	function persist() {
		if (gaps.length) {
			revealGaps();
			return;
		}
		const id = editingId ?? crypto.randomUUID();
		const next = [{
			id,
			savedAt: (/* @__PURE__ */ new Date()).toISOString(),
			draft
		}, ...records.filter((item) => item.id !== id)].sort((a, b) => b.savedAt.localeCompare(a.savedAt));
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
	function openRecord(record) {
		setDraft(structuredClone(record.draft));
		setEditingId(record.id);
		setView("form");
		setGapsOpen(false);
		setOpenNote(null);
		setNotice(null);
		window.scrollTo({ top: 0 });
	}
	function doDelete(id) {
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
		return [
			header.operario,
			header.finca,
			header.lote,
			header.cedula,
			folioOf(record)
		].join(" ").toLowerCase().includes(needle);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-4 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: askNew,
						className: "min-h-11 border border-sheet/40 px-3 text-sm text-sheet",
						children: "Nueva"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: askExample,
						className: "min-h-11 border border-sheet/40 px-3 text-sm text-sheet",
						children: "Ejemplo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setView(view === "archive" ? "form" : "archive"),
						className: "inline-flex min-h-11 items-center gap-2 border border-sheet/40 px-3 text-sm text-sheet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
							className: "size-4",
							"aria-hidden": true
						}), view === "archive" ? "Volver al formato" : `Archivo (${records.length})`]
					}),
					view === "form" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => window.print(),
						className: "inline-flex min-h-11 items-center gap-2 border border-sheet/40 px-3 text-sm text-sheet sm:ml-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
							className: "size-4",
							"aria-hidden": true
						}), "Imprimir"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: persist,
						className: "min-h-11 bg-gold px-4 text-sm font-medium text-ink",
						children: folio ? "Actualizar" : "Guardar"
					})] })
				]
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "no-print mb-4 bg-gold px-4 py-3 text-sm font-medium text-ink",
				children: notice
			}),
			view === "archive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, {
				records: filtered,
				total: records.length,
				query,
				onQuery: setQuery,
				onOpen: openRecord,
				onDelete: (id) => setConfirm({
					kind: "delete",
					id
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:flex lg:items-start lg:gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "sheet min-w-0 flex-1 rounded-lg border border-line bg-sheet shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "rounded-t-lg bg-field-deep text-sheet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: villazon_logo_default,
									alt: "Logotipo de Villazon SAS",
									width: 96,
									height: 96,
									className: "h-16 w-16 shrink-0 rounded-md ring-1 ring-gold sm:h-24 sm:w-24"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-sm tracking-widest text-gold",
											children: "VILLAZON SAS"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "font-display text-3xl leading-none sm:text-5xl",
											children: "Evaluación técnica operativa"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-paper",
											children: "Guadañadora · se califica lo observado en la labor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-display text-lg tracking-wide text-gold sm:hidden",
											children: "ETO-GDA-01"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden text-right sm:block",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-3xl leading-none text-gold",
											children: "ETO-GDA-01"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-paper",
											children: "Versión 01"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-paper",
											children: "Seguridad y salud en el trabajo"
										}),
										folio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 font-display text-xl text-sheet",
											children: folio
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 bg-gold" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-5 sm:px-6 sm:py-6",
						children: [
							folio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "no-print mb-4 text-sm text-muted",
								children: [
									"Editando ",
									folio,
									". Actualizar reemplaza este registro en el archivo."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl uppercase tracking-wide text-field-deep",
								children: "Datos de la evaluación"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Fecha",
										missing: gapsOpen && !draft.header.fecha,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "date",
											value: draft.header.fecha,
											onChange: (event) => patchHeader("fecha", event.target.value),
											className: inputClass(gapsOpen && !draft.header.fecha)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Hora",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "time",
											value: draft.header.hora,
											onChange: (event) => patchHeader("hora", event.target.value),
											className: inputClass(false)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Finca",
										missing: gapsOpen && !draft.header.finca.trim(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.finca,
											onChange: (event) => patchHeader("finca", event.target.value),
											placeholder: "Nombre de la finca",
											className: inputClass(gapsOpen && !draft.header.finca.trim())
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Lote o frente",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.lote,
											onChange: (event) => patchHeader("lote", event.target.value),
											placeholder: "Lote, canal o calle",
											className: inputClass(false)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Operario",
										missing: gapsOpen && !draft.header.operario.trim(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.operario,
											onChange: (event) => patchHeader("operario", event.target.value),
											className: inputClass(gapsOpen && !draft.header.operario.trim())
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Cédula",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.cedula,
											onChange: (event) => patchHeader("cedula", event.target.value),
											inputMode: "numeric",
											className: inputClass(false)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Quien evalúa",
										missing: gapsOpen && !draft.header.evaluador.trim(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.evaluador,
											onChange: (event) => patchHeader("evaluador", event.target.value),
											className: inputClass(gapsOpen && !draft.header.evaluador.trim())
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Cargo",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.cargoEvaluador,
											onChange: (event) => patchHeader("cargoEvaluador", event.target.value),
											placeholder: "Supervisor, SST, capataz",
											className: inputClass(false)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
										label: "Labor",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.labor,
											onChange: (event) => patchHeader("labor", event.target.value),
											list: "labores-conocidas",
											placeholder: "Plateo, canales, desyerbe",
											className: inputClass(false)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
											id: "labores-conocidas",
											children: LABORES.map((labor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: labor }, labor))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Código del equipo",
										missing: gapsOpen && !draft.header.equipoCodigo.trim() && !draft.header.equipoDetalle.trim(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.equipoCodigo,
											onChange: (event) => patchHeader("equipoCodigo", event.target.value),
											placeholder: "Ej. GD-014",
											className: inputClass(gapsOpen && !draft.header.equipoCodigo.trim() && !draft.header.equipoDetalle.trim())
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Marca y modelo",
										className: "sm:col-span-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.header.equipoDetalle,
											onChange: (event) => patchHeader("equipoDetalle", event.target.value),
											placeholder: "Ej. Stihl FS 280",
											className: inputClass(false)
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGroup, {
									label: "Elemento de corte",
									value: draft.header.elemento,
									invalid: gapsOpen && !draft.header.elemento,
									options: ELEMENTOS.map((item) => ({
										value: item,
										label: item
									})),
									onChange: (value) => patchHeader("elemento", value)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGroup, {
									label: "Terreno",
									value: draft.header.terreno,
									invalid: gapsOpen && !draft.header.terreno,
									options: TERRENOS.map((item) => ({
										value: item.value,
										label: item.label
									})),
									onChange: (value) => patchHeader("terreno", value)
								})]
							}),
							draft.header.terreno === "plano" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "En terreno plano, el ítem de corte en pendiente queda como no aplica."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "mt-6 bg-paper p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl uppercase tracking-wide",
										children: "Escala"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
										className: "mt-3 grid gap-3 sm:grid-cols-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "font-display text-2xl leading-none",
												children: "2 · Cumple"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm",
												children: "Se observa bien y de forma consistente durante la labor."
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "font-display text-2xl leading-none",
												children: "1 · Parcial"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm",
												children: "Hay una falla puntual, corregible en el sitio."
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "font-display text-2xl leading-none",
												children: "0 · No cumple"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm",
												children: "No se observa, o la desviación es clara."
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm",
										children: "Aprobado desde 85. Entre 70 y 84,9 queda aprobado con plan de mejora. Por debajo de 70, o con un ítem crítico en no cumple, no se aprueba y no se autoriza seguir la labor. N/A solo aplica al ítem de pendiente."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print sticky top-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 border-y border-line bg-sheet px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-3xl leading-none",
									children: [shownPercent(report) ?? "—", shownPercent(report) ? "%" : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: report.verdict ? verdictLabel(report.verdict) : `${report.answered} de ${report.applicable} ítems`
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: persist,
									className: "min-h-11 bg-field-deep px-4 text-sm font-medium text-sheet",
									children: folio ? "Actualizar" : "Guardar"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 space-y-8",
								children: CRITERIA.map((criterion) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									"aria-labelledby": `titulo-${criterion.id}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sticky top-20 z-10 -mx-4 border-b border-line bg-sheet px-4 py-3 print:static sm:-mx-6 sm:px-6 lg:top-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												id: `titulo-${criterion.id}`,
												className: "font-display text-2xl uppercase leading-none tracking-wide sm:text-3xl",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mr-2 text-field-deep",
													children: criterion.code
												}), criterion.title]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "shrink-0 font-display text-xl text-field-deep",
												children: criterion.weightLabel
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: criterion.lead
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: criterion.items.map((item, index) => {
										const effective = effectiveMark(item, draft.marks[item.id], draft.header.terreno);
										const missing = gapsOpen && effective === void 0;
										const note = draft.notes[item.id] ?? "";
										const showNote = openNote === item.id || note.trim().length > 0;
										const choices = item.naOk ? [...SCORE_MARKS, "na"] : SCORE_MARKS;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-missing": missing ? "true" : void 0,
											className: cx("avoid-break border-b border-line py-3", missing && "bg-paper"),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: cx(item.critical && effective === 0 && "border-l-4 border-l-rust pl-3"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 sm:pr-4",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-sm sm:text-base",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "mr-2 font-display text-field-deep",
																	children: [
																		criterion.code,
																		".",
																		index + 1
																	]
																}), item.text]
															}), item.critical && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "mt-1 font-display text-sm uppercase tracking-wide text-rust",
																children: "Crítico"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															role: "group",
															"aria-label": `Calificación ${criterion.code}.${index + 1}`,
															className: cx("no-print grid gap-1", item.naOk ? "grid-cols-4 sm:w-72 sm:shrink-0" : "grid-cols-3 sm:w-56 sm:shrink-0"),
															children: choices.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																"aria-pressed": effective === mark,
																onClick: () => toggleMark(item, mark),
																className: cx("flex min-h-11 flex-col items-center justify-center rounded-md border px-1", markTone(mark, effective === mark)),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-display text-lg leading-none",
																	children: mark === "na" ? "N/A" : mark
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs leading-tight",
																	children: mark === "na" ? "No aplica" : MARK_LABEL[mark]
																})]
															}, String(mark)))
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "only-print",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-2 flex flex-wrap gap-3",
															children: choices.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-sm",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("inline-block h-3 w-3 border border-ink", effective === mark && "bg-ink") }), mark === "na" ? "N/A" : `${mark} ${MARK_LABEL[mark]}`]
															}, String(mark)))
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setOpenNote(openNote === item.id ? null : item.id),
														className: "no-print mt-1 min-h-11 text-sm text-field-deep",
														children: showNote ? "Nota de campo" : "Añadir nota"
													}),
													showNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														value: note,
														onChange: (event) => setNote(item.id, event.target.value),
														rows: 2,
														placeholder: "Lo que vio, en una frase",
														className: "no-print mt-1 w-full rounded-md border border-line bg-sheet px-3 py-2 text-sm"
													}),
													note.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "only-print mt-1 text-sm",
														children: ["Nota: ", note]
													})
												]
											})
										}, item.id);
									}) })]
								}, criterion.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								id: "cierre",
								className: "scroll-mt-20 mt-8 border-t border-line pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl uppercase tracking-wide",
										children: "Cierre"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Observaciones",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: draft.observaciones,
												onChange: (event) => setDraft((current) => ({
													...current,
													observaciones: event.target.value
												})),
												rows: 4,
												placeholder: "Qué hizo bien y cuál fue la desviación principal",
												className: inputClass(false)
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Plan de mejora",
											missing: gapsOpen && gaps.some((gap) => gap.startsWith("Plan de mejora")),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: draft.plan,
												onChange: (event) => setDraft((current) => ({
													...current,
													plan: event.target.value
												})),
												rows: 3,
												placeholder: "Obligatorio si el resultado no es aprobado",
												className: inputClass(gapsOpen && gaps.some((gap) => gap.startsWith("Plan de mejora")))
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										"data-missing": gapsOpen && !draft.retro ? "true" : void 0,
										className: cx("mt-4 flex min-h-11 items-start gap-3 border p-3", gapsOpen && !draft.retro ? "border-rust bg-paper" : "border-line"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: draft.retro,
											onChange: (event) => setDraft((current) => ({
												...current,
												retro: event.target.checked
											})),
											className: "mt-1 size-5 accent-field-deep"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-medium",
											children: "Retroalimentación hecha en el sitio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm text-muted",
											children: "El operario ya conoce el resultado y lo que debe corregir."
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultTable, { report }),
									gapsOpen && gaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "no-print mt-4 border border-rust p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-xl text-rust",
											children: "Falta esto para guardar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 list-disc pl-5 text-sm",
											children: gaps.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: gap }, gap))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "no-print mt-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: persist,
											className: "min-h-11 bg-field-deep px-4 text-sm font-medium text-sheet",
											children: folio ? "Actualizar evaluación" : "Guardar evaluación"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 grid gap-8 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Signature, {
											caption: "Firma del operario",
											name: draft.header.operario,
											detail: draft.header.cedula
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Signature, {
											caption: "Firma de quien evalúa",
											name: draft.header.evaluador,
											detail: draft.header.cargoEvaluador
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-8 text-sm text-muted",
										children: "Villazon SAS · Formato ETO-GDA-01 · Evaluación técnica operativa de guadañadora"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "no-print text-sm text-muted",
										children: "Lo guardado queda en este navegador. Imprima si necesita dejar el registro en la finca."
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "no-print sticky top-4 mt-4 hidden w-72 shrink-0 lg:mt-0 lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePanel, {
						report,
						folio,
						gaps,
						gapsOpen,
						onSave: persist
					})
				})]
			}),
			confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print fixed inset-0 z-30 flex items-end justify-center bg-ink/40 p-4 sm:items-center",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "confirm-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-sheet p-5 shadow-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "confirm-title",
							className: "font-display text-3xl leading-none",
							children: confirm.kind === "delete" ? "¿Quitar esta evaluación?" : confirm.kind === "example" ? "¿Cargar el ejemplo?" : "¿Empezar una evaluación nueva?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: confirm.kind === "delete" ? "Se borra solo del archivo de este navegador. No se puede deshacer." : confirm.kind === "example" ? "Se reemplaza el formulario por una evaluación de plateo ya diligenciada, para ver cómo cierra el puntaje." : "Se limpia el formulario. Si todavía no la guardó, esta copia se pierde. Lo que ya esté en el archivo sigue ahí."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (confirm.kind === "delete") doDelete(confirm.id);
									else if (confirm.kind === "example") doExample();
									else doNew();
								},
								className: cx("min-h-11 px-4 text-sm font-medium text-sheet", confirm.kind === "delete" ? "bg-rust" : "bg-field-deep"),
								children: confirm.kind === "delete" ? "Quitar" : confirm.kind === "example" ? "Cargar ejemplo" : "Sí, nueva"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirm(null),
								className: "min-h-11 border border-line px-4 text-sm",
								children: "Cancelar"
							})]
						})
					]
				})
			})
		]
	});
}
function inputClass(invalid) {
	return cx("w-full min-h-11 rounded-md border bg-sheet px-3 py-2 text-base text-ink placeholder:text-muted", invalid ? "border-rust" : "border-line");
}
function Field({ label, children, className, missing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: cx("block", className),
		"data-missing": missing ? "true" : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1 block font-display text-sm uppercase tracking-wide text-field-deep",
			children: label
		}), children]
	});
}
function ChoiceGroup({ label, value, options, onChange, invalid }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		"data-missing": invalid ? "true" : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "mb-2 font-display text-sm uppercase tracking-wide text-field-deep",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cx("flex flex-wrap gap-2", invalid && "rounded-md ring-2 ring-rust"),
			children: options.map((option) => {
				const on = value === option.value;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => onChange(option.value),
					className: cx("min-h-11 rounded-md border px-3 text-sm", on ? "border-field-deep bg-field-deep text-sheet" : "border-line bg-sheet text-ink"),
					children: option.label
				}, option.value);
			})
		})]
	});
}
function ResultTable({ report }) {
	const percent = shownPercent(report);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 border border-line",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3 bg-paper px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm uppercase tracking-wide text-muted",
					children: report.officialPercent !== null ? "Puntaje oficial" : "Avance"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-5xl leading-none",
					children: [percent ?? "—", percent ? "%" : ""]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cx("px-3 py-2 font-display text-2xl uppercase leading-none", verdictTone(report.verdict)),
					children: report.verdict ? verdictLabel(report.verdict) : "En curso"
				})]
			}),
			report.verdict && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 py-3 text-sm",
				children: verdictDetail(report.verdict)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
				className: "w-full text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: report.categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							scope: "row",
							className: "px-4 py-2 text-left font-medium",
							children: category.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-2 py-2 text-right text-muted",
							children: category.weightLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-2 text-right font-display text-xl",
							children: category.complete && category.percent !== null ? `${formatPct(category.percent)}%` : `${category.answered}/${category.applicable}`
						})
					]
				}, category.id)) })
			}),
			report.criticalFails.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-rust px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 font-display text-lg text-rust",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						className: "size-4",
						"aria-hidden": true
					}), "Ítem crítico en no cumple"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 list-disc pl-5 text-sm",
					children: report.criticalFails.map((fail) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						fail.criterion,
						": ",
						fail.text
					] }, fail.id))
				})]
			})
		]
	});
}
function ScorePanel({ report, folio, gaps, gapsOpen, onSave }) {
	const percent = shownPercent(report);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-line bg-sheet p-4 shadow-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm uppercase tracking-widest text-field-deep",
				children: folio ?? "Borrador"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-sm uppercase tracking-wide text-muted",
				children: report.officialPercent !== null ? "Puntaje oficial" : "Avance"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-6xl leading-none",
				children: [percent ?? "—", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-3xl",
					children: percent ? "%" : ""
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cx("mt-3 px-3 py-2 text-center font-display text-2xl uppercase", verdictTone(report.verdict)),
				children: report.verdict ? verdictLabel(report.verdict) : "En curso"
			}),
			report.verdict && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm",
				children: verdictDetail(report.verdict)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					report.answered,
					" de ",
					report.applicable,
					" ítems calificados"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: report.categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: category.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl leading-none",
						children: category.complete && category.percent !== null ? formatPct(category.percent) : `${category.answered}/${category.applicable}`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 h-1 overflow-hidden bg-line",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-field",
						style: { width: `${category.percent ?? 0}%` }
					})
				})] }, category.id))
			}),
			report.criticalFails.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-start gap-2 text-sm text-rust",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "mt-0.5 size-4 shrink-0",
					"aria-hidden": true
				}), "Hay ítem crítico en no cumple. Al cerrar, el resultado será no aprobado."]
			}),
			gapsOpen && gaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 list-disc pl-4 text-sm text-rust",
				children: gaps.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: gap }, gap))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onSave,
				className: "mt-4 min-h-11 w-full bg-gold text-sm font-medium text-ink",
				children: folio ? "Actualizar" : "Guardar"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "85 aprueba. De 70 a 84,9 aprueba con plan. Un crítico en cero no aprueba."
			})
		]
	});
}
function Signature({ caption, name, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "avoid-break",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-14 border-b border-ink" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: caption
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: name || "\xA0"
			}),
			detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: detail
			})
		]
	});
}
function Archive({ records, total, query, onQuery, onOpen, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-lg border border-line bg-sheet shadow-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "rounded-t-lg bg-field-deep px-4 py-5 text-sheet sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-widest text-gold",
						children: "VILLAZON SAS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-none",
						children: "Archivo de evaluaciones"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-paper",
						children: total === 0 ? "Todavía no hay registros en este navegador." : `${total} ${total === 1 ? "evaluación guardada" : "evaluaciones guardadas"} en este navegador.`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 bg-gold" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => onQuery(event.target.value),
					placeholder: "Buscar por operario, finca o folio",
					className: inputClass(false)
				}), records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-sm text-muted",
					children: total === 0 ? "Cuando guarde una evaluación va a aparecer aquí, con el folio, el puntaje y el concepto." : "Ninguna evaluación coincide con esa búsqueda."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-line",
					children: records.map((record) => {
						const score = scoreDraft(record.draft);
						const percent = score.officialPercent !== null ? `${formatPct(score.officialPercent)}%` : "Incompleta";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-stretch gap-2 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpen(record),
								className: "min-h-11 min-w-0 flex-1 text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-baseline justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-xl",
											children: folioOf(record)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-2xl",
											children: percent
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block font-medium",
										children: record.draft.header.operario || "Sin operario"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-muted",
										children: [record.draft.header.finca, record.draft.header.lote].filter(Boolean).join(" · ") || "Sin finca"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 flex flex-wrap items-center gap-2 text-sm text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											formatDate(record.draft.header.fecha),
											" · ",
											formatTime(record.savedAt)
										] }), score.verdict && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cx("px-2 py-0.5 font-display uppercase", verdictTone(score.verdict)),
											children: verdictLabel(score.verdict)
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onDelete(record.id),
								className: "min-h-11 self-center px-2 text-sm text-rust",
								children: "Quitar"
							})]
						}, record.id);
					})
				})]
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EtoApp, {});
}
//#endregion
export { Home as component };
