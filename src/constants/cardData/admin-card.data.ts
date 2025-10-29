import { UserCard } from '@/types'

const USER_CARD_ITEMS: UserCard[] = [
  {
    userID: '971623874130949815723',
    avatar: 'images/user1.png',
    name: 'Irvan Wibowo',
    email: 'irvanwibowo@gmail.com',
    ongoingSubmission: 2,
    membershipLevel: 'Bronze',
    date: new Date('2024-09-25')
  },
  {
    userID: '971623874130949815724',
    avatar: 'images/user2.png',
    name: 'Amanda Gun',
    email: 'amandagun@gmail.com',
    ongoingSubmission: 8,
    membershipLevel: 'Bronze',
    date: new Date('2024-09-25')
  },
  {
    userID: '971623874130949815725',
    avatar: 'images/user3.png',
    name: 'Sumary Gus',
    email: 'sumarygus@gmail.com',
    ongoingSubmission: 7,
    membershipLevel: 'Gold',
    date: new Date('2024-09-25')
  }
]

export default USER_CARD_ITEMS
