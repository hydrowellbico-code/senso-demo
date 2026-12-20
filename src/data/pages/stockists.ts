// Stockist directory captured from senso.com.au/stockists/.

export type Stockist = { name: string; href: string };
export type StockistGroup = { id: string; label: string; stockists: Stockist[] };
export type StockistRegion = { id: string; label: string; groups: StockistGroup[] };

export const stockistRegions: StockistRegion[] = [
  {
    "id": "asia",
    "label": "Asia",
    "groups": [
      {
        "id": "china",
        "label": "China",
        "stockists": [
          {
            "name": "Lane Crawford",
            "href": "https://media.lanecrawford.com/maintenance/hk.html?srsltid=AfmBOoozt6mw61vISwIzXvFynbS2OfgMXP0d_2nMyDiMhoG171ldUI6d"
          }
        ]
      },
      {
        "id": "indonesia",
        "label": "Indonesia",
        "stockists": [
          {
            "name": "Jade",
            "href": "https://jade-jakarta.com/brand/senco.html"
          }
        ]
      },
      {
        "id": "japan",
        "label": "Japan",
        "stockists": [
          {
            "name": "Bond",
            "href": "https://bond.shop-pro.jp/?mode=srh&keyword=senso"
          },
          {
            "name": "Dot One",
            "href": "https://dot-one.jp/"
          },
          {
            "name": "Framework",
            "href": "https://baycrews.jp/item/list?q_skeywd=senso&q_mtype=1"
          },
          {
            "name": "Precure",
            "href": "https://precure-asiya.com/webstore/products/list?category_id=&name=senso"
          },
          {
            "name": "Remix Store",
            "href": "https://remixstore.official.ec/search?q=senso"
          },
          {
            "name": "Restir",
            "href": "https://en.restir.com/"
          },
          {
            "name": "Slobe",
            "href": "https://slobe.jp"
          },
          {
            "name": "The Spaace",
            "href": "https://www.thespaace.com/search?keyword=senso&store_classification=WOMEN"
          },
          {
            "name": "Tomorrowland",
            "href": ""
          }
        ]
      },
      {
        "id": "korea",
        "label": "Korea",
        "stockists": [
          {
            "name": "The Handsome",
            "href": "https://www.thehandsome.com/ko/DP/editShopSub/S5/10000001"
          },
          {
            "name": "The Spaace",
            "href": "https://www.thespaace.com/search?keyword=senso&store_classification=WOMEN"
          }
        ]
      },
      {
        "id": "singapore",
        "label": "Singapore",
        "stockists": [
          {
            "name": "The Spaace",
            "href": "https://www.thespaace.com/search?keyword=senso&store_classification=WOMEN"
          },
          {
            "name": "The Wyld Shop",
            "href": "https://thewyldshop.com/collections/senso-shoes"
          }
        ]
      },
      {
        "id": "taiwan",
        "label": "Taiwan",
        "stockists": [
          {
            "name": "Artifacts",
            "href": "https://www.artifactsstore.com"
          }
        ]
      },
      {
        "id": "thailand",
        "label": "Thailand",
        "stockists": [
          {
            "name": "Another Story",
            "href": "https://anotherstorybangkok.com"
          }
        ]
      }
    ]
  },
  {
    "id": "australia",
    "label": "Australia",
    "groups": [
      {
        "id": "nsw",
        "label": "NSW",
        "stockists": [
          {
            "name": "Amara Home",
            "href": "https://www.amarahome.com.au/collections/senso"
          },
          {
            "name": "Burke Boutique",
            "href": "https://www.burkeboutique.com.au/collections/senso"
          },
          {
            "name": "By The Sea Shore Bermagui",
            "href": "https://www.bytheseashorebermagui.com"
          },
          {
            "name": "Cupid & Beau",
            "href": "https://cupidandbeau.com.au/"
          },
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "Frolic",
            "href": "https://frolicgirls.com.au/collections/senso"
          },
          {
            "name": "Girls With Gems",
            "href": "https://www.girlswithgems.com/collections/senso"
          },
          {
            "name": "Hansen & Gretel",
            "href": "https://hansenandgretel.com/search?q=senso"
          },
          {
            "name": "La Mode",
            "href": "https://www.lamodebathurst.com/"
          },
          {
            "name": "Marval Designs Narrabri",
            "href": "https://marvaldesigns.com.au/search?q=senso"
          },
          {
            "name": "Mayfield",
            "href": "https://www.mayfieldstore.com.au/"
          },
          {
            "name": "Mic Mac",
            "href": "https://micmac.com.au/"
          },
          {
            "name": "Plain Janes",
            "href": "https://plainjanesstore.com/collections/senso"
          },
          {
            "name": "Roze & Thorn",
            "href": "https://rozeandthorn.com"
          },
          {
            "name": "Saint Muse",
            "href": "https://saintmusestore.com/"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          },
          {
            "name": "Wilson & Hunter",
            "href": "https://wilsonandhunter.myshopify.com/search?q=senso"
          }
        ]
      },
      {
        "id": "nt",
        "label": "NT",
        "stockists": [
          {
            "name": "Skin",
            "href": "https://www.skinofficial.co/collections/senso"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          }
        ]
      },
      {
        "id": "qld",
        "label": "QLD",
        "stockists": [
          {
            "name": "Avanti",
            "href": "https://avantiplay.com.au/search?q=senso"
          },
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "Element By Talia Munro",
            "href": "https://www.elementbytalia.com/collections/shoes-1?page=1&rb_vendor=Senso"
          },
          {
            "name": "Sean Scott Boutique",
            "href": "https://seanscottboutique.com.au/collections/senso"
          },
          {
            "name": "Soda Fashion Haus",
            "href": "https://sodafashionhaus.com.au/search?q=senso+shoes"
          },
          {
            "name": "Solana",
            "href": "https://www.solanadesign.com.au/collections/senso"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          }
        ]
      },
      {
        "id": "sa",
        "label": "SA",
        "stockists": [
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "Ecru Boutique",
            "href": "https://ecruboutique.com.au/collections/senso"
          },
          {
            "name": "Monroe",
            "href": "https://www.shopmonroe.com.au/collections/senso"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          }
        ]
      },
      {
        "id": "vic",
        "label": "VIC",
        "stockists": [
          {
            "name": "Bungalow Trading Co",
            "href": "https://bungalowtradingco.com.au/?srsltid=AfmBOoqkQeA6LV3ozHMlqx0sgEYcGpXXX5E6nCFjupPB0IP8gDP1zVi2"
          },
          {
            "name": "Chilli Clothing",
            "href": "https://www.instagram.com/chilliclothing/?hl=en"
          },
          {
            "name": "Crate Expectations",
            "href": "https://www.crateexpectations.com.au/collections/senso"
          },
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "Love Spell",
            "href": "https://www.lovespell.com.au/search?type=product&options%5Bprefix%5D=last&q=senso&filter.p.product_type=Shoes&sort_by=relevance"
          },
          {
            "name": "Mayfield",
            "href": "https://www.mayfieldstore.com.au/search?sort_by=relevance&q=senso&filter.p.vendor=SENSO"
          },
          {
            "name": "Mix and Co.",
            "href": "https://www.mixandco.com/collections/senso"
          },
          {
            "name": "Mona Lisa",
            "href": "https://monalisa.com.au/search?q=senso"
          },
          {
            "name": "Ms H Lifestyle",
            "href": "https://mshlifestyle.com.au/collections/senso"
          },
          {
            "name": "Rose Street Trading Co",
            "href": "https://rosesttradingco.com.au"
          },
          {
            "name": "Rose Street Trading Co.",
            "href": ""
          },
          {
            "name": "Scottie",
            "href": "https://www.shopscottie.com.au/collections/senso"
          },
          {
            "name": "Star Road Trader",
            "href": "https://starroadtrader.com/search?q=senso"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          },
          {
            "name": "Styletread",
            "href": "https://www.styletread.com.au/brands/senso.html"
          }
        ]
      },
      {
        "id": "wa",
        "label": "WA",
        "stockists": [
          {
            "name": "Atelier on George",
            "href": "https://atelier-on-george.myshopify.com/collections/senso"
          },
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "Elisab",
            "href": "https://www.elisab.com.au/shop/brands/senso"
          },
          {
            "name": "Et Seq",
            "href": "https://www.etseqfashion.com.au"
          },
          {
            "name": "Ginger Owl",
            "href": "https://gingerowl.com.au"
          },
          {
            "name": "Goldilocks Boutique",
            "href": "https://www.goldilocksboutique.com.au/search?type=product%2Carticle%2Cpage%2Ccollection&q=senso*"
          },
          {
            "name": "Ivy & Isabel",
            "href": "https://www.ivyandisabel.com/products/senso-zeon-ii-slide-mushroom?_pos=1&_sid=5012ef064&_ss=r"
          },
          {
            "name": "Motion Lifestyle",
            "href": "https://www.motionlifestyle.com.au"
          },
          {
            "name": "Perlu",
            "href": "https://perlu.com.au/collections/senso"
          },
          {
            "name": "Salt Boutique",
            "href": "https://saltboutique.com.au"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          },
          {
            "name": "Vic & Velour",
            "href": "https://vicandvelourshop.com/collections/senso"
          }
        ]
      }
    ]
  },
  {
    "id": "europe",
    "label": "Europe",
    "groups": [
      {
        "id": "antwerp",
        "label": "Antwerp",
        "stockists": [
          {
            "name": "Princess",
            "href": "https://www.princess.eu/"
          }
        ]
      },
      {
        "id": "austria",
        "label": "Austria",
        "stockists": [
          {
            "name": "AMICIS",
            "href": "https://www.shopamicis.com/"
          }
        ]
      },
      {
        "id": "belgium",
        "label": "Belgium",
        "stockists": [
          {
            "name": "Au Fuseau",
            "href": "https://aufuseau.be/fr/"
          },
          {
            "name": "Butterfly",
            "href": "https://butterfly-eshop.be/collections/new-arrivals?filter.p.vendor=Senso"
          },
          {
            "name": "Princess",
            "href": "https://www.princess.eu/"
          }
        ]
      },
      {
        "id": "france",
        "label": "France",
        "stockists": [
          {
            "name": "Aux Caprices",
            "href": "https://www.eshop-aux-caprices.com/brand/184-senso"
          },
          {
            "name": "Fredhouse",
            "href": ""
          },
          {
            "name": "Galeries Lafayette",
            "href": "https://www.galerieslafayette.com/search/senso"
          },
          {
            "name": "Hesme",
            "href": "https://hesme.net/"
          },
          {
            "name": "Jeff & Sandy",
            "href": "https://www.jeffetsandy.com/index.php?fc=module&module=leoproductsearch&controller=productsearch&txt_not_found=Aucun+produit+trouv%C3%A9&leoproductsearch_static_token=c8d72e24078f9d2e3a02c98fab5648fd&cate=&search_query=senso"
          },
          {
            "name": "L’Esthete",
            "href": "https://www.lesthete.com/en-wrld"
          },
          {
            "name": "L’Exception",
            "href": "https://lexception.com/en/collections/senso"
          },
          {
            "name": "La Marche du Temps",
            "href": "https://marchedutemps.fr/search?resources%5Blimit_scope%5D=each&q=senso"
          },
          {
            "name": "La Samaritaine",
            "href": "https://www.samaritaine.com/fr/"
          },
          {
            "name": "Lulli",
            "href": "https://www.lulli-sur-la-toile.com/createurs/senso.html"
          },
          {
            "name": "M’bis",
            "href": ""
          },
          {
            "name": "Madame Monsieur Biarritz",
            "href": "https://madamemonsieurbiarritz.com/"
          },
          {
            "name": "Paparazzi",
            "href": "https://paparazzibastia.com/279-senso"
          },
          {
            "name": "Seen",
            "href": "https://www.instagram.com/seen_boutique_reims/"
          }
        ]
      },
      {
        "id": "germany",
        "label": "Germany",
        "stockists": [
          {
            "name": "August Pfueller",
            "href": "https://august-pfueller.shop/"
          },
          {
            "name": "Breuninger",
            "href": "https://www.breuninger.com/de/marken/senso/"
          }
        ]
      },
      {
        "id": "greece",
        "label": "Greece",
        "stockists": [
          {
            "name": "Kalogirou",
            "href": "https://www.kalogirou.com/el/catalogsearch/result/?q=senso"
          }
        ]
      },
      {
        "id": "ireland",
        "label": "Ireland",
        "stockists": [
          {
            "name": "Pure Boutique",
            "href": "https://pureonline.ie/"
          }
        ]
      },
      {
        "id": "italy",
        "label": "Italy",
        "stockists": [
          {
            "name": "Ancote",
            "href": "https://ancote.com/en/all/designer/senso"
          },
          {
            "name": "Base Blu",
            "href": "https://www.baseblu.com/en-row/collections/senso-woman"
          },
          {
            "name": "Cuccini",
            "href": "https://cuccuini.it/en"
          },
          {
            "name": "Eleonora Bonucci",
            "href": "https://eleonorabonucci.com/"
          },
          {
            "name": "Folli Folli – Ceccarini",
            "href": "https://www.follifolliegroup.it/en/"
          },
          {
            "name": "Folli Folli – Pradella",
            "href": "https://www.follifolliegroup.it/en/"
          },
          {
            "name": "Folli Folli – Verona",
            "href": "https://www.follifolliegroup.it/en/"
          },
          {
            "name": "FR Boutique",
            "href": "https://frboutique.it/en/"
          },
          {
            "name": "Gibot",
            "href": "https://gibot.it/en"
          },
          {
            "name": "Gruppo Pritelli",
            "href": "https://www.gruppopritelli.it/"
          },
          {
            "name": "ICF Studios",
            "href": "https://www.instagram.com/studios.icf/"
          },
          {
            "name": "Profumodibiscotti",
            "href": "https://profumodibiscotti.com/"
          },
          {
            "name": "Ratti",
            "href": "https://we.rattiboutique.com/en"
          },
          {
            "name": "Spazio Bra",
            "href": "https://www.spaziobra.com/en-AU/products/search?searchKey=senso"
          }
        ]
      },
      {
        "id": "luxembourg",
        "label": "Luxembourg",
        "stockists": [
          {
            "name": "SMETS",
            "href": "https://smets.lu/collections/senso"
          }
        ]
      },
      {
        "id": "netherlands",
        "label": "Netherlands",
        "stockists": [
          {
            "name": "Paul Warmer",
            "href": "https://paulwarmer.com/collections/senso"
          }
        ]
      },
      {
        "id": "norway",
        "label": "Norway",
        "stockists": [
          {
            "name": "Bolina",
            "href": "https://bolina.no/?srsltid=AU7gw4WE0o9WG5PXk_H81Ohq56ipvzTl2Xt4AB7dgXQ6XEYskSh74BTV"
          },
          {
            "name": "M.A.S",
            "href": "https://www.mas-as.no/"
          },
          {
            "name": "Moniker",
            "href": "https://moniker.no/en"
          },
          {
            "name": "Neoz Sandefjord",
            "href": "https://www.neoz.no/"
          },
          {
            "name": "Retro Bergen",
            "href": "https://retro.no/"
          },
          {
            "name": "Voyage",
            "href": "https://voyageoslo.no/"
          }
        ]
      },
      {
        "id": "spain",
        "label": "Spain",
        "stockists": [
          {
            "name": "Can Sab",
            "href": "https://www.cansab.com/"
          },
          {
            "name": "Mayurka Ibiza",
            "href": "http://mayurkaibiza.com/web/es/index.html"
          }
        ]
      }
    ]
  },
  {
    "id": "middle-east",
    "label": "Middle East",
    "groups": [
      {
        "id": "armenia",
        "label": "Armenia",
        "stockists": [
          {
            "name": "La Galleria",
            "href": "http://www.lagalleria.am"
          }
        ]
      },
      {
        "id": "doha",
        "label": "Doha",
        "stockists": [
          {
            "name": "Printemps",
            "href": "https://qa.printemps.com/qa/ar"
          }
        ]
      },
      {
        "id": "dubai",
        "label": "Dubai",
        "stockists": [
          {
            "name": "Anthropologie",
            "href": "https://www.anthropologie.com"
          },
          {
            "name": "Level",
            "href": "https://www.levelshoes.com/search?term=senso&gender=women"
          },
          {
            "name": "Ounass",
            "href": "https://ar.ounass.qa/women?fh_location=/$s=senso&searchType=direct"
          }
        ]
      },
      {
        "id": "israel",
        "label": "Israel",
        "stockists": [
          {
            "name": "Emanuel",
            "href": "https://www.emanuel.co.il/catalogsearch/result/?q=senso&p=3"
          }
        ]
      },
      {
        "id": "jordan",
        "label": "Jordan",
        "stockists": [
          {
            "name": "Runway",
            "href": "https://runwayjor.com/"
          }
        ]
      },
      {
        "id": "kuwait",
        "label": "Kuwait",
        "stockists": [
          {
            "name": "Harvey Nichols",
            "href": "https://www.harveynichols.com.kw/en/"
          },
          {
            "name": "Work/Shop",
            "href": "https://workshopkuwait.com/search?q=senso&options%5Bprefix%5D=last"
          }
        ]
      },
      {
        "id": "qatar",
        "label": "Qatar",
        "stockists": [
          {
            "name": "Salams",
            "href": "https://salams.com/"
          }
        ]
      }
    ]
  },
  {
    "id": "new-zealand",
    "label": "New Zealand",
    "groups": [
      {
        "id": "new-zealand-all",
        "label": "",
        "stockists": [
          {
            "name": "Deval Boutique",
            "href": "https://devalboutique.nz/collections/senso"
          },
          {
            "name": "Fashion Society",
            "href": "https://fashionsociety.co.nz/"
          },
          {
            "name": "Rumor",
            "href": "https://rumor.co.nz/"
          },
          {
            "name": "Superette",
            "href": "https://superette.co.nz/search?q=senso"
          }
        ]
      }
    ]
  },
  {
    "id": "north-america",
    "label": "North America",
    "groups": [
      {
        "id": "canada",
        "label": "Canada",
        "stockists": [
          {
            "name": "Loversland",
            "href": "https://www.loversland.com/search?q=senso&options%5Bprefix%5D=last&type=product%2Carticle%2Cpage"
          }
        ]
      }
    ]
  },
  {
    "id": "unitedkingdom",
    "label": "United Kingdom",
    "groups": [
      {
        "id": "unitedkingdom-all",
        "label": "",
        "stockists": [
          {
            "name": "Selfridges",
            "href": "https://www.selfridges.com/AU/en/cat/senso/"
          }
        ]
      }
    ]
  },
  {
    "id": "usa",
    "label": "USA",
    "groups": [
      {
        "id": "florida",
        "label": "Florida",
        "stockists": [
          {
            "name": "Savvy & Sole",
            "href": "https://www.savvyandsole.com/collections/shoes"
          }
        ]
      }
    ]
  },
  {
    "id": "online",
    "label": "ONLINE",
    "groups": [
      {
        "id": "online-all",
        "label": "",
        "stockists": [
          {
            "name": "David Jones",
            "href": "https://www.davidjones.com/brand/senso"
          },
          {
            "name": "DISSH",
            "href": "https://dissh.com.au/collections/senso"
          },
          {
            "name": "Farfetch",
            "href": "https://www.farfetch.com/au/shopping/women/senso/items.aspx?ffref=dp_gnd"
          },
          {
            "name": "Girls With Gems",
            "href": "https://www.girlswithgems.com/collections/senso"
          },
          {
            "name": "Lamoda",
            "href": "https://www.lamoda.ru/"
          },
          {
            "name": "Level",
            "href": "https://au-levelshoesstage.glopalstore.com/?utm_campaign=hp_r&utm_source=https://stg.levelshoes.com&utm_medium=wi_proxy&utm_content=en_AE"
          },
          {
            "name": "Myer",
            "href": "https://www.myer.com.au/b/Senso"
          },
          {
            "name": "Ounass",
            "href": "https://ar.ounass.qa/women?fh_location=/$s=senso&searchType=direct"
          },
          {
            "name": "REVOLVE",
            "href": "https://www.revolveclothing.com.au/senso/br/11d9a4/?navsrc=left&_idB_=Zjg2bHZoTWltUHd5aWU5TnRCWG5ERWdBY1BiR1dL"
          },
          {
            "name": "Stylerunner",
            "href": "https://www.stylerunner.com/au/brands/senso"
          },
          {
            "name": "The Forme",
            "href": "https://theforme.com/collections/senso"
          },
          {
            "name": "The Iconic",
            "href": "https://www.theiconic.com.au"
          },
          {
            "name": "The Spaace",
            "href": "https://www.thespaace.com/search?keyword=senso&store_classification=WOMEN"
          }
        ]
      }
    ]
  }
];
