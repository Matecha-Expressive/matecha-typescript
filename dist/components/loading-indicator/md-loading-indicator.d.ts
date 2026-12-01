/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdLoadingIndicator extends MateElement {
    _f: any;
    _path: any;
    contained: boolean;
    static props: Record<string, any>;
    static styles: any;
    static SH: number[][];
    static T: number;
    static ROT: number;
    static _g: (u: any) => number;
    build(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    _draw(t: any): void;
}
export { MdLoadingIndicator };
declare global {
    interface HTMLElementTagNameMap {
        'md-loading-indicator': MdLoadingIndicator;
    }
}
