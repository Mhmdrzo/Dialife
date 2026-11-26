export interface ContentTag {
  id: string;
  name: string;
}

export interface ContentListItem {
  id: string;
  title: string;
  summary: string;
  tags: ContentTag[];
  createdAt: string;
}

export interface ContentDetail {
  id: string;
  title: string;
  text: string;
  tags: ContentTag[];
  createdAt: string;
}
