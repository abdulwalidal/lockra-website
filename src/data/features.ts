// The feature list on the home page. Add a feature here when it ships in the app.
// tier: "free" | "premium" | "soon"

export type Feature = {
  title: string;
  description: string;
  icon: "lock" | "bell" | "shield" | "grid" | "hand" | "folder" | "list" | "shake" | "clock" | "eye" | "camera" | "layers" | "sparkle";
  tier: "free" | "premium" | "soon";
};

export const features: Feature[] = [
  {
    title: "Private notifications",
    description:
      "Locked apps' notifications show only “WhatsApp · New notification”. The message stays hidden until you unlock. Calls and alarms always come through.",
    icon: "bell",
    tier: "free",
  },
  {
    title: "Privacy check",
    description:
      "A quick checklist of what's protected, plus the apps on your phone worth locking: messages, photos, banking, passwords. All worked out on your phone.",
    icon: "shield",
    tier: "free",
  },
  {
    title: "Scrambled keypad",
    description:
      "The numbers move every time, and keys don't light up when tapped. Nobody learns your PIN by watching your finger.",
    icon: "grid",
    tier: "free",
  },
  {
    title: "Its own PIN",
    description:
      "A separate 4- or 6-digit PIN or password, not your phone's. Fingerprint is optional, and there's a safe way back if you forget.",
    icon: "lock",
    tier: "free",
  },
  {
    title: "Protect Lockra",
    description:
      "Settings and the uninstall screen ask for your PIN, so nobody can switch Lockra off or delete it to get into your apps.",
    icon: "shield",
    tier: "free",
  },
  {
    title: "Covers pop-ups and split screen",
    description:
      "Open a locked app in Samsung pop-up view or split screen and Lockra still covers it, with a full-screen PIN pad.",
    icon: "layers",
    tier: "free",
  },
  {
    title: "Wrong-PIN log",
    description:
      "See which app someone tried to open and when. Repeated wrong guesses lock them out for longer and longer.",
    icon: "list",
    tier: "free",
  },
  {
    title: "Lend mode",
    description:
      "Hand your phone over with only one app allowed. Everything else stays locked until you're back.",
    icon: "hand",
    tier: "free",
  },
  {
    title: "App groups",
    description: "Unlock one app and the rest of its group opens too. Social, Work, Money: your call.",
    icon: "folder",
    tier: "premium",
  },
  {
    title: "Relock timers",
    description: "Stay unlocked for 1, 5 or 15 minutes after leaving an app, instead of every single time.",
    icon: "clock",
    tier: "premium",
  },
  {
    title: "Shake to lock all",
    description: "Someone grabbed your phone? One firm shake locks every app at once.",
    icon: "shake",
    tier: "premium",
  },
  {
    title: "Intruder photo",
    description:
      "Optionally, the front camera snaps whoever gets your PIN wrong twice. The photo stays on your phone, in the wrong-PIN log.",
    icon: "camera",
    tier: "premium",
  },
];

export const promises = [
  { title: "No ads. Ever.", text: "Not now, not later, not in a “lite” version." },
  { title: "No trackers", text: "No analytics, no ad SDKs, no crash reporters phoning home." },
  { title: "No account", text: "Nothing to sign up for. Your data never leaves your phone." },
  { title: "Free stays free", text: "Anything that keeps you safe is free. Premium is for extras." },
];

/** Free vs Premium, for the comparison table. true = included. */
export const plans = [
  { feature: "Lock unlimited apps", free: true, premium: true },
  { feature: "PIN, password or fingerprint", free: true, premium: true },
  { feature: "Private notifications", free: true, premium: true },
  { feature: "Privacy check & suggestions", free: true, premium: true },
  { feature: "Scrambled keypad", free: true, premium: true },
  { feature: "Protect Lockra (uninstall protection)", free: true, premium: true },
  { feature: "Wrong-PIN log & lockouts", free: true, premium: true },
  { feature: "Lend mode", free: true, premium: true },
  { feature: "Relock timers (1, 5, 15 min)", free: false, premium: true },
  { feature: "App groups", free: false, premium: true },
  { feature: "Lend mode time limit", free: false, premium: true },
  { feature: "Intruder photo", free: false, premium: true },
  { feature: "Colour lock screen & shake to lock", free: false, premium: true },
];

export const faqs = [
  {
    q: "Is Lockra really free?",
    a: "Yes. Locking unlimited apps, private notifications, the privacy check and the wrong-PIN log are free forever. Premium is a single, optional purchase for convenience extras.",
  },
  {
    q: "Why does Lockra need usage access?",
    a: "To know which app just opened, so it can show the lock screen in front of a locked one. It's checked on your phone and never stored or sent anywhere.",
  },
  {
    q: "Can Lockra read my messages?",
    a: "Private notifications look at a notification only to decide whether to hide it. Lockra never saves, logs or sends notification content. There's no server to send it to.",
  },
  {
    q: "What if I forget my PIN?",
    a: "Tap “Forgot PIN?” and confirm with your phone's own screen lock. Then set a new Lockra PIN.",
  },
  {
    q: "Can someone just uninstall Lockra to get around it?",
    a: "Not with Protect Lockra on. Android Settings and the uninstall screen ask for your Lockra PIN, and Lockra can't be removed until you switch protection off inside the app.",
  },
  {
    q: "What about split screen or pop-up windows?",
    a: "Covered. If a locked app opens in split screen or a pop-up, Lockra covers the whole screen with its PIN pad until you unlock it.",
  },
  {
    q: "Samsung is adding its own app lock. Why Lockra?",
    a: "Lockra works on Android 12 and newer, not just the newest Galaxy phones, uses its own PIN rather than your phone's, and adds private notifications, lend mode, the privacy check and a scrambled keypad.",
  },
  {
    q: "Which phones does it work on?",
    a: "Android 12 and newer. It's designed to feel at home on Samsung Galaxy phones, and works on any Android phone.",
  },
];
