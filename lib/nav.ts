export const NAV = [
  { href: "/arsiv/", label: "Arşiv" },
  { href: "/blog/", label: "Blog" },
  { href: "/yazilar/", label: "Yazılar" },
  { href: "/videolar/", label: "Video & Ses" },
  { href: "/kitaplar/", label: "Kitaplar" },
  { href: "/kenar-notlari/", label: "Kenar Notları" },
  { href: "/biyografi/", label: "Biyografi" },
];

export const NOTES_HREF = "/kenar-notlari/";
export const navItems = (showNotes: boolean) => (showNotes ? NAV : NAV.filter((n) => n.href !== NOTES_HREF));

export function openSearch(q?: string) {
  window.dispatchEvent(new CustomEvent("hb:open-search", { detail: q }));
}
