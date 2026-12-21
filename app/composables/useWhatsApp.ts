import { whatsappTemplates, type WhatsAppTemplateKey } from '~/data/whatsapp'

/** The only caller of buildWhatsAppUrl. Returns null when no number is configured. */
export function useWhatsApp() {
  const config = useRuntimeConfig()
  const site = useSiteConfig()

  function link(key: WhatsAppTemplateKey, vars: Record<string, string | number> = {}): string | null {
    const message = fillTemplate(whatsappTemplates[key], { nama_toko: site.name ?? '', ...vars })
    // Nuxt coerces an all-digit env value to a number, so stringify before use.
    return buildWhatsAppUrl(String(config.public.whatsappNumber ?? ''), message)
  }

  return { link }
}
