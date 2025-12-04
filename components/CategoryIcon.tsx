import {
  BanknotesIcon,
  ShoppingBagIcon,
  TruckIcon,
  HomeIcon,
  HeartIcon,
  DevicePhoneMobileIcon,
  AcademicCapIcon,
  FilmIcon,
  GiftIcon,
  CurrencyDollarIcon,
  ShoppingCartIcon,
  BuildingOfficeIcon,
  BeakerIcon,
  MusicalNoteIcon,
  CakeIcon,
} from '@heroicons/react/24/outline'

interface CategoryIconProps {
  iconName: string
  color?: string
  className?: string
}

const ICON_MAP: Record<string, any> = {
  'money': BanknotesIcon,
  'shopping-bag': ShoppingBagIcon,
  'cart': ShoppingCartIcon,
  'truck': TruckIcon,
  'home': HomeIcon,
  'heart': HeartIcon,
  'phone': DevicePhoneMobileIcon,
  'education': AcademicCapIcon,
  'film': FilmIcon,
  'gift': GiftIcon,
  'dollar': CurrencyDollarIcon,
  'building': BuildingOfficeIcon,
  'beaker': BeakerIcon,
  'music': MusicalNoteIcon,
  'cake': CakeIcon,
}

export default function CategoryIcon({ iconName, color, className = 'w-6 h-6' }: CategoryIconProps) {
  const IconComponent = ICON_MAP[iconName] || BanknotesIcon
  
  return <IconComponent className={className} style={color ? { color } : undefined} />
}

export { ICON_MAP }
