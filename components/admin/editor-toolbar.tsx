"use client";

import { type Editor, useEditorState } from "@tiptap/react";
import { Toggle } from "@/components/ui/toggle";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bold,
  Italic,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  Image as ImageIcon,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Loader2,
  ChevronDown,
  Table as TableIcon,
  BetweenHorizontalEnd,
  BetweenVerticalEnd,
  TableCellsMerge,
  TableCellsSplit,
  Trash2,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { uploadImageAction } from "@/app/admin/posts/upload-image-action";

const toggleClass =
  "data-[state=on]:bg-primary data-[state=on]:text-white hover:bg-primary hover:text-white";
const destructiveClass =
  "data-[state=on]:bg-destructive hover:bg-destructive hover:text-white";

const HEADING_LEVELS = [1, 2, 3, 4] as const;
const ALIGNMENTS = ["left", "center", "right"] as const;
const headingClasses: Record<(typeof HEADING_LEVELS)[number], string> = {
  1: "text-2xl font-bold",
  2: "text-xl font-bold",
  3: "text-lg font-semibold",
  4: "text-base font-semibold",
};

function ToolbarToggle({
  pressed = false,
  onPress,
  title,
  disabled,
  destructive,
  children,
}: {
  pressed?: boolean;
  onPress: () => void;
  title: string;
  disabled?: boolean;
  destructive?: boolean;
  children: ReactNode;
}) {
  return (
    <Toggle
      size="sm"
      type="button"
      className={destructive ? destructiveClass : toggleClass}
      pressed={pressed}
      onPressedChange={onPress}
      // keep the editor selection when clicking toolbar buttons
      onMouseDown={(e) => e.preventDefault()}
      disabled={disabled}
      title={title}
      aria-label={title}
    >
      {children}
    </Toggle>
  );
}

export function EditorToolbar({ editor }: { editor: Editor | null }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Re-computed on every selection/content change, re-renders only if a value changed
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) return null;
      return {
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        strike: e.isActive("strike"),
        link: e.isActive("link"),
        bulletList: e.isActive("bulletList"),
        orderedList: e.isActive("orderedList"),
        blockquote: e.isActive("blockquote"),
        headingLevel:
          HEADING_LEVELS.find((level) => e.isActive("heading", { level })) ??
          null,
        // "left" is the default, so it is often not explicitly set
        alignment:
          ALIGNMENTS.find((a) => e.isActive({ textAlign: a })) ?? "left",
        inTable: e.isActive("table"),
        canMerge: e.can().mergeCells(),
        canSplit: e.can().splitCell(),
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
      };
    },
  });

  if (!editor || !state) return null;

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
    <div className="sticky top-0 z-20 flex flex-wrap items-center gap-1 rounded-t-md border-b bg-muted p-2">
      {/* Block type */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 w-[118px] justify-between gap-1 px-2 text-xs"
            onMouseDown={(e) => e.preventDefault()}
          >
            {state.headingLevel ? `Heading ${state.headingLevel}` : "Paragraph"}
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            editor.commands.focus();
          }}
        >
          <DropdownMenuItem
            onSelect={() => editor.chain().focus().setParagraph().run()}
          >
            Paragraph
          </DropdownMenuItem>
          {HEADING_LEVELS.map((level) => (
            <DropdownMenuItem
              key={level}
              className={headingClasses[level]}
              onSelect={() =>
                editor.chain().focus().toggleHeading({ level }).run()
              }
            >
              Heading {level}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Marks */}
      <ToolbarToggle
        title="Bold"
        pressed={state.bold}
        onPress={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Italic"
        pressed={state.italic}
        onPress={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Strikethrough"
        pressed={state.strike}
        onPress={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </ToolbarToggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Alignment */}
      <ToolbarToggle
        title="Align left"
        pressed={state.alignment === "left"}
        onPress={() => editor.chain().focus().setTextAlign("left").run()}
      >
        <AlignLeft className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Align center"
        pressed={state.alignment === "center"}
        onPress={() => editor.chain().focus().setTextAlign("center").run()}
      >
        <AlignCenter className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Align right"
        pressed={state.alignment === "right"}
        onPress={() => editor.chain().focus().setTextAlign("right").run()}
      >
        <AlignRight className="h-4 w-4" />
      </ToolbarToggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Lists & quote */}
      <ToolbarToggle
        title="Bullet list"
        pressed={state.bulletList}
        onPress={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Ordered list"
        pressed={state.orderedList}
        onPress={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Quote"
        pressed={state.blockquote}
        onPress={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote className="h-4 w-4" />
      </ToolbarToggle>

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Link & image */}
      <ToolbarToggle title="Link" pressed={state.link} onPress={setLink}>
        <LinkIcon className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Image"
        onPress={() => fileInputRef.current?.click()}
        disabled={isUploading}
      >
        {isUploading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ImageIcon className="h-4 w-4" />
        )}
      </ToolbarToggle>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageSelect}
      />

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* Table */}
      <ToolbarToggle
        title="Insert table"
        pressed={state.inTable}
        disabled={state.inTable}
        onPress={() =>
          editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
            .run()
        }
      >
        <TableIcon className="h-4 w-4" />
      </ToolbarToggle>

      {state.inTable && (
        <>
          <ToolbarToggle
            title="Add row below"
            onPress={() => editor.chain().focus().addRowAfter().run()}
          >
            <BetweenHorizontalEnd className="h-4 w-4" />
          </ToolbarToggle>
          <ToolbarToggle
            title="Add column after"
            onPress={() => editor.chain().focus().addColumnAfter().run()}
          >
            <BetweenVerticalEnd className="h-4 w-4" />
          </ToolbarToggle>
          <ToolbarToggle
            title="Merge cells"
            disabled={!state.canMerge}
            onPress={() => editor.chain().focus().mergeCells().run()}
          >
            <TableCellsMerge className="h-4 w-4" />
          </ToolbarToggle>
          <ToolbarToggle
            title="Split cell"
            disabled={!state.canSplit}
            onPress={() => editor.chain().focus().splitCell().run()}
          >
            <TableCellsSplit className="h-4 w-4" />
          </ToolbarToggle>
          <ToolbarToggle
            title="Delete row"
            onPress={() => editor.chain().focus().deleteRow().run()}
          >
            <span className="text-xs font-medium">−R</span>
          </ToolbarToggle>
          <ToolbarToggle
            title="Delete column"
            onPress={() => editor.chain().focus().deleteColumn().run()}
          >
            <span className="text-xs font-medium">−C</span>
          </ToolbarToggle>
          <ToolbarToggle
            title="Delete table"
            destructive
            onPress={() => editor.chain().focus().deleteTable().run()}
          >
            <Trash2 className="h-4 w-4" />
          </ToolbarToggle>
        </>
      )}

      <Separator orientation="vertical" className="mx-1 h-6" />

      {/* History */}
      <ToolbarToggle
        title="Undo"
        disabled={!state.canUndo}
        onPress={() => editor.chain().focus().undo().run()}
      >
        <Undo className="h-4 w-4" />
      </ToolbarToggle>
      <ToolbarToggle
        title="Redo"
        disabled={!state.canRedo}
        onPress={() => editor.chain().focus().redo().run()}
      >
        <Redo className="h-4 w-4" />
      </ToolbarToggle>
    </div>
  );
}
