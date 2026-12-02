export interface ShowcaseCard {
  id: string;
  title: string;
  description?: string;
  image: string;
}

export interface SolutionSection {
  tab: string;
  title: string;
  subtitle: string;
  cards: ShowcaseCard[];
}

export const ALL_TAB = "All Solutions";

export const solutionSections: SolutionSection[] = [
  {
    tab: "Modular Kitchens",
    title: "Modular Kitchens",
    subtitle: "Kitchens designed around the way you cook.",
    cards: [
      {
        id: "k-l-shaped",
        title: "L-Shaped",
        description: "Uses two walls and a corner; works well in most Indian homes.",
        image: "/images/site/kitchen-l-shaped.webp",
      },
      {
        id: "k-u-shaped",
        title: "U-Shaped",
        description: "Counter on three sides, with the most storage and workspace.",
        image: "/images/site/kitchen-u-shaped.webp",
      },
      {
        id: "k-parallel",
        title: "Parallel",
        description: "Two facing counters; efficient for long, narrow kitchens.",
        image: "/images/site/kitchen-parallel.webp",
      },
      {
        id: "k-straight",
        title: "Straight / Single-wall",
        description: "Everything along one wall, ideal for compact flats.",
        image: "/images/site/kitchen-straight.webp",
      },
      {
        id: "k-island",
        title: "Island",
        description: "A free-standing counter for open-plan homes and family time.",
        image: "/images/site/kitchen-island.webp",
      },
      {
        id: "k-peninsula",
        title: "G-Shaped / Peninsula",
        description: "A U-shape with an extra counter arm for breakfast or serving.",
        image: "/images/site/kitchen-g-shaped.webp",
      },
    ],
  },
  {
    tab: "Wardrobes",
    title: "Wardrobes",
    subtitle: "Custom bedroom storage planned around your space and daily routine.",
    cards: [
      {
        id: "w-sliding",
        title: "Sliding wardrobes",
        description: "Save space in compact bedrooms.",
        image: "/images/site/cat-wardrobe-fitted.jpg",
      },
      {
        id: "w-hinged",
        title: "Hinged wardrobes",
        description: "Classic, with full access to the inside.",
        image: "/images/site/cat-wardrobe-hinged.jpg",
      },
      {
        id: "w-walkin",
        title: "Walk-in wardrobes",
        description: "Open storage for larger master bedrooms.",
        image: "/images/site/cat-wardrobe-walkin.jpg",
      },
      {
        id: "w-loft",
        title: "Loft & overhead units",
        description: "Extra storage up to the ceiling.",
        image: "/images/site/cat-wardrobe-interiors.jpg",
      },
    ],
  },
  {
    tab: "Doors",
    title: "Doors",
    subtitle: "Engineered doors for entrances, rooms, balconies, and bathrooms.",
    cards: [
      {
        id: "d-entrance",
        title: "Main entrance doors",
        description: "Solid architectural entrances built for security and welcome.",
        image: "/images/site/cat-door-entrance.jpg",
      },
      {
        id: "d-bedroom",
        title: "Room / bedroom doors",
        description: "Flush and panelled bedroom doors with acoustic seals.",
        image: "/images/site/cat-door-interior.jpg",
      },
      {
        id: "d-sliding",
        title: "Sliding & pocket doors",
        description: "Space-saving glazed and partitioned doorway systems.",
        image: "/images/site/cat-door-sliding.jpg",
      },
      {
        id: "d-bathroom",
        title: "Bathroom doors",
        description: "Moisture-resistant WPC and glass-insert doors for wet areas.",
        image: "/images/site/cur-b-bright.jpg",
      },
    ],
  },
  {
    tab: "System Aluminium Windows (WAW)",
    title: "System Aluminium Windows (WAW)",
    subtitle: "Slim-frame architectural System Aluminium windows and terrace doors by WAW.",
    cards: [
      {
        id: "waw-sliding",
        title: "Sliding windows",
        description: "Space-saving and easy to use, the most popular choice in apartments.",
        image: "/images/site/cat-window-sliding.jpg",
      },
      {
        id: "waw-casement",
        title: "Casement windows",
        description: "Open outward for full ventilation and a tight seal.",
        image: "/images/site/cat-waw-casement.jpg",
      },
      {
        id: "waw-fixed",
        title: "Fixed windows",
        description: "For light and views where you don't need ventilation.",
        image: "/images/site/cur-d-facade.jpg",
      },
      {
        id: "waw-slide-fold",
        title: "Slide & fold / sliding doors",
        description: "For balconies and terraces.",
        image: "/images/site/cur-d-garden.jpg",
      },
      {
        id: "waw-top-hung",
        title: "Top-hung / ventilators",
        description: "Small windows for bathrooms and kitchens.",
        image: "/images/site/cat-waw-louvers.jpg",
      },
    ],
  },
  {
    tab: "uPVC Windows (Ambiiance)",
    title: "uPVC Windows (Ambiiance)",
    subtitle: "Multi-chamber acoustic and weather-resistant uPVC windows by Ambiiance.",
    cards: [
      {
        id: "upvc-sliding",
        title: "Sliding windows",
        description: "Smooth multi-track sliding glazed frames for everyday breeze.",
        image: "/images/site/cur-d-glass.jpg",
      },
      {
        id: "upvc-casement",
        title: "Casement windows",
        description: "Fusion-welded outward opening frames with tight weather seals.",
        image: "/images/site/cat-window-casement.jpg",
      },
      {
        id: "upvc-tilt-turn",
        title: "Tilt & turn windows",
        description: "Dual-action inward ventilation and effortless glass cleaning.",
        image: "/images/site/cat-upvc-tilt-turn.jpg",
      },
      {
        id: "upvc-fixed-combo",
        title: "Fixed & combination windows",
        description: "Panoramic bay and floor-to-ceiling glazing combinations.",
        image: "/images/site/cat-upvc-bay.jpg",
      },
      {
        id: "upvc-balcony",
        title: "Balcony sliding doors",
        description: "Wide clear-span uPVC sliding doors connecting living areas outdoors.",
        image: "/images/site/cat-upvc-door.jpg",
      },
    ],
  },
  {
    tab: "Glass Railings",
    title: "Glass Railings",
    subtitle: "Railings: balcony, staircase, terrace.",
    cards: [
      {
        id: "gr-balcony",
        title: "Balcony railings",
        description: "Toughened glass with clean SS316 spigot or channel mounting.",
        image: "/images/site/cat-railing-spigot.jpg",
      },
      {
        id: "gr-staircase",
        title: "Staircase railings",
        description: "Frameless staircase balustrades with sleek handrails.",
        image: "/images/site/cat-railing-staircase.jpg",
      },
      {
        id: "gr-terrace",
        title: "Terrace railings",
        description: "Uninterrupted views built for exterior terrace safety.",
        image: "/images/site/cat-railing-channel.jpg",
      },
    ],
  },
  {
    tab: "Insect Blinds",
    title: "Insect Blinds",
    subtitle: "Insect blinds: pleated, sliding, roll-up, fixed mesh.",
    cards: [
      {
        id: "ib-pleated",
        title: "Pleated screens",
        description: "Collapsible low-track pleated mesh for balconies and doors.",
        image: "/images/site/cat-insect-pleated.jpg",
      },
      {
        id: "ib-sliding",
        title: "Sliding & zipline mesh",
        description: "Pet-friendly side-track screens for wide patio openings.",
        image: "/images/site/cat-insect-zipline.jpg",
      },
      {
        id: "ib-rollup",
        title: "Roll-up & motorized screens",
        description: "Compact overhead cassette and remote-controlled insect blinds.",
        image: "/images/site/cat-insect-motorized.jpg",
      },
      {
        id: "ib-fixed",
        title: "Fixed & security mesh",
        description: "High-tensile fixed mesh panels for clear airflow and safety.",
        image: "/images/site/cat-insect-security.jpg",
      },
    ],
  },
  {
    tab: "Appliances & Accessories",
    title: "Appliances & Accessories",
    subtitle:
      "Appliances & accessories: chimneys, hobs, built-in ovens, tandem drawers, corner units, tall pull-outs.",
    cards: [
      {
        id: "aa-chimneys",
        title: "Chimneys",
        description: "High-suction kitchen hoods integrated into your overhead cabinetry.",
        image: "/images/site/cat-app-chimney.jpg",
      },
      {
        id: "aa-hobs",
        title: "Hobs",
        description: "Built-in brass-burner glass hobs with flame-failure safety.",
        image: "/images/site/cat-app-hob.jpg",
      },
      {
        id: "aa-ovens",
        title: "Built-in ovens",
        description: "Flush-fitted convection ovens and microwaves in tall units.",
        image: "/images/site/cat-app-oven.jpg",
      },
      {
        id: "aa-tandem",
        title: "Tandem drawers & organizers",
        description: "Soft-close cutlery trays, under-sink units, and organizer drawers.",
        image: "/images/site/cat-acc-spice.jpg",
      },
      {
        id: "aa-corners-pullouts",
        title: "Corner units & tall pull-outs",
        description: "Heavy-duty larder pull-outs and full-swing blind corner baskets.",
        image: "/images/site/cat-acc-pantry.jpg",
      },
    ],
  },
];
