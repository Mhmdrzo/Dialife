using ErrorOr;
using FluentValidation;
using Wolverine;

namespace Application.Common.Messaging;

public class RequestDispatcher(IMessageBus bus, IServiceProvider serviceProvider) : IRequestDispatcher
{
    public async Task<TResponse> InvokeAsync<TResponse>(IRequest<TResponse> request, CancellationToken cancellationToken = default)
    {
        var validatorType = typeof(IValidator<>).MakeGenericType(request.GetType());

        if (serviceProvider.GetService(validatorType) is IValidator validator)
        {
            var context = new ValidationContext<object>(request);
            var validationResult = await validator.ValidateAsync(context, cancellationToken);

            if (!validationResult.IsValid)
            {
                var errors = validationResult.Errors
                    .ConvertAll(error => Error.Validation(
                        code: error.PropertyName,
                        description: error.ErrorMessage));

                if (typeof(IErrorOr).IsAssignableFrom(typeof(TResponse)))
                {
                    return (dynamic)errors;
                }

                throw new ValidationException(validationResult.Errors);
            }
        }

        return await bus.InvokeAsync<TResponse>(request, cancellationToken);
    }
}
