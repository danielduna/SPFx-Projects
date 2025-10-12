import { Log } from '@microsoft/sp-core-library';
import { BaseApplicationCustomizer } from '@microsoft/sp-application-base';

const LOG_SOURCE = 'HubCssApplicationCustomizer';
const STYLE_ID = 'hub-css-hide-add-event';

const CSS = `
[ data-automation-id="EventsWebPart" i ] :is(a,button)[data-automation-id="eventsAddButton" i],
[ data-automation-id="EventsWebPart" i ] :is(a,button)[data-automationid="eventsAddButton" i] {
  display: none !important;
  visibility: hidden !important;
}
`;

export default class HubCssApplicationCustomizer
  extends BaseApplicationCustomizer<{}> {
  public async onInit(): Promise<void> {
    try {
      this._ensureStyle();
      this.context.application.navigatedEvent.add(this, this._ensureStyle);
    } catch (e) {
      Log.error(LOG_SOURCE, e as any);
    }
    return Promise.resolve();
  }
  private _ensureStyle = (): void => {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
  };
}
