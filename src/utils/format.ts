export const toTel = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${iso}T12:00:00`),
  )

export const shortDay = (iso: string) => new Date(`${iso}T12:00:00`).getDate()

export const shortMonth = (iso: string) =>
  new Intl.DateTimeFormat('es-DO', { month: 'short' })
    .format(new Date(`${iso}T12:00:00`))
    .replace('.', '')
