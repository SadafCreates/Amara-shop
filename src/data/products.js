// Replace `image` with real product photography paths (e.g. /images/xxx.jpg) when ready.
// Using Unsplash source placeholders keyed by search terms — swap freely.

export const CATEGORIES = ['All', 'Apparel', 'Accessories', 'Home', 'Skin']

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Wide-Sleeve Linen Shirt',
    category: 'Apparel',
    price: 128,
    compareAt: null,
    tag: 'Bestseller',
    color: 'Bone',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'Cut from washed European linen with a dropped shoulder and wide sleeve for a considered, unhurried silhouette. Made in small batches.',
    details: ['100% European linen', 'Mother-of-pearl buttons', 'Made in Portugal', 'Line dry recommended'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'p2',
    name: 'Structured Tote — Umber',
    category: 'Accessories',
    price: 214,
    compareAt: 260,
    tag: 'Limited',
    color: 'Umber',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'Full-grain vegetable-tanned leather that deepens in tone with wear. Structured base, hand-stitched gussets, brass hardware.',
    details: ['Full-grain leather', 'Brass hardware', 'Interior zip pocket', 'Dust bag included'],
    sizes: ['One Size'],
  },
  {
    id: 'p3',
    name: 'Ribbed Merino Vest',
    category: 'Apparel',
    price: 96,
    compareAt: null,
    tag: null,
    color: 'Moss',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'A layering staple in fine-gauge merino, ribbed throughout for shape retention. Designed to sit close without clinging.',
    details: ['100% merino wool', 'Ribbed knit construction', 'Hand wash cold', 'Made in Italy'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'p4',
    name: 'Hand-Thrown Stoneware Vase',
    category: 'Home',
    price: 68,
    compareAt: null,
    tag: 'New',
    color: 'Sand',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'Each vase is thrown by hand, so no two are exactly alike — expect gentle variation in glaze pooling and form.',
    details: ['Stoneware clay', 'Food-safe glaze', 'Hand wash only', '9in height'],
    sizes: ['One Size'],
  },
  {
    id: 'p5',
    name: 'Barrel-Leg Trouser',
    category: 'Apparel',
    price: 148,
    compareAt: null,
    tag: null,
    color: 'Clay',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'A high-rise trouser with a soft barrel curve through the leg. Heavyweight cotton twill that holds its shape through the day.',
    details: ['Cotton twill', 'Side seam pockets', 'Hidden hook closure', 'Made in Portugal'],
    sizes: ['24', '25', '26', '27', '28', '29', '30'],
  },
  {
    id: 'p6',
    name: 'Facial Oil — Calendula & Fig',
    category: 'Skin',
    price: 54,
    compareAt: null,
    tag: 'Bestseller',
    color: null,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'A fast-absorbing facial oil blended with calendula, fig leaf and squalane. Formulated without synthetic fragrance.',
    details: ['30ml amber glass bottle', 'Cold-pressed botanicals', 'Cruelty-free', 'Made in small batches'],
    sizes: ['30ml', '50ml'],
  },
  {
    id: 'p7',
    name: 'Wool Overshirt',
    category: 'Apparel',
    price: 176,
    compareAt: 210,
    tag: 'Sale',
    color: 'Charcoal',
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'A brushed wool-blend overshirt built for the in-between seasons. Boxy fit, dropped shoulder, patch pockets.',
    details: ['Wool-blend melton', 'Corozo buttons', 'Dry clean', 'Made in Portugal'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p8',
    name: 'Beeswax Taper Candles (Set of 4)',
    category: 'Home',
    price: 32,
    compareAt: null,
    tag: null,
    color: 'Honey',
    image: 'https://images.unsplash.com/photo-1602874801007-bd457d7e8b9b?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1602874801007-bd457d7e8b9b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602607203143-4e0c1a3f9d15?q=80&w=1200&auto=format&fit=crop',
    ],
    description:
      'Pure beeswax tapers with a clean, honeyed scent as they burn. Slow-burning and drip-resistant.',
    details: ['100% beeswax', 'Cotton wick', 'Approx. 8hr burn time each', 'Set of 4'],
    sizes: ['One Size'],
  },
]

export const getProductById = (id) => PRODUCTS.find((p) => p.id === id)
