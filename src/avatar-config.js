// Appearance choices for a game character, not a declaration of the child's identity.
export const avatarOptions=Object.freeze({style:['boy','girl'],hair:['short','side-part','bob','ponytail','pigtails','braids'],skin:['light','warm','tan','deep'],outfit:['pants','skirt']});
export const skinColors={light:'#edc4a5',warm:'#d8aa85',tan:'#bc8a64',deep:'#956749'};
export function normalizeAvatar(value){
 const input=value&&typeof value==='object'&&!Array.isArray(value)?value:{},style=input.style==='girl'?'girl':'boy';
 return {style,hair:avatarOptions.hair.includes(input.hair)?input.hair:style==='girl'?'pigtails':'short',skin:avatarOptions.skin.includes(input.skin)?input.skin:'warm',outfit:avatarOptions.outfit.includes(input.outfit)?input.outfit:style==='girl'?'skirt':'pants',scarf:input.scarf!==false};
}
export function validateAvatar(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!Object.hasOwn(avatarOptions,k)&&k!=='scarf'))throw new Error('Lựa chọn nhân vật không hợp lệ.');
 for(const [key,values] of Object.entries(avatarOptions))if(value[key]!==undefined&&!values.includes(value[key]))throw new Error('Lựa chọn nhân vật không hợp lệ.');
 if(value.scarf!==undefined&&typeof value.scarf!=='boolean')throw new Error('Lựa chọn khăn quàng không hợp lệ.');
 return normalizeAvatar(value);
}
export const avatarKey=value=>JSON.stringify(normalizeAvatar(value));
