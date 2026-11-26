using Application.Features.Contents.Responses;
using Domain.Entities;

namespace Application.Features.Contents.Queries.GetContentDetail;

public sealed class GetContentDetailQueryHandler(IDbContext dbContext)
{
    public async Task<ErrorOr<GetContentDetailResponse>> Handle(
        GetContentDetailQuery query,
        CancellationToken cancellationToken)
    {
        var content = await dbContext.Set<Content>()
            .AsNoTracking()
            .Where(content => content.Id == query.Id)
            .Select(content => new GetContentDetailResponse(
                content.Id,
                content.Title,
                content.Text,
                content.ContentInTags
                    .OrderBy(contentInTag => contentInTag.ContentTag.Name)
                    .Select(contentInTag => new ContentTagResponse(
                        contentInTag.ContentTag.Id,
                        contentInTag.ContentTag.Name))
                    .ToList(),
                content.CreatedAt))
            .FirstOrDefaultAsync(cancellationToken);

        if (content is null)
        {
            return Error.NotFound(
                "Content.NotFound",
                "محتوای آموزشی مورد نظر یافت نشد.");
        }

        return content;
    }
}
