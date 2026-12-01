/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdBottomAppBar extends MateElement {
    _st: any;
    _sc: any;
    _last: any;
    fabPosition: string;
    fixed: boolean;
    hide: boolean;
    hideOnScroll: boolean;
    scrollTarget: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    disconnectedCallback(): void;
}
export { MdBottomAppBar };
declare global {
    interface HTMLElementTagNameMap {
        'md-bottom-app-bar': MdBottomAppBar;
    }
}
