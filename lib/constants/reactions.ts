
export interface Reaction {
  type: string
  label: string
  emoji: string
}

export const REACTIONS: Reaction[] = [
  { type: 'LIKE', label: '👍', emoji: '👍' },
  { type: 'LOVE', label: '❤️', emoji: '❤️' },
  { type: 'CLAP', label: '👏', emoji: '👏' },
  { type: 'FIRE', label: '🔥', emoji: '🔥' },

]