"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const gallery = images.length > 0 ? images : ["/img/placeholder.png"];
  const [active, setActive] = useState(0);
  const [mainHeight, setMainHeight] = useState<number | null>(null);
  const [isMdUp, setIsMdUp] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const mainBoxRef = useRef<HTMLDivElement>(null);
  const desktopSwiperRef = useRef<SwiperType | null>(null);
  const mobileSwiperRef = useRef<SwiperType | null>(null);

  const hasOverflow = gallery.length > 3;

  const syncNavState = useCallback((swiper: SwiperType | null) => {
    if (!swiper || swiper.destroyed) return;
    const hasScrollableRange = swiper.maxTranslate() < -1;
    if (!hasScrollableRange) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    setCanPrev(!swiper.isBeginning);
    setCanNext(!swiper.isEnd);
  }, []);

  const refreshSwiper = useCallback(
    (swiper: SwiperType | null) => {
      if (!swiper || swiper.destroyed) return;
      swiper.update();
      swiper.updateSlides();
      swiper.updateSize();
      syncNavState(swiper);
    },
    [syncNavState],
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const updateBreakpoint = () => setIsMdUp(mq.matches);
    updateBreakpoint();
    mq.addEventListener("change", updateBreakpoint);

    const el = mainBoxRef.current;
    const updateHeight = () => {
      if (!el) return;
      setMainHeight(Math.round(el.getBoundingClientRect().height));
    };

    updateHeight();

    const ro = el ? new ResizeObserver(updateHeight) : null;
    if (el && ro) ro.observe(el);

    return () => {
      mq.removeEventListener("change", updateBreakpoint);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasOverflow) return;

    const raf1 = requestAnimationFrame(() => {
      refreshSwiper(desktopSwiperRef.current);
      refreshSwiper(mobileSwiperRef.current);
    });

    const raf2 = requestAnimationFrame(() => {
      refreshSwiper(desktopSwiperRef.current);
      refreshSwiper(mobileSwiperRef.current);
    });

    const timer = window.setTimeout(() => {
      refreshSwiper(desktopSwiperRef.current);
      refreshSwiper(mobileSwiperRef.current);
    }, 150);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [hasOverflow, mainHeight, isMdUp, gallery.length, refreshSwiper]);

  const handleMainImageLoad = useCallback(() => {
    if (mainBoxRef.current) {
      setMainHeight(
        Math.round(mainBoxRef.current.getBoundingClientRect().height),
      );
    }
    refreshSwiper(desktopSwiperRef.current);
    refreshSwiper(mobileSwiperRef.current);
  }, [refreshSwiper]);

  const renderThumbnailButton = (src: string, i: number, isMobile = false) => (
    <button
      key={`${src}-${i}`}
      type="button"
      onClick={() => setActive(i)}
      className={`${
        isMobile ? "w-full" : "w-1/3 md:w-full"
      } aspect-[1/1.1] rounded-20 bg-grey-50 overflow-hidden border cursor-pointer flex items-center justify-center transition-colors shrink-0 ${
        active === i
          ? "border-black"
          : "border-transparent hover:border-black/20"
      }`}
    >
      <Image
        src={src}
        alt={`${name} thumbnail ${i + 1}`}
        width={130}
        height={143}
        className="w-full h-full object-cover rounded-xl mix-blend-multiply"
      />
    </button>
  );

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 items-stretch md:items-start">
      {/* Thumbnail Column (left on md+, bottom on mobile) */}
      <div
        className="relative w-full md:w-[130px] h-auto shrink-0"
        style={isMdUp && mainHeight ? { height: `${mainHeight}px` } : undefined}
      >
        {!hasOverflow ? (
          <div className="flex md:flex-col gap-3.5 w-full h-full">
            {gallery.map((src, i) => renderThumbnailButton(src, i))}
          </div>
        ) : (
          <>
            {/* Desktop (>= md): Vertical Swiper matching main image height */}
            {isMdUp && mainHeight && (
              <div className="relative h-full w-full overflow-hidden">
                {canPrev && (
                  <button
                    type="button"
                    aria-label="Scroll product images up"
                    onClick={() => desktopSwiperRef.current?.slidePrev()}
                    className="absolute top-1.5 left-1/2 -translate-x-1/2 z-20 size-7 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center cursor-pointer hover:bg-grey-100 transition-colors"
                  >
                    <Image
                      src="/img/icon/arrow.svg"
                      alt="previous"
                      width={16}
                      height={16}
                      className="size-4 object-contain rotate-90"
                    />
                  </button>
                )}

                <Swiper
                  key={`desktop-vertical-swiper-${mainHeight}`}
                  direction="vertical"
                  modules={[Navigation]}
                  slidesPerView="auto"
                  spaceBetween={14}
                  grabCursor
                  onSwiper={(swiper) => {
                    desktopSwiperRef.current = swiper;
                    refreshSwiper(swiper);
                  }}
                  onSlideChange={syncNavState}
                  onReachBeginning={syncNavState}
                  onReachEnd={syncNavState}
                  onFromEdge={syncNavState}
                  onResize={syncNavState}
                  className="h-full w-full"
                >
                  {gallery.map((src, i) => (
                    <SwiperSlide
                      key={`${src}-${i}`}
                      className="!h-auto !w-full"
                    >
                      {renderThumbnailButton(src, i)}
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Bottom gradient blur overlay + down arrow on desktop when more items exist below */}
                {canNext && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-white via-white/85 to-transparent backdrop-blur-[2px] flex items-end justify-center pb-1.5">
                    <button
                      type="button"
                      aria-label="Scroll product images down"
                      onClick={() => desktopSwiperRef.current?.slideNext()}
                      className="pointer-events-auto size-7 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center cursor-pointer hover:bg-grey-100 transition-colors"
                    >
                      <Image
                        src="/img/icon/arrow.svg"
                        alt="next"
                        width={16}
                        height={16}
                        className="size-4 object-contain -rotate-90"
                      />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile (< md): Horizontal Swiper below main photo */}
            {!isMdUp && (
              <div className="relative w-full overflow-hidden">
                {canPrev && (
                  <button
                    type="button"
                    aria-label="Scroll product images left"
                    onClick={() => mobileSwiperRef.current?.slidePrev()}
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 size-7 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center cursor-pointer hover:bg-grey-100 transition-colors"
                  >
                    <Image
                      src="/img/icon/arrow.svg"
                      alt="previous"
                      width={16}
                      height={16}
                      className="size-4 object-contain"
                    />
                  </button>
                )}

                <Swiper
                  key="mobile-horizontal-swiper"
                  direction="horizontal"
                  modules={[Navigation]}
                  slidesPerView={3}
                  spaceBetween={14}
                  grabCursor
                  onSwiper={(swiper) => {
                    mobileSwiperRef.current = swiper;
                    refreshSwiper(swiper);
                  }}
                  onSlideChange={syncNavState}
                  onReachBeginning={syncNavState}
                  onReachEnd={syncNavState}
                  onFromEdge={syncNavState}
                  onResize={syncNavState}
                  className="w-full"
                >
                  {gallery.map((src, i) => (
                    <SwiperSlide key={`${src}-${i}`} className="!h-auto">
                      {renderThumbnailButton(src, i, true)}
                    </SwiperSlide>
                  ))}
                </Swiper>

                {canNext && (
                  <button
                    type="button"
                    aria-label="Scroll product images right"
                    onClick={() => mobileSwiperRef.current?.slideNext()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 size-7 rounded-full bg-white border border-black/15 shadow-sm flex items-center justify-center cursor-pointer hover:bg-grey-100 transition-colors"
                  >
                    <Image
                      src="/img/icon/arrow.svg"
                      alt="next"
                      width={16}
                      height={16}
                      className="size-4 object-contain rotate-180"
                    />
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Main Image Box */}
      <div
        ref={mainBoxRef}
        className="w-full flex-1 bg-grey-50 rounded-20 overflow-hidden flex items-center justify-center"
      >
        <Image
          src={gallery[active]}
          alt={name}
          width={600}
          height={690}
          onLoad={handleMainImageLoad}
          className="w-full h-full object-contain mix-blend-multiply"
          priority
        />
      </div>
    </div>
  );
}
