"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ArrowLeftRight,
  Scale,
  Ruler,
  Thermometer,
  Database,
  Maximize2,
  Droplets,
  Gauge,
  Clock,
  Wifi,
  Sun,
  Moon,
  Copy,
  Check,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  Cpu,
  Zap,
  Compass,
  Flame,
  Battery,
  Activity,
  Monitor,
  Search,
  Fuel,
  Coins,
  Bitcoin,
  RefreshCw,
} from 'lucide-react';

type FieldGroup =
  | 'Everyday'
  | 'Finance & Markets'
  | 'IT & Computing'
  | 'Engineering & Physics'
  | 'Electrical & Science';

type CategoryId =
  | 'length'
  | 'weight'
  | 'temp'
  | 'time'
  | 'area'
  | 'volume'
  | 'currency'
  | 'crypto'
  | 'storage'
  | 'bandwidth'
  | 'frequency'
  | 'css'
  | 'speed'
  | 'force'
  | 'pressure'
  | 'energy'
  | 'power'
  | 'torque'
  | 'angle'
  | 'charge'
  | 'density'
  | 'fuel';

interface UnitDef {
  id: string;
  name: string;
  symbol: string;
  factor: number;
}

interface CategoryMeta {
  id: CategoryId;
  group: FieldGroup;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  defaultFrom: string;
  defaultTo: string;
}

const CATEGORIES: CategoryMeta[] = [
  // Everyday
  { id: 'length', group: 'Everyday', label: 'Length & Distance', icon: Ruler, defaultFrom: 'km', defaultTo: 'mi' },
  { id: 'weight', group: 'Everyday', label: 'Weight & Mass', icon: Scale, defaultFrom: 'kg', defaultTo: 'lb' },
  { id: 'temp', group: 'Everyday', label: 'Temperature', icon: Thermometer, defaultFrom: 'c', defaultTo: 'f' },
  { id: 'time', group: 'Everyday', label: 'Time Duration', icon: Clock, defaultFrom: 'hr', defaultTo: 'min' },
  { id: 'area', group: 'Everyday', label: 'Area & Land', icon: Maximize2, defaultFrom: 'acre', defaultTo: 'perch' },
  { id: 'volume', group: 'Everyday', label: 'Volume & Liquid', icon: Droplets, defaultFrom: 'l', defaultTo: 'gal' },

  // Finance & Markets
  { id: 'currency', group: 'Finance & Markets', label: 'Currency (Fiat)', icon: Coins, defaultFrom: 'usd', defaultTo: 'lkr' },
  { id: 'crypto', group: 'Finance & Markets', label: 'Cryptocurrency', icon: Bitcoin, defaultFrom: 'btc', defaultTo: 'usdt' },

  // IT & Computing
  { id: 'storage', group: 'IT & Computing', label: 'Digital Storage', icon: Database, defaultFrom: 'gb', defaultTo: 'gib' },
  { id: 'bandwidth', group: 'IT & Computing', label: 'Network Bandwidth', icon: Wifi, defaultFrom: 'mbps', defaultTo: 'mbs' },
  { id: 'frequency', group: 'IT & Computing', label: 'Clock / Frequency', icon: Cpu, defaultFrom: 'ghz', defaultTo: 'mhz' },
  { id: 'css', group: 'IT & Computing', label: 'CSS & Display Units', icon: Monitor, defaultFrom: 'px', defaultTo: 'rem' },

  // Engineering & Physics
  { id: 'speed', group: 'Engineering & Physics', label: 'Speed & Velocity', icon: Gauge, defaultFrom: 'kmh', defaultTo: 'ms' },
  { id: 'force', group: 'Engineering & Physics', label: 'Force', icon: Activity, defaultFrom: 'kn', defaultTo: 'lbf' },
  { id: 'pressure', group: 'Engineering & Physics', label: 'Pressure & Stress', icon: Gauge, defaultFrom: 'bar', defaultTo: 'psi' },
  { id: 'energy', group: 'Engineering & Physics', label: 'Energy & Work', icon: Flame, defaultFrom: 'kwh', defaultTo: 'mj' },
  { id: 'power', group: 'Engineering & Physics', label: 'Power', icon: Zap, defaultFrom: 'kw', defaultTo: 'hp' },
  { id: 'torque', group: 'Engineering & Physics', label: 'Torque / Moment', icon: Compass, defaultFrom: 'nm', defaultTo: 'lbft' },
  { id: 'angle', group: 'Engineering & Physics', label: 'Angle & Rotation', icon: Compass, defaultFrom: 'deg', defaultTo: 'rad' },

  // Electrical & Science
  { id: 'charge', group: 'Electrical & Science', label: 'Battery & Charge', icon: Battery, defaultFrom: 'mah', defaultTo: 'c' },
  { id: 'density', group: 'Electrical & Science', label: 'Density', icon: Scale, defaultFrom: 'kgm3', defaultTo: 'gcm3' },
  { id: 'fuel', group: 'Electrical & Science', label: 'Fuel Economy', icon: Fuel, defaultFrom: 'kml', defaultTo: 'mpg' },
];

