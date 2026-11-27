import { Badge } from "@/components/ui";
import type { ContentTag } from "@/types/content";

export function ContentTags({ tags }: { tags: ContentTag[] }) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="mt-md flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge key={tag.id} variant="primary">
          {tag.name}
        </Badge>
      ))}
    </div>
  );
}
