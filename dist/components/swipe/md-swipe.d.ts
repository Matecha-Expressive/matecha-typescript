/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSwipeAction extends MateElement {
    _b: any;
    variant: string;
    disabled: boolean;
    label: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    focus(o: any): void;
}
declare class MdSwipeItem extends MateElement {
    _swipe: any;
    _sw: any;
    open: boolean;
    noTapToggle: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get actions(): any;
    update(): void;
}
export { MdSwipeAction, MdSwipeItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-swipe-action': MdSwipeAction;
        'md-swipe-item': MdSwipeItem;
    }
}
