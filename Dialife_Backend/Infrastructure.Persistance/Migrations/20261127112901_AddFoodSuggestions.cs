using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Infrastructure.Persistance.Migrations
{
    /// <inheritdoc />
    public partial class AddFoodSuggestions : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "Nutrition");

            migrationBuilder.CreateTable(
                name: "FoodSuggestions",
                schema: "Nutrition",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Tag = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FoodSuggestions", x => x.Id);
                });

            migrationBuilder.InsertData(
                schema: "Nutrition",
                table: "FoodSuggestions",
                columns: new[] { "Id", "Tag", "Title" },
                values: new object[,]
                {
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e01"), 1, "سیب‌زمینی، مرغ آب‌پز و سفیده تخم‌مرغ" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e02"), 1, "خیار و سیب شیرین درختی" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e03"), 1, "برنج کته سفید و نان بدون سبوس" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e04"), 1, "انگور، گیلاس و آلبالو" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e05"), 2, "موز و آب‌پرتقال طبیعی" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e06"), 2, "سیب‌زمینی آب‌پز (حتماً آبکش‌شده)" },
                    { new Guid("4f6b0f0c-2f5a-4d3a-9c51-0f4a2b6d8e07"), 2, "گوجه‌فرنگی و رب گوجه" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_FoodSuggestions_Tag",
                schema: "Nutrition",
                table: "FoodSuggestions",
                column: "Tag");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "FoodSuggestions",
                schema: "Nutrition");
        }
    }
}
