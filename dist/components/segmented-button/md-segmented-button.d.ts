/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSegmentedButton extends MateElement {
    _b: any;
    selected: boolean;
    disabled: boolean;
    label: string;
    value: string;
    hasIcon: boolean;
    pos: string;
    outlined: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    focus(o: any): void;
}
declare class MdSegmentedButtonSet extends MateElement {
    multiselect: boolean;
    variant: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get buttons(): MdSegmentedButton[];
    get selectedItems(): MdSegmentedButton[];
    _pos(): void;
    update(): void;
    selectIndex(i: any): void;
    _select(t: any): void;
    _click(e: any): void;
}
declare class MdOutlinedSegmentedButton extends MdSegmentedButton {
    build(): void;
}
declare class MdOutlinedSegmentedButtonSet extends MdSegmentedButtonSet {
    build(): void;
}
export { MdOutlinedSegmentedButton, MdOutlinedSegmentedButtonSet, MdSegmentedButton, MdSegmentedButtonSet };
declare global {
    interface HTMLElementTagNameMap {
        'md-segmented-button': MdSegmentedButton;
        'md-segmented-button-set': MdSegmentedButtonSet;
        'md-outlined-segmented-button': MdOutlinedSegmentedButton;
        'md-outlined-segmented-button-set': MdOutlinedSegmentedButtonSet;
    }
}
