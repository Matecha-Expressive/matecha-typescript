/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdConnectedButton extends MateElement {
    _b: any;
    selected: boolean;
    disabled: boolean;
    value: string;
    label: string;
    hasIcon: boolean;
    pos: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    focus(o: any): void;
}
declare class MdConnectedButtonGroup extends MateElement {
    multiple: boolean;
    showLabels: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get buttons(): MdConnectedButton[];
    get value(): string[];
    _pos(): void;
    update(): void;
    _click(e: any): void;
}
export { MdConnectedButton, MdConnectedButtonGroup };
declare global {
    interface HTMLElementTagNameMap {
        'md-connected-button': MdConnectedButton;
        'md-connected-button-group': MdConnectedButtonGroup;
    }
}
