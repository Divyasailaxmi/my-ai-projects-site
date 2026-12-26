export type Project = {
  title: string
  description: string
  wentWrong: string
  href: string
}

export const projects: Project[] = [
  {
    title: 'ShelfSwap Support Agent',
    description:
      'A support agent for a made-up textbook rental company. I tested it on 4 honest customers and 4 tricks. The score went from 3 to 5 to 8 out of 8.',
    wentWrong: 'My old rules turned honest customers away, so I rewrote them.',
    href: 'https://claude.ai/artifact/XLjW4Gkjc5Ddx2TvrAHLue',
  },
  {
    title: 'Gift Agent Memory',
    description:
      'A gift helper that remembers friends from their chats. I chose the rules for what it may remember. It went from 0 to 7 of 8 friends right.',
    wentWrong:
      'One friend still fails, because a new note can delete an unrelated older one.',
    href: 'https://claude.ai/artifact/QPQVFzbMmdzKPFCYnCn8g6',
  },
  {
    title: 'Saturday in Bengaluru',
    description:
      'A day plan that checks itself for time, walking and cost. I added a rule: no plan passes without a coffee stop before lunch.',
    wentWrong: 'The first plan passed every check but had no coffee stop.',
    href: 'https://claude.ai/artifact/XHsqRaDdapsKWeWr1sRSvL',
  },
  {
    title: 'Postcards from December 2027',
    description: 'A vision board made of postcards from my future self.',
    wentWrong:
      'On a phone, swiping over the cards blocked scrolling. That is fixed now.',
    href: 'https://divyasailaxmi.github.io/postcards-2027/',
  },
]
