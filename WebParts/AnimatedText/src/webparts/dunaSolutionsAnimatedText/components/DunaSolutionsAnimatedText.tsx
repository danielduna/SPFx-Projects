import * as React from 'react';
import { RichText } from '@pnp/spfx-controls-react/lib/RichText';
import styles from './DunaSolutionsAnimatedText.module.scss';
import {
  DunaSolutionsAnimatedTextProps,
  AnimationType,
  AnimationMode
} from './DunaSolutionsAnimatedTextProps';

/**
 * Extracts text alignment (left, center, right) from the RichText HTML string.
 * Supports inline styles, class-based alignment, and RichText internal data attributes.
 */
const extractAlignment = (html: string): 'left' | 'center' | 'right' => {
  const inline = html.match(/text-align:\s*(left|center|right)/i);
  if (inline && inline[1]) {
    return inline[1].toLowerCase() as 'left' | 'center' | 'right';
  }

  const classMatch = html.match(/text-(left|center|right)/i);
  if (classMatch && classMatch[1]) {
    return classMatch[1] as 'left' | 'center' | 'right';
  }

  const dataAlign = html.match(/data-align="(left|center|right)"/i);
  if (dataAlign && dataAlign[1]) {
    return dataAlign[1].toLowerCase() as 'left' | 'center' | 'right';
  }

  const quillAlign = html.match(/ql-align-(left|center|right)/i);
  if (quillAlign && quillAlign[1]) {
    return quillAlign[1].toLowerCase() as 'left' | 'center' | 'right';
  }

  return 'left';
};

/**
 * Traverses upward from a text node to locate the first inline "color" style
 * on any ancestor element. Used to maintain inline color when animating word by word.
 */
const getInlineTextColor = (textNode: Text): string | undefined => {
  let el = textNode.parentElement as HTMLElement | null;

  while (el) {
    const styleAttr = el.getAttribute('style');
    if (styleAttr) {
      const match = styleAttr.match(/color\s*:\s*([^;]+)/i);
      if (match && match[1]) {
        return match[1].trim();
      }
    }
    el = el.parentElement;
  }

  return undefined;
};

const DunaSolutionsAnimatedText: React.FC<DunaSolutionsAnimatedTextProps> = ({
  text,
  animationType,
  animationMode,
  isEditMode,
  onTextChange
}): JSX.Element => {
  const safeText: string = text || '<p>Your animated text here</p>';

  // Detect structural complexity to determine animation mode
  const containsImage = /<img[\s\S]*?>/i.test(safeText);
  const containsPullQuote = /<blockquote[\s\S]*?>/i.test(safeText);
  const containsHeading = /<h[1-6][\s\S]*?>/i.test(safeText);
  const containsList = /<(ul|ol|li)[\s\S]*?>/i.test(safeText);
  const containsInlineFormatting = /<(strong|b|em|i|u)[\s\S]*?>/i.test(safeText);

  const textAlign = extractAlignment(safeText);

  // Fallback to paragraph mode for complex structures
  const effectiveMode: AnimationMode =
    containsImage || containsPullQuote || containsList || containsInlineFormatting
      ? 'paragraph'
      : animationMode;

  // Word mode always uses fade animation for readability
  const effectiveAnimationType: AnimationType =
    effectiveMode === 'word' ? 'fade' : animationType;

  /**
   * Generates animated HTML output for preview/published mode.
   * Includes two animation modes: word-by-word and paragraph.
   */
  const renderAnimatedContent = (): JSX.Element => {
    if (!safeText) {
      return <></>;
    }

    // WORD-BY-WORD MODE: split text nodes into individual word spans
    if (effectiveMode === 'word') {
      const container = document.createElement('div');
      container.innerHTML = safeText;

      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      const nodes: React.ReactNode[] = [];
      let delay = 0;

      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        const inlineColor = getInlineTextColor(node);
        const parts = node.textContent ? node.textContent.split(/(\s+)/) : [];

        parts.forEach((part) => {
          if (!part) {
            return;
          }

          // Preserve whitespace segments as-is
          if (part.trim() === '') {
            nodes.push(part);
          } else {
            const spanStyle: React.CSSProperties = {
              animationDelay: `${delay}s`
            };

            if (inlineColor) {
              spanStyle.color = inlineColor;
            }

            nodes.push(
              <span
                key={`${part}-${delay}`}
                className={styles.fadeInWord}
                style={spanStyle}
              >
                {part}
              </span>
            );
            delay += 0.08;
          }
        });
      }

      const headingClass = containsHeading ? styles.wordModeHeading : '';

      return (
        <div
          aria-hidden="true"
          className={`${styles.animated} ${styles.fade} ${styles.paragraphLike} ${headingClass}`}
          style={{ textAlign: textAlign || 'inherit' }}
        >
          {nodes}
        </div>
      );
    }

    // PARAGRAPH MODE: render text as-is with animation applied
    const animationClass =
      effectiveAnimationType === 'none' ? '' : (styles[effectiveAnimationType] || '');

    return (
      <div
        className={`${styles.animated} ${animationClass}`}
        style={{ textAlign: textAlign || 'inherit' }}
        dangerouslySetInnerHTML={{ __html: safeText }}
      />
    );
  };

  /**
   * Builds the accessible description for screen readers.
   */
  const srDescription: string = (() => {
    if (!safeText) {
      return 'Empty animated text web part.';
    }
    if (effectiveMode === 'word') {
      return 'This text appears one word at a time with a fade-in animation.';
    }
    if (effectiveAnimationType === 'none') {
      return 'This text appears without animation.';
    }
    return `This text appears with a ${effectiveAnimationType} animation.`;
  })();

  /**
   * Render entry point.
   * Ensures identical visual alignment between edit and preview modes
   * by normalizing layout in the root container and RichText wrapper.
   */
  return (
    <div
      className={styles.textContainer}
      style={{ textAlign: textAlign || 'inherit' }}
      role="group"
    >
      {/* Screen reader description of animation behavior */}
      <p className={styles.visuallyHidden} aria-live="polite">
        {srDescription}
      </p>

      {isEditMode ? (
        <RichText
          value={safeText}
          isEditMode={true}
          placeholder="Type your animated text here..."
          onChange={(newValue: string) => {
            onTextChange(newValue);
            return newValue; // Required by RichText control
          }}
        />
      ) : (
        renderAnimatedContent()
      )}
    </div>
  );
};

export default DunaSolutionsAnimatedText;
