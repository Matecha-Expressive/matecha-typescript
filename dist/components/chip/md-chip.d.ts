/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdChip extends MateElement {
    _tabbable: any;
    _txt: any;
    _remove: any;
    _primary: any;
    _chip: any;
    _tag: any;
    _isLink: any;
    _ariaDirty: any;
    disabled: boolean;
    softDisabled: boolean;
    alwaysFocusable: boolean;
    label: string;
    elevated: boolean;
    href: string;
    target: string;
    download: string;
    hasIcon: boolean;
    shape: string;
    static delegatesFocus: boolean;
    static ariaAttrs: string[];
    static props: Record<string, any>;
    static styles: any;
    static get observedAttributes(): string[];
    attributeChangedCallback(n: any, o: any, v: any): void;
    get _hasRemove(): boolean;
    get _removeOnly(): boolean;
    get _interactive(): boolean;
    actionHTML(): string;
    _mount(): void;
    build(): void;
    _fireRemove(): void;
    _click(e: any): void;
    _key(e: any): void;
    update(): void;
    setTabbable(b: any): void;
    focus(o?: any): void;
    blur(): void;
}
declare class MdAssistChip extends MdChip {
}
declare class MdSuggestionChip extends MdChip {
}
declare class MdFilterChip extends MdChip {
    _isLink: any;
    _remove: any;
    _primary: any;
    selected: boolean;
    removable: boolean;
    hasSelectedIcon: boolean;
    static props: Record<string, any>;
    static styles: any;
    actionHTML(): string;
    _mount(): void;
    get _hasRemove(): boolean;
    _click(e: any): void;
    _key(e: any): void;
    update(): void;
    get isRemovable(): boolean;
}
declare class MdInputChip extends MdChip {
    _primary: any;
    _tag: any;
    _isLink: any;
    _remove: any;
    selected: boolean;
    removeOnly: boolean;
    avatar: boolean;
    static props: Record<string, any>;
    static styles: any;
    get _hasRemove(): boolean;
    get _removeOnly(): boolean;
    _click(e: any): void;
    _key(e: any): void;
    update(): void;
}
declare class MdChipSet extends MateElement {
    _last: any;
    static styles: any;
    build(): void;
    get chips(): MdChip[];
    _live(): MdChip[];
    _roving(cur?: any): void;
    _focusin(e: any): void;
    _key(e: any): void;
}
export { MdAssistChip, MdChip, MdChipSet, MdFilterChip, MdInputChip, MdSuggestionChip };
declare global {
    interface HTMLElementTagNameMap {
        'md-assist-chip': MdAssistChip;
        'md-suggestion-chip': MdSuggestionChip;
        'md-filter-chip': MdFilterChip;
        'md-input-chip': MdInputChip;
        'md-chip-set': MdChipSet;
    }
}
