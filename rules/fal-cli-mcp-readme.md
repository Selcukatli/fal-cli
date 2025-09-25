# FAL CLI & MCP Server README

**Tag this file when you need AI image generation: `@fal-cli-mcp-readme.md`**

## Overview
FAL AI provides powerful image generation models accessible through two interfaces:
1. **FAL CLI**: Command-line tool for direct terminal usage
2. **FAL MCP Server**: Model Context Protocol integration for AI assistants

Both interfaces share the same core functionality and models.

## ⚠️ CRITICAL SECURITY RULES

### API Key Protection
- **NEVER** include FAL API keys directly in code, configs, or outputs
- **NEVER** echo, print, log, or display the FAL_KEY
- **NEVER** commit API keys to version control
- **ALWAYS** use environment variables or secure config files
- **ALWAYS** refer to keys as "your_fal_api_key" in examples

## Available Models & Pricing

| Model ID | Name | Cost/Image | Best For |
|----------|------|------------|----------|
| `flux-kontext-pro` | FLUX Pro Kontext | $0.04 | Testing, context understanding (cheapest) |
| `flux-kontext-max` | FLUX Pro Kontext Max | $0.08 | Advanced context, complex scenes |
| `flux-pro-ultra` | FLUX Pro Ultra v1.1 | $0.06 | Ultra-high quality, 2K-4MP |
| `flux-pro-kontext-edit` | FLUX Pro Kontext Edit | $0.05 | Image-to-image transformation |
| `imagen4-ultra` | Imagen 4 Ultra | $0.06 | Photorealistic images |
| `qwen-image` | Qwen Image | $0.05 | Text rendering in images |
| `qwen-image-edit-plus` | Qwen Image Edit Plus | $0.04 | Advanced image editing |
| `gemini-25-flash-image` | Gemini 2.5 Flash | $0.03 | Fast generation |
| `gemini-25-flash-edit` | Gemini 2.5 Flash Edit | $0.03 | Fast image editing |
| `nano-banana` | Nano Banana | $0.04 | Google's versatile model |
| `nano-banana-edit` | Nano Banana Edit | $0.04 | Google's edit model |
| `ideogram-character-edit` | Ideogram Character Edit | $0.05 | Character consistency |

---

## INTERFACE 1: FAL CLI (Command Line)

### Installation Check
```bash
# Check if globally installed
which fal-cli

# Check configuration (without showing key)
fal-cli config --show
```

### Basic Commands

#### Generate Images
```bash
# Basic generation
fal-cli generate -p "your prompt" -m "model-id" -o ./output

# With prompt optimization
fal-cli generate -p "your prompt" -m "model-id"

# Skip optimization (faster, cheaper)
fal-cli generate -p "your prompt" -m "model-id" --no-optimize
```

#### List Models
```bash
# Show all models with pricing
fal-cli models

# Get JSON output for parsing
fal-cli models --json

# Filter by category
fal-cli models -c "Ultra Quality"
```

#### Optimize Prompts
```bash
# Basic optimization
fal-cli optimize "your basic prompt"

# For specific model
fal-cli optimize "your prompt" -m "flux-pro-ultra"
```

### Integration Examples

#### Bash Script
```bash
#!/bin/bash
# Generate multiple project assets
PROMPTS=("hero background" "feature icons" "testimonials")

for prompt in "${PROMPTS[@]}"; do
  fal-cli generate -p "$prompt" -m "flux-kontext-pro" -o ./generated
done
```

#### Node.js Integration
```javascript
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function generateImage(prompt, model = 'flux-kontext-pro', outputDir = './images') {
  const command = `fal-cli generate -p "${prompt}" -m "${model}" -o ${outputDir} --no-optimize`;
  const { stdout } = await execAsync(command);
  return stdout;
}
```

---

## INTERFACE 2: MCP SERVER (AI Assistant Integration)

### Starting the Server
```bash
# Default port (3001)
npm run mcp-server

# Custom port
PORT=3002 npm run mcp-server

# Direct execution
FAL_KEY="your_key" node /path/to/fal-cli/mcp-server.js
```

### Configuration for Different Clients

#### Claude Desktop
`~/Library/Application Support/Claude/claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "fal-cli": {
      "command": "node",
      "args": ["/path/to/fal-cli/mcp-server.js"],
      "env": {
        "FAL_KEY": "your_fal_api_key"
      }
    }
  }
}
```

#### Claude Code CLI
```bash
# Add at user level (recommended)
claude mcp add fal -s user -e FAL_KEY="your_key" -- node /path/to/fal-cli/mcp-server.js

# Add at project level
claude mcp add fal -s project -e FAL_KEY="your_key" -- node /path/to/fal-cli/mcp-server.js

# Add for current session only
claude mcp add fal -s local -e FAL_KEY="your_key" -- node /path/to/fal-cli/mcp-server.js
```

