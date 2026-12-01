/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MdButtonBase } from '../button/md-button.js';
declare class MdToggleButton extends MdButtonBase {
    variant: string;
    type: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
}
export { MdToggleButton };
declare global {
    interface HTMLElementTagNameMap {
        'md-toggle-button': MdToggleButton;
    }
}
