/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MdFormControl } from '../../core/form-control.js';
declare class MdCheckbox extends MdFormControl {
    _internals: any;
    _custom: any;
    _ariaDirty: any;
    _in: any;
    checked: boolean;
    indeterminate: boolean;
    disabled: boolean;
    required: boolean;
    error: boolean;
    value: string;
    name: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _validate(): void;
    _sync(): void;
    update(): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
}
export { MdCheckbox };
declare global {
    interface HTMLElementTagNameMap {
        'md-checkbox': MdCheckbox;
    }
}
