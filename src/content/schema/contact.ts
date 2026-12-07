import { z } from 'zod';
import { todo } from './common';

export const contactLocale = z.strictObject({
  intro: todo(),
  links: z.strictObject({ email: todo(), linkedin: todo(), github: todo(), phone: todo() }),
});

export type ContactContent = z.infer<typeof contactLocale>;
