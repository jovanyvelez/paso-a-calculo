const paths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  route: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7"/>',
  book: '<path d="M12 5v16M3 4c4-1 6 0 9 1 3-1 5-2 9-1v15c-4-1-6 0-9 1-3-1-5-2-9-1Z"/>',
  pencil: '<path d="m15 4 5 5M4 20l4-1L21 6l-4-4L4 15Z"/>',
  chart: '<path d="M4 3v17h17M8 15l4-5 4 2 5-7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 11h18M8 15h2M14 15h2"/>',
  spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  leaf: '<path d="M20 3c1 10-3 16-9 16S3 11 6 8c4-4 9-2 14-5ZM5 21 16 10"/>',
  settings: '<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/><circle cx="12" cy="12" r="5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  stairs: '<path d="M3 20h6v-6h6V8h6V3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5 8.5 8.5 0 1 0 20.5 14.1Z"/>',
};
export const icon = (name, size = 19) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;

export const heroArt = `<svg class="hero-art" viewBox="0 0 250 270" fill="none" aria-hidden="true">
  <ellipse cx="148" cy="140" rx="103" ry="101" stroke="#80a78a" stroke-opacity=".35"/>
  <ellipse cx="148" cy="140" rx="76" ry="75" stroke="#80a78a" stroke-opacity=".25"/>
  <path d="M82 240v-53h48v-51h48V84h49v156" fill="#dce8b6"/>
  <path d="M82 187h48v53H82z" fill="#90aa83"/><path d="M130 136h48v104h-48z" fill="#b6ca96"/>
  <path d="m96 149 49-43 49-55" stroke="#edac91" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="m180 53 15-5-1 16" stroke="#edac91" stroke-width="2"/>
  <rect x="54" y="79" width="50" height="50" rx="14" fill="#315d4b" transform="rotate(-13 54 79)"/>
  <text x="67" y="110" fill="#e1edbe" font-size="25" transform="rotate(-13 67 110)">ƒ(x)</text>
  <circle cx="201" cy="24" r="17" fill="#eaa48b"/><path d="m194 24 5 5 9-10" stroke="#234d40" stroke-width="2"/>
  <text x="28" y="194" font-size="28" fill="#d4e4b3" opacity=".6">+</text>
  <text x="172" y="118" font-size="16" fill="#aec595">x²</text>
  <path d="M38 43v12m-6-6h12M221 169v10m-5-5h10" stroke="#b2ca9c" stroke-width="1.5"/>
  <circle cx="62" cy="223" r="3" fill="#edac91"/><circle cx="133" cy="38" r="3" fill="#b6ca96"/>
</svg>`;
