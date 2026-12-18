import { useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import Header from "../../components/common/Header";
import SpawnAnimation from "../../components/common/SpawnAnimation";
import { useSettings } from "../../context/SettingsContext";
import {
  WHATSAPP_VARIABLES,
  buildOrderWhatsAppMessage,
  buildOrderWhatsAppUrl,
} from "../../utils/whatsapp";
import deliveryImg from "../../assets/img/delivery/delivery.webp";

const SAMPLE_ORDER = {
  orderNumber: "FLR-1001",
  customer: {
    name: "Camila Restrepo",
    address: "Calle 18 # 5-42, Neiva",
    phone: "3004567890",
    description: "Sin granola por favor",
  },
  items: [
    { dishId: "bowl_acai", title: "Bowl de Açaí", price: 22000, quantity: 2 },
    { dishId: "soda_lychee", title: "Soda de Lychee", price: 12000, quantity: 1 },
  ],
  total: 56000,
};

export default function WhatsAppSettingsPage() {
  const {
    whatsappTemplate,
    loading,
    saving,
    saveWhatsAppTemplate,
    resetWhatsAppTemplate,
  } = useSettings();

  const [draft, setDraft] = useState(whatsappTemplate);
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    setDraft(whatsappTemplate);
  }, [whatsappTemplate]);

  const insertVariable = (variableKey) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setDraft((prev) => `${prev}${prev.endsWith(" ") || prev === "" ? "" : " "}${variableKey}`);
      return;
    }

    const start = textarea.selectionStart ?? draft.length;
    const end = textarea.selectionEnd ?? draft.length;
    const nextValue = `${draft.slice(0, start)}${variableKey}${draft.slice(end)}`;
    setDraft(nextValue);
    setError("");

    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + variableKey.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  const previewText = useMemo(
    () => buildOrderWhatsAppMessage(SAMPLE_ORDER, draft),
    [draft]
  );

  const testUrl = useMemo(
    () => buildOrderWhatsAppUrl(SAMPLE_ORDER, draft),
    [draft]
  );

  const handleSave = async (event) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (trimmed.length < 10) {
      setError("El mensaje debe tener al menos 10 caracteres.");
      return;
    }
    if (trimmed.length > 1500) {
      setError("El mensaje no puede superar 1500 caracteres.");
      return;
    }

    const res = await saveWhatsAppTemplate(trimmed);
    if (res.success) {
      setError("");
      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: "Plantilla de WhatsApp guardada",
        showConfirmButton: false,
        timer: 2000,
      });
    } else {
      setError(res.error || "No se pudo guardar la plantilla.");
    }
  };

  const handleReset = async () => {
    const confirmation = await Swal.fire({
      icon: "question",
      title: "¿Restaurar plantilla predeterminada?",
      text: "Se reemplazará tu texto actual por el mensaje base de Floré Brunch.",
      showCancelButton: true,
      confirmButtonColor: "#9C7696",
      confirmButtonText: "Restaurar",
      cancelButtonText: "Cancelar",
    });

    if (!confirmation.isConfirmed) return;

    const res = await resetWhatsAppTemplate();
    if (res.success) {
      setDraft(res.template);
      setError("");
      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: "Plantilla restaurada",
        showConfirmButton: false,
        timer: 1800,
      });
    }
  };

  return (
    <>
      <div className="mt-5" />
      <Header
        imgSrc={deliveryImg}
        description="Personaliza el mensaje de confirmación por WhatsApp Web"
      />

      <SpawnAnimation>
        <section className="max-w-5xl mx-auto py-8 px-2 sm:px-4">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold text-[#9C7696]">
              Plantilla de WhatsApp
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Edita el mensaje para campañas, fechas especiales o eventos. Haz clic en cualquier
              etiqueta para insertar automáticamente los datos de cada pedido en la posición del cursor.
            </p>
          </div>

          {loading ? (
            <p className="text-center py-10 text-slate-500">Cargando plantilla...</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <form
                onSubmit={handleSave}
                className="rounded-3xl bg-[#FFF9F7] border border-[#EAD9D5] p-6 shadow-sm space-y-4"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#9C7696] mb-2">
                    Insertar datos del pedido
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {WHATSAPP_VARIABLES.map((variable) => (
                      <button
                        key={variable.key}
                        type="button"
                        onClick={() => insertVariable(variable.key)}
                        className="cursor-pointer rounded-full bg-white border border-[#9C7696]/30 px-3 py-1.5 text-xs font-medium text-[#9C7696] hover:bg-[#9C7696] hover:text-white transition shadow-2xs"
                        title={`Insertar ${variable.key}`}
                      >
                        + {variable.label}{" "}
                        <span className="opacity-75 font-mono">{variable.key}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-sm font-semibold text-slate-700">
                      Mensaje personalizado
                    </label>
                    <span className="text-xs text-slate-500">{draft.length} / 1500</span>
                  </div>
                  <textarea
                    ref={textareaRef}
                    rows={11}
                    value={draft}
                    onChange={(event) => {
                      setDraft(event.target.value);
                      if (error) setError("");
                    }}
                    className={`w-full rounded-2xl border bg-white p-4 text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#9C7696] ${
                      error ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    Tip: usa asteriscos para *negritas* al estilo de WhatsApp. Si un pedido no tiene
                    notas, <code>{"{{notas}}"}</code> se omitirá automáticamente.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EAD9D5]">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={saving}
                    className="cursor-pointer rounded-xl bg-white border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                  >
                    Restaurar predeterminado
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="cursor-pointer rounded-xl bg-[#9C7696] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#865d7f] disabled:opacity-60 transition shadow-sm"
                  >
                    {saving ? "Guardando..." : "Guardar plantilla"}
                  </button>
                </div>
              </form>

              <div className="rounded-3xl bg-white border border-[#EAD9D5] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#9C7696]">
                      Vista previa en vivo
                    </h3>
                    <p className="text-xs text-slate-500">
                      Simulación con un pedido de ejemplo ({SAMPLE_ORDER.orderNumber})
                    </p>
                  </div>
                  {testUrl && (
                    <a
                      href={testUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                    >
                      Probar en WhatsApp Web
                    </a>
                  )}
                </div>

                <div className="rounded-2xl bg-[#EFEAE2] p-4 border border-slate-200">
                  <div className="max-w-md rounded-2xl rounded-tl-none bg-[#D9FDD3] px-4 py-3 text-sm text-slate-800 shadow-xs whitespace-pre-wrap leading-relaxed">
                    {previewText}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </SpawnAnimation>
    </>
  );
}
