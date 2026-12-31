
import { ShieldCheck } from "lucide-react";

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-indigo-600 p-2 text-white">
        <ShieldCheck size={22} />
      </div>

      <div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          AccessControl
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Management System
        </p>
      </div>
    </div>
  );
}

export default Logo;
