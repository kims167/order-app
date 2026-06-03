import americanoIceImg from '../assets/menus/americano-ice.svg'
import americanoHotImg from '../assets/menus/americano-hot.svg'
import cafeLatteImg from '../assets/menus/cafe-latte.svg'
import vanillaLatteImg from '../assets/menus/vanilla-latte.svg'
import caramelMacchiatoImg from '../assets/menus/caramel-macchiato.svg'
import coldBrewImg from '../assets/menus/cold-brew.svg'

export const MENU_OPTIONS = [
  { id: 'shot', name: '샷 추가', extraPrice: 500 },
  { id: 'syrup', name: '시럽 추가', extraPrice: 0 },
]

export const MENUS = [
  {
    id: 'americano-ice',
    name: '아메리카노(ICE)',
    basePrice: 4000,
    description: '시원하고 깔끔한 아이스 아메리카노',
    image: americanoIceImg,
    soldOut: false,
  },
  {
    id: 'americano-hot',
    name: '아메리카노(HOT)',
    basePrice: 4000,
    description: '고소한 원두 향의 핫 아메리카노',
    image: americanoHotImg,
    soldOut: false,
  },
  {
    id: 'cafe-latte',
    name: '카페라떼',
    basePrice: 5000,
    description: '부드러운 우유와 에스프레소의 조화',
    image: cafeLatteImg,
    soldOut: false,
  },
  {
    id: 'vanilla-latte',
    name: '바닐라라떼',
    basePrice: 5500,
    description: '달콤한 바닐라 시럽이 들어간 라떼',
    image: vanillaLatteImg,
    soldOut: false,
  },
  {
    id: 'caramel-macchiato',
    name: '카라멜 마키아또',
    basePrice: 6000,
    description: '카라멜 드리즐과 에스프레소의 달콤함',
    image: caramelMacchiatoImg,
    soldOut: false,
  },
  {
    id: 'cold-brew',
    name: '콜드브루',
    basePrice: 4500,
    description: '12시간 저온 추출한 진한 콜드브루',
    image: coldBrewImg,
    soldOut: false,
  },
]
