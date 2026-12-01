/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdSnackbar extends MateElement {
    _was: any;
    _p: any;
    _res: any;
    _t: any;
    _pause: any;
    _q: any;
    open: boolean;
    message: string;
    actionLabel: string;
    closeButton: boolean;
    duration: number;
    quick: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _arm(): void;
    /** show('Saved') or show('Deleted', {action:'Undo', duration:5000}) → Promise<'action'|'dismiss'|'timeout'> */
    show(message: any, o?: {}): Promise<unknown>;
    close(reason: any): void;
    _end(reason: any, keepQueue?: any): void;
    update(): void;
}
export { MdSnackbar };
declare global {
    interface HTMLElementTagNameMap {
        'md-snackbar': MdSnackbar;
    }
}
