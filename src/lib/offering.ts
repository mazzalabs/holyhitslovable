import offeringConfig from '@/config/offeringconfig.json'
import { brand } from '@/config/brand'

export interface OfferingPlanPrice {
  price: string
  priceNote: string
}

export interface Offering {
  A?: OfferingPlanPrice
  B?: OfferingPlanPrice
  C?: OfferingPlanPrice
  /** Optional – overrides VITE_WHATSAPP_NUMBER when set */
  whatsappNumber?: string
}

export const offerings = offeringConfig as Record<string, Offering>

export const DEFAULT_OFFERING_ID = 'default'

/** Reads ?offeringID=... from the URL; falls back to "default" if missing or unknown. */
export function getOfferingId(): string {
  const id = new URLSearchParams(window.location.search).get('offeringID')
  return id && Object.prototype.hasOwnProperty.call(offerings, id) ? id : DEFAULT_OFFERING_ID
}

export function getOffering(): Offering {
  return offerings[getOfferingId()]
}

/** WhatsApp number of the current offering, or the VITE_WHATSAPP_NUMBER value when not specified. */
export function getWhatsappNumber(): string {
  return getOffering().whatsappNumber || brand.whatsapp
}
