export const damp = (current:number,target:number,response:number,dt:number) => current+(target-current)*(1-Math.exp(-response*Math.min(dt,.05)));
export function characterPose(time:number,scroll:number,zero:number,pointerX:number,pointerY:number){
 return {
  x:Math.sin(time*.37)*.12+pointerX*.10,
  y:Math.sin(time*.61)*.18+Math.sin(time*.23)*.07-pointerY*.06,
  z:Math.cos(time*.31)*.12,
  pitch:Math.sin(time*.43)*.075+pointerY*.07,
  yaw:Math.sin(time*.29)*.28+scroll*.15+pointerX*.20+zero*time*.11,
  roll:Math.sin(time*.39)*.065+zero*Math.sin(time*.27)*.24,
 };
}
