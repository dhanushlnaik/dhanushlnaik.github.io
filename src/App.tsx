import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Navbar } from './components/Navbar';
import { HeroDesk } from './components/HeroDesk';
import { AboutZine } from './components/AboutZine';
import { FolderProjects } from './components/FolderProjects';
import { CreativeGallery } from './components/CreativeGallery';
import { BlogsSection } from './components/BlogsSection';
import { Web3Community } from './components/Web3Community';
import { LetterboxdShelf } from './components/LetterboxdShelf';
import { FooterTicket } from './components/FooterTicket';
import { BlogPage } from './components/BlogPage';
import { ClubBookPage } from './components/ClubBookPage';
import { BLOG_POSTS, type BlogPost } from './data/portfolioData';

type RouteState =
  | { view: 'home' }
  | { view: 'blog'; post: BlogPost }
  | { view: 'club' };

function getRouteFromHash(): RouteState {
  const hash = window.location.hash;
  if (hash === '#/club') return { view: 'club' };
  if (hash.startsWith('#/blog/')) {
    const slug = hash.replace('#/blog/', '');
    const post = BLOG_POSTS.find((p) => p.id === slug);
    if (post) return { view: 'blog', post };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => getRouteFromHash());
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const transitionTo = (callback: () => void) => {
    const curtain = curtainRef.current;
    if (!curtain) {
      callback();
      return;
    }

    const tl = gsap.timeline();
    tl.set(curtain, { display: 'block', yPercent: 100 })
      .to(curtain, { yPercent: 0, duration: 0.36, ease: 'power3.inOut' })
      .add(() => callback())
      .to(curtain, { yPercent: -100, duration: 0.42, ease: 'power3.inOut', delay: 0.05 })
      .set(curtain, { display: 'none' });
  };

  const openPost = (post: BlogPost) => {
    transitionTo(() => {
      window.location.hash = `#/blog/${post.id}`;
      setRoute({ view: 'blog', post });
    });
  };

  const openClub = () => {
    transitionTo(() => {
      window.location.hash = '#/club';
      setRoute({ view: 'club' });
    });
  };

  const navigateHome = (targetHash?: string) => {
    if (route.view === 'home' && targetHash) {
      document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    transitionTo(() => {
      window.location.hash = targetHash && targetHash !== '#hero' ? targetHash : '';
      setRoute({ view: 'home' });
      if (targetHash) {
        setTimeout(() => {
          document.querySelector(targetHash)?.scrollIntoView();
        }, 60);
      } else {
        window.scrollTo(0, 0);
      }
    });
  };

  return (
    <div className="matte-texture relative min-h-screen w-full text-[#f2efe9] overflow-x-clip">
      <div className="vintage-grain pointer-events-none fixed inset-0 z-30 opacity-65" />

      {/* GSAP Page Transition Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-50 hidden bg-[#e83e52] pointer-events-none"
      >
        <div className="flex h-full w-full items-center justify-center bg-[#111111]/90">
          <span className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-[#f2c94c]">
            TATSUI.ME
          </span>
        </div>
      </div>

      <Navbar
        onNavigateHome={route.view !== 'home' ? navigateHome : undefined}
        onOpenClub={openClub}
      />

      <main className="relative z-10">
        {route.view === 'blog' ? (
          <BlogPage
            post={route.post}
            allPosts={BLOG_POSTS}
            onBack={() => navigateHome('#writing')}
            onSelectPost={openPost}
          />
        ) : route.view === 'club' ? (
          <ClubBookPage onBack={() => navigateHome('#hero')} />
        ) : (
          <>
            <HeroDesk />
            <AboutZine />
            <FolderProjects />
            <CreativeGallery />
            <BlogsSection onOpenPost={openPost} />
            <Web3Community />
            <LetterboxdShelf />
          </>
        )}
      </main>

      <FooterTicket onOpenClub={openClub} />
    </div>
  );
}
