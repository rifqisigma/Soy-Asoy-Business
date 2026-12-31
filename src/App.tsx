import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ModeId, siteConfig, VariantId } from './config/site';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { OrganicBackdrop } from './components/OrganicBackdrop';
import { ChapterDotNav } from './components/ChapterDotNav';
import { HeroSection } from './components/HeroSection';
import { ChapterSections } from './components/ChapterSections';
import { VariantCardSection } from './components/VariantCardSection';
import { PartnershipAndManifesto } from './components/PartnershipAndManifesto';
import { InnovatorSection } from './components/InnovatorSection';
import { QuoteModal } from './components/QuoteModal';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductStage25D } from './components/ProductStage25D';
import { SceneCanvas, SceneStageTarget } from './three/SceneCanvas';

gsap.registerPlugin(ScrollTrigger);

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const ShowcaseApp: React.FC<{ onOpenAdmin: () => void }> = ({ onOpenAdmin }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [variant, setVariant] = useState<VariantId>(siteConfig.defaultVariant);
  const [mode, setMode] = useState<ModeId>(siteConfig.defaultMode);
  const [quantity, setQuantity] = useState<number>(1);
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);

  const [loadProgress, setLoadProgress] = useState<number>(15);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>('hero');
  const [activeSpecIndex, setActiveSpecIndex] = useState<number>(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [fallbackScroll, setFallbackScroll] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [webglFailed, setWebglFailed] = useState<boolean>(() => !detectWebGLSupport());

  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const stageTargetRef = useRef<SceneStageTarget>({
    posX: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : 1.35,
    posY: typeof window !== 'undefined' && window.innerWidth < 768 ? 0.85 : 0.05,
    posZ: 0,
    rotX: 0.06,
    rotY: -0.35,
    rotZ: 0.21,
    scale: typeof window !== 'undefined' && window.innerWidth < 768 ? 0.72 : 1.0,
    camZ: typeof window !== 'undefined' && window.innerWidth < 768 ? 5.5 : 5.2,
  });

  // Update CSS accent variable saat mode berubah
  useEffect(() => {
    const cfg = siteConfig.modes[mode];
    document.documentElement.style.setProperty('--mode-accent', cfg.accentHex);
    document.documentElement.style.setProperty('--mode-accent-soft', cfg.softHex);
  }, [mode]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Progres preloader hingga Canvas/fallback siap
  useEffect(() => {
    if (isReady) return;
    const interval = window.setInterval(() => {
      setLoadProgress((p) => (p < 88 ? p + 9 : p));
    }, 90);
    const safety = window.setTimeout(() => {
      setLoadProgress(100);
      setIsReady(true);
    }, 2400);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(safety);
    };
  }, [isReady]);

  const handleCanvasReady = useCallback(() => {
    setLoadProgress(100);
    setIsReady(true);
  }, []);

  // Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // SATU rangkaian animasi GSAP ScrollTrigger mengalir antar section + animasi scroll teks
  useEffect(() => {
    const ctx = gsap.context(() => {
      const chapterIds = [
        'hero',
        'bab-produk',
        'bab-formula',
        'adegan-studio',
        'bab-turntable',
        'bab-varian',
        'bab-kemitraan',
        'bab-innovator',
        'bab-manifesto',
      ];

      chapterIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveChapterId(id),
          onEnterBack: () => setActiveChapterId(id),
        });
      });

      // Set posisi awal agar konsisten dengan viewport
      const xRight = isMobile ? 0 : 1.35;
      const xLeft = isMobile ? 0 : -1.35;
      const yMobileTop = isMobile ? 0.85 : 0.05;
      const baseScale = isMobile ? 0.72 : 1.0;
      const baseCamZ = isMobile ? 5.5 : 5.2;

      stageTargetRef.current = {
        posX: xRight,
        posY: yMobileTop,
        posZ: 0,
        rotX: 0.06,
        rotY: -0.35,
        rotZ: 0.21,
        scale: baseScale,
        camZ: baseCamZ,
      };

      // Timeline tunggal mengalir mulus dari Hero -> Produk -> Formula -> Studio -> Turntable -> Varian -> Kemitraan
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#story-flow',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;
            if (webglFailed || reducedMotion) {
              setFallbackScroll(p);
            }
            if (p >= 0.08 && p < 0.28) {
              const local = (p - 0.08) / 0.2;
              setActiveSpecIndex(Math.min(2, Math.floor(local * 3)));
            }
          },
        },
      });

      masterTl
        // Hero -> 02 Produk
        .to(stageTargetRef.current, {
          posX: xLeft,
          posY: isMobile ? 0.82 : 0,
          rotX: 0,
          rotY: 0.45,
          rotZ: 0,
          scale: isMobile ? 0.74 : 1.04,
          camZ: isMobile ? 5.3 : 4.9,
          ease: 'power1.inOut',
          duration: 1,
        })
        // 02 Produk -> 03 Formula
        .to(stageTargetRef.current, {
          posX: xRight,
          posY: isMobile ? 0.78 : 0.14,
          rotX: -0.22,
          rotY: 2.2,
          rotZ: -0.14,
          scale: isMobile ? 0.7 : 0.96,
          camZ: isMobile ? 5.4 : 5.1,
          ease: 'power1.inOut',
          duration: 1,
        })
        // 03 Formula -> Adegan Studio
        .to(stageTargetRef.current, {
          posX: isMobile ? 0 : 1.1,
          posY: isMobile ? 0.78 : -0.1,
          rotX: 0.04,
          rotY: 4.1,
          rotZ: 0.04,
          scale: isMobile ? 0.74 : 1.02,
          camZ: isMobile ? 5.2 : 4.8,
          ease: 'power1.inOut',
          duration: 1,
        })
        // Adegan Studio -> 04 Turntable (tengah layar)
        .to(stageTargetRef.current, {
          posX: 0,
          posY: isMobile ? 0.18 : 0.05,
          rotX: 0,
          rotY: Math.PI * 2,
          rotZ: 0,
          scale: isMobile ? 0.82 : 1.08,
          camZ: isMobile ? 5.1 : 4.6,
          ease: 'power1.inOut',
          duration: 1,
        })
        // 04 Turntable -> 05 Pilih Varian
        .to(stageTargetRef.current, {
          posX: xLeft,
          posY: isMobile ? 0.82 : 0,
          rotX: 0.02,
          rotY: Math.PI * 2 + 0.35,
          rotZ: 0,
          scale: isMobile ? 0.72 : 1.0,
          camZ: isMobile ? 5.4 : 5.0,
          ease: 'power1.inOut',
          duration: 1,
        })
        // 05 Pilih Varian -> Kemitraan (produk turun keluar panggung)
        .to(stageTargetRef.current, {
          posX: 0,
          posY: -4.2,
          posZ: -1,
          rotY: Math.PI * 2 + 1.1,
          scale: 0.75,
          ease: 'power1.in',
          duration: 0.85,
        });

      // Animasi scroll pada teks & kartu menggunakan GSAP
      if (!reducedMotion) {
        const revealEls = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, [isMobile, webglFailed, reducedMotion]);

  const hotspotCameraTarget = useMemo<[number, number, number] | null>(() => {
    if (activeChapterId !== 'bab-turntable' || !activeHotspotId) return null;
    if (activeHotspotId === 'cap') return [0, 1.15, 2.7];
    if (activeHotspotId === 'label') return [0, -0.2, 2.8];
    if (activeHotspotId === 'handle') return [0.95, 0.55, 2.9];
    return null;
  }, [activeChapterId, activeHotspotId]);

  const handleJumpTo = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -40 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const use25DFallback = webglFailed || reducedMotion;
  const isTurntableActive = !use25DFallback && activeChapterId === 'bab-turntable';
  const showFloatingPill = activeChapterId !== 'hero';

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-soy-cream text-ink">
      <Preloader
        progress={loadProgress}
        isReady={isReady}
        reducedMotion={reducedMotion}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-soy-cream"
      >
        Langsung ke konten utama
      </a>

      <OrganicBackdrop mode={mode} activeChapterId={activeChapterId} />

      {/* Panggung 3D Persisten atau Fallback 2.5D */}
      {use25DFallback ? (
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
          <div className="h-[55vh] w-full max-w-md px-6">
            <ProductStage25D
              variant={variant}
              scrollProgress={fallbackScroll}
              reducedMotion={reducedMotion}
              onReady={handleCanvasReady}
            />
          </div>
        </div>
      ) : (
        <SceneCanvas
          variant={variant}
          mode={mode}
          isMobile={isMobile}
          isTurntableActive={isTurntableActive}
          hotspotCameraTarget={hotspotCameraTarget}
          scrollProgressRef={scrollProgressRef}
          stageTargetRef={stageTargetRef}
          onCanvasReady={handleCanvasReady}
          onWebGLError={() => setWebglFailed(true)}
        />
      )}

      <Navbar
        mode={mode}
        onChangeMode={setMode}
        showFloatingPill={showFloatingPill}
        onJumpTo={handleJumpTo}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      <ChapterDotNav activeId={activeChapterId} onJumpTo={handleJumpTo} />

      <main id="main-content">
        <div id="story-flow">
          <HeroSection
            mode={mode}
            onChangeMode={setMode}
            variant={variant}
            onSelectVariant={setVariant}
            onJumpTo={handleJumpTo}
          />

          <ChapterSections
            variant={variant}
            activeSpecIndex={activeSpecIndex}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={setActiveHotspotId}
          />

          <VariantCardSection
            variant={variant}
            onSelectVariant={setVariant}
            quantity={quantity}
            onChangeQuantity={setQuantity}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        </div>

        <PartnershipAndManifesto />

        <InnovatorSection />
      </main>

      <Footer onChangeMode={setMode} onJumpTo={handleJumpTo} onOpenAdmin={onOpenAdmin} />

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        variant={variant}
        onSelectVariant={setVariant}
        quantity={quantity}
        onChangeQuantity={setQuantity}
      />
    </div>
  );
};

export const App: React.FC = () => {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.hash === '#/admin'
  );

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(window.location.hash === '#/admin');
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const openAdmin = useCallback(() => {
    window.history.pushState(null, '', '#/admin');
    setIsAdminRoute(true);
  }, []);

  const closeAdmin = useCallback(() => {
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`);
    setIsAdminRoute(false);
  }, []);

  if (isAdminRoute) {
    return <AdminDashboard onExit={closeAdmin} />;
  }

  return <ShowcaseApp onOpenAdmin={openAdmin} />;
};

export default App;
