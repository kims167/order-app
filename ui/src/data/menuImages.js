import americanoIceImg from '../assets/menus/americano-ice.svg'
import americanoHotImg from '../assets/menus/americano-hot.svg'
import cafeLatteImg from '../assets/menus/cafe-latte.svg'
import vanillaLatteImg from '../assets/menus/vanilla-latte.svg'
import caramelMacchiatoImg from '../assets/menus/caramel-macchiato.svg'
import coldBrewImg from '../assets/menus/cold-brew.svg'

const IMAGE_BY_PATH = {
  '/images/americano-ice.svg': americanoIceImg,
  '/images/americano-hot.svg': americanoHotImg,
  '/images/cafe-latte.svg': cafeLatteImg,
  '/images/vanilla-latte.svg': vanillaLatteImg,
  '/images/caramel-macchiato.svg': caramelMacchiatoImg,
  '/images/cold-brew.svg': coldBrewImg,
}

export function resolveMenuImage(imageUrl) {
  return IMAGE_BY_PATH[imageUrl] ?? imageUrl
}
