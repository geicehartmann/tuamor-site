export function setPageMetadata(title: string, description: string) {
  document.title = title;
  const definitions: Array<[string, string]> = [
    ["name", "description"],
    ["property", "og:title"],
    ["property", "og:description"],
    ["name", "twitter:title"],
    ["name", "twitter:description"],
  ];
  const values = [description, title, description, title, description];

  definitions.forEach(([attribute, key], index) => {
    let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attribute, key);
      document.head.appendChild(meta);
    }
    meta.content = values[index];
  });
}
