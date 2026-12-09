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
import { Guestbook } from './components/Guestbook';
import { FooterTicket } from './components/FooterTicket';
import { BlogPage } from './components/BlogPage';
import { BLOG_POSTS, type BlogPost } from './data/portfolioData';

function getPostFromHash(): BlogPost | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#/blog/')) return null;
  const slug = hash.replace('#/blog/', '');
  return BLOG_POSTS.find((p) => p.id === slug) ?? null;
}

export default function App() {
  const [activePost, setActivePost] = useState<BlogPost | null>(() => getPostFromHash());
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHashChange = () => setActivePost(getPostFromHash());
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
      setActivePost(post);
    });
  };

  const navigateHome = (targetHash?: string) => {
    if (!activePost && targetHash) {
      document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    transitionTo(() => {
      window.location.hash = targetHash && targetHash !== '#hero' ? targetHash : '';
      setActivePost(null);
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

      <Navbar onNavigateHome={activePost ? navigateHome : undefined} />

      <main className="relative z-10">
        {activePost ? (
          <BlogPage
            post={activePost}
            allPosts={BLOG_POSTS}
            onBack={() => navigateHome('#writing')}
            onSelectPost={openPost}
          />
        ) : (
          <>
            <HeroDesk />
            <AboutZine />
            <FolderProjects />
            <CreativeGallery />
            <BlogsSection onOpenPost={openPost} />
            <Web3Community />
            <LetterboxdShelf />
            <Guestbook />
          </>
        )}
      </main>

      <FooterTicket />
    </div>
  );
}
