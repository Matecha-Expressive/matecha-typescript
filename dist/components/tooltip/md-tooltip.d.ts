/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdTooltip extends MateElement {
    _ft: any;
    _shown: any;
    _anchorP: any;
    _a: any;
    _doc: any;
    _esc: any;
    _clk: any;
    _out: any;
    _ot: any;
    _ct: any;
    _in: any;
    _tip: any;
    for: string;
    variant: string;
    trigger: string;
    placement: string;
    open: boolean;
    delay: number;
    heading: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _mode(): string;
    get anchorElement(): any;
    set anchorElement(v: any);
    connectedCallback(): void;
    disconnectedCallback(): void;
    _unbind(): void;
    _bind(): void;
    show(): void;
    close(): void;
    update(): void;
}
export { MdTooltip };
declare global {
    interface HTMLElementTagNameMap {
        'md-tooltip': MdTooltip;
    }
}
