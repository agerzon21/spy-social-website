export const en = {
  /**
   * The page's last words, set as wide as the screen: the hero's title again, then its answer. Two sentences; on a phone
   * each piece is its own line, so cut them into short pieces (a sentence is its pieces with a space between them).
   * The spy stands on the end of the last piece: make it the widest, and keep the piece before it about a fifth shorter.
   */
  title: [
    ['Trust', 'no one.'],
    ['Invite', 'everyone.'],
  ] as string[][],
}

export const ru: typeof en = {
  title: [
    ['Никому', 'не верьте.'],
    ['Зовите всех.'],
  ],
}
