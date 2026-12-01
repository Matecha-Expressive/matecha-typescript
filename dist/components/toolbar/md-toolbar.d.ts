/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdToolbar extends MateElement {
    variant: string;
    vertical: boolean;
    distribute: boolean;
    static props: Record<string, any>;
    update(): void;
    static styles: any;
    build(): void;
    _items(): Element[];
    _key(e: any): void;
}
export { MdToolbar };
declare global {
    interface HTMLElementTagNameMap {
        'md-toolbar': MdToolbar;
    }
}
