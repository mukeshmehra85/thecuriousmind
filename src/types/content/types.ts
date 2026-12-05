
export type ContentType =
    | "quote"
    | "fact"
    | "thought";

export type ContentStatus =
    | "pending"
    | "approved"
    | "published"
    | "rejected";

export interface GeneratedContent {
    id: string;
    type: ContentType;
    title: string;
    content: string;
    attribution: string | null;
    category: string;
    caption: string;
    hashtags: string[];
    source: string | null;
    status: ContentStatus;
}

export interface ContentGenerationOptions {
    type?: ContentType | "random";
    category?: string;
    count?: number;
    tone?: string;
    language?: string;
}

export interface ContentBatch {
    items: GeneratedContent[];
}
