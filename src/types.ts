export interface Station {
  id: string;
  name: string;
  days: number[]; // 0 for Sunday, 1 for Monday, etc.
  region: 'HCM' | 'MIEN_TAY';
}

export const REGION_LANDMARKS = {
  'HCM': 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&q=80&w=1920', // Landmark 81 / TP.HCM
  'MIEN_TAY': 'https://images.unsplash.com/photo-1596395819057-e37f55a85281?auto=format&fit=crop&q=80&w=1920' // Cần Thơ / Western Region
};

export const STATIONS: Station[] = [
  { id: 'hcm', name: 'TP.HCM', days: [1, 6], region: 'HCM' },
  { id: 'dt', name: 'Đồng Tháp', days: [1], region: 'MIEN_TAY' },
  { id: 'cm', name: 'Cà Mau', days: [1], region: 'MIEN_TAY' },
  { id: 'bt', name: 'Bến Tre', days: [2], region: 'MIEN_TAY' },
  { id: 'vt', name: 'Vũng Tàu', days: [2], region: 'MIEN_TAY' },
  { id: 'bl', name: 'Bạc Liêu', days: [2], region: 'MIEN_TAY' },
  { id: 'dn', name: 'Đồng Nai', days: [3], region: 'MIEN_TAY' },
  { id: 'ct', name: 'Cần Thơ', days: [3], region: 'MIEN_TAY' },
  { id: 'st', name: 'Sóc Trăng', days: [3], region: 'MIEN_TAY' },
  { id: 'tn', name: 'Tây Ninh', days: [4], region: 'MIEN_TAY' },
  { id: 'ag', name: 'An Giang', days: [4], region: 'MIEN_TAY' },
  { id: 'bth', name: 'Bình Thuận', days: [4], region: 'MIEN_TAY' },
  { id: 'vl', name: 'Vĩnh Long', days: [5], region: 'MIEN_TAY' },
  { id: 'bd', name: 'Bình Dương', days: [5], region: 'MIEN_TAY' },
  { id: 'tv', name: 'Trà Vinh', days: [5], region: 'MIEN_TAY' },
  { id: 'la', name: 'Long An', days: [6], region: 'MIEN_TAY' },
  { id: 'bp', name: 'Bình Phước', days: [6], region: 'MIEN_TAY' },
  { id: 'hg', name: 'Hậu Giang', days: [6], region: 'MIEN_TAY' },
  { id: 'tg', name: 'Tiền Giang', days: [0], region: 'MIEN_TAY' },
  { id: 'kg', name: 'Kiên Giang', days: [0], region: 'MIEN_TAY' },
  { id: 'dl', name: 'Đà Lạt', days: [0], region: 'MIEN_TAY' },
];

export const DAYS_VN = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy'
];
