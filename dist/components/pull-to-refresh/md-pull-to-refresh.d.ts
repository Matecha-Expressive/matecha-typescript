/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../loading-indicator/md-loading-indicator.js';
import '../progress/md-progress.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdPullToRefresh extends MateElement {
    _ht: any;
    _armed: any;
    _wu: any;
    _wm: any;
    _d: any;
    _pull: any;
    _ci: any;
    _exp: any;
    _sc: any;
    refreshing: boolean;
    threshold: number;
    variant: string;
    disabled: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    get scroller(): any;
    _show(on: any): void;
    _set(p: any, s: any, o: any, t: any): void;
    _move(dy: any): void;
    _end(): void;
    _start(): void;
    refresh(): void;
    done(): void;
    _settle(): void;
    update(): void;
}
export { MdPullToRefresh };
declare global {
    interface HTMLElementTagNameMap {
        'md-pull-to-refresh': MdPullToRefresh;
    }
}
