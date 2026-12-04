/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdItem extends MateElement {
    static styles: any;
    build(): void;
    _slots(): void;
}
declare class MdListItem extends MateElement {
    _tabbable: any;
    _swipe: any;
    _item: any;
    _sw: any;
    _tag: any;
    type: string;
    href: string;
    target: string;
    disabled: boolean;
    swipeOpen: boolean;
    tapToggle: boolean;
    itemHeight: string;
    paddingBlock: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _mount(): void;
    _slots(): void;
    _initSwipe(): void;
    get isListItem(): boolean;
    update(): void;
    focus(o: any): void;
}
declare class MdList extends MateElement {
    flat: boolean;
    itemHeight: string;
    itemPaddingBlock: string;
    itemGap: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    get items(): Element[];
    _pos(): void;
    _act(): Element[];
    _move(d: any): Element;
    activateNextItem(): Element;
    activatePreviousItem(): Element;
    _key(e: any): void;
}
export { MdItem, MdList, MdListItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-item': MdItem;
        'md-list-item': MdListItem;
        'md-list': MdList;
    }
}
