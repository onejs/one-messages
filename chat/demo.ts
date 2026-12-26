import type { Chat, Message, Person } from './types'

const person = (name: string, initials: string, color: string): Person => ({
  name,
  initials,
  color,
})

const nora = person('Nora Vance', 'NV', '#9b1b1e')
const cole = person('Cole Adler', 'CA', '#5e1224')
const iris = person('Iris Kwan', 'IK', '#7c3a2d')
const ben = person('Ben Sato', 'BS', '#40101c')
const dad = person('Dad', 'D', '#a63a3a')
const lena = person('Lena Marsh', 'LM', '#6d2932')
const echo = person('10,000 Echoes', '10k', '#3a3032')
const nobody = person('No Caller ID', '?', '#1c0a0e')

const chat = (
  title: string,
  who: Person,
  when: string,
  replies: string[],
  lines: (string | [Person, string])[],
  rest?: Partial<Chat>,
): Chat => ({
  id: title,
  title,
  person: who,
  when,
  replies,
  replied: 0,
  unread: 0,
  typing: false,
  messages: lines.map((line, id) =>
    typeof line === 'string' ? { id, text: line } : { id, from: line[0], text: line[1] },
  ),
  ...rest,
})

const echoes = [
  "Don't look behind.",
  'I can hear the floor creak when you type. Sit still for a bit.',
  'If you are out here with me, who just closed your front door?',
  "That's not me.",
  'It practiced your voice all day.',
  'You asked me the same thing last night, and the night before that. You ask it every time the hall light fails.',
]

const tenThousand = (): Message[] =>
  Array.from({ length: 10_000 }, (_, id) => ({
    id,
    from: id % 5 < 2 ? undefined : echo,
    text: `#${id + 1}  ${echoes[(id * 7 + Math.floor(id / 5)) % echoes.length]}`,
  }))

export const demoChats = (): Chat[] => [
  chat(
    'Nora Vance',
    nora,
    '3:12 AM',
    ['check the stairs', 'i sold this phone in june', 'who keeps answering me'],
    [
      [nora, 'you up?'],
      'its 3am whats going on',
      [nora, 'keep the lamp off'],
      [nora, 'someone is on your balcony looking in'],
      "nora there's no balcony",
      [nora, 'i know'],
      [nora, 'he waved back'],
    ],
  ),
  chat(
    'Cabin Trip',
    cole,
    '2:54 AM',
    ['Nobody open the door', 'Ben, quit tapping', 'Ben is right here next to me'],
    [
      [cole, 'Who is pacing around in the attic'],
      [ben, "Not me, I'm by the fire"],
      [iris, 'Also by the fire'],
      'I figured it was Cole',
      [cole, 'You guys'],
      [cole, "This cabin doesn't have an attic"],
    ],
    { group: true, unread: 3 },
  ),
  chat(
    'Dad',
    dad,
    '2:37 AM',
    [
      "Don't answer it",
      'I never learned to whistle, kid',
      'Still on the road. Who is home with you?',
    ],
    [
      'Were you just whistling in the garage?',
      [dad, "I'm still driving, kid. Two more hours."],
      'Then who is whistling',
      [dad, 'Is it our old song?'],
      [dad, 'Go lock the door.'],
    ],
    { unread: 1 },
  ),
  chat(
    'Iris Kwan',
    iris,
    'Yesterday',
    ['We never took that picture', 'He is gone from it now', 'So where did he go'],
    [
      'Did the wedding pictures come through?',
      [iris, 'They did! Who is the pale guy next to you?'],
      'What pale guy',
      [iris, "He's in every one"],
      [iris, 'And he gets nearer each time'],
    ],
  ),
  chat(
    'Lena Marsh',
    lena,
    'Monday',
    ['They saved your seat', 'It was always your seat'],
    [
      [lena, 'The old theater opened again'],
      'The one that flooded?',
      [lena, "They're selling tickets now."],
      [lena, 'There was already one under your name.'],
    ],
  ),
  chat(
    'No Caller ID',
    nobody,
    'Sunday',
    ['Nearer', 'Nearer', 'No need to check the closet'],
    [[nobody, 'You left a window open'], 'Wrong number', [nobody, "It's closed now"]],
  ),
  chat('10,000 Echoes', echo, 'Always', echoes, [], { messages: tenThousand() }),
]
