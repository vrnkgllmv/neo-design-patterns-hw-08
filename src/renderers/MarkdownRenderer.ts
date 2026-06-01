import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    return `${"#".repeat(level)} ${text}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    if (items.length === 0) return "";
    return items.map(item => `- ${item}`).join("\n") + "\n\n";
  }
}
