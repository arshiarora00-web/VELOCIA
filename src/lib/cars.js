// Cars shown on the home page and used by the search feature.
export const launches = [
  {
    id: 'swift',
    name: 'Maruti Suzuki Swift',
    alt: 'Maruti Suzuki Swift hatchback',
    image:
      'https://images.unsplash.com/photo-1655015887321-5826a531e7ce?auto=format&fit=crop&w=600&q=60',
    meta: 'Petrol Hatchback · Launched Aug 2026',
    price: '₹6.49 Lakh',
  },
  {
    id: 'creta',
    name: 'Hyundai Creta',
    alt: 'Hyundai Creta SUV',
    image:
      'https://images.unsplash.com/photo-1515614021087-25eea8aa224e?auto=format&fit=crop&w=600&q=60',
    meta: 'Petrol SUV · Launched Jul 2026',
    price: '₹11.11 Lakh',
  },
  {
    id: 'city',
    name: 'Honda City',
    alt: 'Honda City sedan',
    image:
      'https://images.unsplash.com/photo-1533239538464-b23ee39003da?auto=format&fit=crop&w=600&q=60',
    meta: 'Petrol Sedan · Launched Jul 2026',
    price: '₹11.72 Lakh',
  },
  {
    id: 'nexon-ev',
    name: 'Tata Nexon EV',
    alt: 'Tata Nexon EV electric SUV',
    image:
      'https://images.unsplash.com/photo-1648866891956-c629929382da?auto=format&fit=crop&w=600&q=60',
    meta: 'Electric SUV · Launched Jun 2026',
    price: '₹12.49 Lakh',
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner',
    alt: 'Toyota Fortuner SUV',
    image:
      'https://images.unsplash.com/photo-1707646602764-2bd9bedc0c05?auto=format&fit=crop&w=600&q=60',
    meta: 'Diesel SUV · Launched Jun 2026',
    price: '₹33.43 Lakh',
  },
];

export const featured = [
  {
    id: 'xuv700',
    name: 'Mahindra XUV700',
    alt: 'Mahindra XUV700 SUV',
    image:
      'https://images.unsplash.com/photo-1625642078456-c337c2663947?auto=format&fit=crop&w=700&q=60',
    badge: 'SUV',
    specs: [
      ['Power', '197 bhp'],
      ['0–100', '9.0s'],
      ['Seats', '7'],
    ],
    price: '₹14.99 Lakh',
  },
  {
    id: 'seltos',
    name: 'Kia Seltos',
    alt: 'Kia Seltos SUV',
    image:
      'https://images.unsplash.com/photo-1685019718580-657d44e32d38?auto=format&fit=crop&w=700&q=60',
    badge: 'SUV',
    specs: [
      ['Power', '115 bhp'],
      ['0–100', '11.2s'],
      ['Mileage', '17 km/l'],
    ],
    price: '₹11.90 Lakh',
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    alt: 'Toyota Innova Crysta MPV',
    image:
      'https://images.unsplash.com/photo-1701783472860-e0b3f0c4305c?auto=format&fit=crop&w=700&q=60',
    badge: 'MPV',
    specs: [
      ['Power', '148 bhp'],
      ['Seats', '7'],
      ['Mileage', '14 km/l'],
    ],
    price: '₹19.99 Lakh',
  },
];

export const BUDGETS = [
  'Under ₹10 Lakh',
  '₹10 Lakh – ₹20 Lakh',
  '₹20 Lakh – ₹35 Lakh',
  '₹35 Lakh+',
];

// Price text ("₹11.11 Lakh" / "₹1.5 Crore") -> value in lakhs
export function priceInLakh(text) {
  const match = text.match(/₹\s*([\d.]+)\s*(Lakh|Crore)/i);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  return match[2].toLowerCase() === 'crore' ? value * 100 : value;
}

function matchesBudget(price, budget) {
  switch (budget) {
    case BUDGETS[0]:
      return price > 0 && price < 10;
    case BUDGETS[1]:
      return price >= 10 && price <= 20;
    case BUDGETS[2]:
      return price > 20 && price <= 35;
    case BUDGETS[3]:
      return price > 35;
    default:
      return true;
  }
}

export function searchCars({ make = '', type = '', budget = '', keyword = '' }) {
  const m = make.toLowerCase();
  const t = type.toLowerCase();
  const k = keyword.toLowerCase();

  const all = [
    ...launches.map((car) => ({ ...car, kind: 'launch' })),
    ...featured.map((car) => ({ ...car, kind: 'featured' })),
  ];

  return all.filter((car) => {
    const name = car.name.toLowerCase();
    const alt = car.alt.toLowerCase();
    const details = [car.name, car.meta, car.badge, car.price, ...(car.specs || []).flat()]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return (
      (!m || name.includes(m) || alt.includes(m)) &&
      (!t || details.includes(t)) &&
      (!k || name.includes(k) || details.includes(k) || alt.includes(k)) &&
      matchesBudget(priceInLakh(car.price), budget)
    );
  });
}
