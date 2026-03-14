#!/usr/bin/env node
/**
 * Defuddle MCP Server
 * MCP wrapper for defuddle content extraction
 */

const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const { CallToolRequestSchema, ListToolsRequestSchema } = require('@modelcontextprotocol/sdk/types.js');
const { execSync } = require('child_process');
const path = require('path');

// Tool definitions
const TOOLS = [
  {
    name: 'extract_content',
    description: 'Extract main content from a web page as clean markdown or HTML',
    inputSchema: {
      type: 'object',
      properties: {
        url: {
          type: 'string',
          description: 'URL of the web page to extract'
        },
        format: {
          type: 'string',
          enum: ['markdown', 'html', 'json'],
          description: 'Output format (default: markdown)'
        },
        property: {
          type: 'string',
          description: 'Extract specific property only (e.g., title, author, description)'
        }
      },
      required: ['url']
    }
  },
  {
    name: 'extract_metadata',
    description: 'Extract metadata from a web page (title, author, published date, etc.)',
    inputSchema: {
      type: 'object',
      properties: {
        url: {
          type: 'string',
          description: 'URL of the web page'
        }
      },
      required: ['url']
    }
  }
];

// Tool handlers
async function handleExtractContent(args) {
  const { url, format = 'markdown', property } = args;
  
  try {
    let cmd = `defuddle parse "${url}"`;
    
    if (format === 'markdown' || format === 'md') {
      cmd += ' --markdown';
    } else if (format === 'json') {
      cmd += ' --json';
    }
    
    if (property) {
      cmd += ` --property ${property}`;
    }
    
    const output = execSync(cmd, { encoding: 'utf-8', timeout: 30000 });
    
    if (format === 'json' && !property) {
      return JSON.parse(output);
    }
    
    return { content: output };
  } catch (error) {
    throw new Error(`Failed to extract content: ${error.message}`);
  }
}

async function handleExtractMetadata(args) {
  const { url } = args;
  
  try {
    const cmd = `defuddle parse "${url}" --json`;
    const output = execSync(cmd, { encoding: 'utf-8', timeout: 30000 });
    const data = JSON.parse(output);
    
    // Return only metadata fields
    return {
      title: data.title,
      author: data.author,
      description: data.description,
      published: data.published,
      domain: data.domain,
      site: data.site,
      language: data.language,
      wordCount: data.wordCount,
      image: data.image,
      favicon: data.favicon
    };
  } catch (error) {
    throw new Error(`Failed to extract metadata: ${error.message}`);
  }
}

// Main server
const server = new Server(
  {
    name: 'defuddle-mcp-server',
    version: '1.0.0'
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  try {
    let result;
    
    switch (name) {
      case 'extract_content':
        result = await handleExtractContent(args);
        break;
      case 'extract_metadata':
        result = await handleExtractMetadata(args);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
    
    return {
      content: [
        {
          type: 'text',
          text: typeof result === 'string' ? result : JSON.stringify(result, null, 2)
        }
      ]
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.message}`
        }
      ],
      isError: true
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Defuddle MCP Server running on stdio');
}

main().catch(console.error);