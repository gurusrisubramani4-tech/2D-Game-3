export class InputController {
  constructor(onMove){
    const keys={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
    document.addEventListener('keydown',e=>{const key=e.key.length===1?e.key.toLowerCase():e.key;if(keys[key]){e.preventDefault();onMove({x:keys[key][0],y:keys[key][1]});}});
    document.querySelectorAll('[data-dir]').forEach(btn=>btn.addEventListener('click',()=>{const v={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[btn.dataset.dir];onMove({x:v[0],y:v[1]});}));
  }
}
