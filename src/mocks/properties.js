/*
 * Fictional data for the demo. Every text is in English and Arabic.
 * `cover` and `photos` are file names in `src/assets/properties`.
 */

export const FEATURES = {
  'ocean-terrace': {
    en: 'Expansive oceanfront terrace for outdoor entertaining',
    ar: 'تراس واسع على البحر يناسب استقبال الضيوف',
  },
  'gourmet-kitchen': {
    en: 'Gourmet kitchen with top-of-the-line appliances',
    ar: 'مطبخ فاخر بأحدث الأجهزة',
  },
  'beach-access': {
    en: 'Private beach access for morning strolls and sunset views',
    ar: 'مدخل خاص إلى الشاطئ للتنزه صباحًا ومشاهدة الغروب',
  },
  'master-suite': {
    en: 'Master suite with a spa-inspired bathroom and ocean-facing balcony',
    ar: 'جناح رئيسي بحمام على طراز السبا وشرفة تطل على البحر',
  },
  garage: { en: 'Private garage and ample storage space', ar: 'جراج خاص ومساحة تخزين كبيرة' },
  pool: { en: 'Heated swimming pool with a sun deck', ar: 'حمام سباحة مُدفأ حوله مساحة للتشمس' },
  garden: { en: 'Landscaped garden with outdoor seating', ar: 'حديقة منسقة بجلسات خارجية' },
  'city-views': {
    en: 'Floor-to-ceiling windows with skyline views',
    ar: 'نوافذ ممتدة من الأرض إلى السقف تطل على المدينة',
  },
  concierge: {
    en: '24-hour concierge and secure entry',
    ar: 'خدمة استقبال على مدار الساعة ومدخل مؤمّن',
  },
  gym: {
    en: "Residents' gym and shared rooftop lounge",
    ar: 'صالة رياضية للسكان وجلسة مشتركة على السطح',
  },
  transport: {
    en: 'Short walk to public transport, shops and cafes',
    ar: 'على بُعد خطوات من المواصلات والمتاجر والمقاهي',
  },
  fireplace: { en: 'Stone fireplace in the living room', ar: 'مدفأة حجرية في غرفة المعيشة' },
  'wood-floors': {
    en: 'Restored wood floors and exposed beams',
    ar: 'أرضيات خشبية مجددة وعوارض ظاهرة في السقف',
  },
  'open-plan': { en: 'Open-plan living and dining area', ar: 'غرفة معيشة وسفرة بتصميم مفتوح' },
  study: {
    en: 'Quiet study that works as a home office',
    ar: 'غرفة مكتب هادئة تصلح للعمل من المنزل',
  },
  'smart-home': { en: 'Smart lighting, heating and security', ar: 'إضاءة وتدفئة وحماية ذكية' },
  solar: { en: 'Solar panels and efficient insulation', ar: 'ألواح شمسية وعزل موفر للطاقة' },
  'family-room': {
    en: 'Family room that opens to the back yard',
    ar: 'غرفة عائلية تفتح على الفناء الخلفي',
  },
};

