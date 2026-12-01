/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdTabBase extends MateElement {
    _ariaDirty: any;
    _btn: any;
    active: boolean;
    hasIcon: boolean;
    iconOnly: boolean;
    inlineIcon: boolean;
    static delegatesFocus: boolean;
    static ariaAttrs: string[];
    static props: Record<string, any>;
    static get observedAttributes(): string[];
    static styles: any;
    build(): void;
    get isTab(): boolean;
    get selected(): boolean;
    set selected(v: boolean);
    attributeChangedCallback(n: any, o: any, v: any): void;
    update(): void;
    focus(o: any): void;
    blur(): void;
}
declare class MdPrimaryTab extends MdTabBase {
}
declare class MdSecondaryTab extends MdTabBase {
    static styles: any;
}
declare class MdTabs extends MateElement {
    _p: any;
    _idx: any;
    _scroller: any;
    _slot: any;
    activeTabIndex: number;
    autoActivate: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get tabs(): any;
    get activeTab(): any;
    set activeTab(t: any);
    _init(): void;
    update(): void;
    _apply(scroll: any): void;
    _scrollTo(tab: any): void;
    scrollToTab(tab: any): void;
    _activate(tab: any, user: any): void;
    _click(e: any): void;
    _focus(e: any): void;
    _key(e: any): void;
}
export { MdPrimaryTab, MdSecondaryTab, MdTabBase, MdTabs };
declare global {
    interface HTMLElementTagNameMap {
        'md-primary-tab': MdPrimaryTab;
        'md-secondary-tab': MdSecondaryTab;
        'md-tabs': MdTabs;
    }
}
