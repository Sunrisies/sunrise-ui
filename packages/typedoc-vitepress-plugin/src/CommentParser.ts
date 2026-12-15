// src/CommentParser.ts
import {
  DeclarationReflection,
  Comment,
  ReflectionKind,
} from "typedoc";

type DisplayPartLike = { text?: string };

export class CommentParser {
  /**
   * 从反射体中提取模块信息
   */
  static getModule(
    reflection: DeclarationReflection,
    name?: string
  ): string | null {
    // 检查函数签名的注释
    if (reflection.signatures) {
      for (const signature of reflection.signatures) {
        const signatureModule = this.extractModuleFromComment(
          signature.comment,
          name
        );
        if (signatureModule) return signatureModule;
      }
    }
    if (reflection.comment) {
      const signatureModule = this.extractModuleFromComment(
        reflection.comment,
        name
      );
      if (signatureModule) return signatureModule;
    }
    return null;
  }

  /**
   * 从反射体中提取函数描述
   * 优先读取 @function / @func 标签，其次使用注释摘要的第一行
   */
  static getFunctionDescription(
    reflection: DeclarationReflection
  ): string | null {
    const comments = this.collectComments(reflection);

    // 优先使用显式的 @function / @func 标签
    for (const comment of comments) {
      const tagDescription = this.extractFunctionDescriptionFromComment(comment);
      if (tagDescription) return tagDescription;
    }

    // 没有显式标签时，使用摘要第一行
    for (const comment of comments) {
      const summary = this.getCommentSummary(comment);
      if (summary) {
        return summary.split(/\r?\n/)[0].trim();
      }
    }

    return null;
  }

  /**
   * 从注释中提取模块信息
   */
  private static extractModuleFromComment(
    comment: Comment | undefined,
    name: string = "@memberof"
  ): string | null {
    if (!comment?.blockTags) return null;
    const memberofTag = this.findBlockTag(comment, name);
    if (!memberofTag) return null;

    const text = this.joinParts(memberofTag.content).trim();
    if (!text) return null;

    if (name === "@func") {
      return text;
    }

    const moduleMatch = text.match(/module:([^\s]+)/);
    if (moduleMatch) {
      return moduleMatch[1];
    }
    return text;
  }

  /**
   * 从注释中提取函数描述标签（@function / @func）
   */
  private static extractFunctionDescriptionFromComment(
    comment: Comment | undefined
  ): string | null {
    if (!comment?.blockTags) return null;

    const functionTag =
      this.findBlockTag(comment, "@function") ||
      this.findBlockTag(comment, "@func");
    if (!functionTag) return null;

    const text = this.joinParts(functionTag.content).trim();
    if (!text) return null;
    return text.replace(/。$/, "");
  }

  /**
   * 获取完整的描述信息（comment summary 与 @description 标签）
   */
  static getFullDescription(reflection: DeclarationReflection): string {
    const comments = this.collectComments(reflection);

    for (const comment of comments) {
      const description = this.getCommentDescription(comment);
      if (description) return description;
    }

    // 仅有 @function / @func 标签时使用该描述
    const functionDescription = this.getFunctionDescription(reflection);
    if (functionDescription) {
      return functionDescription;
    }

    // 默认描述
    const kindName = ReflectionKind[reflection.kind].toLowerCase();
    return `${reflection.name} ${kindName}`;
  }

  /**
   * 获取分类信息（@category标签）
   */
  static getCategory(reflection: DeclarationReflection): string | null {
    return (
      this.extractTagFromComment(reflection.comment, "@category") ||
      this.extractTagFromSignatures(reflection, "@category")
    );
  }

  /**
   * 获取模块信息（@module标签）
   */
  static getModuleTag(reflection: DeclarationReflection): string | null {
    return (
      this.extractTagFromComment(reflection.comment, "@module") ||
      this.extractTagFromSignatures(reflection, "@module")
    );
  }

  /**
   * 从注释中提取标签值
   */
  private static extractTagFromComment(
    comment: Comment | undefined,
    tagName: string
  ): string | null {
    const tag = this.findBlockTag(comment, tagName);
    if (!tag) return null;
    const text = this.joinParts(tag.content).trim();
    return text || null;
  }

  /**
   * 从签名中提取标签值
   */
  private static extractTagFromSignatures(
    reflection: DeclarationReflection,
    tagName: string
  ): string | null {
    if (reflection.signatures) {
      for (const signature of reflection.signatures) {
        const value = this.extractTagFromComment(signature.comment, tagName);
        if (value) return value;
      }
    }

    // 检查类型声明中的签名
    if (
      reflection.type?.type === "reflection" &&
      reflection.type.declaration?.signatures
    ) {
      for (const signature of reflection.type.declaration.signatures) {
        const value = this.extractTagFromComment(signature.comment, tagName);
        if (value) return value;
      }
    }

    return null;
  }

  /**
   * 按反射体自身注释 → 函数签名 → 类型声明签名的顺序收集所有注释
   */
  private static collectComments(
    reflection: DeclarationReflection
  ): Comment[] {
    const comments: Comment[] = [];

    if (reflection.comment) {
      comments.push(reflection.comment);
    }
    if (reflection.signatures) {
      for (const signature of reflection.signatures) {
        if (signature.comment) {
          comments.push(signature.comment);
        }
      }
    }
    if (
      reflection.type?.type === "reflection" &&
      reflection.type.declaration?.signatures
    ) {
      for (const signature of reflection.type.declaration.signatures) {
        if (signature.comment) {
          comments.push(signature.comment);
        }
      }
    }

    return comments;
  }

  /**
   * 提取注释的完整描述：summary + @description + @remarks 标签（去重）
   */
  private static getCommentDescription(comment: Comment): string {
    const summary = this.getCommentSummary(comment);
    const descriptionTag = this.extractTagFromComment(comment, "@description") || "";
    const remarksTag = this.extractTagFromComment(comment, "@remarks") || "";
    const parts: string[] = [];

    for (const part of [summary, descriptionTag, remarksTag]) {
      const text = part.trim();
      if (!text) continue;
      const duplicated = parts.some(
        (existing) => existing.includes(text) || text.includes(existing)
      );
      if (!duplicated) {
        parts.push(text);
      }
    }

    return parts.join("\n\n");
  }

  /**
   * 提取注释的 summary 文本
   */
  private static getCommentSummary(comment: Comment): string {
    return this.joinParts(comment.summary).trim();
  }

  /**
   * 查找指定名称的块级标签（兼容带/不带 @ 前缀）
   */
  private static findBlockTag(
    comment: Comment | undefined,
    tagName: string
  ): Comment["blockTags"][number] | undefined {
    if (!comment?.blockTags) return undefined;
    const normalized = tagName.replace(/^@/, "");
    return comment.blockTags.find(
      (tag) => tag.tag === tagName || tag.tag === normalized
    );
  }

  /**
   * 拼接 Typedoc 注释片段为纯文本
   */
  private static joinParts(parts: readonly DisplayPartLike[] | undefined): string {
    if (!Array.isArray(parts)) return "";
    return parts.map((part) => part?.text ?? "").join("");
  }
}
