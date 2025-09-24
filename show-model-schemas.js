#!/usr/bin/env node

/**
 * Display detailed schema information for all FAL models
 */

import { getAllModels } from './models-new.js';
import chalk from 'chalk';

async function showModelSchemas() {
  const models = await getAllModels();

  console.log(chalk.cyan.bold('\n📋 FAL Model Schemas & Parameters\n'));
  console.log('=' .repeat(80));

  for (const model of models) {
    console.log(chalk.yellow.bold(`\n📦 ${model.name}`));
    console.log(chalk.gray(`ID: ${model.id}`));
    console.log(chalk.gray(`Category: ${model.category} | Cost: $${model.costPerImage}/image | Max: ${model.maxImages} images`));
    console.log(chalk.white(`Description: ${model.description}`));

    console.log(chalk.green('\n📝 Parameters:'));

    // Default parameters
    console.log(chalk.cyan('  Default Values:'));
    if (model.defaultParams) {
      Object.entries(model.defaultParams).forEach(([key, value]) => {
        console.log(`    • ${key}: ${JSON.stringify(value)}`);
      });
    }

    // Supported aspect ratios
    if (model.supportedAspectRatios) {
      console.log(chalk.cyan('\n  Supported Aspect Ratios:'));
      console.log(`    ${model.supportedAspectRatios.join(', ')}`);
    }

    // Supported formats
    if (model.supportedFormats) {
      console.log(chalk.cyan('\n  Supported Output Formats:'));
      console.log(`    ${model.supportedFormats.join(', ')}`);
    }

    // Additional schema details
    console.log(chalk.cyan('\n  API Schema:'));
    console.log('    Required parameters:');
    console.log('      • prompt (string): The text description of the image to generate');
    console.log('    Optional parameters:');
    console.log('      • num_images (integer): Number of images to generate (1-' + model.maxImages + ')');
    console.log('      • aspect_ratio (string): Image aspect ratio');

    if (model.defaultParams?.guidance_scale !== undefined) {
      console.log('      • guidance_scale (float): Controls adherence to prompt (default: ' + model.defaultParams.guidance_scale + ')');
    }

    if (model.defaultParams?.num_inference_steps !== undefined) {
      console.log('      • num_inference_steps (integer): Quality/speed tradeoff (default: ' + model.defaultParams.num_inference_steps + ')');
    }

    console.log('\n' + '-'.repeat(80));
  }

  console.log(chalk.blue.bold('\n📚 Additional Information:'));
  console.log('• All models accept a "prompt" parameter (required)');
  console.log('• Use --json flag with "fal-cli models" to get raw JSON data');
  console.log('• Model-specific optimizations are applied when using prompt optimization');
  console.log('• Each model has unique strengths - check descriptions for best use cases');
}

showModelSchemas().catch(console.error);