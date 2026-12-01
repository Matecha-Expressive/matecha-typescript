/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdCarouselItem extends MateElement {
    label: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
}
declare class MdCarousel extends MateElement {
    _idx: any;
    _wl: any;
    _swallow: any;
    _ro: any;
    _d: any;
    _raf: any;
    _W: any;
    _p0: any;
    variant: string;
    activeIndex: number;
    itemWidth: number;
    gap: number;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get items(): MdCarouselItem[];
    _pitch(): number;
    _lms(W: any): number[];
    _bp(): any[][];
    _size(d: any, bp: any): any;
    _render(): void;
    _clampIdx(): void;
    _stop(): void;
    _go(i: any, user: any): void;
    next(): void;
    prev(): void;
    scrollToIndex(i: any): void;
    update(): void;
}
export { MdCarousel, MdCarouselItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-carousel-item': MdCarouselItem;
        'md-carousel': MdCarousel;
    }
}
