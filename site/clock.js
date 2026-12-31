// All internal times are milliseconds. A deadline keeps background tabs accurate.
window.ExamClock = class ExamClock{
  constructor(duration=7200000){
    this.base=duration;
    this.reset();
  }
  reset(){
    this.state='ready';
    this.total=this.left=this.base;
    this.deadline=null;
  }
  get elapsed(){return this.total-this.left}
  get running(){return this.state==='running'}
  configure(ms){
    if(this.state!=='ready'||!Number.isSafeInteger(ms)||ms<0||ms>359999000)return;
    this.base=ms;
    this.reset();
  }
  start(now){
    if(this.running||this.left<=0)return;
    this.deadline=now+this.left;
    this.state='running';
  }
  advance(now){
    if(!this.running)return null;
    const previous=this.left;
    this.left=Math.min(previous,Math.max(0,this.deadline-now));
    if(!this.left)this.state='done';
    return {before:previous,after:this.left,total:this.total};
  }
  pause(now){
    const step=this.advance(now);
    if(this.running){
      this.state='paused';
      this.deadline=null;
    }
    return step;
  }
  extend(minutes){
    if(!['running','paused'].includes(this.state)||!Number.isInteger(minutes)||minutes<1)return false;
    const amount=minutes*60000;
    if(this.total+amount>359999000)return false;
    this.total+=amount;
    this.left+=amount;
    if(this.running)this.deadline+=amount;
    return true;
  }
  restore(data){
    if(!data||!['paused','running'].includes(data.state)||
      ![data.base,data.total,data.left].every(v=>Number.isSafeInteger(v)&&v>0&&v<=359999000)||
      data.total<data.base||data.left>data.total||
      (data.state==='running'&&!Number.isSafeInteger(data.deadline)))return;
    for(const key of ['base','state','total','left','deadline'])this[key]=data[key];
    this.advance(Date.now());
  }
  // Re-crossed remaining-time thresholds are valid after an extension.
  // Elapsed time does not jump when time is added.
  static crossed(step,cues){
    return cues.filter(cue=>{
      const t=cue.min*60000;
      if(!cue.enabled)return false;
      if(cue.mode==='elapsed')return step.total-step.before<t&&step.total-step.after>=t;
      return step.before>t&&step.after<=t;
    }).sort((a,b)=>{
      const at=c=>c.mode==='elapsed'?c.min*60000:step.total-c.min*60000;
      return at(a)-at(b);
    });
  }
};
