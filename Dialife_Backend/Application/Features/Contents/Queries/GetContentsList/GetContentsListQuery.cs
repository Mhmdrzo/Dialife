namespace Application.Features.Contents.Queries.GetContentsList;

public sealed record GetContentsListQuery : IRequest<ErrorOr<List<GetContentsListResponse>>>;
