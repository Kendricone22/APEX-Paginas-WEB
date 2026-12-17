/* La niebla: un fluido que corre en la tarjeta gráfica. El mouse la empuja, la abre y ella vuelve a cerrarse.
   La palabra gigante vive dentro del mismo fluido: si le pasas por encima, se deshace y se vuelve a formar. */
(function () {
  'use strict';
  var VERT = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  var CAB = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 v;out vec4 o;\n';
  var F = {
    ruido: 'float h(vec2 p,float n){p=mod(p,n);return fract(sin(dot(p,vec2(127.1,311.7))+n*7.3)*43758.5453)*6.2832;}' +
      'float g(vec2 p,float n){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float a=h(i,n),b=h(i+vec2(1,0),n),c=h(i+vec2(0,1),n),d=h(i+vec2(1,1),n);' +
      'return mix(mix(dot(vec2(cos(a),sin(a)),f),dot(vec2(cos(b),sin(b)),f-vec2(1,0)),u.x),mix(dot(vec2(cos(c),sin(c)),f-vec2(0,1)),dot(vec2(cos(d),sin(d)),f-vec2(1,1)),u.x),u.y);}' +
      'float fb(vec2 p,float n){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*g(p*n,n);n*=2.;a*=.52;}return s;}' +
      'void main(){vec2 w=vec2(fb(v+.31,3.),fb(v+.77,3.))*.10;o=vec4(smoothstep(-.40,.40,fb(v+w*.6,2.)),smoothstep(-.40,.40,fb(v+w+.13,4.)),smoothstep(-.40,.40,fb(v+w*.7+.57,7.)),smoothstep(-.4,.4,fb(v+.9,12.)));}',
    // velocidad: se arrastra sola, recibe el empujón del mouse y una brisa leve
    mueve: 'uniform sampler2D V;uniform vec2 px;uniform float dt,asp,r,t;uniform vec4 m;uniform vec2 mv;uniform vec3 soplo;uniform sampler2D N;' +
      'void main(){vec2 q=texture(V,v).xy;vec2 u=texture(V,v-q*dt/vec2(asp,1.)).xy*exp(-dt*1.15);vec2 p=vec2(v.x*asp,v.y),A=m.xy,B=m.zw,ab=B-A;float k=clamp(dot(p-A,ab)/max(dot(ab,ab),1e-6),0.,1.);float d=length(p-A-ab*k);' +
      'u+=mv*exp(-d*d/(r*r));vec2 n=texture(N,p*.35+t*.01).rg-.5;u+=n*dt*.10;u.y+=soplo.x*exp(-v.y*v.y*9.)*(.6+texture(N,vec2(p.x*.5,t*.05)).g)*dt;u*=smoothstep(0.,.02,min(min(v.x,1.-v.x),min(v.y,1.-v.y))*2.+.004);o=vec4(u,0.,1.);}',
    rizo: 'uniform sampler2D V;uniform vec2 px;void main(){float l=texture(V,v-vec2(px.x,0)).y,r=texture(V,v+vec2(px.x,0)).y,b=texture(V,v-vec2(0,px.y)).x,a=texture(V,v+vec2(0,px.y)).x;o=vec4(.5*(r-l-a+b),0.,0.,1.);}',
    gira: 'uniform sampler2D V,C;uniform vec2 px;uniform float dt;void main(){float l=texture(C,v-vec2(px.x,0)).x,r=texture(C,v+vec2(px.x,0)).x,b=texture(C,v-vec2(0,px.y)).x,a=texture(C,v+vec2(0,px.y)).x,c=texture(C,v).x;' +
      'vec2 f=.5*vec2(abs(a)-abs(b),abs(r)-abs(l));f=f/(length(f)+1e-4)*13.*c;f.y*=-1.;o=vec4(clamp(texture(V,v).xy+f*dt,-4.,4.),0.,1.);}',
    diverge: 'uniform sampler2D V;uniform vec2 px;void main(){o=vec4(.5*(texture(V,v+vec2(px.x,0)).x-texture(V,v-vec2(px.x,0)).x+texture(V,v+vec2(0,px.y)).y-texture(V,v-vec2(0,px.y)).y),0.,0.,1.);}',
    presion: 'uniform sampler2D P,D;uniform vec2 px;void main(){o=vec4((texture(P,v-vec2(px.x,0)).x+texture(P,v+vec2(px.x,0)).x+texture(P,v-vec2(0,px.y)).x+texture(P,v+vec2(0,px.y)).x-texture(D,v).x)*.25,0.,0.,1.);}',
    resta: 'uniform sampler2D V,P;uniform vec2 px;void main(){o=vec4(texture(V,v).xy-.5*vec2(texture(P,v+vec2(px.x,0)).x-texture(P,v-vec2(px.x,0)).x,texture(P,v+vec2(0,px.y)).x-texture(P,v-vec2(0,px.y)).x),0.,1.);}',
    // xy = cuánto se corrió la niebla; z = cuánto está abierta; w = cuánto se deshizo la palabra
    lleva: 'uniform sampler2D V,D;uniform float dt,asp,r,cierra;uniform vec4 m;uniform float fz;void main(){vec2 u=texture(V,v).xy;vec4 d=texture(D,v-u*dt/vec2(asp,1.));d.xy=(d.xy+u*dt)*exp(-dt*.62);' +
      'vec2 p=vec2(v.x*asp,v.y),A=m.xy,B=m.zw,ab=B-A;float k=clamp(dot(p-A,ab)/max(dot(ab,ab),1e-6),0.,1.),e=length(p-A-ab*k),g=exp(-e*e/(r*r));d.z=min(1.,d.z*exp(-dt*cierra)+g*fz+min(length(u)*dt*.55,.05));d.w=min(1.,d.w*exp(-dt*1.25)+exp(-e*e/(r*r*.42))*fz*1.2);o=d;}',
    pinta: 'uniform sampler2D D,N,L0,L1,L2,M0,M1,W;uniform float asp,t,pos,zoom,A,bajo,mat,calor,listo;uniform vec4 mundo,caja;uniform vec2 sigue,luz;' +
      'void main(){vec4 d=texture(D,v);vec2 p=vec2(v.x*asp,v.y),c=vec2(asp*.5,.5),q=(p-d.xy*.8-c)*zoom+c,s=(vec2(v.x,1.-v.y)-mundo.xy)/mundo.zw;float dia=smoothstep(1.2,1.75,pos);' +
      // forma: bancos grandes que se enredan despacio, con hebras finas encima
      'float n1=texture(N,q*.30+t*vec2(.0052,.0011)).r;vec2 w=vec2(n1,texture(N,q*.33+.37-t*vec2(.0035,.0012)).r)-.5;float n2=texture(N,q*.46+w*.22+t*vec2(.010,-.0020)).g,n3=texture(N,q*.95+w*.40-t*vec2(.007,.0030)).b;float f=n1*.46+n2*.34+n3*.20;' +
      'float a=(A+bajo*smoothstep(.54,.0,v.y+(n2-.5)*.20))*(1.-d.z*.97);float den=smoothstep(.0,.80,a*1.62-(1.-f)*.92)*smoothstep(0.,.10,a);' +
      // luz: más clara donde mira al cielo, y tibia donde los domos la alumbran desde atrás
      'float som=texture(N,(q+vec2(.03,.075))*.46+w*.22+t*vec2(.010,-.0020)).g,s1=clamp(.5+(n2-som)*.95+(f-.5)*.50,0.,1.);' +
      'vec3 lz=mix(mix(texture(L0,s).rgb,texture(L1,s).rgb,clamp(pos,0.,1.)),texture(L2,s).rgb,clamp(pos-1.,0.,1.));' +
      'vec3 col=mix(mix(vec3(.150,.205,.300),vec3(.500,.580,.690),s1),mix(vec3(.74,.50,.54),vec3(1.,.90,.85),s1),dia);float tibio=smoothstep(.06,.62,lz.r-lz.b)*(1.-dia);col=mix(col,vec3(1.,.70,.40)*(.42+.72*s1),tibio*.74);col*=mix(vec3(1.),mix(vec3(.70,.62,.70),vec3(1.),smoothstep(.0,.42,v.y)),dia);' +
      'float dl=length(p-luz);col+=vec3(1.,.74,.46)*calor*exp(-dl*dl*18.)*(.07+.20*s1);' +
      // la palabra: solo se mueve donde el mouse la tocó; lejos de él queda quieta y nítida
      'float roto=smoothstep(.02,.75,d.w);vec2 z=(vec2(v.x,1.-v.y)-vec2(d.x/asp,-d.y)*roto*.9-caja.xy)/caja.zw;vec4 tx=(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.)?texture(W,z):vec4(0.);float nn=texture(N,q*1.7+w*.3).a*.55+f*.45,e=smoothstep(-.06,.34,mat*1.42-roto*1.02-nn);' +
      'vec2 sm=s-sigue;float del=sm.y<.5?mix(texture(M0,vec2(sm.x,sm.y*2.)).r,texture(M1,vec2(sm.x,sm.y*2.)).r,step(1.,pos)):1.;float cue=mix(tx.r,tx.g*(.62+.5*f),smoothstep(.0,.26,roto)),wa=clamp(cue*e+tx.g*(.18+.42*roto*f)*smoothstep(0.,.6,mat)*(.35+f),0.,1.)*(1.-del);vec3 wc=mix(vec3(.84,.90,.97),vec3(1.),clamp(.4+s1*.5+e*.4,0.,1.));' +
      'den*=mix(.86+.14*f,.955+.045*f,smoothstep(.6,1.,A));float al=den+wa*(1.-den);vec3 rgb=mix(wc*wa,col,den);float gr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t)*43758.5453);rgb+=(gr-.5)*.014*al;o=vec4(rgb,al)*listo;}'
  };

  window.crearNiebla = function (lona) {
    var gl = lona.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
    var pr = {}, k;
    function sombra(tipo, src) { var s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + src.slice(0, 80)); return s; }
    var vs = sombra(gl.VERTEX_SHADER, VERT);
    for (k in F) {
      var pg = gl.createProgram(); gl.attachShader(pg, vs); gl.attachShader(pg, sombra(gl.FRAGMENT_SHADER, CAB + F[k])); gl.bindAttribLocation(pg, 0, 'a'); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw new Error(k + gl.getProgramInfoLog(pg));
      var u = {}, n = gl.getProgramParameter(pg, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var inf = gl.getActiveUniform(pg, i); u[inf.name] = { l: gl.getUniformLocation(pg, inf.name), t: inf.type }; } pr[k] = { p: pg, u: u };
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    function textura(w, h, inter, formato, tipo, envuelve, filtro) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, inter, w, h, 0, formato, tipo, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtro || gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, envuelve || gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, envuelve || gl.CLAMP_TO_EDGE); return t;
    }
    function destino(w, h) { var t = textura(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t: t, f: f, w: w, h: h }; }
    function par(w, h) { return { a: destino(w, h), b: destino(w, h), cambia: function () { var x = this.a; this.a = this.b; this.b = x; } }; }
    function corre(nombre, hacia, vals) {
      var q = pr[nombre], uni = 0; gl.useProgram(q.p); gl.bindFramebuffer(gl.FRAMEBUFFER, hacia ? hacia.f : null); gl.viewport(0, 0, hacia ? hacia.w : lona.width, hacia ? hacia.h : lona.height);
      for (var n in vals) { var d = q.u[n], x = vals[n]; if (!d) continue; if (d.t === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + uni); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(d.l, uni++); } else if (d.t === gl.FLOAT) gl.uniform1f(d.l, x); else if (d.t === gl.FLOAT_VEC2) gl.uniform2f(d.l, x[0], x[1]); else if (d.t === gl.FLOAT_VEC3) gl.uniform3f(d.l, x[0], x[1], x[2]); else gl.uniform4f(d.l, x[0], x[1], x[2], x[3]); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    var LV = 176, HV = 99, vel = par(LV, HV), pres = par(LV, HV), riz = destino(LV, HV), dive = destino(LV, HV), corr = par(480, 270), pxV = [1 / LV, 1 / HV];
    var ruido = textura(1024, 1024, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.REPEAT, gl.LINEAR_MIPMAP_LINEAR), fr = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fr); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ruido, 0); corre('ruido', { f: fr, w: 1024, h: 1024 }, {}); gl.bindTexture(gl.TEXTURE_2D, ruido); gl.generateMipmap(gl.TEXTURE_2D);
    function deImagen(src) { var t = textura(1, 1, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), im = new Image(); im.onload = function () { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); }; im.src = src; return t; }
    var E = window.ESCENAS, L0 = deImagen(E.luz.afuera), L1 = deImagen(E.luz.adentro), L2 = deImagen(E.luz.mirador), M0 = deImagen(E.delante), M1 = deImagen(E.delanteMirador);
    var W = textura(1, 1, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null, gl.LINEAR_MIPMAP_LINEAR), lw = document.createElement('canvas'), cw = lw.getContext('2d', { willReadFrequently: false }), caja = [0, 0, 1, 1], t = 20;

    return {
      tam: function (w, h) { lona.width = w; lona.height = h; },
      // dibuja la palabra en la pantalla (x, y, ancho, alto en pixeles reales); rojo = letra, verde = halo
      palabra: function (texto, x, base, cuerpo, espacio, fuente) {
        var w = lona.width, h = lona.height, arriba = Math.max(0, Math.round(base - cuerpo * 1.25)), alto = Math.round(cuerpo * 1.75); lw.width = w; lw.height = alto; cw.clearRect(0, 0, w, alto); cw.fillStyle = '#000'; cw.fillRect(0, 0, w, alto);
        cw.font = fuente; cw.letterSpacing = espacio + 'px'; cw.textBaseline = 'alphabetic'; cw.globalCompositeOperation = 'lighter'; cw.filter = 'blur(' + cuerpo * .085 + 'px)'; cw.fillStyle = '#0f0'; cw.fillText(texto, x, base - arriba); cw.filter = 'none'; cw.fillStyle = '#f00'; cw.fillText(texto, x, base - arriba); cw.globalCompositeOperation = 'source-over';
        gl.bindTexture(gl.TEXTURE_2D, W); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, lw); gl.generateMipmap(gl.TEXTURE_2D); caja = [0, arriba / h, 1, alto / h];
      },
      cuadro: function (dt, s) {
        var asp = lona.width / lona.height, pasos = dt > .022 ? 2 : 1, h = Math.min(dt, .05) / pasos, i; t += dt;
        for (var n = 0; n < pasos; n++) {
          var x0 = s.ax + (s.bx - s.ax) * n / pasos, y0 = s.ay + (s.by - s.ay) * n / pasos, x1 = s.ax + (s.bx - s.ax) * (n + 1) / pasos, y1 = s.ay + (s.by - s.ay) * (n + 1) / pasos, m = [x0 * asp, 1 - y0, x1 * asp, 1 - y1];
          var dx = (s.bx - s.ax) * asp, dy = -(s.by - s.ay), v = Math.hypot(dx, dy) / Math.max(dt, .004), emp = Math.min(v, 5) / Math.max(v, 1e-4) / Math.max(dt, .004) * Math.min(1, h * 16);
          corre('mueve', vel.b, { V: vel.a.t, N: ruido, px: pxV, dt: h, asp: asp, r: s.radio * .78, t: t, m: m, mv: [dx * emp * .62, dy * emp * .62], soplo: [s.soplo, 0, 0] }); vel.cambia();
          corre('rizo', riz, { V: vel.a.t, px: pxV }); corre('gira', vel.b, { V: vel.a.t, C: riz.t, px: pxV, dt: h }); vel.cambia(); corre('diverge', dive, { V: vel.a.t, px: pxV });
          for (i = 0; i < 12; i++) { corre('presion', pres.b, { P: pres.a.t, D: dive.t, px: pxV }); pres.cambia(); }
          corre('resta', vel.b, { V: vel.a.t, P: pres.a.t, px: pxV }); vel.cambia();
          corre('lleva', corr.b, { V: vel.a.t, D: corr.a.t, dt: h, asp: asp, r: s.radio, cierra: s.cierra, m: m, fz: Math.min(1, v * .75) * Math.min(1, h * 22) }); corr.cambia();
        }
        corre('pinta', null, { D: corr.a.t, N: ruido, L0: L0, L1: L1, L2: L2, M0: M0, M1: M1, W: W, asp: asp, t: t, pos: s.pos, zoom: s.zoom, A: s.cantidad, bajo: s.bajo, mat: s.palabra, calor: s.calor, listo: 1, mundo: s.mundo, caja: caja, sigue: s.sigue, luz: [s.bx * asp, 1 - s.by] });
      }
    };
  };
})();
