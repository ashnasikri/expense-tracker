const pools = {
  onLog: [
    "Logged! Every small step counts 🌱",
    "Nice — tracking is a superpower ✨",
    "You're doing great just by noticing 💜",
    "One more logged! You're on a roll 🌸",
    "Awareness is the first step — and you nailed it 💫",
    "Look at you being mindful with money! 🌷",
    "That took two seconds — and it matters 🎯",
    "Tiny habit, big impact 🌿",
  ],
  underBudget: [
    "You're comfortably within your goal — nice work! 🌿",
    "Plenty of room left this month 💚",
    "Smooth sailing so far ✨",
    "You're doing beautifully with this one 🌸",
  ],
  nearBudget: [
    "Getting close to your goal — just a heads up! 🧡",
    "You're near your goal — totally okay, just keeping you in the loop 🌼",
    "Almost at your goal for this one — you've got this 💛",
  ],
  overBudget: [
    "You went past your goal — and that's okay. Tomorrow is a fresh start 🌷",
    "Over your goal this time, but you're still doing amazing for tracking it 💜",
    "Past your goal — no stress. Awareness is what matters most 🌸",
    "A little over, but life happens! You're still showing up 🌿",
  ],
  emptyState: [
    "Nothing here yet — and that's perfectly fine! Start whenever you're ready 🌱",
    "A blank page is full of possibility 🌸",
    "Ready when you are — no rush at all ✨",
  ],
  streak: [
    "You've been logging consistently — that's genuinely impressive! 🔥",
    "Look at that streak! You're building a real habit 💜",
    "Consistent tracking? You're basically a finance pro now ✨",
  ],
};

type Pool = keyof typeof pools;

function getSessionKey(pool: Pool): string {
  return `gft_last_${pool}`;
}

export function pickMessage(pool: Pool): string {
  const messages = pools[pool];
  const lastIndex = sessionStorage.getItem(getSessionKey(pool));
  let index: number;

  do {
    index = Math.floor(Math.random() * messages.length);
  } while (messages.length > 1 && String(index) === lastIndex);

  sessionStorage.setItem(getSessionKey(pool), String(index));
  return messages[index];
}

export function getBudgetMessage(spent: number, limit: number): { message: string; variant: "positive" | "info" | "gentle-warning" } {
  const ratio = spent / limit;
  if (ratio > 1) {
    return { message: pickMessage("overBudget"), variant: "gentle-warning" };
  }
  if (ratio > 0.8) {
    return { message: pickMessage("nearBudget"), variant: "info" };
  }
  return { message: pickMessage("underBudget"), variant: "positive" };
}
