/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../field/md-field.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdTextFieldBase extends MateElement {
    resizable: any;
    _internals: any;
    _syncAll: any;
    _p: any;
    _suf: any;
    _pre: any;
    _in: any;
    _field: any;
    _tf: any;
    _isTA: any;
    _customMsg: any;
    _nativeErrorText: any;
    _nativeError: any;
    _focused: any;
    _ariaDirty: any;
    disabled: boolean;
    error: boolean;
    errorText: string;
    label: string;
    required: boolean;
    value: string;
    prefixText: string;
    suffixText: string;
    hasLeadingIcon: boolean;
    hasTrailingIcon: boolean;
    supportingText: string;
    textDirection: string;
    rows: number;
    cols: number;
    inputMode: string;
    max: string;
    maxLength: number;
    min: string;
    minLength: number;
    noSpinner: boolean;
    pattern: string;
    placeholder: string;
    readOnly: boolean;
    multiple: boolean;
    step: string;
    type: string;
    autocomplete: string;
    name: string;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static ariaAttrs: string[];
    static fieldTag: string;
    static props: Record<string, any>;
    static get observedAttributes(): string[];
    static styles: any;
    build(): void;
    _mount(): void;
    _after(): void;
    _syncForm(): void;
    attributeChangedCallback(n: any, o: any, v: any): void;
    update(): void;
    get form(): any;
    get labels(): any;
    get validity(): any;
    get validationMessage(): any;
    get willValidate(): any;
    checkValidity(): any;
    reportValidity(): any;
    setCustomValidity(m: any): void;
    get selectionStart(): any;
    set selectionStart(v: any);
    get selectionEnd(): any;
    set selectionEnd(v: any);
    get selectionDirection(): any;
    set selectionDirection(v: any);
    get valueAsNumber(): any;
    set valueAsNumber(v: any);
    get valueAsDate(): any;
    set valueAsDate(v: any);
    select(): void;
    setRangeText(...a: any[]): void;
    setSelectionRange(s: any, e: any, d: any): void;
    showPicker(): void;
    stepDown(n: any): void;
    stepUp(n: any): void;
    focus(o: any): void;
    blur(): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
    formDisabledCallback(d: any): void;
}
declare class MdFilledTextField extends MdTextFieldBase {
    static fieldTag: string;
}
declare class MdOutlinedTextField extends MdTextFieldBase {
    static fieldTag: string;
}
export { MdFilledTextField, MdOutlinedTextField, MdTextFieldBase };
declare global {
    interface HTMLElementTagNameMap {
        'md-filled-text-field': MdFilledTextField;
        'md-outlined-text-field': MdOutlinedTextField;
    }
}
