export const toTel = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`

export const toWhatsApp = (phone: string, message?: string) => {
  const digits = phone.replace(/\D/g, '')
  const normalized = digits.length === 10 ? `1${digits}` : digits
  const base = `https://wa.me/${normalized}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${iso}T12:00:00`),
  )

export const shortDay = (iso: string) => new Date(`${iso}T12:00:00`).getDate()

export const shortMonth = (iso: string) =>
  new Intl.DateTimeFormat('es-DO', { month: 'short' })
    .format(new Date(`${iso}T12:00:00`))
    .replace('.', '')