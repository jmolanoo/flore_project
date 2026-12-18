import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { extractApiError } from "../api/client";
import {
  getWhatsAppTemplateRequest,
  updateWhatsAppTemplateRequest,
} from "../api/settings.api";
import { DEFAULT_WHATSAPP_TEMPLATE } from "../utils/whatsapp";

const SettingsContext = createContext(null);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used within a SettingsProvider");
  return context;
};

export function SettingsProvider({ children }) {
  const [whatsappTemplate, setWhatsappTemplate] = useState(DEFAULT_WHATSAPP_TEMPLATE);
  const [defaultTemplate, setDefaultTemplate] = useState(DEFAULT_WHATSAPP_TEMPLATE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getWhatsAppTemplateRequest();
      setWhatsappTemplate(res.data?.template || DEFAULT_WHATSAPP_TEMPLATE);
      setDefaultTemplate(res.data?.defaultTemplate || DEFAULT_WHATSAPP_TEMPLATE);
    } catch {
      setWhatsappTemplate(DEFAULT_WHATSAPP_TEMPLATE);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveWhatsAppTemplate = useCallback(async (template) => {
    try {
      setSaving(true);
      const res = await updateWhatsAppTemplateRequest(template);
      setWhatsappTemplate(res.data?.template || template);
      return { success: true, template: res.data?.template || template };
    } catch (error) {
      return {
        success: false,
        error: extractApiError(error, "No se pudo guardar la plantilla"),
      };
    } finally {
      setSaving(false);
    }
  }, []);

  const resetWhatsAppTemplate = useCallback(async () => {
    return saveWhatsAppTemplate(defaultTemplate);
  }, [defaultTemplate, saveWhatsAppTemplate]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const value = useMemo(
    () => ({
      whatsappTemplate,
      defaultTemplate,
      loading,
      saving,
      loadSettings,
      saveWhatsAppTemplate,
      resetWhatsAppTemplate,
    }),
    [
      whatsappTemplate,
      defaultTemplate,
      loading,
      saving,
      loadSettings,
      saveWhatsAppTemplate,
      resetWhatsAppTemplate,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
