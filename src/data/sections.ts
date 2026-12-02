/**
 * Page order lives here. Reorder this list to reorder the page, the nav,
 * the command menu and the section numbers ("02 :: Client work") together.
 * `nav: true` puts the section in the top bar.
 */
const order = [
  { id: "about", label: "About", nav: true },
  { id: "beyond", label: "Beyond code", nav: false },
  { id: "work", label: "Selected work", nav: true },
  { id: "clients", label: "Client work", nav: false },
  { id: "experience", label: "Experience", nav: true },
  { id: "skills", label: "Skills", nav: false },
  { id: "contact", label: "Contact", nav: true },
] as const;

export type SectionId = (typeof order)[number]["id"];

export const sections = order.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, "0") }));

export const section = (id: SectionId) => sections.find((s) => s.id === id)!;
