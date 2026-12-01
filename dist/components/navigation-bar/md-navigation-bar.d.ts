/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdNavigationTab extends MateElement {
    _ho: any;
    _hz: any;
    _b: any;
    _tag: any;
    active: boolean;
    disabled: boolean;
    hideInactiveLabel: boolean;
    label: string;
    badgeValue: string;
    showBadge: boolean;
    href: string;
    horizontal: boolean;
    hasActiveIcon: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _mount(): void;
    get isNavigationTab(): boolean;
    update(): void;
    focus(o: any): void;
}
declare class MdNavigationBar extends MateElement {
    activeIndex: number;
    hideInactiveLabels: boolean;
    horizontal: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get tabs(): Element[];
    get activeTab(): Element;
    set activeTab(t: Element);
    update(): void;
    _apply(): void;
    _interact(e: any): void;
    _key(e: any): void;
}
export { MdNavigationBar, MdNavigationTab };
declare global {
    interface HTMLElementTagNameMap {
        'md-navigation-tab': MdNavigationTab;
        'md-navigation-bar': MdNavigationBar;
    }
}
