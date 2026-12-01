/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from './mate-element.js';
declare class MdFormControl extends MateElement {
    _ariaDirty: any;
    _in: any;
    disabled: any;
    _custom: any;
    _internals: any;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static ariaAttrs: string[];
    get form(): any;
    get labels(): any;
    get validity(): any;
    get validationMessage(): any;
    get willValidate(): any;
    checkValidity(): any;
    reportValidity(): any;
    setCustomValidity(m: any): void;
    _validate(): void;
    formDisabledCallback(d: any): void;
    focus(o: any): void;
    blur(): void;
    attributeChangedCallback(n: any, o: any, v: any): void;
    static get observedAttributes(): string[];
}
export { MdFormControl };
