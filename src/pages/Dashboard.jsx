
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../context/ThemeContext.jsx";

function Dashboard() {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm dark:bg-slate-900">
  <h2 className="text-2xl font-bold text-blue-600">
    AuthApp
  </h2>

  <div className="flex items-center gap-3">
    <button
      onClick={toggleTheme}
      className="rounded-lg bg-slate-200 px-4 py-2 text-slate-800 dark:bg-slate-700 dark:text-white"
    >
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>

    <button
      onClick={logout}
      className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
    >
      Logout
    </button>
  </div>
</nav>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome, {user?.fullName}!
          </h1>
          <p className="mt-2 text-slate-500">
            Welcome to your personal dashboard.
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl bg-white p-8 shadow-md dark:bg-slate-900">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
              {user?.fullName?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-slate-800">
                {user?.fullName}
              </h2>
              <p className="text-slate-500">
                {user?.username}
              </p>
            </div>
          </div>

          <hr className="my-7 border-slate-200" />

          <h3 className="mb-5 text-lg font-semibold text-slate-800">
            Profile Information
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Full Name</p>
              <p className="mt-1 font-medium text-slate-800">
                {user?.fullName}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Username</p>
              <p className="mt-1 font-medium text-slate-800">
                {user?.username}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
              <p className="text-sm text-slate-500">Email Address</p>
              <p className="mt-1 font-medium text-slate-800">
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
