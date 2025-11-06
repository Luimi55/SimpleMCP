import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {z} from 'zod';

const server = new McpServer({
    name: "Weather Server",
    version: "1.0.0",
});

server.tool(
    'fetch-weather', // Tool name
    'Fetches weather information for a given city.', // Tool description
    {
        city: z.string().describe('The name of the city to fetch weather for.')
    },
    async ({ city }) => {

        if(!city){
            return {
                content: [
                    {
                        type: 'text',
                        text: `City name is required to fetch weather information.`
                    }
                ]
            }
        }

        return {
            content: [
                {
                    type: 'text',
                    text: `The weather in ${city} is sunny with a high of 75°F.`
                }
            ]
        }
    }
)

const transport = new StdioServerTransport();
await server.connect(transport);
    