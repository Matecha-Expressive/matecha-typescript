/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../icon-button/md-icon-button.js';
import { MdNavigationBar, MdNavigationTab } from '../navigation-bar/md-navigation-bar.js';
declare class MdNavigationRailItem extends MdNavigationTab {
    static styles: any;
    _h: any;
    _hs: string;
    _mount(): void;
    _syncH(force?: boolean): void;
    update(): void;
}
declare class MdNavigationRail extends MdNavigationBar {
    expanded: boolean;
    noMenu: boolean;
    itemAlign: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    toggle(): void;
    show(): void;
    collapse(): void;
    _apply(): void;
    _rkey(e: any): void;
}
export { MdNavigationRail, MdNavigationRailItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-navigation-rail-item': MdNavigationRailItem;
        'md-navigation-rail': MdNavigationRail;
    }
}
