using Application.Common.Interfaces;
using ImageMagick;
using Microsoft.Extensions.Options;

namespace Infrastructure.Services;

public class ImageOptimizer : IImageOptimizer
{
    private readonly ImageOptimizerOptions _options;

    public ImageOptimizer(IOptions<ImageOptimizerOptions> options)
    {
        _options = options.Value ?? new ImageOptimizerOptions();
    }

    public ImageOptimizer(ImageOptimizerOptions options)
    {
        _options = options;
    }

    public async Task<ImageOptimizationResult> OptimizeAsync(
        Stream inputStream,
        string contentType,
        ImageCategory category = ImageCategory.Standard,
        CancellationToken ct = default)
    {
        if (inputStream == null || inputStream.Length == 0)
        {
            return new ImageOptimizationResult(inputStream ?? new MemoryStream(), contentType, GetExtensionFromContentType(contentType), 0);
        }

        var bufferedStream = new MemoryStream();
        await inputStream.CopyToAsync(bufferedStream, ct);
        bufferedStream.Position = 0;

        if (inputStream.CanSeek)
        {
            inputStream.Position = 0;
        }

        try
        {
            using var image = new MagickImage();
            await image.ReadAsync(bufferedStream, ct);

            var categoryOpts = category == ImageCategory.Profile ? _options.Profile : _options.Standard;

            // Resize if dimensions exceed max limits while maintaining aspect ratio
            if (image.Width > categoryOpts.MaxWidth || image.Height > categoryOpts.MaxHeight)
            {
                image.Resize(new MagickGeometry((uint)categoryOpts.MaxWidth, (uint)categoryOpts.MaxHeight));
            }

            // Strip metadata to reduce file size and protect privacy
            image.Strip();

            image.Quality = (uint)categoryOpts.Quality;

            var outputStream = new MemoryStream();
            await image.WriteAsync(outputStream, MagickFormat.WebP, ct);
            outputStream.Position = 0;

            return new ImageOptimizationResult(
                outputStream,
                "image/webp",
                ".webp",
                outputStream.Length);
        }
        catch (Exception)
        {
            // The stream is not a recognized image; fall back to the original content.
            bufferedStream.Position = 0;
            return new ImageOptimizationResult(
                bufferedStream,
                contentType,
                GetExtensionFromContentType(contentType),
                bufferedStream.Length);
        }
    }

    private static string GetExtensionFromContentType(string contentType)
    {
        return contentType?.ToLowerInvariant() switch
        {
            "image/jpeg" or "image/jpg" => ".jpg",
            "image/png" => ".png",
            "image/webp" => ".webp",
            _ => ".bin"
        };
    }
}
