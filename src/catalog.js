export const colorHex = {
  Obsidian: '#101010',
  Bone: '#F2F0EB',
  'Slate Moss': '#737D70',
  Stone: '#B5AEA2',
  Steel: '#8C9EB0',
};

const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const products = [
  {
    id: '001',
    slug: 'heavyweight-box-tee',
    name: { en: 'Heavyweight Box Tee', es: 'Camiseta de corte boxy' },
    description: {
      en: 'A boxy tee with dropped shoulders and a straight body. No print. Part of CORE 001.',
      es: 'Una camiseta de corte boxy, con hombros caídos y cuerpo recto. Sin estampado. Parte de CORE 001.',
    },
    category: 'top',
    price: 55,
    colors: ['Obsidian', 'Bone', 'Slate Moss'],
    sizes: [...apparelSizes],
    image: 'tee',
    variantImages: { Bone: 'tee-bone', 'Slate Moss': 'tee-slate-moss' },
    details: {
      en: ['Unisex', 'Dropped shoulders', 'Straight boxy silhouette', 'No print'],
      es: ['Unisex', 'Hombros caídos', 'Silueta boxy recta', 'Sin estampado'],
    },
  },
  {
    id: '002',
    slug: 'structured-fleece-hoodie',
    name: { en: 'Structured Fleece Hoodie', es: 'Sudadera con capucha estructurada' },
    description: {
      en: 'A relaxed hoodie with a clean, stringless hood and ribbed cuffs. Part of CORE 001.',
      es: 'Una sudadera relajada con capucha sin cordones y puños acanalados. Parte de CORE 001.',
    },
    category: 'top',
    price: 110,
    colors: ['Obsidian', 'Slate Moss', 'Bone'],
    sizes: [...apparelSizes],
    image: 'hoodie',
    variantImages: { 'Slate Moss': 'hoodie-slate-moss', Bone: 'hoodie-bone' },
    details: {
      en: ['Unisex', 'Hood without drawstrings', 'Ribbed cuffs and hem', 'Relaxed silhouette'],
      es: ['Unisex', 'Capucha sin cordones', 'Puños y bajo acanalados', 'Silueta relajada'],
    },
  },
  {
    id: '003',
    slug: 'articulated-cargo-pant',
    name: { en: 'Articulated Cargo Pant', es: 'Pantalón cargo articulado' },
    description: {
      en: 'Cargo pants with a straight silhouette, belt loops and flap cargo pockets. Part of CORE 001.',
      es: 'Un pantalón cargo de silueta recta, con trabillas y bolsillos cargo con solapa. Parte de CORE 001.',
    },
    category: 'bottom',
    price: 105,
    colors: ['Obsidian', 'Stone'],
    sizes: [...apparelSizes],
    image: 'cargo',
    variantImages: { Stone: 'cargo-stone' },
    details: {
      en: ['Unisex', 'Button waistband with belt loops', 'Flap cargo pockets', 'Straight silhouette'],
      es: ['Unisex', 'Cintura con botón y trabillas', 'Bolsillos cargo con solapa', 'Silueta recta'],
    },
  },
  {
    id: '004',
    slug: 'technical-shell-jacket',
    name: { en: 'Technical Shell Jacket', es: 'Chaqueta shell técnica' },
    description: {
      en: 'A minimal shell jacket with a high collar, covered front closure and lower hand pockets. Part of CORE 001.',
      es: 'Una chaqueta shell minimalista con cuello alto, cierre frontal cubierto y bolsillos inferiores. Parte de CORE 001.',
    },
    category: 'top',
    price: 150,
    colors: ['Obsidian', 'Steel'],
    sizes: [...apparelSizes],
    image: 'jacket',
    details: {
      en: ['Unisex', 'High collar', 'Covered front closure', 'Lower hand pockets'],
      es: ['Unisex', 'Cuello alto', 'Cierre frontal cubierto', 'Bolsillos inferiores'],
    },
  },
  {
    id: '005',
    slug: 'relaxed-utility-short',
    name: { en: 'Relaxed Utility Short', es: 'Short utilitario relajado' },
    description: {
      en: 'Relaxed utility shorts with an elastic waist and side pockets. Part of CORE 001.',
      es: 'Un short utilitario relajado con cintura elástica y bolsillos laterales. Parte de CORE 001.',
    },
    category: 'bottom',
    price: 55,
    colors: ['Obsidian', 'Bone', 'Stone'],
    sizes: [...apparelSizes],
    image: 'shorts',
    details: {
      en: ['Unisex', 'Elastic waistband', 'Side pockets', 'Relaxed silhouette'],
      es: ['Unisex', 'Cintura elástica', 'Bolsillos laterales', 'Silueta relajada'],
    },
  },
  {
    id: '006',
    slug: '6-panel-twill-cap',
    name: { en: '6-Panel Twill Cap', es: 'Gorra de sarga de 6 paneles' },
    description: {
      en: 'A six-panel cap with tonal NVK embroidery and an adjustable 55–61 cm fit. Part of CORE 001.',
      es: 'Una gorra de seis paneles con bordado tonal NVK y ajuste regulable de 55–61 cm. Parte de CORE 001.',
    },
    category: 'accessory',
    price: 40,
    colors: ['Obsidian', 'Bone'],
    sizes: ['One size'],
    image: 'cap',
    details: {
      en: ['Unisex', 'Tonal NVK embroidery', 'Six-panel silhouette', 'Adjustable: 55–61 cm'],
      es: ['Unisex', 'Bordado tonal NVK', 'Silueta de seis paneles', 'Ajustable: 55–61 cm'],
    },
  },
];
