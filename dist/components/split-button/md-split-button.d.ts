/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSplitButton extends MateElement {
    _arrow: any;
    _main: any;
    variant: string;
    disabled: boolean;
    open: boolean;
    hasIcon: boolean;
    size: string;
    arrowLabel: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get menu(): any;
    _wire(): void;
    update(): void;
}
export { MdSplitButton };
declare global {
    interface HTMLElementTagNameMap {
        'md-split-button': MdSplitButton;
    }
}
