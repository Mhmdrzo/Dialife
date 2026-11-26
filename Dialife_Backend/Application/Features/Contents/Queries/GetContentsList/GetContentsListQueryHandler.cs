using Application.Features.Contents.Responses;
using Domain.Entities;

namespace Application.Features.Contents.Queries.GetContentsList;

public sealed class GetContentsListQueryHandler(IDbContext dbContext)
{
    public async Task<ErrorOr<List<GetContentsListResponse>>> Handle(
        GetContentsListQuery query,
        CancellationToken cancellationToken)
    {
        return await dbContext.Set<Content>()
            .AsNoTracking()
            .OrderByDescending(content => content.CreatedAt)
            .Select(content => new GetContentsListResponse(
                content.Id,
                content.Title,
                content.Text.Length > 160
                    ? content.Text.Substring(0, 160) + "…"
                    : content.Text,
                content.ContentInTags
                    .OrderBy(contentInTag => contentInTag.ContentTag.Name)
                    .Select(contentInTag => new ContentTagResponse(
                        contentInTag.ContentTag.Id,
                        contentInTag.ContentTag.Name))
                    .ToList(),
                content.CreatedAt))
            .ToListAsync(cancellationToken);
    }
}
