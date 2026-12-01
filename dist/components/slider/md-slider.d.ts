/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MdFormControl } from '../../core/form-control.js';
declare class MdSlider extends MdFormControl {
    _internals: any;
    _wr: any;
    _vd: any;
    _up: any;
    _ro: any;
    _tickKey: any;
    _ariaDirty: any;
    _ticks: any;
    _in: any;
    _inE: any;
    _inS: any;
    _root: any;
    min: number;
    max: number;
    value: number;
    valueStart: number;
    valueEnd: number;
    valueLabel: string;
    valueLabelStart: string;
    valueLabelEnd: string;
    ariaLabelStart: string;
    ariaValueTextStart: string;
    ariaLabelEnd: string;
    ariaValueTextEnd: string;
    step: number;
    ticks: boolean;
    labeled: boolean;
    range: boolean;
    disabled: boolean;
    required: boolean;
    name: string;
    nameStart: string;
    nameEnd: string;
    size: string;
    vertical: boolean;
    trackHeight: number;
    iconPosition: string;
    hasIcon: boolean;
    wavy: boolean;
    centered: boolean;
    origin: number;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _vmove(e: any, first: any): void;
    disconnectedCallback(): void;
    connectedCallback(): void;
    _clamp(v: any): number;
    _start(): number;
    _end(): number;
    _frac(v: any): number;
    _labelOf(which: any, v: any): string;
    _sync(): void;
    _paint(): void;
    _swp(x0: any, x1: any, cy: any, amp: any, f: any, ph: any): string;
    _paintWave(): void;
    _waveLoop(): void;
    _layoutTicks(soft?: any): void;
    update(): void;
    focus(o: any): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
}
export { MdSlider };
declare global {
    interface HTMLElementTagNameMap {
        'md-slider': MdSlider;
    }
}
