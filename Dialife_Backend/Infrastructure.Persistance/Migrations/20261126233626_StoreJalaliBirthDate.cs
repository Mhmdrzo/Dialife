using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Persistance.Migrations
{
    /// <inheritdoc />
    public partial class StoreJalaliBirthDate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BirthDateJalali",
                table: "Patients",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: true);

            migrationBuilder.Sql(
                """
                UPDATE [dbo].[Patients]
                SET [BirthDateJalali] = FORMAT([BirthDate], 'yyyy/MM/dd', 'fa-IR')
                WHERE [BirthDate] IS NOT NULL;
                """);

            migrationBuilder.DropColumn(
                name: "BirthDate",
                table: "Patients");

            migrationBuilder.RenameColumn(
                name: "BirthDateJalali",
                table: "Patients",
                newName: "BirthDate");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Reverting to a date column cannot reliably convert Jalali strings
            // back to Gregorian dates in SQL Server without a conversion helper.
            migrationBuilder.DropColumn(
                name: "BirthDate",
                table: "Patients");

            migrationBuilder.AddColumn<DateOnly>(
                name: "BirthDate",
                table: "Patients",
                type: "date",
                nullable: true);
        }
    }
}
