export type AnimationType =
  | 'none'
  | 'fade'
  | 'scaleUp'
  | 'scaleDown'
  | 'slideTop'
  | 'slideBottom'
  | 'slideLeft'
  | 'slideRight'
  | 'zoomIn'
  | 'zoomOut';

export type AnimationMode = 'paragraph' | 'word';

export interface DunaSolutionsAnimatedTextProps {
  /** HTML content entered via the RichText control. */
  text: string;

  /** Selected animation type. */
  animationType: AnimationType;

  /** Animation mode (paragraph or word by word). */
  animationMode: AnimationMode;

  /** True when the page is in edit mode. */
  isEditMode: boolean;

  /**
   * Callback when the RichText value changes.
   * Receives the updated HTML string.
   */
  onTextChange: (text: string) => void;
}
