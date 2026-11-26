using Application.Features.Contents.Responses;

namespace Application.Features.Contents.Queries.GetContentDetail;

public sealed record GetContentDetailResponse(
    Guid Id,
    string Title,
    string Text,
    IReadOnlyList<ContentTagResponse> Tags,
    DateTime CreatedAt);
