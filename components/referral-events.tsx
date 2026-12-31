"use client"

import { useEffect } from "react"
import { referral } from "@/lib/referral"

export function ReferralEvents() {
  useEffect(() => {
    const emit = (event: string) => {
      window.dataLayer ||= []
      window.dataLayer.push({ event, referral, page_path: location.pathname })
    }
    emit("strata_entry")
    function contact(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const a = event.target.closest("a")
      if (!a) return
      if (a.protocol === "tel:") emit("strata_phone_click")
      if (["wa.me", "api.whatsapp.com"].includes(a.hostname)) emit("strata_whatsapp_click")
    }
    document.addEventListener("click", contact)
    return () => document.removeEventListener("click", contact)
  }, [])
  return null
}
