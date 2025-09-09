using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerce.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class ExpandPromotionModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DiscountPercent",
                table: "Promotions");

            migrationBuilder.AddColumn<int>(
                name: "DiscountMode",
                table: "Promotions",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "MaxGlobalUsage",
                table: "Promotions",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "MaxUsagePerUser",
                table: "Promotions",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "MinOrderSubtotal",
                table: "Promotions",
                type: "numeric",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Priority",
                table: "Promotions",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Slug",
                table: "Promotions",
                type: "character varying(160)",
                maxLength: 160,
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "Stackable",
                table: "Promotions",
                type: "boolean",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<int>(
                name: "Type",
                table: "Promotions",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<decimal>(
                name: "Value",
                table: "Promotions",
                type: "numeric(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.CreateIndex(
                name: "IX_Promotion_Slug",
                table: "Promotions",
                column: "Slug");

            migrationBuilder.CreateIndex(
                name: "IX_Promotions_IsActive_StartDate_EndDate",
                table: "Promotions",
                columns: new[] { "IsActive", "StartDate", "EndDate" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Promotion_Slug",
                table: "Promotions");

            migrationBuilder.DropIndex(
                name: "IX_Promotions_IsActive_StartDate_EndDate",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "DiscountMode",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "MaxGlobalUsage",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "MaxUsagePerUser",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "MinOrderSubtotal",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "Priority",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "Slug",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "Stackable",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "Type",
                table: "Promotions");

            migrationBuilder.DropColumn(
                name: "Value",
                table: "Promotions");

            migrationBuilder.AddColumn<decimal>(
                name: "DiscountPercent",
                table: "Promotions",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);
        }
    }
}
