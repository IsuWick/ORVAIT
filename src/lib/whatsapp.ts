/** OrvaIT WhatsApp: +94 71 451 6562 */
export const WA_NUMBER = "94714516562";
export const WA_DISPLAY = "+94 71 451 6562";

/** wa.me link that opens WhatsApp with the message typed in, ready to send. */
export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
