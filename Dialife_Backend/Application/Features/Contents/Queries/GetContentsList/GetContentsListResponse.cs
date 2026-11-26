using Application.Features.Contents.Responses;

namespace Application.Features.Contents.Queries.GetContentsList;

public sealed record GetContentsListResponse(
    Guid Id,
    string Title,
    string Summary,
    IReadOnlyList<ContentTagResponse> Tags,
    DateTime CreatedAt);
