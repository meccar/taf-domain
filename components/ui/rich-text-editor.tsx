"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { EditorToolbar } from "../admin/editor-toolbar";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import ListItem from "@tiptap/extension-list-item";

export function RichTextEditor({
  content,
  onChange,
  className,
}: {
  content: string;
  onChange: (html: string) => void;
  className?: string;
}) {
  const t = useTranslations("AdminPosts");
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        listItem: false,
        heading: { levels: [1, 2, 3, 4] },
      }),
      ListItem.extend({
        content: "block+",
      }),
      Image.configure({
        HTMLAttributes: { class: "rounded-md max-w-full h-auto" },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-primary underline underline-offset-4" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph", "listItem"] }),
      Placeholder.configure({
        placeholder: t("richTextPlaceholder"),
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: { class: "tiptap-table" },
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      scrollThreshold: { top: 80, bottom: 40, left: 0, right: 0 },
      scrollMargin: { top: 80, bottom: 40, left: 0, right: 0 },
      attributes: {
        class: cn(
          "prose prose-sm sm:prose-base dark:prose-invert max-w-none focus:outline-none min-h-[300px] px-4 py-3",
        ),
      },
    },
  });

  return (
    <div className={cn("rounded-md border bg-background", className)}>
      <EditorToolbar editor={editor} />
      <EditorContent
        editor={editor}
        className="prose prose-sm max-w-none focus:outline-none"
      />
    </div>
  );
}