const GROUPS: FieldGroup[] = [
  'Finance & Markets',
  'Everyday',
  'IT & Computing',
  'Engineering & Physics',
  'Electrical & Science',
];

const UNITS_MAP: Record<Exclude<CategoryId, 'temp' | 'fuel' | 'currency' | 'crypto'>, UnitDef[]> = {
  length: [
    { id: 'km', name: 'Kilometers', symbol: 'km', factor: 1000 },
    { id: 'm', name: 'Meters', symbol: 'm', factor: 1 },
    { id: 'cm', name: 'Centimeters', symbol: 'cm', factor: 0.01 },
    { id: 'mm', name: 'Millimeters', symbol: 'mm', factor: 0.001 },
    { id: 'um', name: 'Micrometers', symbol: 'μm', factor: 1e-6 },
    { id: 'nm', name: 'Nanometers', symbol: 'nm', factor: 1e-9 },
    { id: 'mi', name: 'Miles', symbol: 'mi', factor: 1609.344 },
    { id: 'yd', name: 'Yards', symbol: 'yd', factor: 0.9144 },
    { id: 'ft', name: 'Feet', symbol: 'ft', factor: 0.3048 },
    { id: 'in', name: 'Inches', symbol: 'in', factor: 0.0254 },
    { id: 'nmi', name: 'Nautical Miles', symbol: 'nmi', factor: 1852 },
  ],
  weight: [
    { id: 't', name: 'Metric Tonnes', symbol: 't', factor: 1000 },
    { id: 'kg', name: 'Kilograms', symbol: 'kg', factor: 1 },
    { id: 'g', name: 'Grams', symbol: 'g', factor: 0.001 },
    { id: 'mg', name: 'Milligrams', symbol: 'mg', factor: 1e-6 },
    { id: 'ug', name: 'Micrograms', symbol: 'μg', factor: 1e-9 },
    { id: 'lb', name: 'Pounds', symbol: 'lb', factor: 0.45359237 },
    { id: 'oz', name: 'Ounces', symbol: 'oz', factor: 0.02834952 },
  ],
  time: [
    { id: 'yr', name: 'Years (365d)', symbol: 'yr', factor: 31536000 },
    { id: 'wk', name: 'Weeks', symbol: 'wk', factor: 604800 },
    { id: 'day', name: 'Days', symbol: 'd', factor: 86400 },
    { id: 'hr', name: 'Hours', symbol: 'hr', factor: 3600 },
    { id: 'min', name: 'Minutes', symbol: 'min', factor: 60 },
    { id: 'sec', name: 'Seconds', symbol: 's', factor: 1 },
    { id: 'ms', name: 'Milliseconds', symbol: 'ms', factor: 1e-3 },
    { id: 'us', name: 'Microseconds', symbol: 'μs', factor: 1e-6 },
    { id: 'ns', name: 'Nanoseconds', symbol: 'ns', factor: 1e-9 },
  ],
  area: [
    { id: 'km2', name: 'Square Kilometers', symbol: 'km²', factor: 1e6 },
    { id: 'ha', name: 'Hectares', symbol: 'ha', factor: 10000 },
    { id: 'acre', name: 'Acres', symbol: 'ac', factor: 4046.8564224 },
    { id: 'perch', name: 'Perches (Sri Lanka)', symbol: 'perch', factor: 25.29285264 },
    { id: 'm2', name: 'Square Meters', symbol: 'm²', factor: 1 },
    { id: 'cm2', name: 'Square Centimeters', symbol: 'cm²', factor: 0.0001 },
    { id: 'sqft', name: 'Square Feet', symbol: 'ft²', factor: 0.09290304 },
    { id: 'sqin', name: 'Square Inches', symbol: 'in²', factor: 0.00064516 },
  ],
  volume: [
    { id: 'm3', name: 'Cubic Meters', symbol: 'm³', factor: 1000 },
    { id: 'l', name: 'Liters', symbol: 'L', factor: 1 },
    { id: 'ml', name: 'Milliliters', symbol: 'mL', factor: 0.001 },
    { id: 'gal', name: 'US Gallons', symbol: 'gal', factor: 3.785411784 },
    { id: 'galuk', name: 'Imperial Gallons (UK)', symbol: 'gal (UK)', factor: 4.54609 },
    { id: 'floz', name: 'Fluid Ounces (US)', symbol: 'fl oz', factor: 0.02957353 },
    { id: 'cup', name: 'Cups (US)', symbol: 'cup', factor: 0.23658824 },
  ],
  storage: [
    { id: 'pb', name: 'Petabytes', symbol: 'PB', factor: 1e15 },
    { id: 'tb', name: 'Terabytes', symbol: 'TB', factor: 1e12 },
    { id: 'gb', name: 'Gigabytes', symbol: 'GB', factor: 1e9 },
    { id: 'mb', name: 'Megabytes', symbol: 'MB', factor: 1e6 },
    { id: 'kb', name: 'Kilobytes', symbol: 'KB', factor: 1e3 },
    { id: 'tib', name: 'Tebibytes (Binary)', symbol: 'TiB', factor: 1099511627776 },
    { id: 'gib', name: 'Gibibytes (Binary)', symbol: 'GiB', factor: 1073741824 },
    { id: 'mib', name: 'Mebibytes (Binary)', symbol: 'MiB', factor: 1048576 },
    { id: 'kib', name: 'Kibibytes (Binary)', symbol: 'KiB', factor: 1024 },
    { id: 'b', name: 'Bytes', symbol: 'B', factor: 1 },
    { id: 'bit', name: 'Bits', symbol: 'bit', factor: 0.125 },
  ],
  bandwidth: [
    { id: 'gbps', name: 'Gigabits / sec', symbol: 'Gbps', factor: 1000 },
    { id: 'mbps', name: 'Megabits / sec', symbol: 'Mbps', factor: 1 },
    { id: 'kbps', name: 'Kilobits / sec', symbol: 'Kbps', factor: 0.001 },
    { id: 'gbs', name: 'Gigabytes / sec', symbol: 'GB/s', factor: 8000 },
    { id: 'mbs', name: 'Megabytes / sec', symbol: 'MB/s', factor: 8 },
    { id: 'kbs', name: 'Kilobytes / sec', symbol: 'KB/s', factor: 0.008 },
  ],
  frequency: [
    { id: 'ghz', name: 'Gigahertz', symbol: 'GHz', factor: 1e9 },
    { id: 'mhz', name: 'Megahertz', symbol: 'MHz', factor: 1e6 },
    { id: 'khz', name: 'Kilohertz', symbol: 'kHz', factor: 1e3 },
    { id: 'hz', name: 'Hertz', symbol: 'Hz', factor: 1 },
  ],
  css: [
    { id: 'px', name: 'Pixels (96 DPI)', symbol: 'px', factor: 1 },
    { id: 'rem', name: 'REM (Base 16px)', symbol: 'rem', factor: 16 },
    { id: 'em', name: 'EM (Base 16px)', symbol: 'em', factor: 16 },
    { id: 'pt', name: 'Points (Print)', symbol: 'pt', factor: 96 / 72 },
    { id: 'pc', name: 'Picas', symbol: 'pc', factor: 16 },
    { id: 'in', name: 'Inches (96px)', symbol: 'in', factor: 96 },
    { id: 'cm', name: 'Centimeters', symbol: 'cm', factor: 96 / 2.54 },
  ],
  speed: [
    { id: 'ms', name: 'Meters / Second', symbol: 'm/s', factor: 1 },
    { id: 'kmh', name: 'Kilometers / Hour', symbol: 'km/h', factor: 1 / 3.6 },
    { id: 'mph', name: 'Miles / Hour', symbol: 'mph', factor: 0.44704 },
    { id: 'fps', name: 'Feet / Second', symbol: 'ft/s', factor: 0.3048 },
    { id: 'kn', name: 'Knots', symbol: 'kn', factor: 0.514444 },
    { id: 'mach', name: 'Mach (Sea Level)', symbol: 'Ma', factor: 340.29 },
  ],
  force: [
    { id: 'mn', name: 'Meganewtons', symbol: 'MN', factor: 1e6 },
    { id: 'kn', name: 'Kilonewtons', symbol: 'kN', factor: 1000 },
    { id: 'n', name: 'Newtons', symbol: 'N', factor: 1 },
    { id: 'kgf', name: 'Kilogram-Force', symbol: 'kgf', factor: 9.80665 },
    { id: 'lbf', name: 'Pound-Force', symbol: 'lbf', factor: 4.4482216 },
    { id: 'dyn', name: 'Dynes', symbol: 'dyn', factor: 1e-5 },
  ],
  pressure: [
    { id: 'gpa', name: 'Gigapascals', symbol: 'GPa', factor: 1e9 },
    { id: 'mpa', name: 'Megapascals', symbol: 'MPa', factor: 1e6 },
    { id: 'kpa', name: 'Kilopascals', symbol: 'kPa', factor: 1000 },
    { id: 'pa', name: 'Pascals', symbol: 'Pa', factor: 1 },
    { id: 'bar', name: 'Bar', symbol: 'bar', factor: 100000 },
    { id: 'psi', name: 'Pounds / sq inch', symbol: 'psi', factor: 6894.757 },
    { id: 'atm', name: 'Atmospheres', symbol: 'atm', factor: 101325 },
    { id: 'mmhg', name: 'mmHg (Torr)', symbol: 'mmHg', factor: 133.322 },
  ],
  energy: [
    { id: 'mj', name: 'Megajoules', symbol: 'MJ', factor: 1e6 },
    { id: 'kj', name: 'Kilojoules', symbol: 'kJ', factor: 1000 },
    { id: 'j', name: 'Joules', symbol: 'J', factor: 1 },
    { id: 'kwh', name: 'Kilowatt-hours', symbol: 'kWh', factor: 3.6e6 },
    { id: 'wh', name: 'Watt-hours', symbol: 'Wh', factor: 3600 },
    { id: 'kcal', name: 'Kilocalories', symbol: 'kcal', factor: 4184 },
    { id: 'cal', name: 'Calories', symbol: 'cal', factor: 4.184 },
    { id: 'btu', name: 'BTU', symbol: 'BTU', factor: 1055.06 },
  ],
  power: [
    { id: 'gw', name: 'Gigawatts', symbol: 'GW', factor: 1e9 },
    { id: 'mw', name: 'Megawatts', symbol: 'MW', factor: 1e6 },
    { id: 'kw', name: 'Kilowatts', symbol: 'kW', factor: 1000 },
    { id: 'w', name: 'Watts', symbol: 'W', factor: 1 },
    { id: 'hp', name: 'Horsepower (Mech)', symbol: 'hp', factor: 745.69987 },
    { id: 'btuh', name: 'BTU / hour', symbol: 'BTU/h', factor: 0.293071 },
  ],
  torque: [
    { id: 'knm', name: 'Kilonewton-Meters', symbol: 'kN·m', factor: 1000 },
    { id: 'nm', name: 'Newton-Meters', symbol: 'N·m', factor: 1 },
    { id: 'kgfm', name: 'Kilogram-force Meters', symbol: 'kgf·m', factor: 9.80665 },
    { id: 'lbft', name: 'Pound-force Feet', symbol: 'lb·ft', factor: 1.355818 },
    { id: 'lbin', name: 'Pound-force Inches', symbol: 'lb·in', factor: 0.1129848 },
  ],
  angle: [
    { id: 'deg', name: 'Degrees', symbol: '°', factor: 1 },
    { id: 'rad', name: 'Radians', symbol: 'rad', factor: 180 / Math.PI },
    { id: 'grad', name: 'Gradians', symbol: 'grad', factor: 0.9 },
    { id: 'rev', name: 'Revolutions (Turns)', symbol: 'rev', factor: 360 },
    { id: 'arcmin', name: 'Arcminutes', symbol: '′', factor: 1 / 60 },
  ],
  charge: [
    { id: 'ah', name: 'Ampere-hours', symbol: 'Ah', factor: 3600 },
    { id: 'mah', name: 'Milliampere-hours', symbol: 'mAh', factor: 3.6 },
    { id: 'c', name: 'Coulombs', symbol: 'C', factor: 1 },
    { id: 'mc', name: 'Millicoulombs', symbol: 'mC', factor: 0.001 },
  ],
  density: [
    { id: 'kgm3', name: 'Kilograms / m³', symbol: 'kg/m³', factor: 1 },
    { id: 'gcm3', name: 'Grams / cm³', symbol: 'g/cm³', factor: 1000 },
    { id: 'gl', name: 'Grams / Liter', symbol: 'g/L', factor: 1 },
    { id: 'lbft3', name: 'Pounds / ft³', symbol: 'lb/ft³', factor: 16.01846 },
  ],
};

