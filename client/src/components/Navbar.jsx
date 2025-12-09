import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { HiMenu, HiX, HiUserCircle } from "react-icons/hi";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load user reactively
  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem("nmk_user");
      setUser(stored ? JSON.parse(stored) : null);
    };

    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  const logout = () => {
    localStorage.removeItem("nmk_user_token");
    localStorage.removeItem("nmk_user");

    window.dispatchEvent(new Event("storage"));
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center shadow-md sticky top-0 z-40">
        
        {/* LOGO */}
        <h1 className="font-bold text-xl select-none cursor-pointer" onClick={() => navigate("/")}>
          NMK
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/placements">Placements</Link>

          <Link to="/about">About Us</Link>
          <Link to="/help-centers">Help Centers</Link>

          {!user && (
            <>
              <Link to="/login" className="bg-white text-blue-700 px-3 py-1 rounded font-semibold">
                Login
              </Link>
              <Link to="/register" className="bg-blue-800 px-3 py-1 rounded font-semibold">
                Register
              </Link>
            </>
          )}

          {user && (
            <div
              onClick={() => setSidebarOpen(true)}
              className="cursor-pointer"
            >
              {user.profilePic ? (
                <img
                  src={user.profilePic}
                  alt="User"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
              ) : (
                <HiUserCircle size={35} />
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMobileOpen(true)}
        >
          <HiMenu />
        </button>
      </nav>

      {/* MOBILE MENU DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute left-0 top-0 w-64 h-full bg-white text-black shadow-xl p-5 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button onClick={() => setMobileOpen(false)}>
                <HiX size={28} />
              </button>
            </div>

            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/jobs" onClick={() => setMobileOpen(false)}>Jobs</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
            <Link to="/help-centers" onClick={() => setMobileOpen(false)}>Help Centers</Link>

            {!user && (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}>Register</Link>
              </>
            )}

            {user && (
              <>
                <div className="flex items-center gap-3 mt-2">
                  <HiUserCircle size={35} />
                  <span className="font-semibold">{user.name}</span>
                </div>

                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="bg-red-500 text-white px-4 py-2 rounded mt-4"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* SIDEBAR (User Panel) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setSidebarOpen(false)}>
          <div
            className="absolute right-0 top-0 w-72 h-full bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Your Profile</h2>
              <button onClick={() => setSidebarOpen(false)}><HiX size={28} /></button>
            </div>

            <div className="text-center">
              {user?.profilePic ? (
                <img
                  src={user.profilePic}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
              ) : (
                <HiUserCircle size={60} className="mx-auto mb-3" />
              )}

              <p className="font-semibold text-lg">{user?.name}</p>
              <p className="text-gray-600 text-sm">{user?.email}</p>
            </div>

            {/* Sidebar content later */}
            <div className="mt-10 text-center text-gray-500">
              More options coming soon...
            </div>

            <button
              onClick={logout}
              className="w-full bg-red-500 text-white py-2 rounded mt-6"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
}
