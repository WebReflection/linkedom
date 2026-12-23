/**
 * @implements globalThis.Text
 */
export class Text extends CharacterData implements globalThis.Text {
    constructor(ownerDocument: any, data?: string);
    get wholeText(): string;
    splitText(offset: any): Text;
    cloneNode(): Text;
}
import { CharacterData } from './character-data.js';
