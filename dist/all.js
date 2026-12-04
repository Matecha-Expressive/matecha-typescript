/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import { MateElement, defineElement, css, BASE_CSS, MOTION } from "./core/mate-element.js";
import { MateCha, injectTokens } from "./core/tokens.js";
import "./components/ripple/md-ripple.js";
import "./components/focus-ring/md-focus-ring.js";
import "./components/elevation/md-elevation.js";
import "./components/icon/md-icon.js";
import "./components/divider/md-divider.js";
import "./components/button/md-button.js";
import "./components/icon-button/md-icon-button.js";
import "./components/fab/md-fab.js";
import "./components/checkbox/md-checkbox.js";
import "./components/radio/md-radio.js";
import "./components/switch/md-switch.js";
import "./components/slider/md-slider.js";
import "./components/progress/md-progress.js";
import "./components/chip/md-chip.js";
import "./components/tabs/md-tabs.js";
import "./components/list/md-list.js";
import "./components/field/md-field.js";
import "./components/text-field/md-text-field.js";
import "./components/menu/md-menu.js";
import "./components/select/md-select.js";
import "./components/search-bar/md-search-bar.js";
import "./components/dialog/md-dialog.js";
import "./components/connected-button-group/md-connected-button-group.js";
import "./components/button-group/md-button-group.js";
import "./components/split-button/md-split-button.js";
import "./components/segmented-button/md-segmented-button.js";
import "./components/fab-menu/md-fab-menu.js";
import "./components/navigation-bar/md-navigation-bar.js";
import "./components/navigation-drawer/md-navigation-drawer.js";
import "./components/top-app-bar/md-top-app-bar.js";
import "./components/snackbar/md-snackbar.js";
import "./components/tooltip/md-tooltip.js";
import "./components/card/md-card.js";
import "./components/badge/md-badge.js";
import "./components/avatar/md-avatar.js";
import "./components/loading-indicator/md-loading-indicator.js";
import "./components/toolbar/md-toolbar.js";
import "./components/swipe/md-swipe.js";
import "./components/switch-bar/md-switch-bar.js";
import "./components/top-popup/md-top-popup.js";
import "./components/pull-to-refresh/md-pull-to-refresh.js";
import "./components/search-view/md-search-view.js";
import "./components/navigation-rail/md-navigation-rail.js";
import "./components/toggle-button/md-toggle-button.js";
import "./components/bottom-app-bar/md-bottom-app-bar.js";
import "./components/bottom-sheet/md-bottom-sheet.js";
import "./components/side-sheet/md-side-sheet.js";
import "./components/carousel/md-carousel.js";
import "./components/text-field-group/md-text-field-group.js";
import "./components/fab-toolbar/md-fab-toolbar.js";
import "./components/time-picker/md-time-picker.js";
import "./components/date-picker/md-date-picker.js";
import { MdRipple } from "./components/ripple/md-ripple.js";
import { MdFocusRing } from "./components/focus-ring/md-focus-ring.js";
import { MdElevation } from "./components/elevation/md-elevation.js";
import { MdIcon } from "./components/icon/md-icon.js";
import { MdDivider } from "./components/divider/md-divider.js";
import { MdButtonBase, MdElevatedButton, MdFilledButton, MdFilledTonalButton, MdOutlinedButton, MdTextButton } from "./components/button/md-button.js";
import { MdFilledIconButton, MdFilledTonalIconButton, MdIconButton, MdIconButtonBase, MdOutlinedIconButton } from "./components/icon-button/md-icon-button.js";
import { MdBrandedFab, MdFab, MdFabBase } from "./components/fab/md-fab.js";
import { MdCheckbox } from "./components/checkbox/md-checkbox.js";
import { MdRadio } from "./components/radio/md-radio.js";
import { MdSwitch } from "./components/switch/md-switch.js";
import { MdSlider } from "./components/slider/md-slider.js";
import { MdCircularProgress, MdLinearProgress, MdProgressBase } from "./components/progress/md-progress.js";
import { MdAssistChip, MdChip, MdChipSet, MdFilterChip, MdInputChip, MdSuggestionChip } from "./components/chip/md-chip.js";
import { MdPrimaryTab, MdSecondaryTab, MdTabBase, MdTabs } from "./components/tabs/md-tabs.js";
import { MdItem, MdList, MdListItem } from "./components/list/md-list.js";
import { MdFieldBase, MdFilledField, MdOutlinedField } from "./components/field/md-field.js";
import { MdFilledTextField, MdOutlinedTextField, MdTextFieldBase } from "./components/text-field/md-text-field.js";
import { MdMenu, MdMenuItem, MdSubMenu } from "./components/menu/md-menu.js";
import { MdFilledSelect, MdOutlinedSelect, MdSelectBase, MdSelectOption } from "./components/select/md-select.js";
import { MdSearchBar } from "./components/search-bar/md-search-bar.js";
import { MdDialog } from "./components/dialog/md-dialog.js";
import { MdConnectedButton, MdConnectedButtonGroup } from "./components/connected-button-group/md-connected-button-group.js";
import { MdButtonGroup, MdVerticalButtonGroup } from "./components/button-group/md-button-group.js";
import { MdSplitButton } from "./components/split-button/md-split-button.js";
import { MdOutlinedSegmentedButton, MdOutlinedSegmentedButtonSet, MdSegmentedButton, MdSegmentedButtonSet } from "./components/segmented-button/md-segmented-button.js";
import { MdFabMenu, MdFabMenuItem } from "./components/fab-menu/md-fab-menu.js";
import { MdNavigationBar, MdNavigationTab } from "./components/navigation-bar/md-navigation-bar.js";
import { MdNavigationDrawer, MdNavigationDrawerDivider, MdNavigationDrawerHeader, MdNavigationDrawerItem } from "./components/navigation-drawer/md-navigation-drawer.js";
import { MdTopAppBar } from "./components/top-app-bar/md-top-app-bar.js";
import { MdSnackbar } from "./components/snackbar/md-snackbar.js";
import { MdTooltip } from "./components/tooltip/md-tooltip.js";
import { MdCard } from "./components/card/md-card.js";
import { MdBadge } from "./components/badge/md-badge.js";
import { MdAvatar } from "./components/avatar/md-avatar.js";
import { MdLoadingIndicator } from "./components/loading-indicator/md-loading-indicator.js";
import { MdToolbar } from "./components/toolbar/md-toolbar.js";
import { MdSwipeAction, MdSwipeItem } from "./components/swipe/md-swipe.js";
import { MdSwitchBar } from "./components/switch-bar/md-switch-bar.js";
import { MdTopPopup } from "./components/top-popup/md-top-popup.js";
import { MdPullToRefresh } from "./components/pull-to-refresh/md-pull-to-refresh.js";
import { MdSearchView } from "./components/search-view/md-search-view.js";
import { MdNavigationRail, MdNavigationRailItem } from "./components/navigation-rail/md-navigation-rail.js";
import { MdToggleButton } from "./components/toggle-button/md-toggle-button.js";
import { MdBottomAppBar } from "./components/bottom-app-bar/md-bottom-app-bar.js";
import { MdBottomSheet } from "./components/bottom-sheet/md-bottom-sheet.js";
import { MdSideSheet } from "./components/side-sheet/md-side-sheet.js";
import { MdCarousel, MdCarouselItem } from "./components/carousel/md-carousel.js";
import { MdTextFieldGroup } from "./components/text-field-group/md-text-field-group.js";
import { MdFabToolbar, MdToolbarFab } from "./components/fab-toolbar/md-fab-toolbar.js";
import { MdTimePicker } from "./components/time-picker/md-time-picker.js";
import { MdDatePicker } from "./components/date-picker/md-date-picker.js";
if (typeof window !== "undefined") {
  window.MateChaComponents = {
    version: "3.8.0",
    materialWeb: ["md-assist-chip", "md-branded-fab", "md-checkbox", "md-chip-set", "md-circular-progress", "md-dialog", "md-divider", "md-elevated-button", "md-elevation", "md-fab", "md-filled-button", "md-filled-field", "md-filled-icon-button", "md-filled-select", "md-filled-text-field", "md-filled-tonal-button", "md-filled-tonal-icon-button", "md-filter-chip", "md-focus-ring", "md-icon", "md-icon-button", "md-input-chip", "md-item", "md-linear-progress", "md-list", "md-list-item", "md-menu", "md-menu-item", "md-outlined-button", "md-outlined-field", "md-outlined-icon-button", "md-outlined-select", "md-outlined-text-field", "md-primary-tab", "md-radio", "md-ripple", "md-secondary-tab", "md-select-option", "md-slider", "md-sub-menu", "md-suggestion-chip", "md-switch", "md-tabs", "md-text-button"],
    expressive: ["md-connected-button-group", "md-connected-button", "md-split-button", "md-segmented-button-set", "md-segmented-button", "md-outlined-segmented-button-set", "md-outlined-segmented-button", "md-fab-menu", "md-fab-menu-item", "md-navigation-bar", "md-navigation-tab", "md-navigation-drawer", "md-navigation-drawer-item", "md-navigation-drawer-header", "md-navigation-drawer-divider", "md-top-app-bar", "md-snackbar", "md-tooltip", "md-card", "md-badge", "md-avatar", "md-loading-indicator", "md-toolbar", "md-swipe-item", "md-swipe-action", "md-search-bar"]
  };
}
if (typeof window !== "undefined" && window.MateChaComponents) {
  window.MateChaComponents.version = "3.7.0";
  window.MateChaComponents.expressive.push("md-switch-bar", "md-top-popup", "md-pull-to-refresh", "md-search-view", "md-navigation-rail", "md-navigation-rail-item");
}
if (typeof window !== "undefined" && window.MateChaComponents) {
  window.MateChaComponents.version = "3.7.0";
  window.MateChaComponents.expressive.push("md-toggle-button", "md-bottom-app-bar", "md-bottom-sheet", "md-carousel", "md-carousel-item", "md-text-field-group");
}
if (typeof window !== "undefined" && window.MateChaComponents) {
  window.MateChaComponents.version = "3.8.0";
  window.MateChaComponents.expressive.push("md-fab-toolbar", "md-toolbar-fab", "md-time-picker", "md-date-picker");
}
if (typeof window !== "undefined" && window.MateChaComponents) {
  window.MateChaComponents.version = "4.0.0";
  window.MateChaComponents.expressive.push("md-button-group", "md-vertical-button-group", "md-side-sheet");
}
export {
  BASE_CSS,
  MOTION,
  MateCha,
  MateElement,
  MdAssistChip,
  MdAvatar,
  MdBadge,
  MdBottomAppBar,
  MdBottomSheet,
  MdBrandedFab,
  MdButtonBase,
  MdButtonGroup,
  MdCard,
  MdCarousel,
  MdCarouselItem,
  MdCheckbox,
  MdChip,
  MdChipSet,
  MdCircularProgress,
  MdConnectedButton,
  MdConnectedButtonGroup,
  MdDatePicker,
  MdDialog,
  MdDivider,
  MdElevatedButton,
  MdElevation,
  MdFab,
  MdFabBase,
  MdFabMenu,
  MdFabMenuItem,
  MdFabToolbar,
  MdFieldBase,
  MdFilledButton,
  MdFilledField,
  MdFilledIconButton,
  MdFilledSelect,
  MdFilledTextField,
  MdFilledTonalButton,
  MdFilledTonalIconButton,
  MdFilterChip,
  MdFocusRing,
  MdIcon,
  MdIconButton,
  MdIconButtonBase,
  MdInputChip,
  MdItem,
  MdLinearProgress,
  MdList,
  MdListItem,
  MdLoadingIndicator,
  MdMenu,
  MdMenuItem,
  MdNavigationBar,
  MdNavigationDrawer,
  MdNavigationDrawerDivider,
  MdNavigationDrawerHeader,
  MdNavigationDrawerItem,
  MdNavigationRail,
  MdNavigationRailItem,
  MdNavigationTab,
  MdOutlinedButton,
  MdOutlinedField,
  MdOutlinedIconButton,
  MdOutlinedSegmentedButton,
  MdOutlinedSegmentedButtonSet,
  MdOutlinedSelect,
  MdOutlinedTextField,
  MdPrimaryTab,
  MdProgressBase,
  MdPullToRefresh,
  MdRadio,
  MdRipple,
  MdSearchBar,
  MdSearchView,
  MdSecondaryTab,
  MdSegmentedButton,
  MdSegmentedButtonSet,
  MdSelectBase,
  MdSelectOption,
  MdSideSheet,
  MdSlider,
  MdSnackbar,
  MdSplitButton,
  MdSubMenu,
  MdSuggestionChip,
  MdSwipeAction,
  MdSwipeItem,
  MdSwitch,
  MdSwitchBar,
  MdTabBase,
  MdTabs,
  MdTextButton,
  MdTextFieldBase,
  MdTextFieldGroup,
  MdTimePicker,
  MdToggleButton,
  MdToolbar,
  MdToolbarFab,
  MdTooltip,
  MdTopAppBar,
  MdTopPopup,
  MdVerticalButtonGroup,
  css,
  defineElement,
  injectTokens
};
