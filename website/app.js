// CricNova — Complete 74-Page Semantic SEO Navigation Data & Interactive Preview
const PAGES = [
  // Home (1)
  { path: "/", title: "Home", section: "Home", robots: "index, follow", breadcrumbs: [], note: "Root hub establishing CricNova's central entity (Cricket Equipment) and central search intent (Purchasing Cricket Equipment).", related: ["/cricket-equipment/", "/brands/", "/buying-guides/", "/offers/"] },

  // Cricket Equipment (Shop) (39)
  { path: "/cricket-equipment/", title: "Cricket Equipment (Shop)", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Primary commercial hub linking directly to all 12 equipment categories and 26 sub-categories.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-kits/", "/cricket-equipment/cricket-protective-gear/", "/buying-guides/cricket-kit-buying-guide/"] },

  { path: "/cricket-equipment/cricket-bats/", title: "Cricket Bats", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Category hub splitting willow types and linking to bat sizing, weight, and comparison guides.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/cricket-equipment/cricket-bats/kashmir-willow-cricket-bats/", "/buying-guides/english-willow-vs-kashmir-willow/", "/buying-guides/cricket-bat-size-guide/", "/offers/cricket-bat-offers/"] },
  { path: "/cricket-equipment/cricket-bats/english-willow-cricket-bats/", title: "English Willow Cricket Bats", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Bats", p: "/cricket-equipment/cricket-bats/" }], note: "Commercial leaf page targeting players buying grade 1–4 English willow bats.", related: ["/buying-guides/english-willow-vs-kashmir-willow/", "/buying-guides/cricket-bat-weight-guide/", "/cricket-equipment/cricket-accessories/bat-oil/", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/"] },
  { path: "/cricket-equipment/cricket-bats/kashmir-willow-cricket-bats/", title: "Kashmir Willow Cricket Bats", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Bats", p: "/cricket-equipment/cricket-bats/" }], note: "Commercial leaf page targeting durable, value-oriented Kashmir willow bats.", related: ["/buying-guides/english-willow-vs-kashmir-willow/", "/buying-guides/cricket-bat-buying-guide/", "/offers/cricket-bat-offers/"] },

  { path: "/cricket-equipment/batting-equipment/", title: "Batting Equipment", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Core batting gear hub covering hand and leg protection.", related: ["/cricket-equipment/batting-equipment/batting-gloves/", "/cricket-equipment/batting-equipment/batting-pads/", "/buying-guides/batting-gloves-buying-guide/"] },
  { path: "/cricket-equipment/batting-equipment/batting-gloves/", title: "Batting Gloves", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Batting Equipment", p: "/cricket-equipment/batting-equipment/" }], note: "Commercial leaf page for right- and left-handed cricket batting gloves.", related: ["/buying-guides/batting-gloves-buying-guide/", "/cricket-equipment/batting-equipment/batting-pads/"] },
  { path: "/cricket-equipment/batting-equipment/batting-pads/", title: "Batting Pads", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Batting Equipment", p: "/cricket-equipment/batting-equipment/" }], note: "Commercial leaf page for junior, youth, and adult batting leg guards.", related: ["/cricket-equipment/batting-equipment/batting-gloves/", "/cricket-equipment/cricket-protective-gear/thigh-guards/"] },

  { path: "/cricket-equipment/bowling-equipment/", title: "Bowling Equipment", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Dedicated bowler hub linking to specialized bowling footwear and match balls.", related: ["/cricket-equipment/bowling-equipment/cricket-bowling-shoes/", "/cricket-equipment/cricket-balls/leather-cricket-balls/", "/cricket-equipment/cricket-shoes/"] },
  { path: "/cricket-equipment/bowling-equipment/cricket-bowling-shoes/", title: "Cricket Bowling Shoes", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Bowling Equipment", p: "/cricket-equipment/bowling-equipment/" }], note: "Anti-cannibalization note: focuses on reinforced toe/ankle stability for delivery stride and cross-links to general Cricket Shoes.", related: ["/cricket-equipment/cricket-shoes/", "/cricket-equipment/cricket-shoes/cricket-spike-shoes/", "/cricket-equipment/cricket-shoes/cricket-rubber-shoes/"] },

  { path: "/cricket-equipment/wicket-keeping-equipment/", title: "Wicket Keeping Equipment", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Specialist keeper hub connecting wicket keeping gloves and pads.", related: ["/cricket-equipment/wicket-keeping-equipment/wicket-keeping-gloves/", "/cricket-equipment/wicket-keeping-equipment/wicket-keeping-pads/"] },
  { path: "/cricket-equipment/wicket-keeping-equipment/wicket-keeping-gloves/", title: "Wicket Keeping Gloves", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Wicket Keeping Equipment", p: "/cricket-equipment/wicket-keeping-equipment/" }], note: "Commercial leaf page for webbed wicket keeping gloves.", related: ["/cricket-equipment/wicket-keeping-equipment/wicket-keeping-pads/"] },
  { path: "/cricket-equipment/wicket-keeping-equipment/wicket-keeping-pads/", title: "Wicket Keeping Pads", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Wicket Keeping Equipment", p: "/cricket-equipment/wicket-keeping-equipment/" }], note: "Commercial leaf page for lightweight contoured keeper pads.", related: ["/cricket-equipment/wicket-keeping-equipment/wicket-keeping-gloves/"] },

  { path: "/cricket-equipment/cricket-protective-gear/", title: "Cricket Protective Gear", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Safety hub covering head, thigh, arm, and abdominal protection.", related: ["/cricket-equipment/cricket-protective-gear/cricket-helmets/", "/cricket-equipment/cricket-protective-gear/thigh-guards/", "/cricket-equipment/cricket-protective-gear/arm-guards/", "/cricket-equipment/cricket-protective-gear/abdominal-guards/", "/buying-guides/cricket-helmet-buying-guide/"] },
  { path: "/cricket-equipment/cricket-protective-gear/cricket-helmets/", title: "Cricket Helmets", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Protective Gear", p: "/cricket-equipment/cricket-protective-gear/" }], note: "Safety-certified helmets cross-linked with Shrey and the Helmet Buying Guide.", related: ["/buying-guides/cricket-helmet-buying-guide/", "/brands/shrey/"] },
  { path: "/cricket-equipment/cricket-protective-gear/thigh-guards/", title: "Thigh Guards", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Protective Gear", p: "/cricket-equipment/cricket-protective-gear/" }], note: "Single and combo thigh guards for inner/outer leg safety.", related: ["/cricket-equipment/cricket-protective-gear/arm-guards/", "/cricket-equipment/cricket-protective-gear/abdominal-guards/"] },
  { path: "/cricket-equipment/cricket-protective-gear/arm-guards/", title: "Arm Guards", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Protective Gear", p: "/cricket-equipment/cricket-protective-gear/" }], note: "Lightweight forearm protection for fast-bowling matchups.", related: ["/cricket-equipment/cricket-protective-gear/thigh-guards/", "/cricket-equipment/batting-equipment/batting-gloves/"] },
  { path: "/cricket-equipment/cricket-protective-gear/abdominal-guards/", title: "Abdominal Guards", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Protective Gear", p: "/cricket-equipment/cricket-protective-gear/" }], note: "Essential box/abdominal protection in junior and senior sizes.", related: ["/cricket-equipment/cricket-protective-gear/thigh-guards/", "/cricket-equipment/cricket-kits/"] },

  { path: "/cricket-equipment/cricket-balls/", title: "Cricket Balls", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Ball category hub distinguishing leather match, tennis, and practice balls.", related: ["/cricket-equipment/cricket-balls/leather-cricket-balls/", "/cricket-equipment/cricket-balls/tennis-cricket-balls/", "/cricket-equipment/cricket-balls/practice-cricket-balls/"] },
  { path: "/cricket-equipment/cricket-balls/leather-cricket-balls/", title: "Leather Cricket Balls", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Balls", p: "/cricket-equipment/cricket-balls/" }], note: "Red, white, and pink stitched leather balls for turf and club cricket.", related: ["/brands/sg-cricket/", "/brands/kookaburra/"] },
  { path: "/cricket-equipment/cricket-balls/tennis-cricket-balls/", title: "Tennis Cricket Balls", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Balls", p: "/cricket-equipment/cricket-balls/" }], note: "Hard and soft tennis balls built for street and tape-ball formats.", related: ["/cricket-equipment/cricket-balls/practice-cricket-balls/"] },
  { path: "/cricket-equipment/cricket-balls/practice-cricket-balls/", title: "Practice Cricket Balls", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Balls", p: "/cricket-equipment/cricket-balls/" }], note: "Synthetic, wind, and seam-training balls for net sessions.", related: ["/cricket-equipment/training-ground-equipment/"] },

  { path: "/cricket-equipment/cricket-kit-bags/", title: "Cricket Kit Bags", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Duffle, wheelie, and backpack cricket bags sized for full kits.", related: ["/cricket-equipment/cricket-kits/complete-cricket-kit-sets/", "/buying-guides/cricket-kit-buying-guide/"] },

  { path: "/cricket-equipment/cricket-shoes/", title: "Cricket Shoes", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "General footwear hub cross-linking spike, rubber, and specialized bowling shoes.", related: ["/cricket-equipment/cricket-shoes/cricket-spike-shoes/", "/cricket-equipment/cricket-shoes/cricket-rubber-shoes/", "/cricket-equipment/bowling-equipment/cricket-bowling-shoes/"] },
  { path: "/cricket-equipment/cricket-shoes/cricket-spike-shoes/", title: "Cricket Spike Shoes", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Shoes", p: "/cricket-equipment/cricket-shoes/" }], note: "Metal- and half-spike shoes engineered for turf grass grip.", related: ["/cricket-equipment/bowling-equipment/cricket-bowling-shoes/", "/cricket-equipment/cricket-shoes/cricket-rubber-shoes/"] },
  { path: "/cricket-equipment/cricket-shoes/cricket-rubber-shoes/", title: "Cricket Rubber Shoes", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Shoes", p: "/cricket-equipment/cricket-shoes/" }], note: "Studded rubber-sole footwear for matting, astro turf, and hard surfaces.", related: ["/cricket-equipment/cricket-shoes/cricket-spike-shoes/"] },

  { path: "/cricket-equipment/cricket-accessories/", title: "Cricket Accessories", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Bat-care and field essentials hub paired with the Accessories Guide.", related: ["/cricket-equipment/cricket-accessories/batting-grips/", "/cricket-equipment/cricket-accessories/bat-oil/", "/cricket-equipment/cricket-accessories/toe-guards/", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/", "/cricket-equipment/cricket-accessories/cricket-stumps/", "/buying-guides/cricket-accessories-guide/"] },
  { path: "/cricket-equipment/cricket-accessories/batting-grips/", title: "Batting Grips", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Accessories", p: "/cricket-equipment/cricket-accessories/" }], note: "Chevron, octopus, and ribbed replacement rubber bat grips.", related: ["/buying-guides/cricket-accessories-guide/", "/cricket-equipment/cricket-bats/"] },
  { path: "/cricket-equipment/cricket-accessories/bat-oil/", title: "Bat Oil", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Accessories", p: "/cricket-equipment/cricket-accessories/" }], note: "Raw linseed oil for seasoning and preserving willow bats.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/"] },
  { path: "/cricket-equipment/cricket-accessories/toe-guards/", title: "Toe Guards", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Accessories", p: "/cricket-equipment/cricket-accessories/" }], note: "Moisture- and impact-resistant rubber toe protectors for cricket bats.", related: ["/cricket-equipment/cricket-accessories/bat-oil/", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/"] },
  { path: "/cricket-equipment/cricket-accessories/anti-scuff-sheets/", title: "Anti-Scuff Sheets", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Accessories", p: "/cricket-equipment/cricket-accessories/" }], note: "Clear fiber and plain scuff facing sheets to protect willow grains.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/cricket-equipment/cricket-accessories/toe-guards/"] },
  { path: "/cricket-equipment/cricket-accessories/cricket-stumps/", title: "Cricket Stumps", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Accessories", p: "/cricket-equipment/cricket-accessories/" }], note: "Wooden, plastic, and spring-back cricket stumps with bails.", related: ["/cricket-equipment/training-ground-equipment/"] },

  { path: "/cricket-equipment/cricket-clothing/", title: "Cricket Clothing", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Apparel hub splitting colored match jerseys and traditional cricket whites.", related: ["/cricket-equipment/cricket-clothing/cricket-jerseys/", "/cricket-equipment/cricket-clothing/cricket-whites/"] },
  { path: "/cricket-equipment/cricket-clothing/cricket-jerseys/", title: "Cricket Jerseys", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Clothing", p: "/cricket-equipment/cricket-clothing/" }], note: "Breathable moisture-wicking jerseys for T20, ODI, and team orders.", related: ["/cricket-equipment/cricket-clothing/cricket-whites/"] },
  { path: "/cricket-equipment/cricket-clothing/cricket-whites/", title: "Cricket Whites", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Clothing", p: "/cricket-equipment/cricket-clothing/" }], note: "Match trousers, shirts, and sweaters for club and multi-day cricket.", related: ["/cricket-equipment/cricket-clothing/cricket-jerseys/"] },

  { path: "/cricket-equipment/cricket-kits/", title: "Cricket Kits", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "High-AOV bundle hub segmented by age group and completeness.", related: ["/cricket-equipment/cricket-kits/junior-cricket-kits/", "/cricket-equipment/cricket-kits/senior-cricket-kits/", "/cricket-equipment/cricket-kits/complete-cricket-kit-sets/", "/buying-guides/cricket-kit-buying-guide/", "/offers/cricket-kit-offers/"] },
  { path: "/cricket-equipment/cricket-kits/junior-cricket-kits/", title: "Junior Cricket Kits", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Kits", p: "/cricket-equipment/cricket-kits/" }], note: "Age-sized starter bundles for youth cricketers.", related: ["/buying-guides/cricket-bat-size-guide/", "/buying-guides/cricket-kit-buying-guide/"] },
  { path: "/cricket-equipment/cricket-kits/senior-cricket-kits/", title: "Senior Cricket Kits", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Kits", p: "/cricket-equipment/cricket-kits/" }], note: "Full-size kits tailored for adult club and tournament players.", related: ["/offers/cricket-kit-offers/", "/cricket-equipment/cricket-kit-bags/"] },
  { path: "/cricket-equipment/cricket-kits/complete-cricket-kit-sets/", title: "Complete Cricket Kit Sets", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }, { t: "Cricket Kits", p: "/cricket-equipment/cricket-kits/" }], note: "Ready-to-play sets bundling bat, pads, gloves, guards, helmet, and bag.", related: ["/offers/cricket-kit-offers/", "/buying-guides/cricket-kit-buying-guide/"] },

  { path: "/cricket-equipment/training-ground-equipment/", title: "Training & Ground Equipment", section: "Cricket Equipment", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Equipment", p: "/cricket-equipment/" }], note: "Practice nets, cones, target stumps, and club ground gear.", related: ["/cricket-equipment/cricket-balls/practice-cricket-balls/", "/cricket-equipment/cricket-accessories/cricket-stumps/"] },

  // Brands (8)
  { path: "/brands/", title: "Cricket Brands", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Brand entity hub featuring 7 leading cricket manufacturers.", related: ["/brands/sg-cricket/", "/brands/ss-cricket/", "/brands/dsc-cricket/", "/brands/gray-nicolls/", "/brands/kookaburra/", "/brands/shrey/", "/brands/mrf/"] },
  { path: "/brands/sg-cricket/", title: "SG Cricket", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page cross-linking SG bats, balls, gloves, and kits.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-balls/leather-cricket-balls/"] },
  { path: "/brands/ss-cricket/", title: "SS Cricket", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page covering Sareen Sports bats and batting gear.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-kits/"] },
  { path: "/brands/dsc-cricket/", title: "DSC Cricket", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page for DSC bats, footwear, and protective gear.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-shoes/"] },
  { path: "/brands/gray-nicolls/", title: "Gray-Nicolls", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page for heritage English willow bats and softs.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/"] },
  { path: "/brands/kookaburra/", title: "Kookaburra", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page for Kookaburra bats, leather balls, and bags.", related: ["/cricket-equipment/cricket-balls/leather-cricket-balls/", "/cricket-equipment/cricket-bats/"] },
  { path: "/brands/shrey/", title: "Shrey", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page focused on cricket helmets, protection, and apparel.", related: ["/cricket-equipment/cricket-protective-gear/cricket-helmets/", "/buying-guides/cricket-helmet-buying-guide/"] },
  { path: "/brands/mrf/", title: "MRF", section: "Cricket Brands", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Brands", p: "/brands/" }], note: "Brand landing page for MRF Genius bats and complete kits.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-kits/"] },

  // Buying Guides (9)
  { path: "/buying-guides/", title: "Cricket Buying Guides", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Informational authority hub supporting commercial category pages via contextual links.", related: ["/buying-guides/cricket-bat-buying-guide/", "/buying-guides/english-willow-vs-kashmir-willow/", "/buying-guides/cricket-kit-buying-guide/", "/buying-guides/cricket-helmet-buying-guide/"] },
  { path: "/buying-guides/cricket-bat-buying-guide/", title: "Cricket Bat Buying Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Core bat authority guide feeding English/Kashmir willow and bat offers.", related: ["/cricket-equipment/cricket-bats/", "/buying-guides/cricket-bat-size-guide/", "/buying-guides/cricket-bat-weight-guide/", "/offers/cricket-bat-offers/"] },
  { path: "/buying-guides/english-willow-vs-kashmir-willow/", title: "English Willow vs Kashmir Willow", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Comparison guide funneling readers directly into both willow category pages.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/cricket-equipment/cricket-bats/kashmir-willow-cricket-bats/"] },
  { path: "/buying-guides/cricket-bat-size-guide/", title: "Cricket Bat Size Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Height-to-bat-size reference supporting junior kits and bat shopping.", related: ["/cricket-equipment/cricket-bats/", "/cricket-equipment/cricket-kits/junior-cricket-kits/"] },
  { path: "/buying-guides/cricket-bat-weight-guide/", title: "Cricket Bat Weight Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Pickup, balance, and weight guidance for batsmen.", related: ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/buying-guides/cricket-bat-buying-guide/"] },
  { path: "/buying-guides/batting-gloves-buying-guide/", title: "Batting Gloves Buying Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Guide explaining split-finger vs sausage-finger protection and sizing.", related: ["/cricket-equipment/batting-equipment/batting-gloves/"] },
  { path: "/buying-guides/cricket-kit-buying-guide/", title: "Cricket Kit Buying Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Complete checklist guide driving junior, senior, and full kit purchases.", related: ["/cricket-equipment/cricket-kits/", "/offers/cricket-kit-offers/"] },
  { path: "/buying-guides/cricket-accessories-guide/", title: "Cricket Accessories Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Bat care and match accessory guide supporting grips, oil, toe guards, and scuff sheets.", related: ["/cricket-equipment/cricket-accessories/", "/cricket-equipment/cricket-accessories/bat-oil/", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/"] },
  { path: "/buying-guides/cricket-helmet-buying-guide/", title: "Cricket Helmet Buying Guide", section: "Buying Guides", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Cricket Buying Guides", p: "/buying-guides/" }], note: "Safety standards and fit guide linked to helmets and Shrey.", related: ["/cricket-equipment/cricket-protective-gear/cricket-helmets/", "/brands/shrey/"] },

  // Offers (3)
  { path: "/offers/", title: "Offers & Discounts", section: "Offers", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Promotional hub collecting active seasonal discounts and bundle deals.", related: ["/offers/cricket-bat-offers/", "/offers/cricket-kit-offers/"] },
  { path: "/offers/cricket-bat-offers/", title: "Cricket Bat Offers", section: "Offers", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Offers & Discounts", p: "/offers/" }], note: "Commercial deal page targeting price-sensitive bat buyers.", related: ["/cricket-equipment/cricket-bats/", "/buying-guides/cricket-bat-buying-guide/"] },
  { path: "/offers/cricket-kit-offers/", title: "Cricket Kit Offers", section: "Offers", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Offers & Discounts", p: "/offers/" }], note: "Commercial deal page promoting discounted complete kits.", related: ["/cricket-equipment/cricket-kits/", "/buying-guides/cricket-kit-buying-guide/"] },

  // Company (2)
  { path: "/about-us/", title: "About Us", section: "Company", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "E-E-A-T entity trust page detailing CricNova's story, authenticity guarantee, and team.", related: ["/contact-us/", "/brands/", "/support/warranty-policy/"] },
  { path: "/contact-us/", title: "Contact Us", section: "Company", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Direct support, bulk/club inquiry, and verified business contact page.", related: ["/support/", "/support/faqs/", "/support/order-tracking/"] },

  // Customer Support (6)
  { path: "/support/", title: "Customer Support", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Support hub unifying FAQs, shipping, returns, warranty, and order tracking.", related: ["/support/faqs/", "/support/shipping-delivery/", "/support/returns-refunds/", "/support/warranty-policy/", "/support/order-tracking/"] },
  { path: "/support/faqs/", title: "FAQs", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Customer Support", p: "/support/" }], note: "Answers common pre-purchase and post-purchase questions (FAQPage schema ready).", related: ["/support/shipping-delivery/", "/support/returns-refunds/"] },
  { path: "/support/shipping-delivery/", title: "Shipping & Delivery", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Customer Support", p: "/support/" }], note: "Delivery timelines, packaging standards for cricket bats, and shipping fees.", related: ["/support/order-tracking/", "/support/returns-refunds/"] },
  { path: "/support/returns-refunds/", title: "Returns & Refunds", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Customer Support", p: "/support/" }], note: "Return window, unused condition rules, and refund processing timelines.", related: ["/support/warranty-policy/", "/contact-us/"] },
  { path: "/support/warranty-policy/", title: "Warranty Policy", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Customer Support", p: "/support/" }], note: "Manufacturer warranty coverage for bats, helmets, and protective gear.", related: ["/support/returns-refunds/", "/brands/"] },
  { path: "/support/order-tracking/", title: "Order Tracking", section: "Support", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Customer Support", p: "/support/" }], note: "Utility lookup page; optionally set to noindex if form-only.", related: ["/support/shipping-delivery/", "/account/"] },

  // Shopping / Transactional (4) — Excluded from footer & XML sitemap
  { path: "/account/", title: "My Account", section: "Shopping", robots: "noindex, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Header-only transactional page excluded from XML sitemap and footer SEO link graph.", related: ["/support/order-tracking/", "/wishlist/", "/cart/"] },
  { path: "/cart/", title: "Shopping Cart", section: "Shopping", robots: "noindex, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Header utility & mini-cart destination leading directly into Checkout.", related: ["/checkout/", "/cricket-equipment/"] },
  { path: "/checkout/", title: "Checkout", section: "Shopping", robots: "noindex, follow", breadcrumbs: [{ t: "Home", p: "/" }, { t: "Shopping Cart", p: "/cart/" }], note: "Protected checkout flow reached from Cart; never linked in SEO menus or footer.", related: ["/cart/", "/support/shipping-delivery/", "/terms-and-conditions/"] },
  { path: "/wishlist/", title: "Wishlist", section: "Shopping", robots: "noindex, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Header utility icon letting returning shoppers revisit saved cricket gear.", related: ["/cricket-equipment/", "/cart/"] },

  // Legal (2)
  { path: "/privacy-policy/", title: "Privacy Policy", section: "Legal", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Footer legal compliance page covering customer data handling.", related: ["/terms-and-conditions/", "/contact-us/"] },
  { path: "/terms-and-conditions/", title: "Terms & Conditions", section: "Legal", robots: "index, follow", breadcrumbs: [{ t: "Home", p: "/" }], note: "Footer legal compliance page covering store policies and orders.", related: ["/privacy-policy/", "/support/returns-refunds/"] },
];

const PAGE_MAP = new Map(PAGES.map((p) => [p.path, p]));
const SECTIONS = ["All", "Cricket Equipment", "Cricket Brands", "Buying Guides", "Offers", "Support", "Company", "Shopping", "Legal"];

// Mobile accordion data mirroring desktop parity
const MOBILE_TREE = [
  { label: "Home", path: "/" },
  {
    label: "Cricket Equipment",
    hub: "/cricket-equipment/",
    hubText: "Shop All Cricket Equipment →",
    groups: [
      { title: "Cricket Bats", path: "/cricket-equipment/cricket-bats/", items: [
        ["English Willow Cricket Bats", "/cricket-equipment/cricket-bats/english-willow-cricket-bats/"],
        ["Kashmir Willow Cricket Bats", "/cricket-equipment/cricket-bats/kashmir-willow-cricket-bats/"],
      ]},
      { title: "Batting Equipment", path: "/cricket-equipment/batting-equipment/", items: [
        ["Batting Gloves", "/cricket-equipment/batting-equipment/batting-gloves/"],
        ["Batting Pads", "/cricket-equipment/batting-equipment/batting-pads/"],
      ]},
      { title: "Bowling Equipment", path: "/cricket-equipment/bowling-equipment/", items: [
        ["Cricket Bowling Shoes", "/cricket-equipment/bowling-equipment/cricket-bowling-shoes/"],
      ]},
      { title: "Wicket Keeping Equipment", path: "/cricket-equipment/wicket-keeping-equipment/", items: [
        ["Wicket Keeping Gloves", "/cricket-equipment/wicket-keeping-equipment/wicket-keeping-gloves/"],
        ["Wicket Keeping Pads", "/cricket-equipment/wicket-keeping-equipment/wicket-keeping-pads/"],
      ]},
      { title: "Cricket Protective Gear", path: "/cricket-equipment/cricket-protective-gear/", items: [
        ["Cricket Helmets", "/cricket-equipment/cricket-protective-gear/cricket-helmets/"],
        ["Thigh Guards", "/cricket-equipment/cricket-protective-gear/thigh-guards/"],
        ["Arm Guards", "/cricket-equipment/cricket-protective-gear/arm-guards/"],
        ["Abdominal Guards", "/cricket-equipment/cricket-protective-gear/abdominal-guards/"],
      ]},
      { title: "Cricket Balls", path: "/cricket-equipment/cricket-balls/", items: [
        ["Leather Cricket Balls", "/cricket-equipment/cricket-balls/leather-cricket-balls/"],
        ["Tennis Cricket Balls", "/cricket-equipment/cricket-balls/tennis-cricket-balls/"],
        ["Practice Cricket Balls", "/cricket-equipment/cricket-balls/practice-cricket-balls/"],
      ]},
      { title: "Cricket Kit Bags", path: "/cricket-equipment/cricket-kit-bags/", items: [] },
      { title: "Cricket Shoes", path: "/cricket-equipment/cricket-shoes/", items: [
        ["Cricket Spike Shoes", "/cricket-equipment/cricket-shoes/cricket-spike-shoes/"],
        ["Cricket Rubber Shoes", "/cricket-equipment/cricket-shoes/cricket-rubber-shoes/"],
      ]},
      { title: "Cricket Accessories", path: "/cricket-equipment/cricket-accessories/", items: [
        ["Batting Grips", "/cricket-equipment/cricket-accessories/batting-grips/"],
        ["Bat Oil", "/cricket-equipment/cricket-accessories/bat-oil/"],
        ["Toe Guards", "/cricket-equipment/cricket-accessories/toe-guards/"],
        ["Anti-Scuff Sheets", "/cricket-equipment/cricket-accessories/anti-scuff-sheets/"],
        ["Cricket Stumps", "/cricket-equipment/cricket-accessories/cricket-stumps/"],
      ]},
      { title: "Cricket Clothing", path: "/cricket-equipment/cricket-clothing/", items: [
        ["Cricket Jerseys", "/cricket-equipment/cricket-clothing/cricket-jerseys/"],
        ["Cricket Whites", "/cricket-equipment/cricket-clothing/cricket-whites/"],
      ]},
      { title: "Cricket Kits", path: "/cricket-equipment/cricket-kits/", items: [
        ["Junior Cricket Kits", "/cricket-equipment/cricket-kits/junior-cricket-kits/"],
        ["Senior Cricket Kits", "/cricket-equipment/cricket-kits/senior-cricket-kits/"],
        ["Complete Cricket Kit Sets", "/cricket-equipment/cricket-kits/complete-cricket-kit-sets/"],
      ]},
      { title: "Training & Ground Equipment", path: "/cricket-equipment/training-ground-equipment/", items: [] },
    ],
  },
  {
    label: "Cricket Brands",
    hub: "/brands/",
    hubText: "All Cricket Brands →",
    flat: PAGES.filter((p) => p.section === "Cricket Brands" && p.path !== "/brands/").map((p) => [p.title, p.path]),
  },
  {
    label: "Cricket Buying Guides",
    hub: "/buying-guides/",
    hubText: "All Cricket Buying Guides →",
    flat: PAGES.filter((p) => p.section === "Buying Guides" && p.path !== "/buying-guides/").map((p) => [p.title, p.path]),
  },
  {
    label: "Offers & Discounts",
    hub: "/offers/",
    hubText: "All Offers & Discounts →",
    flat: [
      ["Cricket Bat Offers", "/offers/cricket-bat-offers/"],
      ["Cricket Kit Offers", "/offers/cricket-kit-offers/"],
    ],
  },
  {
    label: "Customer Support",
    hub: "/support/",
    hubText: "Customer Support Hub →",
    flat: [
      ["FAQs", "/support/faqs/"],
      ["Shipping & Delivery", "/support/shipping-delivery/"],
      ["Returns & Refunds", "/support/returns-refunds/"],
      ["Warranty Policy", "/support/warranty-policy/"],
      ["Order Tracking", "/support/order-tracking/"],
      ["Contact Us", "/contact-us/"],
    ],
  },
  { label: "About Us", path: "/about-us/" },
];

// State
let currentPath = "/";
let activeSection = "All";
let openMenuItem = null;
let hoverCloseTimer = null;
let lastHoverOpenAt = 0;

// Elements
const navItems = Array.from(document.querySelectorAll(".nav-item[data-menu]"));
const searchToggle = document.getElementById("search-toggle");
const searchBar = document.getElementById("search-bar");
const searchInput = document.getElementById("site-search-input");
const searchClose = document.getElementById("search-close");
const searchResults = document.getElementById("search-results");

const mobileDrawer = document.getElementById("mobile-drawer");
const mobileNavBody = document.getElementById("mobile-nav-body");
const mobileOpenBtn = document.getElementById("mobile-menu-open");
const mobileCloseBtn = document.getElementById("mobile-menu-close");
const mobileSearchInput = document.getElementById("mobile-search-input");
const mobileSearchResults = document.getElementById("mobile-search-results");

const cartDrawer = document.getElementById("cart-drawer");
const cartToggle = document.getElementById("cart-toggle");
const cartClose = document.getElementById("cart-close");
const backdrop = document.getElementById("drawer-backdrop");

const breadcrumbBar = document.getElementById("breadcrumb-bar");
const breadcrumbsList = document.getElementById("breadcrumbs-list");
const pageStage = document.getElementById("page-stage");
const filtersEl = document.getElementById("section-filters");
const directoryGrid = document.getElementById("directory-grid");

// Helpers
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[m]));
}

function closeAllMenus() {
  navItems.forEach((item) => {
    item.classList.remove("is-open");
    const btn = item.querySelector(".nav-trigger");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
  openMenuItem = null;
}

function openMenu(item) {
  if (openMenuItem && openMenuItem !== item) {
    openMenuItem.classList.remove("is-open");
    const prevBtn = openMenuItem.querySelector(".nav-trigger");
    if (prevBtn) prevBtn.setAttribute("aria-expanded", "false");
  }
  item.classList.add("is-open");
  const btn = item.querySelector(".nav-trigger");
  if (btn) btn.setAttribute("aria-expanded", "true");
  openMenuItem = item;
  searchBar.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
}

function closeDrawers() {
  mobileDrawer.classList.remove("is-open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  mobileOpenBtn.setAttribute("aria-expanded", "false");
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartToggle.setAttribute("aria-expanded", "false");
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

function openMobileDrawer() {
  closeAllMenus();
  closeDrawers();
  mobileDrawer.classList.add("is-open");
  mobileDrawer.setAttribute("aria-hidden", "false");
  mobileOpenBtn.setAttribute("aria-expanded", "true");
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openCartDrawer() {
  closeAllMenus();
  closeDrawers();
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartToggle.setAttribute("aria-expanded", "true");
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

// Desktop hover & click interactions
navItems.forEach((item) => {
  const trigger = item.querySelector(".nav-trigger");

  item.addEventListener("mouseenter", () => {
    if (window.matchMedia("(min-width: 1025px)").matches) {
      clearTimeout(hoverCloseTimer);
      if (openMenuItem !== item) {
        lastHoverOpenAt = Date.now();
        openMenu(item);
      }
    }
  });

  item.addEventListener("mouseleave", () => {
    if (window.matchMedia("(min-width: 1025px)").matches) {
      hoverCloseTimer = setTimeout(() => {
        if (openMenuItem === item) closeAllMenus();
      }, 150);
    }
  });

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const justHoveredOpen = item.classList.contains("is-open") && Date.now() - lastHoverOpenAt < 450;
    if (justHoveredOpen) return;
    if (item.classList.contains("is-open")) {
      closeAllMenus();
    } else {
      openMenu(item);
    }
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".site-header")) closeAllMenus();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAllMenus();
    closeDrawers();
    searchBar.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  }
});

// Search Bar
searchToggle.addEventListener("click", () => {
  const willOpen = searchBar.hidden;
  closeAllMenus();
  searchBar.hidden = !willOpen;
  searchToggle.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    searchInput.focus();
    renderSearchResults(searchInput.value, searchResults, false);
  }
});

searchClose.addEventListener("click", () => {
  searchBar.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
});

function renderSearchResults(query, container, compact) {
  const q = query.trim().toLowerCase();
  const matches = q
    ? PAGES.filter((p) => p.title.toLowerCase().includes(q) || p.path.toLowerCase().includes(q) || p.section.toLowerCase().includes(q))
    : PAGES.filter((p) => ["/cricket-equipment/cricket-bats/english-willow-cricket-bats/", "/cricket-equipment/cricket-kits/complete-cricket-kit-sets/", "/brands/sg-cricket/", "/buying-guides/cricket-bat-size-guide/", "/cricket-equipment/cricket-protective-gear/cricket-helmets/", "/offers/cricket-bat-offers/"].includes(p.path));

  if (!matches.length) {
    container.innerHTML = `<span style="font-size:13px;color:#6f7d76;">No matching page found for "${escapeHtml(query)}".</span>`;
    return;
  }

  container.innerHTML = matches.slice(0, compact ? 6 : 8).map((p) => compact
    ? `<a href="${p.path}" data-route="${p.path}">${escapeHtml(p.title)}</a>`
    : `<a href="${p.path}" data-route="${p.path}" class="search-result-item"><strong>${escapeHtml(p.title)}</strong><span>${escapeHtml(p.section)} &bull; ${escapeHtml(p.path)}</span></a>`
  ).join("");
}

searchInput.addEventListener("input", () => renderSearchResults(searchInput.value, searchResults, false));
mobileSearchInput.addEventListener("input", () => {
  if (!mobileSearchInput.value.trim()) {
    mobileSearchResults.innerHTML = "";
    return;
  }
  renderSearchResults(mobileSearchInput.value, mobileSearchResults, true);
});

// Drawers & toolbar demos
mobileOpenBtn.addEventListener("click", openMobileDrawer);
mobileCloseBtn.addEventListener("click", closeDrawers);
cartToggle.addEventListener("click", openCartDrawer);
cartClose.addEventListener("click", closeDrawers);
backdrop.addEventListener("click", closeDrawers);

document.getElementById("open-mega-demo").addEventListener("click", (e) => {
  e.stopPropagation();
  window.scrollTo({ top: 0, behavior: "smooth" });
  const equipItem = document.querySelector('.nav-item[data-menu="equipment"]');
  if (window.matchMedia("(min-width: 1025px)").matches && equipItem) {
    openMenu(equipItem);
  } else {
    openMobileDrawer();
  }
});

document.getElementById("open-mobile-demo").addEventListener("click", openMobileDrawer);

// Build Mobile Accordion Tree
function renderMobileTree() {
  mobileNavBody.innerHTML = MOBILE_TREE.map((node) => {
    if (node.path) {
      return `<a href="${node.path}" data-route="${node.path}" class="mobile-direct-link">${escapeHtml(node.label)}</a>`;
    }
    let body = `<a href="${node.hub}" data-route="${node.hub}" class="mobile-hub-link">${escapeHtml(node.hubText)}</a>`;
    if (node.groups) {
      body += node.groups.map((g) => `
        <div class="mobile-sub-cat">
          <a href="${g.path}" data-route="${g.path}" class="mobile-sub-title">${escapeHtml(g.title)}</a>
          ${g.items.length ? `<ul>${g.items.map(([t, p]) => `<li><a href="${p}" data-route="${p}">${escapeHtml(t)}</a></li>`).join("")}</ul>` : ""}
        </div>
      `).join("");
    }
    if (node.flat) {
      body += `<ul class="mobile-flat-list">${node.flat.map(([t, p]) => `<li><a href="${p}" data-route="${p}">${escapeHtml(t)}</a></li>`).join("")}</ul>`;
    }
    return `<details class="mobile-acc"><summary>${escapeHtml(node.label)}</summary><div class="mobile-acc-body">${body}</div></details>`;
  }).join("");
}

// Render Route Preview Stage
function renderStage(path) {
  const page = PAGE_MAP.get(path) || PAGES[0];
  currentPath = page.path;

  // Breadcrumbs
  if (page.path === "/") {
    breadcrumbBar.hidden = true;
  } else {
    breadcrumbBar.hidden = false;
    const items = [...page.breadcrumbs, { t: page.title, p: page.path }];
    breadcrumbsList.innerHTML = items.map((c, idx) => idx === items.length - 1
      ? `<li aria-current="page">${escapeHtml(c.t)}</li>`
      : `<li><a href="${c.p}" data-route="${c.p}">${escapeHtml(c.t)}</a></li>`
    ).join("");
  }

  if (page.path === "/") {
    pageStage.innerHTML = `
      <div class="hero-card">
        <div>
          <span class="hero-eyebrow">CricNova &bull; Semantic SEO Navigation</span>
          <h1>Every Cricket Equipment Page, 1 to 2 Clicks Away.</h1>
          <p>
            This live header, mega menu, mobile drawer, mini-cart, and footer organize all 74 CricNova pages around your Central Entity (<strong>Cricket Equipment</strong>) and Central Search Intent (<strong>Purchasing Cricket Equipment</strong>).
          </p>
          <div class="hero-cta-row">
            <a href="/cricket-equipment/" data-route="/cricket-equipment/" class="btn btn-primary">Shop All Cricket Equipment</a>
            <a href="/buying-guides/cricket-bat-buying-guide/" data-route="/buying-guides/cricket-bat-buying-guide/" class="btn btn-ghost">Explore Buying Guides</a>
          </div>
        </div>
        <div class="hero-metrics">
          <div class="metric-box"><strong>74</strong><span>Total mapped pages</span></div>
          <div class="metric-box"><strong>6</strong><span>Primary header items</span></div>
          <div class="metric-box"><strong>1–2</strong><span>Max click depth to money pages</span></div>
          <div class="metric-box"><strong>4</strong><span>Header-only noindex utilities</span></div>
        </div>
      </div>
    `;
  } else {
    const robotsClass = page.robots.startsWith("noindex") ? "badge-noindex" : "badge-index";
    const relatedChips = (page.related || [])
      .map((rp) => PAGE_MAP.get(rp))
      .filter(Boolean)
      .map((rp) => `<a href="${rp.path}" data-route="${rp.path}" class="link-chip">${escapeHtml(rp.title)} &rarr;</a>`)
      .join("");

    pageStage.innerHTML = `
      <div class="route-card">
        <div class="route-meta-row">
          <span class="badge badge-section">${escapeHtml(page.section)}</span>
          <span class="badge ${robotsClass}">${escapeHtml(page.robots)}</span>
          <span class="route-url">${escapeHtml(page.path)}</span>
        </div>
        <h1>${escapeHtml(page.title)}</h1>
        <p>${escapeHtml(page.note)}</p>
        <div class="route-related">
          <div class="route-related-title">Contextual Internal Links (Click to Navigate)</div>
          <div class="chip-list">
            ${relatedChips}
            <a href="/" data-route="/" class="link-chip">&larr; Back to Home</a>
          </div>
        </div>
      </div>
    `;
  }

  renderDirectory();
}

// Filters & Directory
function renderFilters() {
  filtersEl.innerHTML = SECTIONS.map((sec) => {
    const count = sec === "All" ? PAGES.length : PAGES.filter((p) => p.section === sec).length;
    return `<button type="button" class="filter-pill ${sec === activeSection ? "is-active" : ""}" data-section="${escapeHtml(sec)}">${escapeHtml(sec)} (${count})</button>`;
  }).join("");
}

function renderDirectory() {
  const list = activeSection === "All" ? PAGES : PAGES.filter((p) => p.section === activeSection);
  directoryGrid.innerHTML = list.map((p) => `
    <a href="${p.path}" data-route="${p.path}" class="dir-card ${p.path === currentPath ? "is-current" : ""}">
      <div class="dir-card-top">
        <span class="dir-card-sec">${escapeHtml(p.section)}</span>
        <span class="badge ${p.robots.startsWith("noindex") ? "badge-noindex" : "badge-index"}">${p.robots.startsWith("noindex") ? "noindex" : "index"}</span>
      </div>
      <span class="dir-card-title">${escapeHtml(p.title)}</span>
      <span class="dir-card-url">${escapeHtml(p.path)}</span>
    </a>
  `).join("");
}

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-pill");
  if (!btn) return;
  activeSection = btn.dataset.section;
  renderFilters();
  renderDirectory();
});

// Intercept data-route clicks for instant live preview navigation
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-route]");
  if (!link) return;
  e.preventDefault();
  const route = link.getAttribute("data-route");
  closeAllMenus();
  closeDrawers();
  searchBar.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
  renderStage(route);
  window.location.hash = `#${route}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initial load (supports direct hash routes)
renderMobileTree();
renderFilters();
const initialHash = window.location.hash ? window.location.hash.slice(1) : "/";
renderStage(PAGE_MAP.has(initialHash) ? initialHash : "/");
