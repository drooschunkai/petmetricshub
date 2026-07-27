// =========================================================================
// CAT BREEDS DATASET
// =========================================================================
const CAT_BREEDS = [
  {
    id: 'abyssinian',
    name: 'Abyssinian Cat',
    otherName: 'Bunny cat',
    lifeExpectancy: 'Between 13 and 15 years',
    temperament: ['Affectionate', 'Playful', 'Intelligent', 'Active'],
    sizeFemale: 'Approximately 12 in',
    sizeMale: 'Approximately 12 in',
    weightFemale: 'Between 7 and 9 lb',
    weightMale: 'Between 9 and 11 lb',
    coatColors: [
      { name: 'Brown', hex: '#5c3a21' },
      { name: 'Red', hex: '#d97706' },
      { name: 'Cream', hex: '#fde68a' },
      { name: 'Blue', hex: '#475569' }
    ],
    coatType: 'Short',
    eyeColors: [
      { name: 'Green', hex: '#10b981' },
      { name: 'Yellow', hex: '#eab308' },
      { name: 'Brown', hex: '#78350f' }
    ],
    price: 'The Abyssinian Cat costs approximately £300 - £800',
    introBio: 'Some people say these cats are the spitting image of the Felis lybica, the ancient African ancestor of the modern domestic cat. Others say their face, large ears, and almond-shaped eyes make them look like a tiny wild puma.',
    adultImage: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'bengal',
    name: 'Bengal Cat',
    otherName: 'Leopard cat hybrid',
    lifeExpectancy: 'Between 12 and 16 years',
    temperament: ['Energetic', 'Playful', 'Curious', 'Intelligent'],
    sizeFemale: 'Approximately 10 - 12 in',
    sizeMale: 'Approximately 12 - 14 in',
    weightFemale: 'Between 8 and 10 lb',
    weightMale: 'Between 10 and 15 lb',
    coatColors: [
      { name: 'Spotted Gold', hex: '#b45309' },
      { name: 'Snow Marble', hex: '#e2e8f0' },
      { name: 'Charcoal', hex: '#334155' }
    ],
    coatType: 'Short / Pelt-like',
    eyeColors: [
      { name: 'Green', hex: '#10b981' },
      { name: 'Gold', hex: '#f59e0b' }
    ],
    price: 'The Bengal Cat costs approximately £600 - £1,800',
    introBio: 'Famous for their rosette patterns resembling wild leopards, Bengals are athletic, vocal, and often love playing in water!',
    adultImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'british-shorthair',
    name: 'British Shorthair',
    otherName: 'Teddy Bear Cat',
    lifeExpectancy: 'Between 12 and 20 years',
    temperament: ['Calm', 'Affectionate', 'Easygoing', 'Loyal'],
    sizeFemale: 'Approximately 11 in',
    sizeMale: 'Approximately 12 in',
    weightFemale: 'Between 7 and 12 lb',
    weightMale: 'Between 9 and 17 lb',
    coatColors: [
      { name: 'Blue Gray', hex: '#64748b' },
      { name: 'Silver Tabby', hex: '#94a3b8' },
      { name: 'Golden', hex: '#d97706' }
    ],
    coatType: 'Dense Short',
    eyeColors: [
      { name: 'Copper / Orange', hex: '#ea580c' },
      { name: 'Gold', hex: '#eab308' }
    ],
    price: 'The British Shorthair costs approximately £400 - £1,000',
    introBio: 'Plush round faces and calm demeanor make the British Shorthair one of the most beloved family feline breeds in the world.',
    adultImage: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'maine-coon',
    name: 'Maine Coon',
    otherName: 'Gentle Giant',
    lifeExpectancy: 'Between 12 and 15 years',
    temperament: ['Gentle', 'Friendly', 'Sociable', 'Playful'],
    sizeFemale: 'Approximately 10 - 14 in',
    sizeMale: 'Approximately 12 - 16 in',
    weightFemale: 'Between 8 and 12 lb',
    weightMale: 'Between 13 and 20+ lb',
    coatColors: [
      { name: 'Brown Tabby', hex: '#78350f' },
      { name: 'Silver', hex: '#cbd5e1' },
      { name: 'Red / Cream', hex: '#f97316' },
      { name: 'Black', hex: '#1e293b' }
    ],
    coatType: 'Heavy Long / Tufted',
    eyeColors: [
      { name: 'Green', hex: '#10b981' },
      { name: 'Gold', hex: '#eab308' },
      { name: 'Copper', hex: '#c2410c' }
    ],
    price: 'The Maine Coon costs approximately £800 - £1,500',
    introBio: 'One of the largest domestic cat breeds, famous for their bushy tails, ear tufts, and gentle dog-like affection.',
    adultImage: 'https://images.unsplash.com/photo-1586289883499-f11d28aaf52f?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'persian',
    name: 'Persian Cat',
    otherName: 'Longhair Persian',
    lifeExpectancy: 'Between 12 and 17 years',
    temperament: ['Quiet', 'Sweet', 'Relaxed', 'Affectionate'],
    sizeFemale: 'Approximately 10 in',
    sizeMale: 'Approximately 11 in',
    weightFemale: 'Between 7 and 10 lb',
    weightMale: 'Between 9 and 14 lb',
    coatColors: [
      { name: 'White', hex: '#f8fafc' },
      { name: 'Silver / Chinchilla', hex: '#e2e8f0' },
      { name: 'Cream', hex: '#fef08a' }
    ],
    coatType: 'Ultra Long & Flowing',
    eyeColors: [
      { name: 'Deep Blue', hex: '#0284c7' },
      { name: 'Copper', hex: '#ea580c' }
    ],
    price: 'The Persian Cat costs approximately £500 - £1,200',
    introBio: 'Renowned for their sweet doll-like expression, luxurious coats, and peaceful lap-cat disposition.',
    adultImage: 'https://images.unsplash.com/photo-1617895153857-82fe29ada94f?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'ragdoll',
    name: 'Ragdoll',
    otherName: 'Puppycat',
    lifeExpectancy: 'Between 12 and 17 years',
    temperament: ['Affectionate', 'Docile', 'Placid', 'Lap cat'],
    sizeFemale: 'Approximately 10 - 12 in',
    sizeMale: 'Approximately 11 - 13 in',
    weightFemale: 'Between 10 and 15 lb',
    weightMale: 'Between 15 and 20 lb',
    coatColors: [
      { name: 'Seal Point', hex: '#451a03' },
      { name: 'Blue Point', hex: '#64748b' },
      { name: 'Chocolate', hex: '#78350f' }
    ],
    coatType: 'Semi-Long Silky',
    eyeColors: [
      { name: 'Striking Blue', hex: '#0284c7' }
    ],
    price: 'The Ragdoll costs approximately £700 - £1,400',
    introBio: 'Famous for going limp with pleasure when held in human arms. They feature mesmerising blue eyes and gentle nature.',
    adultImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'birman',
    name: 'Birman',
    otherName: 'Sacred Cat of Burma',
    lifeExpectancy: 'Between 12 and 16 years',
    temperament: ['Gentle', 'Affectionate', 'Quiet', 'Social'],
    sizeFemale: 'Approximately 8 - 10 in',
    sizeMale: 'Approximately 9 - 11 in',
    weightFemale: 'Between 6 and 10 lb',
    weightMale: 'Between 10 and 15 lb',
    coatColors: [
      { name: 'Seal Point', hex: '#3f2314' },
      { name: 'Blue Point', hex: '#718096' },
      { name: 'Lilac', hex: '#a0aec0' }
    ],
    coatType: 'Semi-Long Silky',
    eyeColors: [
      { name: 'Deep Sapphire Blue', hex: '#1d4ed8' }
    ],
    price: 'The Birman costs approximately £600 - £1,100',
    introBio: 'Striking pointed coat with pure white gloves on all four paws, vibrant blue eyes, and sweet gentle personality.',
    adultImage: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'burmese',
    name: 'Burmese Cat',
    otherName: 'Copper Cat',
    lifeExpectancy: 'Between 16 and 18 years',
    temperament: ['People-oriented', 'Vocal', 'Playful', 'Affectionate'],
    sizeFemale: 'Approximately 9 - 11 in',
    sizeMale: 'Approximately 10 - 12 in',
    weightFemale: 'Between 6 and 9 lb',
    weightMale: 'Between 8 and 12 lb',
    coatColors: [
      { name: 'Sable / Brown', hex: '#451a03' },
      { name: 'Champagne', hex: '#fde047' },
      { name: 'Platinum', hex: '#cbd5e1' }
    ],
    coatType: 'Short Satin',
    eyeColors: [
      { name: 'Luminous Gold', hex: '#eab308' },
      { name: 'Yellow', hex: '#facc15' }
    ],
    price: 'The Burmese Cat costs approximately £500 - £1,000',
    introBio: 'Compacts and muscular with satin-like coats. Extremely social and known to stay playful throughout their long lives.',
    adultImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'russian-blue',
    name: 'Russian Blue',
    otherName: 'Archangel Cat',
    lifeExpectancy: 'Between 15 and 20 years',
    temperament: ['Reserved', 'Gentle', 'Loyal', 'Quiet'],
    sizeFemale: 'Approximately 9 - 10 in',
    sizeMale: 'Approximately 10 - 12 in',
    weightFemale: 'Between 7 and 10 lb',
    weightMale: 'Between 10 and 12 lb',
    coatColors: [
      { name: 'Silver Blue', hex: '#64748b' }
    ],
    coatType: 'Short Plush Double Coat',
    eyeColors: [
      { name: 'Vivid Emerald Green', hex: '#10b981' }
    ],
    price: 'The Russian Blue costs approximately £600 - £1,200',
    introBio: 'Famous for their shimmering silver-tipped blue coat, brilliant green eyes, and gentle, quiet elegance around family.',
    adultImage: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'scottish-fold',
    name: 'Scottish Fold',
    otherName: 'Lop-eared Cat',
    lifeExpectancy: 'Between 11 and 15 years',
    temperament: ['Sweet', 'Adaptable', 'Calm', 'Loving'],
    sizeFemale: 'Approximately 8 - 10 in',
    sizeMale: 'Approximately 9 - 11 in',
    weightFemale: 'Between 6 and 9 lb',
    weightMale: 'Between 9 and 13 lb',
    coatColors: [
      { name: 'Silver Tabby', hex: '#94a3b8' },
      { name: 'White', hex: '#f8fafc' },
      { name: 'Blue', hex: '#475569' }
    ],
    coatType: 'Short Dense',
    eyeColors: [
      { name: 'Gold', hex: '#eab308' },
      { name: 'Copper', hex: '#c2410c' }
    ],
    price: 'The Scottish Fold costs approximately £800 - £1,500',
    introBio: 'Recognisable by their uniquely folded ears giving them an owl-like appearance. Sweet-tempered and devoted to their human family.',
    adultImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'siamese',
    name: 'Siamese Cat',
    otherName: 'Meezer',
    lifeExpectancy: 'Between 15 and 20 years',
    temperament: ['Vocal', 'Affectionate', 'Intelligent', 'Social'],
    sizeFemale: 'Approximately 8 - 10 in',
    sizeMale: 'Approximately 10 - 12 in',
    weightFemale: 'Between 6 and 10 lb',
    weightMale: 'Between 8 and 12 lb',
    coatColors: [
      { name: 'Seal Point', hex: '#451a03' },
      { name: 'Chocolate Point', hex: '#78350f' },
      { name: 'Blue Point', hex: '#64748b' },
      { name: 'Lilac Point', hex: '#94a3b8' }
    ],
    coatType: 'Short Fine',
    eyeColors: [
      { name: 'Vivid Deep Blue', hex: '#0284c7' }
    ],
    price: 'The Siamese Cat costs approximately £400 - £900',
    introBio: 'One of the oldest and most vocal cat breeds, featuring sleek bodies, almond-shaped blue eyes, and striking color points.',
    adultImage: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'sphynx',
    name: 'Sphynx Cat',
    otherName: 'Hairless Cat',
    lifeExpectancy: 'Between 12 and 15 years',
    temperament: ['Extroverted', 'Warm', 'Affectionate', 'Curious'],
    sizeFemale: 'Approximately 8 - 10 in',
    sizeMale: 'Approximately 9 - 10 in',
    weightFemale: 'Between 6 and 9 lb',
    weightMale: 'Between 8 and 12 lb',
    coatColors: [
      { name: 'Pink / Peach Skin', hex: '#fecdd3' },
      { name: 'Dark Slate', hex: '#334155' }
    ],
    coatType: 'Hairless / Fine Down',
    eyeColors: [
      { name: 'Green', hex: '#10b981' },
      { name: 'Blue', hex: '#0284c7' },
      { name: 'Yellow', hex: '#eab308' }
    ],
    price: 'The Sphynx Cat costs approximately £900 - £1,800',
    introBio: 'Fascinating, hairless, heat-seeking cuddle lovers that form intense bonds with owners and love sleeping under warm blankets.',
    adultImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=80',
    kittenImage: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=700&q=80'
  }
];