export const PROPERTIES = [
  {
    slug: 'seaside-serenity-villa',
    location: 'malibu',
    type: 'villa',
    category: 'coastal',
    price: 1_250_000,
    monthlyFee: 300,
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    year: 2018,
    cover: 'palm-villa',
    photos: [
      'white-villa',
      'open-living-room',
      'palm-villa',
      'resort-pool',
      'pool-terrace',
      'blue-living-room',
      'bright-living-room',
      'dining-kitchen',
      'bedroom',
    ],
    features: ['ocean-terrace', 'gourmet-kitchen', 'beach-access', 'master-suite', 'garage'],
    keywords: 'Seaside Serenity Villa Malibu, California فيلا سكون البحر ماليبو، كاليفورنيا',
    text: {
      en: {
        name: 'Seaside Serenity Villa',
        summary: 'Wake up to the soothing melody of waves. This beachfront villa offers',
        description:
          'Discover your own piece of paradise with the Seaside Serenity Villa. With an open floor plan, breathtaking ocean views from every room, and direct access to a pristine sandy beach, this property is the epitome of coastal living.',
      },
      ar: {
        name: 'فيلا سكون البحر',
        summary: 'استيقظ على صوت الأمواج الهادئ. تقدم لك هذه الفيلا على الشاطئ',
        description:
          'اكتشف جنتك الخاصة في فيلا سكون البحر. تصميم مفتوح، وإطلالات ساحرة على البحر من كل غرفة، ومدخل مباشر إلى شاطئ رملي نقي، لتعيش الحياة الساحلية بأجمل صورها.',
      },
    },
  },
  {
    slug: 'metropolitan-haven',
    location: 'new-york',
    type: 'apartment',
    category: 'urban',
    price: 650_000,
    monthlyFee: 450,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    year: 2021,
    cover: 'city-towers',
    photos: ['city-towers', 'bright-living-room', 'dining-kitchen', 'bedroom', 'blue-living-room'],
    features: ['city-views', 'concierge', 'gym', 'transport', 'smart-home'],
    keywords: 'Metropolitan Haven New York, New York ملاذ المدينة نيويورك، نيويورك',
    text: {
      en: {
        name: 'Metropolitan Haven',
        summary: 'Immerse yourself in the energy of the city. This modern apartment in the heart',
        description:
          'Metropolitan Haven puts the whole city within reach. Bright rooms, a quiet bedroom wing and shared spaces for residents make it an easy place to live, work and host friends.',
      },
      ar: {
        name: 'ملاذ المدينة',
        summary: 'عِش حيوية المدينة. شقة عصرية في قلب',
        description:
          'ملاذ المدينة يجعل كل شيء قريبًا منك. غرف مضيئة، وجناح نوم هادئ، ومساحات مشتركة للسكان، ليكون مكانًا مريحًا للسكن والعمل واستقبال الأصدقاء.',
      },
    },
  },
  {
    slug: 'rustic-retreat-cottage',
    location: 'aspen',
    type: 'cottage',
    category: 'countryside',
    price: 350_000,
    monthlyFee: 120,
    bedrooms: 3,
    bathrooms: 2,
    area: 1400,
    year: 1998,
    cover: 'dusk-tower',
    photos: ['dusk-tower', 'blue-living-room', 'dining-kitchen', 'bedroom', 'bright-living-room'],
    features: ['fireplace', 'wood-floors', 'garden', 'garage', 'family-room'],
    keywords: 'Rustic Retreat Cottage Aspen, Colorado كوخ الملاذ الريفي أسبن، كولورادو',
    text: {
      en: {
        name: 'Rustic Retreat Cottage',
        summary:
          'Find tranquility in the countryside. This charming cottage is nestled amidst rolling hills',
        description:
          'Rustic Retreat Cottage is made for slow mornings and long weekends. Warm wood, a stone fireplace and a garden with mountain air give it the calm of the countryside all year round.',
      },
      ar: {
        name: 'كوخ الملاذ الريفي',
        summary: 'اعثر على الهدوء في الريف. كوخ ساحر بين التلال الخضراء',
        description:
          'كوخ الملاذ الريفي مناسب للصباحات الهادئة والعطلات الطويلة. خشب دافئ، ومدفأة حجرية، وحديقة بهواء الجبال، ليمنحك هدوء الريف طوال العام.',
      },
    },
  },
  {
    slug: 'cliffside-glass-villa',
    location: 'malibu',
    type: 'villa',
    category: 'coastal',
    price: 2_850_000,
    monthlyFee: 600,
    bedrooms: 5,
    bathrooms: 5,
    area: 5200,
    year: 2022,
    cover: 'white-villa',
    photos: [
      'white-villa',
      'pool-terrace',
      'open-living-room',
      'dining-kitchen',
      'bedroom',
      'bright-living-room',
    ],
    features: ['ocean-terrace', 'pool', 'master-suite', 'smart-home', 'garage'],
    keywords: 'Cliffside Glass Villa Malibu, California فيلا الجرف الزجاجية ماليبو، كاليفورنيا',
    text: {
      en: {
        name: 'Cliffside Glass Villa',
        summary: 'Glass walls, a turquoise pool and the hills behind you. This new villa offers',
        description:
          'Cliffside Glass Villa opens on every side to light and water. Two floors of glass and white stone lead to a wide terrace and pool, with the bedrooms set quietly above.',
      },
      ar: {
        name: 'فيلا الجرف الزجاجية',
        summary: 'واجهات زجاجية وحمام سباحة فيروزي وتلال من خلفك. تقدم لك هذه الفيلا الجديدة',
        description:
          'فيلا الجرف الزجاجية مفتوحة على الضوء والماء من كل جانب. طابقان من الزجاج والحجر الأبيض يؤديان إلى تراس واسع وحمام سباحة، وغرف النوم في هدوء الطابق العلوي.',
      },
    },
  },
  {
    slug: 'skyline-blue-tower',
    location: 'chicago',
    type: 'apartment',
    category: 'urban',
    price: 890_000,
    monthlyFee: 520,
    bedrooms: 3,
    bathrooms: 2,
    area: 1750,
    year: 2016,
    cover: 'blue-towers',
    photos: ['blue-towers', 'open-living-room', 'dining-kitchen', 'bedroom', 'bright-living-room'],
    features: ['city-views', 'concierge', 'open-plan', 'gym', 'transport'],
    keywords: 'Skyline Blue Tower Chicago, Illinois برج الأفق الأزرق شيكاغو، إلينوي',
    text: {
      en: {
        name: 'Skyline Blue Tower',
        summary: 'High above the streets, with the skyline in every window. This apartment offers',
        description:
          'Skyline Blue Tower combines hotel-style service with a real home. The living and dining areas share one open space, and the bedrooms look out over the city lights.',
      },
      ar: {
        name: 'برج الأفق الأزرق',
        summary: 'أعلى من صخب الشوارع، وأفق المدينة في كل نافذة. تقدم لك هذه الشقة',
        description:
          'برج الأفق الأزرق يجمع بين خدمة الفنادق ودفء المنزل. المعيشة والسفرة في مساحة واحدة مفتوحة، وغرف النوم تطل على أضواء المدينة.',
      },
    },
  },
  {
    slug: 'lagoon-pool-residence',
    location: 'miami',
    type: 'townhouse',
    category: 'coastal',
    price: 720_000,
    monthlyFee: 380,
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    year: 2012,
    cover: 'resort-pool',
    photos: ['resort-pool', 'bright-living-room', 'dining-kitchen', 'bedroom', 'pool-terrace'],
    features: ['pool', 'garden', 'open-plan', 'gourmet-kitchen', 'transport'],
    keywords: 'Lagoon Pool Residence Miami, Florida مسكن البحيرة ميامي، فلوريدا',
    text: {
      en: {
        name: 'Lagoon Pool Residence',
        summary: 'Every day feels like a holiday here. This townhouse by the pool offers',
        description:
          'Lagoon Pool Residence is a three-floor townhouse in a green, gated community. Step out of the kitchen to the shared lagoon pool, or enjoy the balcony above it.',
      },
      ar: {
        name: 'مسكن البحيرة',
        summary: 'كل يوم هنا يشبه الإجازة. يقدم لك هذا التاون هاوس بجوار حمام السباحة',
        description:
          'مسكن البحيرة تاون هاوس من ثلاثة طوابق في مجمع سكني أخضر مغلق. اخرج من المطبخ إلى حمام السباحة المشترك، أو استمتع بالشرفة المطلة عليه.',
      },
    },
  },
  {
    slug: 'palm-deck-house',
    location: 'miami',
    type: 'villa',
    category: 'coastal',
    price: 1_480_000,
    monthlyFee: 350,
    bedrooms: 4,
    bathrooms: 4,
    area: 3100,
    year: 2009,
    cover: 'pool-terrace',
    photos: ['pool-terrace', 'resort-pool', 'blue-living-room', 'dining-kitchen', 'bedroom'],
    features: ['pool', 'garden', 'family-room', 'solar', 'garage'],
    keywords: 'Palm Deck House Miami, Florida بيت النخيل ميامي، فلوريدا',
    text: {
      en: {
        name: 'Palm Deck House',
        summary: 'A wide wooden deck, shade and blue water. This family villa offers',
        description:
          'Palm Deck House lives as much outside as inside. Glass doors fold open to the deck and private pool, and mature palms keep the garden cool in summer.',
      },
      ar: {
        name: 'بيت النخيل',
        summary: 'شرفة خشبية واسعة وظل وماء أزرق. تقدم لك هذه الفيلا العائلية',
        description:
          'بيت النخيل يعيش في الخارج بقدر ما يعيش في الداخل. أبواب زجاجية تنفتح على الشرفة وحمام السباحة الخاص، ونخيل كبير يحافظ على برودة الحديقة صيفًا.',
      },
    },
  },
  {
    slug: 'timber-loft',
    location: 'austin',
    type: 'apartment',
    category: 'urban',
    price: 480_000,
    monthlyFee: 210,
    bedrooms: 2,
    bathrooms: 1,
    area: 1150,
    year: 2005,
    cover: 'blue-living-room',
    photos: ['blue-living-room', 'dining-kitchen', 'bedroom', 'bright-living-room'],
    features: ['wood-floors', 'open-plan', 'city-views', 'transport', 'study'],
    keywords: 'Timber Loft Austin, Texas لوفت الخشب أوستن، تكساس',
    text: {
      en: {
        name: 'Timber Loft',
        summary: 'Warm wood, brick and one bold blue wall. This loft in the arts district offers',
        description:
          'Timber Loft keeps the character of an old workshop and adds the comfort of a new home. High ceilings and tall windows fill the main room with light from morning to evening.',
      },
      ar: {
        name: 'لوفت الخشب',
        summary: 'خشب دافئ وطوب ظاهر وحائط أزرق جريء. يقدم لك هذا اللوفت في حي الفنون',
        description:
          'لوفت الخشب يحتفظ بروح ورشة قديمة ويضيف إليها راحة المنزل الجديد. أسقف مرتفعة ونوافذ طويلة تملأ الغرفة الرئيسية بالضوء من الصباح إلى المساء.',
      },
    },
  },
  {
    slug: 'birch-family-home',
    location: 'seattle',
    type: 'townhouse',
    category: 'countryside',
    price: 940_000,
    monthlyFee: 180,
    bedrooms: 4,
    bathrooms: 3,
    area: 2700,
    year: 2014,
    cover: 'bright-living-room',
    photos: [
      'bright-living-room',
      'dining-kitchen',
      'bedroom',
      'open-living-room',
      'blue-living-room',
    ],
    features: ['family-room', 'garden', 'study', 'solar', 'garage'],
    keywords: 'Birch Family Home Seattle, Washington بيت البتولا العائلي سياتل، واشنطن',
    text: {
      en: {
        name: 'Birch Family Home',
        summary: 'Room to grow, close to parks and good schools. This bright home offers',
        description:
          'Birch Family Home was planned around daily family life. A large living room, a kitchen where everyone fits and a quiet study give each person their own place.',
      },
      ar: {
        name: 'بيت البتولا العائلي',
        summary: 'مساحة تكبر مع عائلتك، بالقرب من الحدائق والمدارس. يقدم لك هذا البيت المضيء',
        description:
          'بيت البتولا العائلي مصمم حول الحياة اليومية للأسرة. غرفة معيشة كبيرة، ومطبخ يتسع للجميع، وغرفة مكتب هادئة، لتكون لكل فرد مساحته.',
      },
    },
  },
  {
    slug: 'maple-kitchen-house',
    location: 'aspen',
    type: 'cottage',
    category: 'countryside',
    price: 560_000,
    monthlyFee: 90,
    bedrooms: 3,
    bathrooms: 2,
    area: 1900,
    year: 1995,
    cover: 'dining-kitchen',
    photos: ['dining-kitchen', 'blue-living-room', 'bedroom', 'bright-living-room'],
    features: ['gourmet-kitchen', 'fireplace', 'wood-floors', 'garden', 'garage'],
    keywords: 'Maple Kitchen House Aspen, Colorado بيت القيقب أسبن، كولورادو',
    text: {
      en: {
        name: 'Maple Kitchen House',
        summary: 'The kitchen is the heart of this home. This renovated cottage offers',
        description:
          'Maple Kitchen House was renovated around a long family table. Natural wood, stone floors and new appliances meet, and the garden is one step away.',
      },
      ar: {
        name: 'بيت القيقب',
        summary: 'المطبخ هو قلب هذا البيت. يقدم لك هذا الكوخ المجدد',
        description:
          'بيت القيقب جُدد حول مائدة عائلية طويلة. يجتمع فيه الخشب الطبيعي والأرضيات الحجرية والأجهزة الجديدة، والحديقة على بُعد خطوة.',
      },
    },
  },
  {
    slug: 'grand-suite-residence',
    location: 'new-york',
    type: 'apartment',
    category: 'urban',
    price: 2_150_000,
    monthlyFee: 950,
    bedrooms: 3,
    bathrooms: 3,
    area: 2600,
    year: 2023,
    cover: 'bedroom',
    photos: ['bedroom', 'open-living-room', 'dining-kitchen', 'bright-living-room', 'city-towers'],
    features: ['concierge', 'city-views', 'smart-home', 'gym', 'gourmet-kitchen'],
    keywords: 'Grand Suite Residence New York, New York مسكن الجناح الكبير نيويورك، نيويورك',
    text: {
      en: {
        name: 'Grand Suite Residence',
        summary: 'The comfort of a five-star suite, every night. This new residence offers',
        description:
          'Grand Suite Residence is a finished, move-in ready home with hotel-level service. Each bedroom has its own bathroom, and the main suite has a separate dressing area.',
      },
      ar: {
        name: 'مسكن الجناح الكبير',
        summary: 'راحة أجنحة الخمس نجوم كل ليلة. يقدم لك هذا المسكن الجديد',
        description:
          'مسكن الجناح الكبير منزل كامل التشطيب وجاهز للسكن، بخدمة على مستوى الفنادق. لكل غرفة نوم حمامها الخاص، وفي الجناح الرئيسي غرفة ملابس منفصلة.',
      },
    },
  },
  {
    slug: 'marigold-apartment',
    location: 'austin',
    type: 'apartment',
    category: 'urban',
    price: 410_000,
    monthlyFee: 190,
    bedrooms: 2,
    bathrooms: 2,
    area: 1300,
    year: 2019,
    cover: 'open-living-room',
    photos: ['open-living-room', 'dining-kitchen', 'bedroom', 'blue-living-room'],
    features: ['open-plan', 'smart-home', 'gym', 'transport', 'study'],
    keywords: 'Marigold Apartment Austin, Texas شقة الأقحوان أوستن، تكساس',
    text: {
      en: {
        name: 'Marigold Apartment',
        summary: 'Soft light, stone floors and a touch of yellow. This apartment offers',
        description:
          'Marigold Apartment is a calm, practical first home. The living room flows into the dining area, storage is built into the walls, and the city center is ten minutes away.',
      },
      ar: {
        name: 'شقة الأقحوان',
        summary: 'ضوء ناعم وأرضيات حجرية ولمسة صفراء. تقدم لك هذه الشقة',
        description:
          'شقة الأقحوان بيت أول هادئ وعملي. غرفة المعيشة متصلة بالسفرة، ومساحات التخزين مدمجة في الجدران، ووسط المدينة على بُعد عشر دقائق.',
      },
    },
  },
];
