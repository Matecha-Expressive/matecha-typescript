/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSearchView extends MateElement {
    _ot: any;
    _anim: any;
    _a2: any;
    _ct: any;
    _ap: any;
    _dc: any;
    _origin: any;
    _suppress: any;
    _onA: any;
    _rs: any;
    _f: any;
    _esc: any;
    _p: any;
    _a: any;
    _shown: any;
    _lead: any;
    _clear: any;
    _body: any;
    _in: any;
    _s: any;
    _root: any;
    open: boolean;
    fullscreen: boolean;
    anchor: string;
    trigger: string;
    value: string;
    placeholder: string;
    quick: boolean;
    name: string;
    noClear: boolean;
    heading: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get anchorElement(): any;
    set anchorElement(v: any);
    _anchorEl(): any;
    _bind(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    show(from: any): void;
    close(): void;
    toggle(): void;
    focus(o: any): void;
    select(): void;
    update(): void;
    _rect(): any;
    _orect(): any;
    _layout(): void;
    _clip(open: any): any[];
    _open(): void;
    _close(): void;
}
export { MdSearchView };
declare global {
    interface HTMLElementTagNameMap {
        'md-search-view': MdSearchView;
    }
}
