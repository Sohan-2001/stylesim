'use server';
/**
 * @fileOverview A virtual try-on AI agent.
 *
 * - virtualTryOn - A function that handles the virtual try-on process.
 * - VirtualTryOnInput - The input type for the virtualTryOn function.
 * - VirtualTryOnOutput - The return type for the virtualTryOn function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VirtualTryOnInputSchema = z.object({
  userPhotoDataUri: z
    .string()
    .describe(
      "A front-facing photograph of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  clothingItemDataUri: z
    .string()
    .describe(
      "A photograph of a clothing item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  instruction: z
    .string()
    .describe(
      'Textual instructions for how to overlay the clothing item onto the user photo, adapting to posture and lighting.'
    ),
});
export type VirtualTryOnInput = z.infer<typeof VirtualTryOnInputSchema>;

const VirtualTryOnOutputSchema = z.object({
  resultImageDataUri: z
    .string()
    .describe(
      "The resulting image with the clothing item overlaid, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VirtualTryOnOutput = z.infer<typeof VirtualTryOnOutputSchema>;

export async function virtualTryOn(
  input: VirtualTryOnInput
): Promise<VirtualTryOnOutput> {
  return virtualTryOnFlow(input);
}

const virtualTryOnFlow = ai.defineFlow(
  {
    name: 'virtualTryOnFlow',
    inputSchema: VirtualTryOnInputSchema,
    outputSchema: VirtualTryOnOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image', // Using the appropriate image-to-image model
      prompt: [
        { media: { url: input.userPhotoDataUri } },
        { media: { url: input.clothingItemDataUri } },
        { text: input.instruction },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // Request both text and image, as per image-to-image example
      },
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image or media URL is missing.');
    }

    return {
      resultImageDataUri: media.url,
    };
  }
);
