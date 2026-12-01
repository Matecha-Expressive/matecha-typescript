/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdProgressBase extends MateElement {
    _root: any;
    _draw?(...a: any[]): any;
    _frame: any;
    _ariaDirty: any;
    value: number;
    max: number;
    indeterminate: boolean;
    fourColor: boolean;
    wavy: boolean;
    thick: boolean;
    static ariaAttrs: string[];
    static props: Record<string, any>;
    static get observedAttributes(): string[];
    attributeChangedCallback(n: any, o: any, v: any): void;
    get _frac(): number;
    _animated(): boolean;
    _sync(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    _aria(): void;
}
declare class MdLinearProgress extends MdProgressBase {
    _ro: any;
    _ariaDirty: any;
    _w: any;
    _dot: any;
    _act: any;
    _buf: any;
    _track: any;
    _svg: any;
    _root: any;
    buffer: number;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    _draw(ph: any, t: any): void;
    _ph(ph: any): any;
}
declare class MdCircularProgress extends MdProgressBase {
    _ariaDirty: any;
    _act: any;
    _track: any;
    _root: any;
    static styles: any;
    build(): void;
    update(): void;
    _draw(ph: any, t: any): void;
}
export { MdCircularProgress, MdLinearProgress, MdProgressBase };
declare global {
    interface HTMLElementTagNameMap {
        'md-linear-progress': MdLinearProgress;
        'md-circular-progress': MdCircularProgress;
    }
}
