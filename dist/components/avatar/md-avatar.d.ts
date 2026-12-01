/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdAvatar extends MateElement {
    src: string;
    alt: string;
    tone: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
}
export { MdAvatar };
declare global {
    interface HTMLElementTagNameMap {
        'md-avatar': MdAvatar;
    }
}
