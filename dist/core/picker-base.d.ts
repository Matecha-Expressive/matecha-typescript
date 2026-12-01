/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from './mate-element.js';
declare class MdPickerBase extends MateElement {
    _ot: any;
    _prev: any;
    _ct: any;
    _shown: any;
    _body: any;
    _panel: any;
    _d: any;
    open: boolean;
    inline: boolean;
    quick: boolean;
    locale: string;
    okLabel: string;
    cancelLabel: string;
    static props: Record<string, any>;
    static styles: any;
    _loc(): string;
    panelCSS(): string;
    build(): void;
    init(): void;
    show(): void;
    close(): void;
    _cancel(): void;
    _ok(): void;
    valid(): boolean;
    detail(): {};
    refresh(): void;
    update(): void;
    sync(): void;
    _show(): void;
    opened(): void;
    _hide(): void;
}
export { MdPickerBase };
