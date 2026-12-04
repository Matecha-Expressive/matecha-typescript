/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../icon-button/md-icon-button.js';
import '../menu/md-menu.js';
import { MateElement } from '../../core/mate-element.js';
import { MdConnectedButtonGroup } from '../connected-button-group/md-connected-button-group.js';
declare class MdButtonGroup extends MateElement {
    noOverflow: boolean;
    noPressExpand: boolean;
    hasOverflow: boolean;
    overflowLabel: string;
    _menu: any;
    _mb: any;
    _more: any;
    _hidden: any[];
    _nat: Map<any, number> | null;
    _pressed: any;
    _down: any;
    _up: any;
    _ro: any;
    _rt: any;
    _lastNO: any;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    get items(): any[];
    get visibleItems(): any[];
    update(): void;
    _setOv(v: boolean): void;
    _label(el: any): any;
    _layout(): void;
    _fillMenu(): void;
    _press(e: any): void;
    _release(): void;
    show(): void;
    close(): void;
}
declare class MdVerticalButtonGroup extends MdConnectedButtonGroup {
    static styles: any;
    _pos(): void;
}
export { MdButtonGroup, MdVerticalButtonGroup };
declare global {
    interface HTMLElementTagNameMap {
        'md-button-group': MdButtonGroup;
        'md-vertical-button-group': MdVerticalButtonGroup;
    }
}
