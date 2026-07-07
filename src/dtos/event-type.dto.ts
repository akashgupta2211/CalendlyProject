import { z } from "zod";

export const createEventTypeSchema = z.object({
  hostId: z.number().int().positive("Host ID must be a positive integer"),
  title: z
    .string()
    .min(1, "Title is required")
    .max(255, "Title must be less than 255 characters"),
  description: z
    .string()
    .max(1000, "Description must be less than 1000 characters")
    .optional(),
  durationMinutes: z
    .number()
    .int()
    .positive("Duration must be a positive integer"),
  isActive: z.boolean().optional(),
  locationType: z
    .string()
    .min(1, "Location type is required")
    .max(100, "Location type must be less than 100 characters")
    .optional(),
  locationValue: z
    .string()
    .max(255, "Location value must be less than 255 characters")
    .optional(),
  bufferBeforeMinutes: z
    .number()
    .int()
    .min(0, "Buffer before minutes must be zero or greater")
    .optional(),
  bufferAfterMinutes: z
    .number()
    .int()
    .min(0, "Buffer after minutes must be zero or greater")
    .optional(),
});

export const updateEventTypeSchema = createEventTypeSchema
  .omit({ hostId: true })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type CreateEventTypeDto = z.infer<typeof createEventTypeSchema>;
export type UpdateEventTypeDto = z.infer<typeof updateEventTypeSchema>;