const TEMP_UNITS: UnitDef[] = [
  { id: 'c', name: 'Celsius', symbol: '°C', factor: 1 },
  { id: 'f', name: 'Fahrenheit', symbol: '°F', factor: 1 },
  { id: 'k', name: 'Kelvin', symbol: 'K', factor: 1 },
  { id: 'r', name: 'Rankine', symbol: '°R', factor: 1 },
];

const DEFAULT_FIAT_RATES_USD: Record<string, number> = {
  usd: 1,
  lkr: 295,
  eur: 0.92,
  gbp: 0.79,
  inr: 84.5,
  aud: 1.54,
  cad: 1.4,
  jpy: 150,
  sgd: 1.34,
  aed: 3.67,
  chf: 0.88,
  cny: 7.25,
};

const FIAT_META: Array<{ id: string; name: string; symbol: string }> = [
  { id: 'usd', name: 'US Dollar', symbol: 'USD' },
  { id: 'lkr', name: 'Sri Lankan Rupee', symbol: 'LKR' },
  { id: 'eur', name: 'Euro', symbol: 'EUR' },
  { id: 'gbp', name: 'British Pound', symbol: 'GBP' },
  { id: 'inr', name: 'Indian Rupee', symbol: 'INR' },
  { id: 'aud', name: 'Australian Dollar', symbol: 'AUD' },
  { id: 'cad', name: 'Canadian Dollar', symbol: 'CAD' },
  { id: 'jpy', name: 'Japanese Yen', symbol: 'JPY' },
  { id: 'sgd', name: 'Singapore Dollar', symbol: 'SGD' },
  { id: 'aed', name: 'UAE Dirham', symbol: 'AED' },
  { id: 'chf', name: 'Swiss Franc', symbol: 'CHF' },
  { id: 'cny', name: 'Chinese Yuan', symbol: 'CNY' },
];

