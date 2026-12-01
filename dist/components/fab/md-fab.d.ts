/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MdButtonBase } from '../button/md-button.js';
declare class MdFabBase extends MdButtonBase {
    _btn: any;
    _lbl: any;
    variant: string;
    size: string;
    label: string;
    lowered: boolean;
    static props: Record<string, any>;
    static styles: any;
    _mount(): void;
    contentHTML(): string;
    update(): void;
    get hasIcon(): boolean;
    set hasIcon(v: boolean);
}
declare class MdFab extends MdFabBase {
}
declare class MdBrandedFab extends MdFabBase {
    size: string;
    static props: Record<string, any>;
}
export { MdBrandedFab, MdFab, MdFabBase };
declare global {
    interface HTMLElementTagNameMap {
        'md-fab': MdFab;
        'md-branded-fab': MdBrandedFab;
    }
}
