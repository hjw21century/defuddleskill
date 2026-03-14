# Defuddle MCP Server

MCP server wrapper for defuddle content extraction tool.

## Tools

### extract_content

Extract main content from a web page.

**Parameters:**
- `url` (string, required): URL of the web page to extract
- `format` (string, optional): Output format - "markdown", "html", or "json". Default: "markdown"
- `property` (string, optional): Extract specific property only (e.g., "title", "author")

**Returns:**
- `content`: Extracted content
- `title`: Page title
- `author`: Author name
- `published`: Publication date
- `wordCount`: Word count
- `domain`: Domain name

## Usage

```json
{
  "mcpServers": {
    "defuddle": {
      "command": "node",
      "args": ["/path/to/defuddle-mcp.js"]
    }
  }
}
```

## Example

```javascript
// Extract article as markdown
const result = await extract_content({
  url: "https://example.com/article",
  format: "markdown"
});

// Extract specific property
const title = await extract_content({
  url: "https://example.com/article",
  property: "title"
});
```