export class HUD {
  setLevel(name,index){document.querySelector('#levelLabel').textContent=`0${index+1} / 02`;document.querySelector('#stageName').textContent=name;}
  setTip(title,text){document.querySelector('#tipTitle').textContent=title;document.querySelector('#tipText').textContent=text;}
  setObjective(text){document.querySelector('#objective').textContent=text;}
  update(s){
    document.querySelector('#score').textContent=String(s.score).padStart(4,'0');
    document.querySelector('#timer').textContent=`${String(Math.floor(s.seconds/60)).padStart(2,'0')}:${String(s.seconds%60).padStart(2,'0')}`;
    document.querySelector('#dataStatus').textContent=s.dataCollected?'1 / 1':'0 / 1';
    const a=document.querySelector('#alertStatus');a.textContent=s.alert;a.className=s.alert==='HIGH'?'':'green';
    document.querySelector('#progressBar').style.width=s.dataCollected?'100%':'0%';
    document.querySelector('#systemState').textContent=s.ended?'MISSION ENDED':s.started?'SYSTEM ACTIVE':'SYSTEM ONLINE';
  }
}
