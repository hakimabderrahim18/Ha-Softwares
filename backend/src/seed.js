import { Service, Project, Course, Product } from './models.js';

const DEFAULT_SERVICES = [
  {
    id: 1,
    icon: 'Globe',
    title: 'Web Development',
    description: 'Modern, fast, and scalable web applications built with cutting-edge technologies.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript'],
    color: 'sky'
  },
  {
    id: 2,
    icon: 'Smartphone',
    title: 'Mobile Development',
    description: 'Cross-platform mobile apps delivering native-like performance on iOS and Android.',
    technologies: ['React Native', 'Flutter', 'Expo'],
    color: 'indigo'
  },
  {
    id: 3,
    icon: 'Code2',
    title: 'Custom Software',
    description: 'Tailor-made software solutions engineered to solve your unique business challenges.',
    technologies: ['Python', 'Java', '.NET', 'Go'],
    color: 'cyan'
  },
  {
    id: 4,
    icon: 'UtensilsCrossed',
    title: 'Restaurant Menu Design',
    description: 'Professional restaurant menu boards, digital POS displays, and printable price lists tailored for Pizzerias & Fast Food (Price: 2,500 DZD).',
    technologies: ['Photoshop', 'Illustrator', 'POS Display', 'Print Ready'],
    color: 'teal'
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'Yata Distribution Landing Page',
    description: 'Modern corporate distribution landing page platform (Starting from 25,000 DZD).',
    image: '/projects/yata.png',
    tags: ['React', 'Landing Page', 'Vercel'],
    category: 'Landing Page',
    url: 'https://yata-iota.vercel.app/'
  },
  {
    id: 2,
    title: 'Pizza POS System',
    description: 'Full-featured online food ordering and POS restaurant management system.',
    image: '/projects/pizza-mazouni.png',
    tags: ['React', 'POS System', 'TailwindCSS'],
    category: 'E-Commerce',
    url: 'https://github.com/hakimabderrahim18/Pizza-Mazouni'
  },
  {
    id: 4,
    title: 'Fournisseur Pièces Détachées Téléphone Website',
    description: 'Plateforme e-commerce professionnelle pour grossistes et fournisseurs de pièces détachées et accessoires téléphones.',
    image: '/projects/nounou-telecom.png',
    tags: ['React', 'E-Commerce', 'Pièces Téléphones'],
    category: 'E-Commerce',
    url: 'https://nounoutelecom.com'
  },
  {
    id: 5,
    title: 'SuperVision Hamoud',
    description: 'Enterprise supervision and HAMOUD ERP monitoring system with real-time operational metrics.',
    image: '/projects/supervision-hamoud.png',
    tags: ['JavaScript', 'Dashboard', 'Vercel', 'ERP'],
    category: 'Enterprise',
    url: 'https://super-vision-hamoud.vercel.app/'
  },
  {
    id: 6,
    title: 'B.C.A. Tiaret – Centre de Formation & Communication',
    description: 'Centre de formation professionnelle agréé et agence de communication à Tiaret : catalogue de formations, actualités locales, agenda et espace publicitaire (FR/AR).',
    image: '/projects/bca-tiaret.png',
    tags: ['React', 'Bilingual FR/AR', 'Training Portal', 'Communication'],
    category: 'Web Platform',
    url: 'https://bca-tiare.net/'
  },
  {
    id: 7,
    title: 'Frères Zeboudj – Huiles & Accessoires Automobiles',
    description: 'Boutique e-commerce bilingue (FR/AR) pour huiles moteur, filtres et accessoires automobiles avec recherche instantanée, promotions et commande directe.',
    image: '/projects/accessoires-freres.png',
    tags: ['Next.js', 'E-Commerce', 'Bilingual FR/AR', 'Auto Accessories'],
    category: 'E-Commerce',
    url: 'https://accessoiresfreres.com/'
  }
];

