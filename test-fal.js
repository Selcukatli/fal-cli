import { fal } from '@fal-ai/client';
import dotenv from 'dotenv';

dotenv.config();

async function testFalAPI() {
  try {
    console.log('Testing FAL API with key...');
    
    // Configure FAL client with API key
    const FAL_KEY = process.env.FAL_KEY;
    if (!FAL_KEY) {
      throw new Error('FAL_KEY not found in environment');
    }
    
    console.log('API Key found, attempting generation...');
    
    const result = await fal.subscribe('fal-ai/flux-pro/v1.1', {
      input: {
        prompt: "a simple red circle on white background",
        num_images: 1,
        image_size: {
          width: 512,
          height: 512
        }
      },
      credentials: FAL_KEY,
      logs: true
    });
    
    console.log('Success! Result:', result);
    
    if (result.images && result.images.length > 0) {
      console.log('Image URL:', result.images[0].url);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.body) {
      console.error('Error details:', error.body);
    }
  }
}

testFalAPI();
