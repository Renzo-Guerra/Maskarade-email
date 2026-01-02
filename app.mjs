import { maskaradeEmail } from './utils.mjs';
import { generateFile } from './utils.mjs';

const EMAIL = process.env.EMAIL;
const FILENAME = process.env.FILENAME || 'output';
const SPECIAL_CHARACTER = process.env.SPECIAL_CHARACTER ?? '*';

let maskedEmail = maskaradeEmail(EMAIL, SPECIAL_CHARACTER);

generateFile(FILENAME, maskedEmail);