const DEFAULT_COURSES = [
  {
    id: 1,
    title: 'Node.js Backend',
    duration: '3 months',
    level: 'Intermediate',
    levelColor: 'yellow',
    description: 'Build scalable REST APIs and microservices with Node.js, Express and modern backend patterns.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
    students: '980+',
    rating: 4.9
  },
  {
    id: 2,
    title: 'Algorithms & Data Structures',
    duration: '2 months',
    level: 'Advanced',
    levelColor: 'red',
    description: 'Master core CS concepts, algorithmic problem solving and ace technical interviews at top tech companies.',
    technologies: ['JavaScript', 'Python', 'LeetCode', 'System Design'],
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80',
    students: '750+',
    rating: 4.8
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    title: 'Yata Distribution Landing Page',
    category: 'Landing Page',
    priceDzd: '25,000 DZD',
    priceUsd: '$120',
    badge: 'Landing Page',
    rating: 4.9,
    reviews: 24,
    description: 'High-converting corporate & distribution landing page platform with product showcase, interactive sections, and responsive design.',
    image: '/projects/yata.png',
    tags: ['React', 'Landing Page', 'Vercel', 'TailwindCSS'],
    url: 'https://yata-iota.vercel.app/'
  },
  {
    id: 2,
    title: 'Pizza POS System',
    category: 'E-Commerce',
    priceDzd: '18,000 DZD',
    priceUsd: '$89',
    badge: 'Turnkey',
    rating: 5.0,
    reviews: 18,
    description: 'Street food gourmand POS system & online ordering platform featuring digital menu, KDS kitchen display, and live order processing.',
    image: '/projects/pizza-mazouni.png',
    tags: ['React', 'POS System', 'Node.js', 'Express'],
    url: 'https://github.com/hakimabderrahim18/Pizza-Mazouni'
  },
  {
    id: 4,
    title: 'Fournisseur Pièces Détachées Téléphone Website',
    category: 'E-Commerce',
    priceDzd: '35,000 DZD',
    priceUsd: '$169',
    badge: 'Featured',
    rating: 4.9,
    reviews: 22,
    description: 'Plateforme e-commerce professionnelle pour grossistes et fournisseurs de pièces détachées et accessoires téléphones : catalogue composants, filtres et commandes.',
    image: '/projects/nounou-telecom.png',
    tags: ['React', 'Pièces Téléphones', 'E-Commerce', 'Accessoires'],
    url: 'https://nounoutelecom.com'
  },
  {
    id: 5,
    title: 'SuperVision Hamoud ERP Suite',
    category: 'Enterprise',
    priceDzd: '30,000 DZD',
    priceUsd: '$149',
    badge: 'Enterprise',
    rating: 5.0,
    reviews: 12,
    description: 'HAMOUD ERP operational metrics monitoring dashboard with real-time analytics widgets, user roles, and audit tools.',
    image: '/projects/supervision-hamoud.png',
    tags: ['React', 'HAMOUD ERP', 'Enterprise', 'Dashboard'],
    url: 'https://super-vision-hamoud.vercel.app/'
  },
  {
    id: 6,
    title: 'Boucherie ERP – Management Desktop',
    category: 'Desktop ERP',
    priceDzd: '28,000 DZD',
    priceUsd: '$139',
    badge: '100% Offline',
    rating: 5.0,
    reviews: 19,
    description: 'Solution desktop tout-en-un 100% hors-ligne pour boucheries : découpes par poids/unité, caisse tactile, balance, DLC et factures.',
    image: '/projects/boucherie-erp.png',
    tags: ['Windows Desktop', '100% Hors-Ligne', 'Caisse Tactile', 'Poids & Balance', 'Gestion DLC'],
    url: null
  },
  {
    id: 7,
    title: 'Custom Restaurant Menu Board Design',
    category: 'Graphics & Design',
    priceDzd: '2,500 DZD',
    priceUsd: '$12',
    badge: 'Design Service',
    rating: 5.0,
    reviews: 28,
    description: 'Professional high-resolution restaurant menu board & digital display design for Pizzerias, Fast Food & Cafes.',
    image: '/projects/menu-design.jpg',
    tags: ['Menu Design', 'Pizzeria', 'POS Display', 'Print Ready', 'HD Graphics'],
    url: null
  },
  {
    id: 8,
    title: 'Pack Restaurateur 3-en-1 (Pizzeria & Fast Food)',
    category: 'Turnkey Pack',
    priceDzd: '40,000 DZD',
    priceUsd: '$199',
    badge: 'Pack 3-en-1',
    rating: 5.0,
    reviews: 35,
    description: 'Pack complet 3-en-1 : Site web professionnel, menu physique imprimable HD et logiciel de gestion caisse/stock.',
    image: '/projects/pack-pizzeria-website.png',
    images: [
      '/projects/pack-pizzeria-website.png',
      '/projects/pack-pizzeria-menu.jpg',
      '/projects/pizza-mazouni.png'
    ],
    tags: ['Site Web', 'Menu Physique HD', 'Logiciel de Gestion', 'Pizzeria 3-en-1', 'Caisse & Stock'],
    url: 'https://menu-pizza-iota.vercel.app/'
  },
  {
    id: 9,
    title: 'CommercePro – Logiciel de Gestion Commerciale',
    category: 'Desktop ERP',
    priceDzd: 'Essai 3 Jours',
    priceUsd: 'Free Trial',
    badge: 'Essai Gratuit',
    rating: 5.0,
    reviews: 42,
    description: 'Logiciel desktop complet de gestion commerciale, caisse, stock, facturation et suivi des ventes pour commerces. Essai gratuit de 3 jours.',
    image: '/projects/supervision-hamoud.png',
    tags: ['Windows Desktop', 'Gestion Commerciale', 'Caisse & Stock', 'Facturation', 'Essai 3 Jours'],
    url: null,
    downloadUrl: 'https://github.com/hakimabderrahim18/CommercePro/releases/download/v1.0.34/CommercePro-Setup-1.0.34.exe',
    downloadLabel: 'Télécharger CommercePro (Essai gratuit 3 jours)'
  }
];

export async function seedDatabase() {
  try {
    if (await Service.countDocuments() === 0) {
      await Service.insertMany(DEFAULT_SERVICES);
      console.log('Seeded default services');
    }
    if (await Project.countDocuments() === 0) {
      await Project.insertMany(DEFAULT_PROJECTS);
      console.log('Seeded default projects');
    } else {
      for (const proj of DEFAULT_PROJECTS) {
        await Project.updateOne({ id: proj.id }, { $setOnInsert: proj }, { upsert: true });
      }
    }
    if (await Course.countDocuments() === 0) {
      await Course.insertMany(DEFAULT_COURSES);
      console.log('Seeded default courses');
    }
    if (await Product.countDocuments() === 0) {
      await Product.insertMany(DEFAULT_PRODUCTS);
      console.log('Seeded default products');
    } else {
      for (const p of DEFAULT_PRODUCTS) {
        await Product.updateOne({ id: p.id }, { $setOnInsert: p }, { upsert: true });
      }
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
}
