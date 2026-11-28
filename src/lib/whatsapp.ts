export function getWhatsAppUrl(
  phone: string = "+918797124734",
  message: string = "Hello Asad ji, I need help with accounting or tax work."
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
