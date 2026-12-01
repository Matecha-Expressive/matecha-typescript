/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../icon-button/md-icon-button.js';
import '../search-bar/md-search-bar.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdTopAppBar extends MateElement {
    _t: any;
    _onScroll: any;
    _bk: any;
    type: string;
    headline: string;
    subtitle: string;
    scrolled: boolean;
    sticky: boolean;
    scrollTarget: string;
    circleLeading: boolean;
    back: boolean;
    backLabel: string;
    centered: boolean;
    searchPlaceholder: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
}
export { MdTopAppBar };
declare global {
    interface HTMLElementTagNameMap {
        'md-top-app-bar': MdTopAppBar;
    }
}
