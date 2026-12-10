// One place for the facts the four pages must share. The pages are static HTML.
// test/pages.test.mjs fails when a page drifts from this file.

export const ORIGIN = "https://legacy1892.coffee";
export const ADDRESS = "San Diego, CA | New York, NY";
export const SHARE_IMAGE = "img/redbean.jpg";

export const PAGES = ["index.html", "coffee_mic.html", "privacy.html", "terms.html"];

export const FOOTER_LINKS = [
  ["index.html", "Home"],
  ["coffee_mic.html", "Health"],
  ["privacy.html", "Privacy"],
  ["terms.html", "Terms of Use"],
];

// Longest side 1600. Bytes are the encoded files this change ships.
export const PHOTOS = {
  "img/legacy1.webp": { width: 1600, height: 1014, maxBytes: 450000 },
  "img/legacy1.jpg": { width: 1600, height: 1014, maxBytes: 500000 },
  "img/legacy2.webp": { width: 1600, height: 566, maxBytes: 180000 },
  "img/legacy2.jpg": { width: 1600, height: 566, maxBytes: 220000 },
  "img/TradeStCafe.webp": { width: 1600, height: 900, maxBytes: 160000 },
  "img/TradeStCafe.jpg": { width: 1600, height: 900, maxBytes: 230000 },
};
