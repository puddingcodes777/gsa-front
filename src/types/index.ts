export interface CardProps {
  title: string
  btn: string
  imgage: string
}

export interface CardData {
  title: string
  btn: string
  image: string
}

export interface FeatureCardData {
  icon: React.ReactNode
  title: string
  description: string
}

export interface GradingCardData {
  image: string
  title: string
  description: string
  btn: string
}

export interface AdditionalCardData {
  icon: React.ReactNode
  title: string
  description: string
}

export interface StandCardData {
  image: string
  title: string
  description: string
}

export interface ConfirmModalProps {
  isOpen: boolean
  closeModal: () => void
  onDelete: () => void
}
export interface TSubmission {
  submission: any
  type: 'completed' | 'incomplete'
  onDelete: (id: number) => void
}

export interface DetailModalProps {
  isOpen: boolean
  closeModal: () => void
  submission: any
}

export interface ReportCardData {
  title: string
  imgSrc: string
}
export interface Address {
  _id?: string
  street: string
  country: string
  state: string
  city: string
  code: string
  type: string
  phone: string
  default?: boolean
}

export interface SportInfo {
  year: number
  numberofSets: number
  totalItems: number
  totalGraded: number
}

export interface Sport {
  title: string
  info: SportInfo[]
}

export interface Report {
  grade: string;
  surface: number;
  center: number;
  corner: number;
  edge: number;
  certNumber: string;
  certType: string;
}

export interface CardItem {
  _id: string
  uid: string
  type: string
  description: string
  sport: string
  image: string
  brand?: string
  cardNumber?: string
  name?: string
  variety?: string
  version?: string
  reverse?: boolean
  year?: string
  player?: string
  manufacturer?: string
  report?: Report
  updatedAt?: string
}

export interface SubmissionCardItem {
  info: CardItem
  serviceLevel: string
  declValue: number
}

export interface MySubmissionCardData {
  _id: string
  status: string
  items: SubmissionCardItem[]
  type: string
  createdAt: Date
  uid: string
}

export interface Item {
  icon: React.ReactNode
  item: string
}

export interface ServiceCardData {
  title: string
  price: number
  description: string
  btn: string
  items: Item[]
}
export interface Amount {
  month: string | number
  year: string | number
}

export interface Period {
  month: string
  year: string
}
export interface MembershipCardData {
  id?: string
  type: string
  amount: Amount
  period: Period
  description?: string
  btn: string
  items: Item[]
}

export interface Slide {
  src: string
  alt: string
  title: string
  description: string
}

export interface NewData {
  img_url: string
  title: string
  date: string
}

export interface Detail {
  _id: string
  id: string
  title: string
  img: string
  declValue: number
  qrCode?: string
  options: object
}

export interface SubItem {
  _id: string
  id: string
  title: string
  img: string
  declValue: number
  hasQR?: boolean
  options: object
}

export interface SubUser {
  _id: string
  email: string
  firstName: string
  lastName: string
}

export interface Submission {
  _id: string
  createdAt: string
  gradingType: string
  serviceLevel: string
  submissionId: number
  userId: SubUser
  items: SubItem[]
}

export interface UserCard {
  userID: string
  avatar: string
  name: string
  email: string
  ongoingSubmission: number
  membershipLevel: string
  date: Date
}

export interface BillingInfo {
  cardNumber: string
  expiry: string
  securityCode: string
  country: string
  savePaymentMethod: boolean
}

export interface ShippingInfo {
  address?: Address
  method?: string
  paymentAccount?: string
}

interface AddressTrack {
  city: string
  country: string
  state: string
  zip: string
}

interface ServiceLevel {
  name: string
  token: string
}

interface TrackingHistoryItem {
  objectCreated: string
  objectId: string
  objectUpdated: string
  status: string
  statusDate: string
  statusDetails: string
}

interface TrackingStatus {
  objectCreated: string
  objectId: string
  objectUpdated: string
  status: string
  statusDate: string
  statusDetails: string
}

export interface TrackingInfo {
  addressFrom: AddressTrack
  addressTo: AddressTrack
  carrier: string
  eta: string
  messages: string[]
  metadata: string
  originalEta: string
  servicelevel: ServiceLevel
  trackingHistory: TrackingHistoryItem[]
  trackingNumber: string
  trackingStatus: TrackingStatus
}

export interface SubmissionFormData {
  _id?: string
  fId?: number
  currentStep: number
  gradingType: string
  items: any[]
  serviceLevel: string
  shippingInfo: ShippingInfo
  billingInfo: BillingInfo
  defaultAddress?: string
}

export interface CartFormData {
  uid: string
  description?: string
  year?: number
  width?: number
  height?: number
  sport?: string
  image: string
}

export interface PriceItemProps {
  value: string
  label: string
  highlight?: boolean
}

export interface CardItemProps {
  title: string
  prices: PriceItemProps[]
  footerTitle: string
  footerSubtitle: string
  image: string
}

export interface LabelType {
  labelIcon: React.ReactNode
  labelText: string
}

export interface ItemInfoShortProps {
  brand: string
  cardNumber: string
  name: string
  grade: string
  variety: string
  version: string
  label: LabelType
  certNumber: string
  imageUrl?: string
}

export interface ItemInfoDetailProps extends ItemInfoShortProps {
  isOpen: boolean
}

export interface ShopRareCardProps {
  name: string
  cardNumber: string
  variety: string
  imageUrl: string
  add?: string
  rare?: string
}

export interface Profile {
  id: string
  uid: string
  email: string
  name: string
  country: string
  avatar: string
  phone: string
  role: string
  createdAt: string
  updatedAt: string
}

export interface ReportCard {
  image: string
  sport: string
  name: string
  uid: string
  manufacturer: string
  year: string
  type: string
  description: string
  grade: string
  surface: string
  center: string
  corner: string
  edge: string
  certNumber: string
  certType: string
}

export interface GradingScale {
  grade: string
  quality: string
  description: string
}