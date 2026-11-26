namespace Infrastructure.Services;

public class ImageCategoryOptions
{
    public int MaxWidth { get; set; } = 1920;
    public int MaxHeight { get; set; } = 1920;
    public int Quality { get; set; } = 80;
}

public class ImageOptimizerOptions
{
    public ImageCategoryOptions Profile { get; set; } = new()
    {
        MaxWidth = 400,
        MaxHeight = 400,
        Quality = 70
    };

    public ImageCategoryOptions Standard { get; set; } = new()
    {
        MaxWidth = 1920,
        MaxHeight = 1920,
        Quality = 80
    };
}
