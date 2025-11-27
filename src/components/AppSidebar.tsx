import { Link } from "react-router-dom";
import type { AuthUser } from "../features/auth/types";
import AppLogoIcon from "./icons/AppLogoIcon";
import UsersIcon from "./icons/UsersIcon";
import EyeIcon from "./icons/EyeIcon";
import CheckCircleIcon from "./icons/CheckCircleIcon";
import UserIcon from "./icons/UserIcon";
import DocumentIcon from "./icons/DocumentIcon";
import LogoutIcon from "./icons/LogoutIcon";

type Props = {
  user: AuthUser | null;
  onLogout: () => void;
};

export default function AppSidebar({ user, onLogout }: Props) {
  const homeHref = user ? (user.role === "OFFICER" ? "/clients" : `/profile/${user.id}`) : "/";

  return (
    <aside className="fixed inset-y-0 left-0  bg-white border-r shadow-sm z-20">
      <div className="group flex h-full w-14 hover:w-56 overflow-hidden transition-[width] duration-200">
        <div className="flex flex-col w-full">
          <div className="border-b px-2 py-4">
            <Link
              to={homeHref}
              className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-2 py-2 transition-all duration-200"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-white text-sm font-semibold">
                <AppLogoIcon />
              </div>
              <span className="inline-block ml-0 w-0 text-sm font-semibold opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                KYC App
              </span>
            </Link>
          </div>

          <nav className="flex-1 py-4 space-y-1">
            {user && user.role === "OFFICER" && (
              <>
                <Link
                  to="/clients"
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <UsersIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    Clients
                  </span>
                </Link>
                <Link
                  to="/reviews"
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <EyeIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    Preview
                  </span>
                </Link>
                <Link
                  to="/results"
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <CheckCircleIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    Results
                  </span>
                </Link>
              </>
            )}

            {user && user.role === "USER" && (
              <>
                <Link
                  to={`/profile/${user.id}`}
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <UserIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    Profile
                  </span>
                </Link>
                <Link
                  to={`/kyc/${user.id}`}
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <DocumentIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    KYC
                  </span>
                </Link>
                <Link
                  to="/results"
                  className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                    <CheckCircleIcon />
                  </div>
                  <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                    My Results
                  </span>
                </Link>
              </>
            )}
          </nav>

          <div className="border-t px-2 py-3">
            
              <button
                type="button"
                className="flex items-center justify-center group-hover:justify-start gap-0 group-hover:gap-3 px-0 group-hover:px-2 text-sm text-red-600 hover:text-red-700 transition-all duration-200"
                onClick={onLogout}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-100 text-red-600">
                  <LogoutIcon />
                </div>
                <span className="inline-block ml-0 w-0 opacity-0 translate-x-1 group-hover:ml-1 group-hover:w-auto group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap">
                  Logout
                </span>
              </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
