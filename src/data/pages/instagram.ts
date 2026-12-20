// Shoppable Instagram feed. The live page embeds a third-party (Foursixty) widget; the captions, dates and
// tagged products below are the ones it displayed. Posts whose product is not in the mirrored catalogue are
// re-tagged with a close catalogue product (caption rewritten to match) so every tile links somewhere real.

export type InstagramPost = {
  caption: string;
  date: string;
  /** Catalogue slugs tagged on the post; the first one links the tile. */
  products: string[];
  /** Lifestyle shot of the first product used as the tile (defaults to its card hover image). */
  image?: string;
};

export const instagramPosts: InstagramPost[] = [
  { caption: "NINA in Cocoa 🍫, Olive 🫒 and Aubergine 🍆 Velvet", date: "08 OCTOBER 2026", products: ["nina-cocoa-heel", "nina-olive-heel", "nina-aubergine-heel"] },
  { caption: "Introducing FILOMENA - our pony hair heels in cocoa 🤎", date: "28 SEPTEMBER 2026", products: ["filomena-i-cocoa-heel"], image: "/senso-demo/img/2026/03/@senso-FILOMENA-COCOA-1-600x900.webp" },
  { caption: "@pepamack wearing our VRUSHALI heels in Cinnamon", date: "21 SEPTEMBER 2026", products: ["vrushali-cinnamon-patent-heel"] },
  { caption: "Our softest new arrivals 🤍 meet CARSON II in Ice, Latte and Ebony", date: "11 SEPTEMBER 2026", products: ["carson-ii-ice-ballet-flat"] },
  { caption: "Introducing NINA - available in Aubergine 🍆, Olive 🫒 (pictured), and Cocoa 🍫 Velvet", date: "08 SEPTEMBER 2026", products: ["nina-olive-heel"], image: "/senso-demo/img/2026/04/600x800-1-300x400.webp" },
  { caption: "HUNTER 🍅 Just landed online in Poppy, Snow and Ebony", date: "02 SEPTEMBER 2026", products: ["hunter-i-poppy-sandal"], image: "/senso-demo/img/2026/03/HUNTER-POPPY-600x800-1-300x400.webp" },
  { caption: "Just dropped | our new TAMARA heels in Nutmeg 🤎", date: "01 SEPTEMBER 2026", products: ["tamara-nutmeg-heel"] },
  { caption: "ACE 🤍 Sneakers reimagined in pony hair", date: "21 AUGUST 2026", products: ["ace-ii-snow-sneaker"], image: "/senso-demo/img/2026/04/ACE-SNOW-600x800-2-300x400.webp" },
  { caption: "@hollyleeboorman wearing our CARSON ballets in butter 🧈", date: "14 AUGUST 2026", products: ["carson-butter-balletflat"], image: "/senso-demo/img/2025/11/CARSON-BUTTER-600x800-4-300x400.webp" },
  { caption: "KENNY in Khaki 💚", date: "11 AUGUST 2026", products: ["kenny-khaki-rubber-thongs"], image: "/senso-demo/img/2025/09/KENNY-KHAKI-600x800-1-300x400.webp" },
  { caption: "@alexandra__sage wearing our HULA sandals in Ice", date: "04 AUGUST 2026", products: ["hula-2"], image: "/senso-demo/img/2024/11/HULA-ICE-600X800-13-300x400.webp" },
  { caption: "Meet our new BABETTE sandal in Cinnamon 🤎", date: "29 JULY 2026", products: ["babette-cinnamon-sandal"], image: "/senso-demo/img/2026/03/@senso-BABETTE-CINNAMON-600x800-1-300x400.webp" },
  { caption: "Meet our new pony hair ACE sneakers 👟", date: "24 JULY 2026", products: ["ace-ii-poppy", "ace-ii-snow-sneaker"], image: "/senso-demo/img/2026/04/ACE-POPPY-600x800-6-300x400.webp" },
  { caption: "Our CARINA netted ballet flat 🖤 Just restocked in Ebony, Chocolate and Cherry", date: "22 JULY 2026", products: ["carina-ebony-netted-ballet-flat"], image: "/senso-demo/img/2025/05/CARINA-EBONY-600x800-3-300x400.webp" },
  { caption: "CHESKA 🖤 Our best-selling ballet flat, just restocked in all colours", date: "15 JULY 2026", products: ["cheska-silver-crochet-ballet-flat"], image: "/senso-demo/img/2025/11/CHESKA-SILVER-600x800-2-300x400.webp" },
  { caption: "VRUSHALI 🤎 Our newest silhouette", date: "10 JULY 2026", products: ["vrushali-cocoa-patent-heel"], image: "/senso-demo/img/2026/02/VRUSHALI-COCOA-600x800-1-300x400.webp" },
  { caption: "ELIANA 🤎 The leather sandal of the season", date: "06 JULY 2026", products: ["eliana-leather-sandals-2"] },
  { caption: "BABETTE in Ice 🤍", date: "03 JULY 2026", products: ["babette-ice-sandal"], image: "/senso-demo/img/2026/03/@senso-BABETTE-ICE-600X800-1-300x400.webp" },
  { caption: "Up close with our DOROTHY mini bags 🤎", date: "01 JULY 2026", products: ["dorothy-i-leather-pouch-2", "dorothy-i-leather-pouch"], image: "/senso-demo/img/2026/04/DOROTHY-I-CHOCOLATE-600x800-4-300x400.webp" },
  { caption: "@saramessy wearing our CLARISSA ballets in Merlot 🍷✨", date: "29 JUNE 2026", products: ["clarissa"] },
  { caption: "XILA 🖤 The perfect evening heel", date: "26 JUNE 2026", products: ["xila-ii-ebony-heel"] },
  { caption: "TAMARA in Amber 🤎", date: "23 JUNE 2026", products: ["tamara-amber-heel"], image: "/senso-demo/img/2026/02/TAMARA-AMBER-600x800-1-300x400.webp" },
  { caption: "YOTO 🤎 Our best-selling wedge heel, restocked in Ebony & Chocolate", date: "22 JUNE 2026", products: ["yoto-ii-chocolate-wedge-sandal"] },
  { caption: "HARRIET 🤎 A classic pointed-toe suede pump", date: "19 JUNE 2026", products: ["harriet-iii-cinnamon-heel"], image: "/senso-demo/img/2026/03/HARRIET-III-CINNAMON-600x800-2-300x400.webp" },
];
