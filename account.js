
const online = location.protocol !== "file:", account = null, pending = false;
function identity(){ return tr("Հյուր|Guest|Гость"); }
function accountButton(){
  return "<p>"+tr("Առաջընթացը պահվում է այս բրաուզերում։|Progress is saved in this browser.|Прогресс сохраняется в этом браузере.")+"</p>";
}
async function applyAction(action,value,params={}){
  const result=runAction(state,{action,value,...params,version:0});
  state=result.state;
  save();
  return result;
}
async function boot(){
  state.narration ??= true;
  page=0;
  currentUnit();
  closeModal();
}
function notifyError(){
  stopReading();
  show("CodeCraft",btn("refresh",tr("Թարմացնել|Refresh|Обновить"),"wide primary"));
}

