/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdCard extends MateElement {
    _swipe: any;
    _c: any;
    variant: string;
    interactive: boolean;
    disabled: boolean;
    href: string;
    swipeOpen: boolean;
    tapToggle: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
}
export { MdCard };
declare global {
    interface HTMLElementTagNameMap {
        'md-card': MdCard;
    }
}
