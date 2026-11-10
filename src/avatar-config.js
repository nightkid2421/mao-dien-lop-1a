// Appearance choices for a game character, not a declaration of the child's identity.
export const avatarOptions=Object.freeze({
  style:['boy','girl'],
  hair:['short','side-part','bob','ponytail','pigtails','braids'],
  skin:['light','warm','tan','deep'],
  outfit:['pants','skirt'],
  grade:[1,2,3,4,5]
});
export const skinColors={light:'#fde2d0',warm:'#f4cca9',tan:'#d49e77',deep:'#9c6d4e'};
export function normalizeAvatar(value){
 const input=value&&typeof value==='object'&&!Array.isArray(value)?value:{},style=input.style==='girl'?'girl':'boy';
 const grade=input.grade!==undefined&&avatarOptions.grade.includes(Number(input.grade))?Number(input.grade):undefined;
 const defaultGirlHair=(grade&&grade>=2)?'ponytail':'pigtails';
 const out={
   style,
   hair:avatarOptions.hair.includes(input.hair)?input.hair:style==='girl'?defaultGirlHair:'short',
   skin:avatarOptions.skin.includes(input.skin)?input.skin:'warm',
   outfit:avatarOptions.outfit.includes(input.outfit)?input.outfit:style==='girl'?'skirt':'pants',
   scarf:input.scarf!==false
 };
 if(grade!==undefined){
   out.grade=grade;
 }
 return out;
}
export function validateAvatar(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!Object.hasOwn(avatarOptions,k)&&k!=='scarf'))throw new Error('Lựa chọn nhân vật không hợp lệ.');
 for(const [key,values] of Object.entries(avatarOptions))if(value[key]!==undefined&&!values.includes(value[key]))throw new Error('Lựa chọn nhân vật không hợp lệ.');
 if(value.scarf!==undefined&&typeof value.scarf!=='boolean')throw new Error('Lựa chọn khăn quàng không hợp lệ.');
 return normalizeAvatar(value);
}
export const avatarKey=value=>JSON.stringify(normalizeAvatar(value));