### Available MCP Tools

#### 1. `mcp__fal__generate_image`
Generate images with any FAL model.

**Example:**
```javascript
mcp__fal__generate_image({
  prompt: "A modern dashboard UI",
  model: "fal-ai/flux-pro/kontext/text-to-image",
  save_to_disk: true,
  output_directory: "./generated",
  parameters: {
    aspect_ratio: "16:9",
    num_images: 1,
    guidance_scale: 3.5
  }
})
```

#### 2. `mcp__fal__list_models`
Get available models with pricing.
- Parameters: `quality`, `max_cost`, `provider`
- Note: `type` parameter currently not working

#### 3. `mcp__fal__optimize_prompt`
Enhance prompts using AI.
- Parameters: `prompt`, `model`, `style`

#### 4. `mcp__fal__batch_generate`
Generate multiple images.
- Parameters: `tasks`, `output_directory`, `batch_size`

#### 5. `mcp__fal__calculate_cost`
Estimate generation costs.
- Parameters: `tasks`, `include_optimization`

#### 6. `mcp__fal__get_model_info`
Get model details.
- Parameters: `model_id`

#### 7. `mcp__fal__get_model_recommendations`
Get model suggestions.
- Parameters: `quality`, `speed`, `budget`, `type`

---

## Common Issues & Solutions

### "Unauthorized" Error
```bash
# Check API key configuration
fal-cli config --show

# Verify environment variable
echo $FAL_KEY | head -c 10  # Show first 10 chars only

# Test with direct command
FAL_KEY="your_key" fal-cli models
```

### "Command not found"
```bash
# Check installation
which fal-cli
npm list -g fal-cli

# Reinstall if needed
npm install -g fal-cli
```

### MCP Tools Not Available
1. Restart Claude Code/Desktop completely
2. Verify MCP server is running
3. Check configuration path is correct
4. Ensure FAL_KEY is set

### Model Not Found
- Use exact model IDs from the table above
- Run `fal-cli models` to see current list
- Check for typos in model names

---

## Best Practices

### Development
1. Use `flux-kontext-pro` for testing ($0.04 - cheapest)
2. Always specify output directories with `-o`
3. Use `--no-optimize` flag during development
4. Test with single images before batch generation

### Production
1. Use `flux-pro-ultra` or `imagen4-ultra` for quality
2. Always optimize prompts for better results
3. Calculate costs before bulk operations
4. Set up proper error handling in scripts

### Cost Control
- Default $5 spending limit per session
- Check costs: `fal-cli models` or `mcp__fal__calculate_cost`
- Start with cheaper models for prototyping
- Batch similar requests for efficiency

---

## Output Structure
```
output_directory/
└── gen_{timestamp}_{id}/
    └── {model}_{prompt#}_{iteration}_{image#}_{timestamp}_{random}.png
```

---

## Quick Reference

### CLI Commands
```bash
# Test generation (cheap)
fal-cli generate -p "test" -m "flux-kontext-pro" --no-optimize -o ./test

# Production generation
fal-cli generate -p "professional photo" -m "imagen4-ultra" -o ./final

# List all models
fal-cli models

# Optimize prompt
fal-cli optimize "basic prompt"
```

### MCP Testing
```bash
# Start server
npm run mcp-server

# Debug mode
FAL_KEY="your_key" node mcp-server.js 2>&1 | tee mcp.log

# Check if running
ps aux | grep mcp-server
```

---

## DO's and DON'Ts

### ✅ DO's
- DO protect API keys at all times
- DO check costs before generation
- DO use absolute paths in configs
- DO test with cheap models first
- DO specify output directories
- DO handle errors gracefully

### ❌ DON'Ts
- DON'T expose API keys in any output
- DON'T hardcode keys in scripts
- DON'T use expensive models for testing
- DON'T exceed spending limits
- DON'T use relative paths in MCP configs
- DON'T commit generated test images

---

## Notes for AI Agents

When assisting with FAL:
1. **Security First**: Never expose API keys
2. **Cost Awareness**: Always mention pricing implications
3. **Clear Examples**: Provide complete, working commands
4. **Error Handling**: Include troubleshooting steps
5. **Interface Choice**:
   - Use CLI for scripts and automation
   - Use MCP for AI assistant integration
6. **Model Selection**: Recommend appropriate models for use case

Remember: FAL provides powerful AI image generation. Help users choose the right interface (CLI vs MCP), model (quality vs cost), and approach (single vs batch) for their specific needs.