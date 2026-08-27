/**
 * Base de datos de Lugares - Catacamas & UNAG
 * Enlaces directos exactos de Google Maps
 */

export const CATEGORIES = [
  { id: 'todos', name: 'Todos', icon: 'compass' },
  { id: 'restaurantes', name: 'Restaurantes', icon: 'utensils' },
  { id: 'bares', name: 'Bares', icon: 'beer' },
  { id: 'turistico', name: 'Turístico', icon: 'map-pin' }
];

export const PLACES = [
  // ==========================================
  // RESTAURANTES
  // ==========================================
  {
    id: 'restaurante-el-viejo-corral',
    name: 'Restaurante El Viejo Corral',
    category: 'restaurantes',
    categoryName: 'Restaurante',
    rating: 4.8,
    distance: 'Catacamas, Olancho',
    specialty: 'Comida típica, cortes de carne y asados tradicionales.',
    mapsUrl: 'https://maps.app.goo.gl/NDuSRCoJTDyrjuwk6',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    badge: '🥩 Asados Típicos'
  },
  {
    id: 'safari-grill-steak-house',
    name: 'Safari Grill Steak House',
    category: 'restaurantes',
    categoryName: 'Restaurante',
    rating: 4.9,
    distance: 'Catacamas, Olancho',
    specialty: 'Cortes de carne premium, parrilladas y hamburguesas.',
    mapsUrl: 'https://maps.app.goo.gl/rCrkyd8LeN8w4LSg8',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 Steak House'
  },
  {
    id: 'don-arturo-fire-meat',
    name: 'Don Arturo fire & meat',
    category: 'restaurantes',
    categoryName: 'Restaurante',
    rating: 4.8,
    distance: 'Catacamas, Olancho',
    specialty: 'Carnes al fuego, ahumados y asados gourmet.',
    mapsUrl: 'https://maps.app.goo.gl/DcP1jHqT9csF1hve9',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    badge: '🍖 Fuego & Carne'
  },
  {
    id: 'baruch',
    name: 'Baruch',
    category: 'restaurantes',
    categoryName: 'Restaurante',
    rating: 4.7,
    distance: 'Catacamas, Olancho',
    specialty: 'Variedad gastronómica a la carta y excelente ambiente.',
    mapsUrl: 'https://maps.app.goo.gl/uYNuKnUhDE1BKTFq8',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    badge: '✨ Gastronomía'
  },

  // ==========================================
  // BARES
  // ==========================================
  {
    id: 'pikikas-bar-and-grill',
    name: 'PIKIKAS BAR AND GRILL',
    category: 'bares',
    categoryName: 'Bar & Grill',
    rating: 4.7,
    distance: 'Catacamas, Olancho',
    specialty: 'Alitas, parrilladas, bebidas frías y buen ambiente.',
    mapsUrl: 'https://maps.app.goo.gl/q4Z5fJ9CEze1Euke9',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    badge: '🍗 Alitas & Grill'
  },
  {
    id: 'azotea-sports-bar-lounge',
    name: 'AZOTEA SPORTS BAR & LOUNGE',
    category: 'bares',
    categoryName: 'Sports Bar & Lounge',
    rating: 4.8,
    distance: 'Catacamas, Olancho',
    specialty: 'Terraza lounge, coctelería y eventos deportivos.',
    mapsUrl: 'https://maps.app.goo.gl/QGcrEwxU1DfkyLJA7',
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80',
    badge: '🍹 Terraza Lounge'
  },
  {
    id: 'bukanas-bar-grill',
    name: "Bukana's Bar & Grill",
    category: 'bares',
    categoryName: 'Bar & Grill',
    rating: 4.7,
    distance: 'Catacamas, Olancho',
    specialty: 'Cervezas, cócteles, snacks y música.',
    mapsUrl: 'https://maps.app.goo.gl/uzMbygTdN9vBEwxT8',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    badge: '🎶 Música & Bar'
  },
  {
    id: 'bar-la-terraza',
    name: 'Bar La Terraza',
    category: 'bares',
    categoryName: 'Bar',
    rating: 4.6,
    distance: 'Catacamas, Olancho',
    specialty: 'Ambiente al aire libre para disfrutar tragos y amigos.',
    mapsUrl: 'https://maps.app.goo.gl/HxDFNuS6fz7dLzYZ7',
    image: 'https://images.unsplash.com/photo-1538488881522-4326c36297ce?auto=format&fit=crop&w=800&q=80',
    badge: '🌆 Al Aire Libre'
  },

  // ==========================================
  // TURISTICO
  // ==========================================
  {
    id: 'parque-felix-m-reyes',
    name: 'Parque Felix M. Reyes',
    category: 'turistico',
    categoryName: 'Turístico',
    rating: 4.9,
    distance: 'Centro de Catacamas',
    specialty: 'Parque central histórico de Catacamas.',
    mapsUrl: 'https://maps.app.goo.gl/AnKUQFKnsap8Ra4q9',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80',
    badge: '🌳 Parque Central'
  },
  {
    id: 'iglesia-san-francisco-de-asis',
    name: 'Iglesia San Francisco de Asis',
    category: 'turistico',
    categoryName: 'Turístico',
    rating: 4.9,
    distance: 'Centro de Catacamas',
    specialty: 'Histórica parroquia católica colonial.',
    mapsUrl: 'https://maps.app.goo.gl/jd9ncMLGvgXgUaqz5',
    image: 'https://images.unsplash.com/photo-1548625361-195fe578fa61?auto=format&fit=crop&w=800&q=80',
    badge: '⛪ Templo Colonial'
  },
  {
    id: 'cerro-la-cruz',
    name: 'Cerro la cruz',
    category: 'turistico',
    categoryName: 'Turístico',
    rating: 4.9,
    distance: 'Mirador de Catacamas',
    specialty: 'Mirador panorámico con escalinatas sobre el valle.',
    mapsUrl: 'https://maps.app.goo.gl/p4H8DkdSHa4tSSsd9',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    badge: '⛰️ Mirador Panorámico'
  },
  {
    id: 'cuevas-de-talgua',
    name: 'Cuevas de Talgua',
    category: 'turistico',
    categoryName: 'Turístico',
    rating: 5.0,
    distance: 'A 10 km de Catacamas',
    specialty: 'Parque eco-arqueológico y cavernas milenarias.',
    mapsUrl: 'https://maps.app.goo.gl/AiSLHh9ZcNNUFqY4A',
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80',
    badge: '🦇 Cavernas Arqueológicas'
  }
];
