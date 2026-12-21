// Icons and hand-drawn stickers (inline SVG, no external files).
window.ART = (() => {
  const line = (d) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const solid = (d, box = 32) => `<svg viewBox="0 0 ${box} ${box}" fill="currentColor" aria-hidden="true">${d}</svg>`;

  const icons = {
    spark: solid('<path d="M16 1c1.2 9.4 5.6 13.8 15 15-9.4 1.2-13.8 5.6-15 15-1.2-9.4-5.6-13.8-15-15 9.4-1.2 13.8-5.6 15-15z"/>'),
    bolt: solid('<path d="M18.6 2 6 18.4h8L12.4 30 26 13h-8.4z"/>'),
    search: line('<circle cx="13" cy="13" r="9"/><path d="m20 20 9 9"/>'),
    bulb: line('<path d="M11 22c0-3-4-5-4-10a9 9 0 0 1 18 0c0 5-4 7-4 10zM12 26h8M14 29.500h4"/>'),
    pen: line('<path d="m5 27 2-8L21 5l6 6-14 14zM18 8l6 6M7 19l6 6"/>'),
    check: line('<circle cx="16" cy="16" r="13"/><path d="m10 16.500 4.200 4.200L22 12"/>'),
    rocket: solid('<path fill-rule="evenodd" d="M29 3c-8-.6-13.600 2.400-17.600 8.300L6 12l-3.500 5.500 5.800.6 5.600 5.600.6 5.800L20 26l.7-5.400C26.600 16.600 29.600 11 29 3zm-8.300 5.700a2.700 2.700 0 1 1 0 5.400 2.700 2.700 0 0 1 0-5.400z"/><path d="M8.500 21.500C5.700 22 4.200 24.500 3.500 28.500c4-.7 6.500-2.200 7-5z"/>'),
    mail: line('<rect x="3" y="7" width="26" height="18" rx="3"/><path d="m4 9 12 9L28 9"/>'),
    phone: line('<path d="M9 4h4l2 7-3 2a16 16 0 0 0 7 7l2-3 7 2v4a4 4 0 0 1-4 4C13 27 5 19 5 8a4 4 0 0 1 4-4z"/>'),
    pin: solid('<path fill-rule="evenodd" d="M16 2a10.500 10.500 0 0 1 10.500 10.500C26.500 20 16 30 16 30S5.500 20 5.500 12.500A10.500 10.500 0 0 1 16 2zm0 6.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>'),
    globe: line('<circle cx="16" cy="16" r="13"/><path d="M3 16h26M16 3c8 8 8 18 0 26-8-8-8-18 0-26z"/>'),
    discord: solid('<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>', 24),
    award: line('<circle cx="16" cy="12" r="9"/><path d="m10.500 19.500-2.500 10 8-4 8 4-2.500-10M12.500 12l2.500 2.500 4.500-4.500"/>'),
    dot: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="#2fd58f" stroke-opacity=".45" stroke-width="1.700"/><circle cx="16" cy="16" r="6" fill="#35dc95"/></svg>',
    arrow: line('<path d="M3 16h26M20 7l9 9-9 9"/>'),
    close: line('<path d="M7 7l18 18M25 7 7 25"/>'),
    linkedin: solid('<circle cx="8" cy="7.500" r="3"/><path d="M5.500 12.500h5V27h-5zM13.500 12.500h4.800v2c1-1.600 2.700-2.400 4.700-2.400 3.900 0 5.500 2.400 5.500 6.400V27h-5v-7.600c0-2-.7-3.100-2.300-3.100-1.800 0-2.700 1.300-2.700 3.300V27h-5z"/>'),
    instagram: line('<rect x="4" y="4" width="24" height="24" rx="7"/><circle cx="16" cy="16" r="5.500"/><circle cx="22.800" cy="9.200" r=".8"/>'),
    facebook: solid('<path d="M18.500 30V18h4l.8-5h-4.800V9.800c0-1.500.6-2.500 2.700-2.500h2.300V2.900C22.900 2.700 21.700 2.500 20.400 2.500c-4 0-6.700 2.300-6.700 6.700V13H9.500v5h4.200v12z"/>'),
    youtube: solid('<path fill-rule="evenodd" d="M6 6h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4zm7 5v10l9-5z"/>'),
    behance: '<span class="glyph" aria-hidden="true">Bē</span>',
    star: solid('<path d="m16 2 4.300 9.300L30 12.600l-7.200 7L24.700 30 16 24.800 7.300 30l1.900-10.400-7.200-7 9.700-1.300z"/>'),
  };

  // Hand-drawn stickers in the style of Vi's postcards. Colours come from the class: ice, yellow.
  const doodles = {
    star: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 7 62 36 94 39 70 60 78 92 50 75 22 92 30 60 6 39 38 36z" stroke-linejoin="round" stroke-width="7"/></svg>',
    burst: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke-linecap="round" stroke-width="13"><path d="M18 78 8 34M46 62 52 14M70 76 94 42"/></g></svg>',
    heart: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 88C28 70 9 56 9 35 9 20 20 11 31 11c9 0 16 6 19 14 3-8 10-14 19-14 11 0 22 9 22 24 0 21-19 35-41 53z" stroke-linejoin="round" stroke-width="7"/></svg>',
    seal: `<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="#ffe98a" stroke="#06013f" stroke-width="7" stroke-linejoin="round" d="M${Array.from({ length: 28 }, (_, i) => { const r = i % 2 ? 78 : 93, t = (i * Math.PI) / 14; return `${(100 + r * Math.sin(t)).toFixed(1)} ${(100 - r * Math.cos(t)).toFixed(1)}`; }).join("L")}z"/></svg>`,
  };
  const swoosh = '<svg viewBox="0 0 170 60" fill="none" stroke="#ff1fb0" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 58C34 28 88 14 160 10c10 0 6 6-16 8"/></svg>';

  return { icons, doodles, swoosh };
})();
