/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdSearchBar extends MateElement {
    _internals: any;
    _p: any;
    _bar: any;
    _in: any;
    value: string;
    placeholder: string;
    disabled: boolean;
    name: string;
    label: string;
    clearable: boolean;
    alignment: string;
    hasLeadingIcon: boolean;
    hasTrailingIcon: boolean;
    hasNavigationIcon: boolean;
    hasActions: boolean;
    size: string;
    barHeight: number;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _f(): void;
    clear(): void;
    update(): void;
    get form(): any;
    focus(o: any): void;
    blur(): void;
    select(): void;
    formResetCallback(): void;
    formStateRestoreCallback(s: any): void;
    formDisabledCallback(d: any): void;
}
export { MdSearchBar };
declare global {
    interface HTMLElementTagNameMap {
        'md-search-bar': MdSearchBar;
    }
}
