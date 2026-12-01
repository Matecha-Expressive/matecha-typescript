/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MdPickerBase } from '../../core/picker-base.js';
declare class MdTimePicker extends MdPickerBase {
    _back: any;
    _p: any;
    _rendered: any;
    _body: any;
    _lastValue: any;
    _sel: any;
    _m: any;
    _h: any;
    value: string;
    format: string;
    mode: string;
    static props: Record<string, any>;
    panelCSS(): string;
    init(): void;
    get hours(): any;
    get minutes(): any;
    detail(): {
        value: string;
        hours: any;
        minutes: any;
    };
    _fmt(): "12" | "24";
    _parse(): void;
    refresh(): void;
    sync(): void;
    _changed(): void;
    _render(): void;
    _syncDyn(full?: any): void;
}
export { MdTimePicker };
declare global {
    interface HTMLElementTagNameMap {
        'md-time-picker': MdTimePicker;
    }
}
