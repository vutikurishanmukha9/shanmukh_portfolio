import React, { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/context/ThemeContext";
import { SkillFilterProvider } from "@/context/SkillFilterContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { RouteMetadata } from "@/components/RouteMetadata";
import "@/portfolio.css";

const Index = lazy(() => import("./pages/Index"));
const ProductDesigner = lazy(() => import("./pages/ProductDesigner"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CaseStudyUnicorn = lazy(() => import("./pages/CaseStudyUnicorn"));
const CaseStudyAdidas = lazy(() => import("./pages/CaseStudyAdidas"));
const CaseStudySalesReport = lazy(() => import("./pages/CaseStudySalesReport"));
const ProjectContextLy = lazy(() => import("./pages/ProjectContextLy"));
const ProjectHeartOut = lazy(() => import("./pages/ProjectHeartOut"));

const queryClient = new QueryClient();

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      {/* Ultra-Subtle Matte Texture (2% Film Grain) for physical anodized aluminum/fine paper finish */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[99] opacity-[0.02] dark:opacity-[0.035] bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />
      <ScrollProgress />
      <Toaster />
      {children}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <SkillFilterProvider>
        <SmoothScrollProvider>
          <TooltipProvider>
            <BrowserRouter>
              <RouteMetadata />
              <ErrorBoundary>
                <MotionConfig reducedMotion="user">
                  <LayoutWrapper>
                    <Suspense fallback={<p className="mx-auto py-12 text-muted-foreground" role="status">Loading page…</p>}>
                      <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/design" element={<ProductDesigner />} />
                        <Route path="/design/:caseId" element={<ProductDesigner />} />
                        <Route path="/product-design" element={<ProductDesigner />} />
                        <Route path="/case-study/unicorn" element={<CaseStudyUnicorn />} />
                        <Route path="/case-study/adidas" element={<CaseStudyAdidas />} />
                        <Route path="/case-study/sales" element={<CaseStudySalesReport />} />
                        <Route path="/case-study/sales-report" element={<CaseStudySalesReport />} />
                        <Route path="/project/contextly" element={<ProjectContextLy />} />
                        <Route path="/project/heartout" element={<ProjectHeartOut />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </LayoutWrapper>
                </MotionConfig>
              </ErrorBoundary>
            </BrowserRouter>
          </TooltipProvider>
        </SmoothScrollProvider>
      </SkillFilterProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
