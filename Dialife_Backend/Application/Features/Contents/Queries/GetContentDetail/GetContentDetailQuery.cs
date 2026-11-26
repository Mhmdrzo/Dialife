namespace Application.Features.Contents.Queries.GetContentDetail;

public sealed record GetContentDetailQuery(Guid Id) : IRequest<ErrorOr<GetContentDetailResponse>>;
