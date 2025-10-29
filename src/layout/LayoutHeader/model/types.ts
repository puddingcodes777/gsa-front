export type TLogo = {
  size: 'small' | 'medium' | 'large'
  isLink?: boolean
}

export type Menu = {
  links: { name: string; href: string }[]
}
