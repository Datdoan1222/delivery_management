import { z } from 'zod';

export const updateLocationAreaSchema = z.object({
  areaId: z.coerce.number().int().positive(),
  latitude: z.string().refine(
    (val) => {
      const num = Number.parseFloat(val);
      return !isNaN(num) && num >= -90 && num <= 90;
    },
    {
      message: 'Latitude must be between -90 and 90',
    },
  ),
  longitude: z.string().refine(
    (val) => {
      const num = Number.parseFloat(val);
      return !isNaN(num) && num >= -180 && num <= 180;
    },
    {
      message: 'Longitude must be between -180 and 180',
    },
  ),
});



export type UpdateLocationAreaData = z.infer<typeof updateLocationAreaSchema>;
