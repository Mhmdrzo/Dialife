namespace Application.Features.Contents.Queries.GetContentDetail;

public sealed class GetContentDetailQueryValidator : AbstractValidator<GetContentDetailQuery>
{
    public GetContentDetailQueryValidator()
    {
        RuleFor(query => query.Id)
            .NotEmpty()
            .WithMessage("شناسه محتوای آموزشی الزامی است.");
    }
}