const DEFAULT_CRYPTO_USD: Record<string, number> = {
  btc: 96000,
  eth: 3600,
  usdt: 1,
  bnb: 680,
  sol: 225,
  xrp: 2.35,
  ada: 1.05,
  doge: 0.4,
  ltc: 120,
};

const CRYPTO_META: Array<{ id: string; cgId: string; name: string; symbol: string }> = [
  { id: 'btc', cgId: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'eth', cgId: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'usdt', cgId: 'tether', name: 'Tether', symbol: 'USDT' },
  { id: 'bnb', cgId: 'binancecoin', name: 'BNB', symbol: 'BNB' },
  { id: 'sol', cgId: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'xrp', cgId: 'ripple', name: 'XRP', symbol: 'XRP' },
  { id: 'ada', cgId: 'cardano', name: 'Cardano', symbol: 'ADA' },
  { id: 'doge', cgId: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'ltc', cgId: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
];

const FUEL_UNITS: UnitDef[] = [
  { id: 'kml', name: 'Kilometers / Liter', symbol: 'km/L', factor: 1 },
  { id: 'l100', name: 'Liters / 100 km', symbol: 'L/100km', factor: 1 },
  { id: 'mpg', name: 'Miles / Gallon (US)', symbol: 'mpg (US)', factor: 1 },
  { id: 'mpguk', name: 'Miles / Gallon (UK)', symbol: 'mpg (UK)', factor: 1 },
];

function convertTemp(val: number, from: string, to: string): number {
  if (from === to) return val;
  let c = val;
  if (from === 'f') c = ((val - 32) * 5) / 9;
  else if (from === 'k') c = val - 273.15;
  else if (from === 'r') c = ((val - 491.67) * 5) / 9;

  if (to === 'f') return (c * 9) / 5 + 32;
  if (to === 'k') return c + 273.15;
  if (to === 'r') return ((c + 273.15) * 9) / 5;
  return c;
}

function convertFuel(val: number, from: string, to: string): number {
  if (from === to) return val;
  if (val <= 0) return 0;
  let kml = val;
  if (from === 'l100') kml = 100 / val;
  else if (from === 'mpg') kml = val * 0.425144;
  else if (from === 'mpguk') kml = val * 0.354006;

  if (to === 'l100') return kml > 0 ? 100 / kml : 0;
  if (to === 'mpg') return kml / 0.425144;
  if (to === 'mpguk') return kml / 0.354006;
  return kml;
}

function formatNum(val: number, precision: number): string {
  if (!Number.isFinite(val)) return '0';
  if (precision >= 0) return Number(val.toFixed(precision)).toString();
  if (Math.abs(val) >= 1000) return Number(val.toFixed(2)).toLocaleString();
  if (Math.abs(val) < 0.0001 && val !== 0) return val.toExponential(4);
  return Number(val.toFixed(6)).toString();
}

export default function UnitConverterPage() {
  const [category, setCategory] = useState<CategoryId>('length');
  const [rawValue, setRawValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('km');
  const [toUnit, setToUnit] = useState<string>('mi');
  const [precision, setPrecision] = useState<number>(-1);
  const [catSearch, setCatSearch] = useState('');

  const [railCollapsed, setRailCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [fiatRates, setFiatRates] = useState<Record<string, number>>(DEFAULT_FIAT_RATES_USD);
  const [cryptoUsd, setCryptoUsd] = useState<Record<string, number>>(DEFAULT_CRYPTO_USD);
  const [liveRatesStatus, setLiveRatesStatus] = useState<'offline' | 'live'>('offline');
  const [fetchingRates, setFetchingRates] = useState(false);

  const refreshLiveRates = async () => {
    setFetchingRates(true);
    let updated = false;
    try {
      const fRes = await fetch('https://open.er-api.com/v6/latest/USD');
      if (fRes.ok) {
        const fData = await fRes.json();
        if (fData?.rates) {
          const nextFiat: Record<string, number> = { ...DEFAULT_FIAT_RATES_USD };
          for (const m of FIAT_META) {
            const code = m.id.toUpperCase();
            if (typeof fData.rates[code] === 'number') nextFiat[m.id] = fData.rates[code];
          }
          setFiatRates(nextFiat);
          updated = true;
        }
      }
    } catch {}
    try {
      const ids = CRYPTO_META.map((c) => c.cgId).join(',');
      const cRes = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
      if (cRes.ok) {
        const cData = await cRes.json();
        const nextCrypto: Record<string, number> = { ...DEFAULT_CRYPTO_USD };
        for (const m of CRYPTO_META) {
          const usdVal = cData?.[m.cgId]?.usd;
          if (typeof usdVal === 'number') nextCrypto[m.id] = usdVal;
        }
        setCryptoUsd(nextCrypto);
        updated = true;
      }
    } catch {}
    setFetchingRates(false);
    if (updated) {
      setLiveRatesStatus('live');
      showToast('Updated live market rates');
    } else {
      setLiveRatesStatus('offline');
      showToast('Offline — using built-in reference rates');
    }
  };

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2000);
  };

  const numValue = parseFloat(rawValue) || 0;
  const activeUnits: UnitDef[] = useMemo(() => {
    if (category === 'temp') return TEMP_UNITS;
    if (category === 'fuel') return FUEL_UNITS;
    if (category === 'currency') {
      return FIAT_META.map((m) => ({
        id: m.id,
        name: m.name,
        symbol: m.symbol,
        factor: 1 / (fiatRates[m.id] || 1),
      }));
    }
    if (category === 'crypto') {
      return CRYPTO_META.map((m) => ({
        id: m.id,
        name: m.name,
        symbol: m.symbol,
        factor: cryptoUsd[m.id] || 1,
      }));
    }
    return UNITS_MAP[category];
  }, [category, fiatRates, cryptoUsd]);

  const convertVal = (val: number, from: string, to: string): number => {
    if (category === 'temp') return convertTemp(val, from, to);
    if (category === 'fuel') return convertFuel(val, from, to);
    const ff = activeUnits.find((u) => u.id === from)?.factor || 1;
    const tf = activeUnits.find((u) => u.id === to)?.factor || 1;
    return (val * ff) / tf;
  };

  const result = useMemo(
    () => convertVal(numValue, fromUnit, toUnit),
    [numValue, category, fromUnit, toUnit, activeUnits]
  );

  const allConversions = useMemo(
    () =>
      activeUnits.map((u) => ({
        ...u,
        converted: convertVal(numValue, fromUnit, u.id),
      })),
    [numValue, category, fromUnit, activeUnits]
  );

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const activeCatMeta = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];

  const filteredCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [catSearch]);

  return (
    <div className="fixed inset-0 z-[90] w-full h-[100dvh] overflow-hidden flex flex-col bg-[#F3F5F8] dark:bg-[#0B0F17] text-[#0F172A] dark:text-slate-100 transition-colors">
      {/* TOP BAR */}
      <header className="h-[52px] shrink-0 bg-white dark:bg-[#111827] border-b border-[#E5E7EB] dark:border-slate-800 px-3 sm:px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 hover:bg-[#EFF6FF] dark:hover:bg-slate-700 text-[12px] font-semibold shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Tools</span>
            <span className="sm:hidden">Tools</span>
          </Link>
          <div className="min-w-0">
            <div className="text-[14px] font-bold truncate flex items-center gap-1.5">
              <ArrowLeftRight className="w-4 h-4 text-[#2563EB] shrink-0" />
              Universal Unit &amp; Engineering Converter
            </div>
            <div className="text-[11px] text-[#94A3B8] truncate">
              {CATEGORIES.length} Disciplines • Everyday, IT, Engineering &amp; Science • 100% Offline
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            value={precision}
            onChange={(e) => setPrecision(Number(e.target.value))}
            title="Decimal Precision"
            className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold outline-none"
          >
            <option value={-1}>Auto Decimals</option>
            <option value={2}>2 Decimals</option>
            <option value={4}>4 Decimals</option>
            <option value={6}>6 Decimals</option>
          </select>

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <button
            type="button"
            onClick={() => {
              const out = formatNum(result, precision);
              navigator.clipboard?.writeText(out).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
              showToast(`Copied ${out}`);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Result'}
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT RAIL (GROUPED BY FIELD) */}
        <aside className={`hidden md:flex shrink-0 bg-white dark:bg-[#111827] border-r border-[#E5E7EB] dark:border-slate-800 hidden md:flex flex-col transition-all duration-200 ${railCollapsed ? 'w-[44px]' : 'w-[250px]'}`}>
          {railCollapsed ? (
            <div className="flex flex-col items-center py-3">
              <button type="button" onClick={() => setRailCollapsed(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="p-2.5 border-b border-[#E5E7EB] dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    All Disciplines ({CATEGORIES.length})
                  </span>
                  <button type="button" onClick={() => setRailCollapsed(true)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    <PanelLeftClose className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={catSearch}
                    onChange={(e) => setCatSearch(e.target.value)}
                    placeholder="Filter IT, Engineering..."
                    className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-xs outline-none"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-3">
                {GROUPS.map((grp) => {
                  const items = filteredCategories.filter((c) => c.group === grp);
                  if (items.length === 0) return null;
                  return (
                    <div key={grp} className="space-y-1">
                      <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {grp}
                      </div>
                      {items.map((c) => {
                        const Icon = c.icon;
                        const active = c.id === category;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setCategory(c.id);
                              setFromUnit(c.defaultFrom);
                              setToUnit(c.defaultTo);
                            }}
                            className={`w-full px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                              active
                                ? 'bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400'
                                : 'text-[#475569] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{c.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </aside>

        {/* FULL-WIDTH CONVERTER STUDIO */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 min-w-0">
          {toastMsg && (
            <div className="fixed top-20 right-6 z-50 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold shadow-xl flex items-center gap-2 border border-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {toastMsg}
            </div>
          )}

          <div className="w-full space-y-5">
            {/* Mobile Category Picker */}
            <div className="flex md:hidden gap-1.5 overflow-x-auto pb-1">
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCategory(c.id);
                      setFromUnit(c.defaultFrom);
                      setToUnit(c.defaultTo);
                    }}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                      category === c.id ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white dark:bg-slate-800 border-[#E5E7EB] dark:border-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" /> {c.label}
                  </button>
                );
              })}
            </div>

            {/* Primary Converter Card */}
            <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400 text-[10px] font-bold uppercase">
                    {activeCatMeta.group}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {activeCatMeta.label}
                  </span>
                  {(category === 'currency' || category === 'crypto') && (
                    <button
                      type="button"
                      onClick={refreshLiveRates}
                      disabled={fetchingRates}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold cursor-pointer disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3 h-3 ${fetchingRates ? 'animate-spin' : ''}`} />
                      {liveRatesStatus === 'live' ? 'Live Rates' : 'Offline Ref • Refresh'}
                    </button>
                  )}
                </div>
                <div className="flex gap-1.5">
                  {['1', '10', '100', '1000'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRawValue(preset)}
                      className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-[11px] font-mono font-semibold hover:border-[#2563EB] cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
                <div className="md:col-span-5 space-y-2">
                  <label className="block text-[11px] font-bold uppercase text-slate-400">From</label>
                  <input
                    type="number"
                    value={rawValue}
                    onChange={(e) => setRawValue(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-xl font-bold font-mono outline-none focus:border-[#2563EB]"
                  />
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold outline-none"
                  >
                    {activeUnits.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.symbol})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-1 flex justify-center">
                  <button
                    type="button"
                    onClick={handleSwap}
                    title="Swap Units"
                    className="p-3 rounded-full bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400 hover:bg-[#2563EB] hover:text-white transition-all cursor-pointer shadow-xs"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="md:col-span-5 space-y-2">
                  <label className="block text-[11px] font-bold uppercase text-slate-400">To</label>
                  <div className="w-full px-4 py-3.5 rounded-xl bg-[#EFF6FF] dark:bg-blue-600/15 border border-[#2563EB]/30 text-xl font-black font-mono text-[#2563EB] dark:text-blue-400 truncate">
                    {formatNum(result, precision)}
                  </div>
                  <select
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold outline-none"
                  >
                    {activeUnits.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* All-Units Live Matrix */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                All {activeCatMeta.label} Equivalents
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {allConversions.map((u) => {
                  const formatted = formatNum(u.converted, precision);
                  return (
                    <div
                      key={u.id}
                      onClick={() => {
                        navigator.clipboard?.writeText(`${formatted} ${u.symbol}`).catch(() => {});
                        showToast(`Copied ${formatted} ${u.symbol}`);
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-2 ${
                        u.id === toUnit
                          ? 'bg-[#EFF6FF] dark:bg-blue-600/15 border-[#2563EB]/40'
                          : 'bg-[#F8FAFC] dark:bg-slate-800/60 border-[#E5E7EB] dark:border-slate-700 hover:border-[#2563EB]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-slate-500 truncate">{u.name}</div>
                        <div className="text-sm font-bold font-mono truncate">
                          {formatted} <span className="text-xs text-[#2563EB]">{u.symbol}</span>
                        </div>
                      </div>
                      <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Copyright (c) 2026 Isuru Sameera (https://adins.lk)
