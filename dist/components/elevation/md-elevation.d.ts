/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdElevation extends MateElement {
    static styles: any;
    build(): void;
}
export { MdElevation };
declare global {
    interface HTMLElementTagNameMap {
        'md-elevation': MdElevation;
    }
}
