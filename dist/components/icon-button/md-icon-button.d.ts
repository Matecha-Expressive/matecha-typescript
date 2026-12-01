/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MdButtonBase } from '../button/md-button.js';
declare class MdIconButtonBase extends MdButtonBase {
    _ariaDirty: any;
    _btn: any;
    flipIconInRtl: boolean;
    ariaLabelSelected: string;
    static props: Record<string, any>;
    static styles: any;
    contentHTML(): string;
    _mount(): void;
    update(): void;
    get hasIcon(): boolean;
    set hasIcon(v: boolean);
}
declare class MdIconButton extends MdIconButtonBase {
    static styles: any;
}
declare class MdFilledIconButton extends MdIconButtonBase {
    static styles: any;
}
declare class MdFilledTonalIconButton extends MdIconButtonBase {
    static styles: any;
}
declare class MdOutlinedIconButton extends MdIconButtonBase {
    static styles: any;
}
export { MdFilledIconButton, MdFilledTonalIconButton, MdIconButton, MdIconButtonBase, MdOutlinedIconButton };
declare global {
    interface HTMLElementTagNameMap {
        'md-icon-button': MdIconButton;
        'md-filled-icon-button': MdFilledIconButton;
        'md-filled-tonal-icon-button': MdFilledTonalIconButton;
        'md-outlined-icon-button': MdOutlinedIconButton;
    }
}
