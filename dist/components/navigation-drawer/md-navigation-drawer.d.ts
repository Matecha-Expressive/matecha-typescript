/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdNavigationDrawerItem extends MateElement {
    _b: any;
    _tag: any;
    active: boolean;
    disabled: boolean;
    href: string;
    label: string;
    hasIcon: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _mount(): void;
    get isDrawerItem(): boolean;
    update(): void;
    focus(o: any): void;
}
declare class MdNavigationDrawerHeader extends MateElement {
    static styles: any;
    build(): void;
}
declare class MdNavigationDrawerDivider extends MateElement {
    static styles: any;
    build(): void;
}
declare class MdNavigationDrawer extends MateElement {
    _was: any;
    _panel: any;
    open: boolean;
    standard: boolean;
    keepOpen: boolean;
    pivot: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get items(): MdNavigationDrawerItem[];
    show(): void;
    close(): void;
    toggle(): void;
    update(): void;
}
export { MdNavigationDrawer, MdNavigationDrawerDivider, MdNavigationDrawerHeader, MdNavigationDrawerItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-navigation-drawer-item': MdNavigationDrawerItem;
        'md-navigation-drawer-header': MdNavigationDrawerHeader;
        'md-navigation-drawer-divider': MdNavigationDrawerDivider;
        'md-navigation-drawer': MdNavigationDrawer;
    }
}
