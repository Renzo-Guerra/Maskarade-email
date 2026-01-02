import fs from 'node:fs';

export const maskaradeEmail = (email, specialCharacter) => {
  if(email.length === 0) return '';
  
  const [name, domain] = email.split('@');
  const maskedName = name.length <= 2 ? name[0] + specialCharacter[0] : name[0] + specialCharacter[0].repeat(name.length - 2) + name[name.length - 1];

  return `${maskedName}@${domain}`;
}

export const generateFile = (filename, data) =>{
  if(data.length > 0) {
    try {
      fs.writeFileSync(`${filename}.txt`, data);
      console.log(`Email maskered successfully to ${filename}.`);
    } catch (error) {
      console.error(`Error writing to file ${filename}:${error}`);
    }
  }else{
    console.log('No email provided to mask.');
  }
}