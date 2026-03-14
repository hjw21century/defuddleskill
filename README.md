# Defuddle Skill

Extract main content from web pages as clean Markdown or HTML. Remove clutter like ads, sidebars, headers, footers, and get only the primary content.

## Description

Defuddle is a web content extraction tool that:
- Extracts main content from any web page
- Removes unnecessary elements (ads, comments, sidebars, etc.)
- Returns clean HTML or Markdown
- Extracts metadata (title, author, published date, etc.)
- Handles math equations, code blocks, footnotes

## Installation

```bash
npm install -g defuddle
```

## Usage

### Extract content from URL

```bash
# Get markdown content
defuddle parse https://example.com/article --markdown

# Get HTML content
defuddle parse https://example.com/article

# Get JSON with metadata
defuddle parse https://example.com/article --json
```

### Extract specific property

```bash
# Get only title
defuddle parse https://example.com/article --property title

# Get only author
defuddle parse https://example.com/article --property author
```

### Save to file

```bash
defuddle parse https://example.com/article --markdown --output article.md
```

## Examples

### Extract article content

```bash
defuddle parse https://www.nytimes.com/article --markdown
```

Output:
```markdown
# Article Title

By Author Name | Published: 2024-01-15

Main article content here...
```

### Extract with metadata

```bash
defuddle parse https://example.com/article --json
```

Output:
```json
{
  "title": "Article Title",
  "author": "Author Name",
  "published": "2024-01-15",
  "content": "Main content...",
  "wordCount": 1500,
  "domain": "example.com"
}
```

## Options

| Option | Alias | Description |
|--------|-------|-------------|
| `--markdown` | `-m` | Convert content to markdown |
| `--json` | `-j` | Output as JSON with metadata |
| `--property <name>` | `-p` | Extract specific property |
| `--output <file>` | `-o` | Write to file |
| `--debug` | | Enable debug mode |

## Use Cases

- **Article archiving** - Save articles for offline reading
- **Content migration** - Extract content for CMS import
- **Research** - Collect article data for analysis
- **Note-taking** - Clip web content to Obsidian/Notion
- **AI training** - Extract clean text for model training

## Comparison with Readability

Defuddle vs Mozilla Readability:
- More forgiving, removes fewer uncertain elements
- Consistent output for footnotes, math, code blocks
- Uses mobile styles to detect unnecessary elements
- Extracts more metadata (schema.org data)

## Links

- GitHub: https://github.com/kepano/defuddle
- Obsidian Web Clipper: https://github.com/obsidianmd/obsidian-clipper