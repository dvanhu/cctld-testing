import React, { createContext, useContext, useState, useEffect } from 'react';
import { ALL_ROUTES, LOCALES } from '../data/multiverseData';

const RouterContext = createContext();

export function RouterProvider({ children }) {
  // Normalize initial pathname
  const getInitialPath = () => {
    if (typeof window === 'undefined') return '/';
    let path = window.location.pathname;
    // support hash routing fallback if launched on file:// or static server
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      path = window.location.hash.slice(1);
    }
    // match known route or default to '/'
    const matched = ALL_ROUTES.find(r => r.path === path || r.path === path.replace(/\/$/, ''));
    return matched ? matched.path : '/';
  };

  const [currentPath, setCurrentPath] = useState(getInitialPath);
  const [activeLocale, setActiveLocale] = useState(LOCALES[0]); // default x-default / en

  const navigate = (path) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    setCurrentPath(target);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      let path = window.location.pathname;
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        path = window.location.hash.slice(1);
      }
      const matched = ALL_ROUTES.find(r => r.path === path || r.path === path.replace(/\/$/, ''));
      setCurrentPath(matched ? matched.path : '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document title, canonical link, hreflangs, and meta tags on route change
  useEffect(() => {
    const route = ALL_ROUTES.find(r => r.path === currentPath) || ALL_ROUTES[0];
    
    // Update Document Title
    document.title = `${route.title} — Marvel × DC Multiverse & QA Testing Hub`;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = route.description;

    // Update Canonical Tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const domainPrefix = activeLocale.domain === 'divanshu.doctunes.io' 
      ? 'https://divanshu.doctunes.io' 
      : `https://${activeLocale.domain}`;
    canonical.href = `${domainPrefix}${route.path}`;

    // Update OpenGraph & Twitter tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = route.description;

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = `${domainPrefix}${route.path}`;

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = document.title;

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.content = route.description;

  }, [currentPath, activeLocale]);

  const activeRoute = ALL_ROUTES.find(r => r.path === currentPath) || ALL_ROUTES[0];

  return (
    <RouterContext.Provider value={{ currentPath, navigate, activeRoute, activeLocale, setActiveLocale, routes: ALL_ROUTES, locales: LOCALES }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}

