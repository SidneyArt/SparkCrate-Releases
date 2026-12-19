// All passes share one camera, one GLB and the same depth buffer.
import * as T from './three-view.js?v=3e7b6cf899e0';

export async function createInspector(canvas, url) {
  const res = await fetch(url);
  if (!res.ok) throw Error('GLB unavailable');
  const {scene:model} = await new T.GLTFLoader().parseAsync(await res.arrayBuffer(), '');
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(27,1,.01,100);
  const renderer = new T.WebGLRenderer({canvas, antialias:true});
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.autoClear = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = T.PCFShadowMap;
  // Large soft boxes and narrow highlights define the steel and lacquer finishes.
  const env = new T.Scene();
  const Standard = model.children.find(o=>o.isMesh).material.constructor;
  function softbox(x,y,z,w,h,power,color=0xffffff) {
    const light=new T.Mesh(new T.PlaneGeometry(w,h),new Standard({color:0,emissive:color,emissiveIntensity:power}));
    light.position.set(x,y,z);
    light.lookAt(0,0,0);
    env.add(light);
  }
  softbox(-3,5,4,7,4,3.6,0xfff2df);
  softbox(0,6,0,5,4,2.3);
  softbox(-5,.5,-1,2,8,4);
  softbox(4,1.5,3,1.1,7,6);
  softbox(5,1,-1,1.8,6,3,0xdce8ff);
  softbox(1,3,-4,7,2,4.5);
  softbox(0,-5,0,11,10,.32,0xf8ede3);
  softbox(-2,-1,5,3,1.15,1.4);
  softbox(-4,-.8,4,.3,3.7,4);
  softbox(2,-.3,5,1.3,5,.64);
  softbox(0,.8,5,5,.25,3);
  const bake = new T.PMREMGenerator(renderer);
  scene.environment = bake.fromScene(env, .028).texture;
  env.children.forEach(p=>{p.material.dispose();p.geometry.dispose()});
  bake.dispose();
  scene.environmentIntensity = .61;
  const box = new T.Box3().setFromObject(model,true);
  const center = box.getCenter(new T.Vector3());
  const r = box.getSize(new T.Vector3()).length()/2;
  model.position.sub(center);
  const base = new T.Mesh(new T.PlaneGeometry(20*r,20*r),new T.ShadowMaterial({color:0x18191b,opacity:.15}));
  base.rotation.x = -Math.PI/2;
  base.position.y = box.min.y-center.y-.001*r;
  base.receiveShadow = true;
  const key = new T.DirectionalLight(0xfff1dc,1.7);
  key.position.set(-3,5,3).setLength(6*r);
  key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  key.shadow.radius = 3.5;
  key.shadow.bias = -.0004;
  const extent = 1.35*r;
  Object.assign(key.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:.1*r,far:10*r});
  key.shadow.camera.updateProjectionMatrix();
  const rim = new T.DirectionalLight(0xd3e3ff,1.35);
  rim.position.set(3,3,-4);
  scene.add(model,base,key,rim,new T.HemisphereLight(0xfffaff,0xffedd4,.11));
  renderer.shadowMap.needsUpdate = true;
  const u = { split:{value:false}, viewWidth:{value:1}, viewHeight:{value:1}, band:{value:1}, sweepX:{value:0} };
  // Measure the 12° channel cuts in drawing-buffer pixels, independent of display scale.
  const uniforms = 'uniform bool split; uniform float viewWidth,viewHeight,band,sweepX;\n';
  const channel = 'float passId = floor(3.0+(gl_FragCoord.x-.5*viewWidth-sweepX+0.212557*(gl_FragCoord.y-.5*viewHeight))/band);\n';
  const materials = new Set();
  let tris=0, verts=0, meshes=0;
  model.traverse(node=>{
    if (!node.isMesh) return;
    meshes++;
    node.castShadow = true;
    node.receiveShadow = true;
    verts += node.geometry.attributes.position.count;
    tris += (node.geometry.index || node.geometry.attributes.position).count/3;
    for (const m of [node.material].flat()) materials.add(m);
  });
  for (const mat of materials) {
    mat.onBeforeCompile = shader=>{
      Object.assign(shader.uniforms,u);
      const mark = '#include <tonemapping_fragment>';
      shader.fragmentShader = uniforms + shader.fragmentShader.replace(mark,mark+'\n'+channel+
        'if(split){\n'+
        ' if(passId<1.) gl_FragColor.rgb=diffuseColor.rgb;\n'+
        ' else if(passId<2.) gl_FragColor.rgb=pow(0.5+0.5*normal,vec3(2.2));\n'+
        ' else if(passId<3.) gl_FragColor.rgb=vec3(metalnessFactor);\n'+
        ' else if(passId<4.) gl_FragColor.rgb=vec3(roughnessFactor);\n'+
        ' else if(passId<5.) gl_FragColor.rgb=vec3(.74,.8,.89);\n}\n');
    };
  }
  const Material = [...materials][0].constructor;
  const clay = new Material({color:0x9a9fa9,roughness:.72,metalness:0});
  // Match the MatCap texture in the desktop model viewer.
  const sphere=document.createElement('canvas');
  sphere.width=sphere.height=128;
  const paint=sphere.getContext('2d');
  const lightRamp=paint.createRadialGradient(45,35,4,64,68,71);
  for(const [offset,color] of [[0,'#fff3d6'],[.25,'#a1b8d5'],[.58,'#3c546e'],[.84,'#151f32'],[1,'#637c95']]) lightRamp.addColorStop(offset,color);
  paint.fillStyle=lightRamp;
  paint.fillRect(0,0,128,128);
  const texture=new T.CanvasTexture(sphere);
  texture.colorSpace=T.SRGBColorSpace;
  const matcap=new T.MeshMatcapMaterial({matcap:texture});
  const wire = new Material({color:0x174281,wireframe:true});
  wire.onBeforeCompile = shader=>{
    Object.assign(shader.uniforms,u);
    shader.fragmentShader = uniforms+shader.fragmentShader.replace('void main() {','void main() {\n'+channel+'if(split && passId!=4.) discard;\n');
  };
  let mode='channels', angle=0, pitch=0, progress=1, light=true;
  // Cache world positions once so the handle and feet stay in frame at oblique views.
  model.updateMatrixWorld(true);
  const points=new Float32Array(verts*3);
  let cursor=0;
  const point=new T.Vector3();
  model.traverse(node=>{
    if(!node.isMesh)return;
    const pos=node.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld).toArray(points,cursor);
      cursor+=3;
    }
  });
  function fitView(yaw,elevation,minDistance){
    const sx=Math.sin(yaw),cx=Math.cos(yaw),sy=Math.sin(elevation),cy=Math.cos(elevation);
    const vertical=1/(.83*Math.tan(camera.fov*Math.PI/360));
    const horizontal=vertical*.83/(.91*camera.aspect);
    let distance=minDistance;
    for(let i=0;i<points.length;i+=3){
      const x=points[i],y=points[i+1],z=points[i+2];
      const forward=x*sx+z*cx;
      const depth=forward*cy+y*sy;
      distance=Math.max(distance,depth+Math.abs(x*cx-z*sx)*horizontal,
                        depth+Math.abs(y*cy-forward*sy)*vertical);
    }
    return distance;
  }
  const layer = canvas.nextElementSibling;
  function render(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if (!w || !h) return;
    const scale=canvas.parentNode.classList.contains('is-dragging') ? 1 : Math.min(2,Math.max(1.5,devicePixelRatio));
    if(canvas.width!==Math.floor(w*scale) || canvas.height!==Math.floor(h*scale)) renderer.setSize(w*scale,h*scale,false);
    camera.aspect=w/h;
    const distance = r*Math.max(3.45+.85*Math.abs(Math.sin(pitch)),4.76/camera.aspect);
    const yaw=angle+Math.atan2(-.54,1);
    const elevation=pitch+Math.atan2(.315,Math.hypot(.54,1));
    camera.position.setFromSphericalCoords(fitView(yaw,elevation,distance),Math.PI/2-elevation,yaw);
    camera.lookAt(0,0,0);
    camera.near=.05*r;
    camera.far=20*r;
    camera.updateProjectionMatrix();
    const band = Math.min(w/6, h*.134);
    layer.style.setProperty('--band',band+'px');
    const shift= -Math.pow(1-progress,3)*(w+Math.tan(Math.PI/15)*h);
    layer.style.translate=shift+'px 0';
    u.sweepX.value=shift*canvas.width/w;
    layer.hidden = mode!=='channels'||progress===0;
    u.split.value=mode==='channels';
    u.viewWidth.value=canvas.width;
    u.viewHeight.value=canvas.height;
    u.band.value=band*canvas.width/w;
    const lines=mode==='wireframe'||u.split.value;
    renderer.setClearColor(light?0xf1f1ef:0x25272b);
    base.material.opacity=light?.18:.38;
    base.visible=mode==='pbr'||mode==='channels';
    scene.overrideMaterial = mode==='matcap' ? matcap : mode==='wireframe' ? clay : null;
    for(const mat of [...materials,clay]){
      mat.polygonOffset=lines;
      mat.polygonOffsetUnits=1;
      mat.polygonOffsetFactor=1;
    }
    renderer.clear();
    renderer.render(scene,camera);
    if(lines){
      base.visible=false;
      scene.overrideMaterial=wire;
      renderer.render(scene,camera);
    }
    canvas.dataset.ready='true';
  }
  new ResizeObserver(render).observe(canvas);
  return {tris,verts,meshes,materials:materials.size,
    show(next,turn,isLight,tilt=0,reveal=1){
      mode=next;angle=turn;light=isLight;pitch=tilt;progress=reveal;
      render();
    }
  };
}
