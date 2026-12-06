
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit, LayoutDashboard, Files, MessageSquare,
  Settings, LogOut, Plus, Search, Bell, FileText,
  UploadCloud, ArrowUpRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Dashboard() {
const { user, logout: logoutUser } = useAuth();
const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await logoutUser();
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    navigate("/login", { replace: true });
  }
};
  return (
    <div className="min-h-screen bg-[#F8FBF9]">

      {/* Sidebar */}
      <aside className="fixed hidden h-screen w-64 flex-col border-r border-slate-200 bg-white p-5 md:flex">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-600 p-2.5 text-white">
            <BrainCircuit size={25} />
          </div>
          <div>
            <h1 className="font-bold text-[#064E3B]">Enterprise KI</h1>
            <p className="text-xs text-slate-400">Knowledge Platform</p>
          </div>
        </div>

        <p className="mb-3 mt-10 text-xs font-bold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
          {[
            [LayoutDashboard, "Overview"],
            [Files, "Documents"],
            [MessageSquare, "AI Assistant"],
          ].map(([Icon, label]) => (
            <button
              key={label as string}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                label === "Overview"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon size={19} />
              {}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-50">
            <Settings size={19} /> Settings
          </button>
          <button
          onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
          >
            <LogOut size={19} /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 md:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs text-slate-400">Workspace / Overview</p>
            <h2 className="text-lg font-bold text-[#14251F]">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="text-slate-500">
              <Search size={19} />
            </button>
            <button aria-label="Notifications" className="text-slate-500">
              <Bell size={19} />
            </button>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
  {user?.name?.charAt(0).toUpperCase() || "U"}
</div>
          </div>
        </header>

        <div className="p-5 sm:p-8">

          {/* Welcome */}
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#14251F]">
  Welcome, {user?.name || "User"} 👋
</h1>
              <p className="mt-2 text-sm text-slate-500">
                Manage documents and get intelligent answers from your knowledge base.
              </p>
            </div>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
              <Plus size={18} /> New Workspace
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["Total Documents", "0", Files],
              ["AI Conversations", "0", MessageSquare],
              ["Knowledge Workspaces", "0", BrainCircuit],
            ].map(([label, value, Icon]) => (
              <div key={label as string} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{label as string}</p>
                  <Icon size={20} className="text-emerald-600" />
                </div>
                <h3 className="mt-5 text-3xl font-bold text-[#14251F]">
                  {value as string}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  Your workspace activity
                </p>
              </div>
            ))}
          </div>

          {/* Main action */}
          <div className="mt-8 grid gap-6 lg:grid-cols-5">

            <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-7 lg:col-span-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <UploadCloud size={25} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#064E3B]">
                Build your knowledge base
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Upload your HR policies, employee handbooks,
                technical documentation and company rules.
              </p>

              <button className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                Upload Documents <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MessageSquare size={24} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#14251F]">
                Ask your AI assistant
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Find answers from your company documents with
                reliable source citations.
              </p>

              <button className="mt-6 flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800">
                Start a conversation <ArrowUpRight size={17} />
              </button>
            </div>
          </div>

          {/* Recent documents */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[#14251F]">Recent Documents</h2>
              <button className="text-xs font-semibold text-emerald-700">
                View all
              </button>
            </div>

            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-600">
                <FileText size={30} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-700">
                No documents uploaded yet
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Your uploaded company documents will appear here.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
