/**
 * Smoothly scrolls to a section by its element ID.
 * @param {string} id - The DOM element ID to scroll to (without the #)
 * @param {number} offset - Optional pixel offset from the top (e.g. for sticky nav)
 */
export function scrollToSection(id, offset = 0) {
  const el = document.getElementById(id)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}
