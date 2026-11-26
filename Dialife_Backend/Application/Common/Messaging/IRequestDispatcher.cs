namespace Application.Common.Messaging;

public interface IRequestDispatcher
{
    Task<TResponse> InvokeAsync<TResponse>(IRequest<TResponse> request, CancellationToken cancellationToken = default);
}
