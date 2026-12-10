
"use client";

export default function BirthdayFloatingButton() {
  return (
    <a
      href="/birthday.html"
      aria-label="Open birthday surprise"
      title="A little birthday surprise 🎂"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-purple-400/40 bg-gradient-to-br from-purple-600 to-pink-500 text-2xl shadow-lg shadow-purple-500/30 transition-transform duration-300 hover:scale-110"
    >
      🎂
    </a>
  );
}
