import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Users,
  MessageCircle,
  Images,
  Image,
  ListChecks,
  FileText,
  X,
  Settings,
  HelpCircle,
  Plus,
} from 'lucide-react';

const SIDEBAR_BG = '#0B0E11';
const ACCENT = '#0062E1';

const menuItems = [
  { icon: LayoutGrid, label: 'Dashboard', path: '/dashboard/overview' },
  { icon: Users, label: 'Users', path: '/dashboard/users' },
  { icon: MessageCircle, label: 'Comments', path: '/dashboard/comments' },
  { icon: Images, label: 'Albums', path: '/dashboard/albums' },
  { icon: Image, label: 'Photos', path: '/dashboard/photos' },
  { icon: ListChecks, label: 'Todos', path: '/dashboard/todos' },
  { icon: FileText, label: 'Posts', path: '/dashboard/posts' },
];

function GraphQLMark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="12" cy="4" r="2.5" fill="currentColor" />
      <circle cx="5" cy="18" r="2.5" fill="currentColor" />
      <circle cx="19" cy="18" r="2.5" fill="currentColor" />
      <path
        d="M12 6.5L6.5 15.5M12 6.5l5.5 9M6.5 15.5h11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {isMobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          aria-label="Close menu"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={[
          'flex min-h-screen w-[240px] flex-shrink-0 flex-col justify-between overflow-hidden border-r border-white/[0.06]',
          'max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:transition-transform max-md:duration-300 max-md:ease-out',
          isMobileOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full',
          'md:relative md:translate-x-0',
        ].join(' ')}
        style={{
          backgroundColor: SIDEBAR_BG,
          padding: '24px 16px',
        }}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-6">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: ACCENT }}
            >
              <GraphQLMark className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="truncate text-base font-bold leading-tight text-white">GraphQLZero</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                Admin Console
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="ml-auto rounded-lg p-1.5 text-[#9CA3AF] hover:bg-white/5 hover:text-white md:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">
            <ul className="flex flex-col gap-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileOpen(false)}
                      className={[
                        'group relative flex items-center gap-3 rounded-lg py-2.5 pl-3 pr-2 text-[14px] font-medium leading-snug transition-colors',
                        isActive
                          ? 'bg-[#162536] text-white'
                          : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white',
                      ].join(' ')}
                    >
                      <Icon
                        className={`h-[18px] w-[18px] flex-shrink-0 ${
                          isActive ? 'text-white' : 'text-[#9CA3AF] group-hover:text-white'
                        }`}
                        strokeWidth={2}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {isActive && (
                        <span
                          className="absolute right-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-l-sm"
                          style={{ backgroundColor: ACCENT }}
                          aria-hidden
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.06] pt-5">
          <button
            type="button"
            onClick={() => {
              navigate('/dashboard/posts');
              setIsMobileOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            New Request
          </button>

          <ul className="flex flex-col gap-1">
            <li>
              <Link
                to="/dashboard/settings"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-3 rounded-lg py-2 pl-3 text-[14px] font-medium text-[#9CA3AF] transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <Settings className="h-[18px] w-[18px] flex-shrink-0" strokeWidth={2} />
                Settings
              </Link>
            </li>
            <li>
              <a
                href="https://graphqlzero.almansi.me/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg py-2 pl-3 text-[14px] font-medium text-[#9CA3AF] transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <HelpCircle className="h-[18px] w-[18px] flex-shrink-0" strokeWidth={2} />
                Support
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
