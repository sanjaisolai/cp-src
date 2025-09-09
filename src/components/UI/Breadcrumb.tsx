import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon as HeroHomeIcon } from '@heroicons/react/24/solid';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

const HomeIcon = () => (
  <HeroHomeIcon
    className="w-5 h-5 mr-1 inline-block align-text-bottom text-gray-500"
    aria-hidden="true"
    focusable="false"
  />
);

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className = '' }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav className={`text-sm mb-6 ${className}`} aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center space-x-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isHome = idx === 0 && item.label.toLowerCase() === 'home';
          return (
            <li key={idx} className="flex items-center">
              {isLast ? (
                <span
                  className="text-black font-normal flex items-center"
                  aria-current="page"
                  tabIndex={0}
                >
                  {isHome && <HomeIcon />}
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href || '#'}
                  className={`text-gray-500 font-normal hover:underline focus:outline-none focus:underline px-1 rounded flex items-center`}
                  tabIndex={0}
                  aria-label={`Go to ${item.label}`}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      (e.target as HTMLElement).click();
                    }
                  }}
                >
                  {isHome && <HomeIcon />}
                  {item.label}
                </Link>
              )}
              {!isLast && (
                <span className="mx-2 text-gray-300 select-none" aria-hidden="true">&gt;</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb; 