/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdFieldBase extends MateElement {
    _ro: any;
    _cnt: any;
    _msg: any;
    _label: any;
    disabled: boolean;
    error: boolean;
    focused: boolean;
    label: string;
    populated: boolean;
    required: boolean;
    resizable: boolean;
    supportingText: string;
    errorText: string;
    count: number;
    max: number;
    hasStart: boolean;
    hasEnd: boolean;
    static props: Record<string, any>;
    static styles: any;
    chrome(): string;
    build(): void;
    get floated(): boolean;
    _measure(): void;
    update(): void;
    reannounceError(): void;
}
declare class MdFilledField extends MdFieldBase {
    static styles: any;
    chrome(): string;
}
declare class MdOutlinedField extends MdFieldBase {
    _label: any;
    static styles: any;
    chrome(): string;
    _measure(): void;
}
export { MdFieldBase, MdFilledField, MdOutlinedField };
declare global {
    interface HTMLElementTagNameMap {
        'md-filled-field': MdFilledField;
        'md-outlined-field': MdOutlinedField;
    }
}
