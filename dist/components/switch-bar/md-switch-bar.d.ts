/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import '../switch/md-switch.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSwitchBar extends MateElement {
    _internals: any;
    _ariaDirty: any;
    _custom: any;
    _sw: any;
    _bar: any;
    selected: boolean;
    disabled: boolean;
    label: string;
    name: string;
    value: string;
    required: boolean;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _toggle(): void;
    _sync(): void;
    update(): void;
    get form(): any;
    get validity(): any;
    get validationMessage(): any;
    get willValidate(): any;
    checkValidity(): any;
    reportValidity(): any;
    setCustomValidity(m: any): void;
    focus(o: any): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
    formDisabledCallback(d: any): void;
}
export { MdSwitchBar };
declare global {
    interface HTMLElementTagNameMap {
        'md-switch-bar': MdSwitchBar;
    }
}
