import type { ReactNode } from 'react';
import { useUserStore } from '../store/useUserStore';

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  const role = useUserStore((s) => s.role);
  const setRole = useUserStore((s) => s.setRole);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* HEADER */}
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-semibold">
            Finance Dashboard
          </h1>

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as 'viewer' | 'admin')
            }
            className="bg-gray-800 border border-gray-600 px-3 py-2 rounded-md"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </header>

        {children}
      </div>
    </div>
  );
}