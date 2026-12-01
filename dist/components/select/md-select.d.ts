/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../field/md-field.js';
import { MateElement } from '../../core/mate-element.js';
import { MdMenuItem } from '../menu/md-menu.js';
declare class MdSelectOption extends MdMenuItem {
    type: string;
    value: string;
    displayText: string;
    static props: Record<string, any>;
    get isSelectOption(): boolean;
    get selectedOptionText(): any;
}
declare class MdSelectBase extends MateElement {
    _internals: any;
    _tt: any;
    _p: any;
    _ariaDirty: any;
    _typed: any;
    _customMsg: any;
    _nativeErrorText: any;
    _nativeError: any;
    _focused: any;
    _menu: any;
    _text: any;
    _area: any;
    _field: any;
    quick: boolean;
    required: boolean;
    errorText: string;
    label: string;
    supportingText: string;
    error: boolean;
    menuPositioning: string;
    clampMenuWidth: boolean;
    typeaheadDelay: number;
    hasLeadingIcon: boolean;
    displayText: string;
    menuAlign: string;
    disabled: boolean;
    name: string;
    value: string;
    selectedIndex: number;
    open: boolean;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static fieldTag: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get options(): Element[];
    get selectedOptions(): Element[];
    _initSel(): void;
    _apply(i: any): void;
    _choose(opt: any, user: any): void;
    select(v: any): void;
    selectIndex(i: any): void;
    reset(): void;
    _toggle(): void;
    _openMenu(): void;
    get _opts(): Element[];
    _key(e: any): void;
    _sync(): void;
    update(): void;
    get form(): any;
    get labels(): any;
    get validity(): any;
    get validationMessage(): any;
    get willValidate(): any;
    checkValidity(): any;
    reportValidity(): any;
    setCustomValidity(m: any): void;
    focus(o: any): void;
    blur(): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
    formDisabledCallback(d: any): void;
}
declare class MdFilledSelect extends MdSelectBase {
    static fieldTag: string;
}
declare class MdOutlinedSelect extends MdSelectBase {
    static fieldTag: string;
}
export { MdFilledSelect, MdOutlinedSelect, MdSelectBase, MdSelectOption };
declare global {
    interface HTMLElementTagNameMap {
        'md-select-option': MdSelectOption;
        'md-filled-select': MdFilledSelect;
        'md-outlined-select': MdOutlinedSelect;
    }
}
