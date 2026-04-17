"use client";

interface UserSelectorProps {
  userId: string;
  onUserIdChange: (value: string) => void;
}

export function UserSelector({ userId, onUserIdChange }: UserSelectorProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="userId" className="block text-sm font-medium text-slate-700">
        User ID
      </label>
      <input
        id="userId"
        type="text"
        value={userId}
        onChange={(event) => onUserIdChange(event.target.value)}
        placeholder="e.g. demo-user-01"
        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition focus:border-accentBlue focus:ring-2 focus:ring-blue-200"
      />
      <p className="text-xs text-slate-500">Use any user id to simulate quota behavior.</p>
    </div>
  );
}
