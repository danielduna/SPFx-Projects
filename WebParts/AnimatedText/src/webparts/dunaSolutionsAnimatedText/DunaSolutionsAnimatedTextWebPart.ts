import * as React from 'react';
import * as ReactDom from 'react-dom';
import {
  BaseClientSideWebPart,
  IPropertyPaneConfiguration,
  PropertyPaneDropdown
} from '@microsoft/sp-webpart-base';
import { Version, DisplayMode } from '@microsoft/sp-core-library';
import DunaSolutionsAnimatedText from './components/DunaSolutionsAnimatedText';
import {
  AnimationType,
  AnimationMode,
  DunaSolutionsAnimatedTextProps
} from './components/DunaSolutionsAnimatedTextProps';

export interface IDunaSolutionsAnimatedTextWebPartProps {
  text: string;
  animationType: AnimationType;
  animationMode: AnimationMode;
}

export default class DunaSolutionsAnimatedTextWebPart
  extends BaseClientSideWebPart<IDunaSolutionsAnimatedTextWebPartProps> {

  /** Detects if text contains an <img> tag. */
  private hasImage(): boolean {
    return /<img[\s\S]*?>/i.test(this.properties.text || '');
  }

  /** Detects if text contains a <blockquote>. */
  private hasPullQuote(): boolean {
    return /<blockquote[\s\S]*?>/i.test(this.properties.text || '');
  }

  /** Detects if text contains lists. */
  private hasList(): boolean {
    return /<(ul|ol|li)[\s\S]*?>/i.test(this.properties.text || '');
  }

  /** Detects if text contains rich inline formatting (bold/italic/underline). */
  private hasInlineFormatting(): boolean {
    return /<(strong|b|em|i|u)[\s\S]*?>/i.test(this.properties.text || '');
  }

  public render(): void {
    const containsImage = this.hasImage();
    const containsPullQuote = this.hasPullQuote();
    const containsList = this.hasList();
    const containsInlineFormatting = this.hasInlineFormatting();

    // Auto-switch to paragraph mode if image, pull quote, list, or rich formatting is present.
    if (
      (containsImage || containsPullQuote || containsList || containsInlineFormatting) &&
      this.properties.animationMode === 'word'
    ) {
      this.properties.animationMode = 'paragraph';
    }

    // If Word-by-word is selected, hard-set animation type to Fade.
    if (this.properties.animationMode === 'word' && this.properties.animationType !== 'fade') {
      this.properties.animationType = 'fade';
    }

    const element: React.ReactElement<DunaSolutionsAnimatedTextProps> =
      React.createElement(DunaSolutionsAnimatedText, {
        text: this.properties.text || '<p>Your animated text here</p>',
        animationType: this.properties.animationType || 'fade',
        animationMode: this.properties.animationMode || 'paragraph',
        isEditMode: this.displayMode === DisplayMode.Edit,
        onTextChange: (newValue: string): void => {
          this.properties.text = newValue;

          const hasImageNow = this.hasImage();
          const hasQuoteNow = this.hasPullQuote();
          const hasListNow = this.hasList();
          const hasInlineNow = this.hasInlineFormatting();

          // Enforce paragraph mode if image, pull quote, list, or rich formatting appears.
          if (
            (hasImageNow || hasQuoteNow || hasListNow || hasInlineNow) &&
            this.properties.animationMode === 'word'
          ) {
            this.properties.animationMode = 'paragraph';
          }

          // Also enforce Fade when word-by-word is active.
          if (this.properties.animationMode === 'word') {
            this.properties.animationType = 'fade';
          }

          this.context.propertyPane.refresh();
          this.render();
        }
      });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  /** Animation type options for paragraph mode. */
  private getAnimationTypeOptions(): { key: string; text: string }[] {
    return [
      { key: 'none', text: 'None' },
      { key: 'fade', text: 'Fade' },
      { key: 'scaleUp', text: 'Scale Up' },
      { key: 'scaleDown', text: 'Scale Down' },
      { key: 'slideTop', text: 'Slide from Top' },
      { key: 'slideBottom', text: 'Slide from Bottom' },
      { key: 'slideLeft', text: 'Slide from Left' },
      { key: 'slideRight', text: 'Slide from Right' },
      { key: 'zoomIn', text: 'Zoom In' },
      { key: 'zoomOut', text: 'Zoom Out' }
    ];
  }

  /** Animation mode options. */
  private getAnimationModeOptions(): { key: string; text: string }[] {
    return [
      { key: 'paragraph', text: 'Paragraph' },
      { key: 'word', text: 'Word by word' }
    ];
  }

  /** Property pane configuration (Animation Settings only). */
  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    const hasImage = this.hasImage();
    const hasQuote = this.hasPullQuote();
    const hasList = this.hasList();
    const hasInline = this.hasInlineFormatting();
    const isWordMode = this.properties.animationMode === 'word';

    // If Word-by-word is active, force Fade into the property itself.
    if (isWordMode && this.properties.animationType !== 'fade') {
      this.properties.animationType = 'fade';
    }

    // Limit animation type to Fade in word-by-word mode.
    const animationTypeOptions = isWordMode
      ? [{ key: 'fade', text: 'Fade' }]
      : this.getAnimationTypeOptions();

    const disableWordMode = hasImage || hasQuote || hasList || hasInline;

    return {
      pages: [
        {
          header: { description: 'Duna Solutions Animated Text v2.7' },
          groups: [
            {
              groupName: 'Animation Settings',
              groupFields: [
                PropertyPaneDropdown('animationType', {
                  label: isWordMode
                    ? 'Animation Type (Fade only in Word by word mode)'
                    : 'Animation Type',
                  options: animationTypeOptions,
                  disabled: isWordMode
                }),
                PropertyPaneDropdown('animationMode', {
                  label: disableWordMode
                    ? 'Animation Mode (Word by word disabled — image, pull quote, list or rich formatting detected)'
                    : 'Animation Mode',
                  options: this.getAnimationModeOptions(),
                  disabled: disableWordMode
                })
              ]
            }
          ]
        }
      ]
    };
  }
}

