/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../text-field/md-text-field.js';
import { MdPickerBase } from '../../core/picker-base.js';
declare class MdDatePicker extends MdPickerBase {
    _inputText: any;
    _rm: any;
    _p: any;
    _body: any;
    _dir: any;
    _lastValue: any;
    _ym: any;
    _vm: any;
    _vy: any;
    _sel: any;
    value: string;
    min: string;
    max: string;
    mode: string;
    firstDay: number;
    static props: Record<string, any>;
    panelCSS(): string;
    init(): void;
    _L(): any;
    _iso(s: any): string;
    _pdate(v: any): {
        y: number;
        m: number;
        d: number;
    };
    _cmp(a: any, b: any): number;
    _inRange(o: any): boolean;
    valid(): boolean;
    detail(): {
        value: string;
        date: Date;
    };
    _shift(d: any): void;
    refresh(): void;
    sync(): void;
    _first(): number;
    _pattern(): string;
    _fromText(txt: any): {
        y: number;
        m: number;
        d: number;
    };
    _render(): void;
}
export { MdDatePicker };
declare global {
    interface HTMLElementTagNameMap {
        'md-date-picker': MdDatePicker;
    }
}
