"use client";

import { type Editor } from "@tiptap/react";
import { Toggle } from "@/components/ui/toggle";
import { Separator } from "@/components/ui/separator";
import {
  Bold,
  Italic,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  Image as ImageIcon,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Loader2,
  Table as TableIcon,
  BetweenHorizontalEnd,
  BetweenVerticalEnd,
  TableCellsMerge,
  TableCellsSplit,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";
import { uploadImageAction } from "@/app/admin/posts/upload-image-action";
import { cn } from "@/lib/utils";

const toggleClass =
  "data-[state=on]:bg-primary data-[state=on]:text-white hover:bg-primary hover:text-white";

export function EditorToolbar({ editor }: { editor: Editor | null }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!editor) return null;

  function setLink() {
    const previousUrl = editor?.getAttributes("link").href;
    const url = window.prompt("Nhập URL:", previousUrl ?? "");
    if (url === null) return;
    if (url === "") {
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  }

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const result = await uploadImageAction(formData);
    setIsUploading(false);

    if (result.error) {
      alert(result.error);
      return;
    }
    if (result.data) {
      editor.chain().focus().setImage({ src: result.data }).run();
    }
    e.target.value = "";
  }

  return (
    <div className="flex flex-wrap items-center gap-1 border-b bg-muted/30 p-2">
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("bold")}
        onPressedChange={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("italic")}
        onPressedChange={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("strike")}
        onPressedChange={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("heading", { level: 1 })}
        onPressedChange={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
      >
        <Heading1 className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("heading", { level: 2 })}
        onPressedChange={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        <Heading2 className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive({ textAlign: "left" })}
        onPressedChange={() =>
          editor.chain().focus().setTextAlign("left").run()
        }
      >
        <AlignLeft className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive({ textAlign: "center" })}
        onPressedChange={() =>
          editor.chain().focus().setTextAlign("center").run()
        }
      >
        <AlignCenter className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive({ textAlign: "right" })}
        onPressedChange={() =>
          editor.chain().focus().setTextAlign("right").run()
        }
      >
        <AlignRight className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("bulletList")}
        onPressedChange={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("orderedList")}
        onPressedChange={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("blockquote")}
        onPressedChange={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("link")}
        onPressedChange={setLink}
      >
        <LinkIcon className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={false}
        onPressedChange={() => fileInputRef.current?.click()}
        disabled={isUploading}
      >
        {isUploading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ImageIcon className="h-4 w-4" />
        )}
      </Toggle>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageSelect}
      />

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={cn(toggleClass, "hover:bg-primary hover:text-white")}
        pressed={false}
        onPressedChange={() => editor.chain().focus().undo().run()}
      >
        <Undo className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        className={cn(toggleClass, "hover:bg-primary hover:text-white")}
        pressed={false}
        onPressedChange={() => editor.chain().focus().redo().run()}
      >
        <Redo className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      <Toggle
        size="sm"
        className={toggleClass}
        pressed={editor.isActive("table")}
        onPressedChange={() =>
          editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
            .run()
        }
        disabled={editor.isActive("table")}
        title="Insert table"
      >
        <TableIcon className="h-4 w-4" />
      </Toggle>

      {editor.isActive("table") && (
        <>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Add row below"
            onPressedChange={() => editor.chain().focus().addRowAfter().run()}
          >
            <BetweenHorizontalEnd className="h-4 w-4" />
          </Toggle>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Add column after"
            onPressedChange={() =>
              editor.chain().focus().addColumnAfter().run()
            }
          >
            <BetweenVerticalEnd className="h-4 w-4" />
          </Toggle>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Merge cells"
            disabled={!editor.can().mergeCells()}
            onPressedChange={() => editor.chain().focus().mergeCells().run()}
          >
            <TableCellsMerge className="h-4 w-4" />
          </Toggle>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Split cell"
            disabled={!editor.can().splitCell()}
            onPressedChange={() => editor.chain().focus().splitCell().run()}
          >
            <TableCellsSplit className="h-4 w-4" />
          </Toggle>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Delete row"
            onPressedChange={() => editor.chain().focus().deleteRow().run()}
          >
            <span className="text-xs font-medium">−R</span>
          </Toggle>
          <Toggle
            size="sm"
            className={toggleClass}
            pressed={false}
            title="Delete column"
            onPressedChange={() => editor.chain().focus().deleteColumn().run()}
          >
            <span className="text-xs font-medium">−C</span>
          </Toggle>
          <Toggle
            size="sm"
            className="data-[state=on]:bg-destructive hover:bg-destructive hover:text-white"
            pressed={false}
            title="Delete table"
            onPressedChange={() => editor.chain().focus().deleteTable().run()}
          >
            <Trash2 className="h-4 w-4" />
          </Toggle>
        </>
      )}
    </div>
  );
}
