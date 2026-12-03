import {
  Modal as BsModal,
  Tooltip as BsTooltip,
  Alert as BsAlert,
  Button as BsButton,
  Carousel as BsCarousel,
  Collapse as BsCollapse,
  Dropdown as BsDropdown,
  Offcanvas as BsOffcanvas,
  Popover as BsPopover,
  ScrollSpy as BsScrollSpy,
  Tab as BsTab,
  Toast as BsToast,
} from 'bootstrap';
import TinyHtml from 'tiny-essentials/libs/html/TinyHtml';
import { BootstrapDialogs } from 'tiny-essentials/webTemplates/bootstrap/5.3/html/BootstrapDialogs';

/**
 * @import { TinyHtmlAny } from 'tiny-essentials/libs/html/TinyHtml';
 */

BootstrapDialogs.Modal = BsModal;

/**
 * Creates a Bootstrap component factory bound to a TinyHtml element.
 *
 * Every Bootstrap component follows the same contract: the wrapper is stored in
 * the element data, so calling the factory twice returns the same instance.
 *
 * @param {string} name - Component name, used in the error messages.
 * @param {new (el: Element, options?: any) => any} Component - Bootstrap class.
 * @param {string} key - Key the instance is stored under in the element data.
 * @param {{ autoStart?: boolean }} [config] - Whether the component is shown right away.
 * @returns {(instance: TinyHtmlAny, options?: any, autoStart?: boolean) => any}
 */
const createComponent = (name, Component, key, { autoStart = false } = {}) => {
  return (instance, options, start = false) => {
    if (!(instance instanceof TinyHtml))
      throw new TypeError(`${name}: 'instance' must be an instance of TinyHtml.`);
    const el = instance.get(0);
    if (!(el instanceof Element))
      throw new Error(`${name}: TinyHtml instance must wrap a valid DOM Element.`);

    instance.setData(key, new Component(el, options));

    /** @type {any} */
    const component = instance.data(key);
    if (autoStart && start) component.show();
    return component;
  };
};

/**
 * Initializes and returns a Bootstrap Modal instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsModal.Options>} [options] - Configuration options for the Bootstrap Modal.
 * @param {boolean} [autoStart=false] - Whether the modal should be shown immediately after initialization.
 * @returns {BsModal} The initialized Bootstrap Modal instance.
 */
export const Modal = createComponent('Modal', BsModal, 'BootstrapModal', { autoStart: true });

/**
 * Initializes and returns a Bootstrap Tooltip instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsTooltip.Options>} [options] - Configuration options for the Bootstrap Tooltip.
 * @returns {BsTooltip} The initialized Bootstrap Tooltip instance.
 */
export const Tooltip = createComponent('Tooltip', BsTooltip, 'BootstrapToolTip');

/**
 * Initializes and returns a Bootstrap Alert instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @returns {BsAlert} The initialized Bootstrap Alert instance.
 */
export const Alert = createComponent('Alert', BsAlert, 'BootstrapAlert');

/**
 * Initializes and returns a Bootstrap Button instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @returns {BsButton} The initialized Bootstrap Button instance.
 */
export const Button = createComponent('Button', BsButton, 'BootstrapButton');

/**
 * Initializes and returns a Bootstrap Carousel instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsCarousel.Options>} [options] - Configuration options for the Bootstrap Carousel.
 * @returns {BsCarousel} The initialized Bootstrap Carousel instance.
 */
export const Carousel = createComponent('Carousel', BsCarousel, 'BootstrapCarousel');

/**
 * Initializes and returns a Bootstrap Collapse instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsCollapse.Options>} [options] - Configuration options for the Bootstrap Collapse.
 * @returns {BsCollapse} The initialized Bootstrap Collapse instance.
 */
export const Collapse = createComponent('Collapse', BsCollapse, 'BootstrapCollapse');

/**
 * Initializes and returns a Bootstrap Dropdown instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsDropdown.Options>} [options] - Configuration options for the Bootstrap Dropdown.
 * @returns {BsDropdown} The initialized Bootstrap Dropdown instance.
 */
export const Dropdown = createComponent('Dropdown', BsDropdown, 'BootstrapDropdown');

/**
 * Initializes and returns a Bootstrap Offcanvas instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsOffcanvas.Options>} [options] - Configuration options for the Bootstrap Offcanvas.
 * @param {boolean} [autoStart=false] - Whether the offcanvas should be shown immediately after initialization.
 * @returns {BsOffcanvas} The initialized Bootstrap Offcanvas instance.
 */
export const Offcanvas = createComponent('Offcanvas', BsOffcanvas, 'BootstrapOffcanvas', {
  autoStart: true,
});

/**
 * Initializes and returns a Bootstrap Popover instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsPopover.Options>} [options] - Configuration options for the Bootstrap Popover.
 * @returns {BsPopover} The initialized Bootstrap Popover instance.
 */
export const Popover = createComponent('Popover', BsPopover, 'BootstrapPopover');

/**
 * Initializes and returns a Bootstrap ScrollSpy instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsScrollSpy.Options>} [options] - Configuration options for the Bootstrap ScrollSpy.
 * @returns {BsScrollSpy} The initialized Bootstrap ScrollSpy instance.
 */
export const ScrollSpy = createComponent('ScrollSpy', BsScrollSpy, 'BootstrapScrollSpy');

/**
 * Initializes and returns a Bootstrap Tab instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @returns {BsTab} The initialized Bootstrap Tab instance.
 */
export const Tab = createComponent('Tab', BsTab, 'BootstrapTab');

/**
 * Initializes and returns a Bootstrap Toast instance bound to a TinyHtml element.
 *
 * @param {TinyHtmlAny} instance - A TinyHtml element wrapper. Must contain a valid DOM element.
 * @param {Partial<BsToast.Options>} [options] - Configuration options for the Bootstrap Toast.
 * @param {boolean} [autoStart=false] - Whether the toast should be shown immediately after initialization.
 * @returns {BsToast} The initialized Bootstrap Toast instance.
 */
export const Toast = createComponent('Toast', BsToast, 'BootstrapToast', { autoStart: true });
