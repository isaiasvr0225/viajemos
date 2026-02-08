import type { CarCardProps } from '@/components/organisms/CarCard';

export const mockCars: CarCardProps[] = [
  {
    id: '1',
    provider: {
      name: 'hertz',
      displayName: 'Hertz',
      rating: 4.8,
      location: 'En Aeropuerto',
      logoImage: '/images/hertz-logo.png',
    },
    car: {
      name: 'Kia Soul o Similar',
      category: 'Economico',
      image: '/images/carro2.png',
    },
    specs: [
      { icon: 'users', value: 5, label: '5 pasajeros' },
      { icon: 'luggage', value: 3, label: '3 maletas' },
      { icon: 'snowflake', value: 'A/C', label: 'Aire acondicionado' },
      { icon: 'cog', value: 'A/T', label: 'Transmisión automática' },
    ],
    insuranceOptions: [
      {
        type: 'with-insurance',
        title: 'Con Seguros',
        subtitle: 'Todo Incluido',
        features: [
          { label: 'Seguro Auto Rentado', included: true, icon: 'check' as const },
          { label: 'Seguro a Terceros', included: true, icon: 'shield' as const },
        ],
        originalPrice: 580552,
        currentPrice: 319552,
        totalPrice: 926552,
        discount: 45,
        badge: { text: 'Recomendado', variant: 'recommended' },
        buttonVariant: 'primary',
      },
      {
        type: 'without-insurance',
        title: 'Sin Seguros',
        subtitle: 'Tarifa Básica',
        features: [
          { label: 'Tarifa sin Seguros', included: true, icon: 'slash' as const },
        ],
        originalPrice: 580552,
        currentPrice: 319552,
        totalPrice: 926552,
        buttonVariant: 'outline',
      },
    ],
    hasInsuranceBadge: true,
  },
  {
    id: '2',
    provider: {
      name: 'dollar',
      displayName: 'dollar.',
      rating: 4.8,
      location: 'En Aeropuerto',
      logoImage: '/images/dollar-logo.png',
      desktopLogoImage: '/images/avis-logo.png',
    },
    car: {
      name: 'Kia Soul o Similar',
      category: 'Economico',
      image: '/images/carro3.png',
    },
    specs: [
      { icon: 'users', value: 5, label: '5 pasajeros' },
      { icon: 'luggage', value: 3, label: '3 maletas' },
      { icon: 'snowflake', value: 'A/C', label: 'Aire acondicionado' },
      { icon: 'cog', value: 'A/T', label: 'Transmisión automática' },
    ],
    insuranceOptions: [
      {
        type: 'with-insurance',
        title: 'Con Seguros',
        subtitle: 'Todo Incluido',
        features: [
          { label: 'Seguro Auto Rentado', included: true, icon: 'check' as const },
          { label: 'Seguro a Terceros', included: true, icon: 'shield' as const },
        ],
        originalPrice: 640652,
        currentPrice: 319552,
        totalPrice: 926552,
        discount: 45,
        badge: { text: '¡Oferta de Hoy!', variant: 'offer' },
        buttonVariant: 'primary',
      },
      {
        type: 'without-insurance',
        title: 'Sin Seguros',
        subtitle: 'Tarifa Básica',
        features: [
          { label: 'Tarifa sin Seguros', included: true, icon: 'slash' as const },
        ],
        currentPrice: 319552,
        totalPrice: 926552,
        buttonVariant: 'outline',
      },
    ],
    hasInsuranceBadge: true,
  },
];

export const categoryFeatures = [
  { icon: 'users' as const, label: '5 Pasajeros' },
  { icon: 'luggage' as const, label: '3 Maletas', hasInfo: true },
  { icon: 'snowflake' as const, label: 'Aire Acondicionado' },
  { icon: 'cog' as const, label: 'Caja Automatica' },
];
