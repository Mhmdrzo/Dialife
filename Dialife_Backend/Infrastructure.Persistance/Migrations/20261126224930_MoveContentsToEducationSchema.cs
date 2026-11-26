using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Persistance.Migrations
{
    /// <inheritdoc />
    public partial class MoveContentsToEducationSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "Education");

            migrationBuilder.RenameTable(
                name: "ContentTags",
                newName: "ContentTags",
                newSchema: "Education");

            migrationBuilder.RenameTable(
                name: "Contents",
                newName: "Contents",
                newSchema: "Education");

            migrationBuilder.RenameTable(
                name: "ContentInTags",
                newName: "ContentInTags",
                newSchema: "Education");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameTable(
                name: "ContentTags",
                schema: "Education",
                newName: "ContentTags");

            migrationBuilder.RenameTable(
                name: "Contents",
                schema: "Education",
                newName: "Contents");

            migrationBuilder.RenameTable(
                name: "ContentInTags",
                schema: "Education",
                newName: "ContentInTags");
        }
    }
}
