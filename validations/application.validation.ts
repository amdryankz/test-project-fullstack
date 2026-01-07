import { z } from 'zod';

const GenderEnum = z.enum(['LAKI_LAKI', 'PEREMPUAN']);

export const applicationSchema = z.object({
  name: z.string().min(3),
  birthPlace: z.string().min(2),
  birthDate: z.string(),
  gender: GenderEnum,
  postCode: z.number().int().min(2),
  address: z.string().min(6),
  optionIds: z.array(z.number().int()).min(1)
});
