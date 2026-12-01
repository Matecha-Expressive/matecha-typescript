/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdButtonBase extends MateElement {
    _internals: any;
    _ariaDirty: any;
    _iconAttr: any;
    _btn: any;
    _isLink: any;
    disabled: boolean;
    softDisabled: boolean;
    href: string;
    download: string;
    target: string;
    trailingIcon: boolean;
    hasIcon: boolean;
    type: string;
    value: string;
    name: string;
    toggle: boolean;
    selected: boolean;
    shape: string;
    size: string;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static ariaAttrs: string[];
    static props: Record<string, any>;
    static styles: any;
    contentHTML(): string;
    _mount(): void;
    build(): void;
    _onClick(e: any): void;
    update(): void;
    get form(): any;
    get labels(): any;
    focus(o: any): void;
    blur(): void;
    click(): void;
    attributeChangedCallback(n: any, o: any, v: any): void;
    static get observedAttributes(): string[];
}
declare class MdElevatedButton extends MdButtonBase {
    static styles: any;
}
declare class MdFilledButton extends MdButtonBase {
    static styles: any;
}
declare class MdFilledTonalButton extends MdButtonBase {
    static styles: any;
}
declare class MdOutlinedButton extends MdButtonBase {
    static styles: any;
}
declare class MdTextButton extends MdButtonBase {
    static styles: any;
}
export { MdButtonBase, MdElevatedButton, MdFilledButton, MdFilledTonalButton, MdOutlinedButton, MdTextButton };
declare global {
    interface HTMLElementTagNameMap {
        'md-elevated-button': MdElevatedButton;
        'md-filled-button': MdFilledButton;
        'md-filled-tonal-button': MdFilledTonalButton;
        'md-outlined-button': MdOutlinedButton;
        'md-text-button': MdTextButton;
    }
}
