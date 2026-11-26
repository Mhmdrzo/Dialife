using System.ComponentModel;
using ModelContextProtocol.Server;

namespace Api.McpTools;

[McpServerToolType]
public class DialifeTools
{
    [McpServerTool(Name = "ping"), Description("Health check for the Dialife MCP server.")]
    public string Ping()
    {
        return $"Dialife API is running at {DateTime.Now:O}";
    }
}
