// Orthographic study of a parallel-jaw grasp. The object and the two contacts
// share one coordinate frame, including while the gripper lifts the object.
(() => {
  const canvas = document.querySelector('.grasp-study');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  const radius = 66;
  let angle, lift, height, compact, annotated, ink, edge, teal, contact, surface, facet, shade;

  // World Z is up; foreshorten the depth axis in the image plane.
  function project(x, y, z) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return [234 + x * c - y * s, 352 + (x * s + y * c) * .36 - z * .933];
  }

  function path(points, stroke, width = 1, fill = null, dash = []) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = compact ? Math.max(width, 3) : width;
    ctx.strokeStyle = stroke;
    ctx.setLineDash(dash);
    ctx.stroke();
  }

  function ring([x, y], r, color, fill, ratio = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * ratio, 0, 0, tau);
    ctx.setLineDash([]);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.lineWidth = compact ? 3 : 1.1;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  // Extrude a cross-section in the gripper's XZ plane.
  function part(section, depth, face = facet) {
    const front = section.map(([x, z]) => project(x, depth, z + height));
    const rear = section.map(([x, z]) => project(x, -depth, z + height));
    path(rear, edge, 1, shade);
    front.forEach((a, i) => {
      const j = (i + 1) % front.length;
      const b = front[j];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      if (dx * (rear[i][1] - a[1]) < dy * (rear[i][0] - a[0])) {
        path([a, b, rear[j], rear[i]], ink, 1, dx > 0 ? surface : shade);
      }
    });
    path(front, ink, 1.35, face);
  }

  function block(x, z, w, h, d, face) {
    part([[x-w,z+h], [x+w,z+h], [x+w,z], [x-w,z]], d, face);
  }

  function wrist(r, z, h, fill) {
    const [x, y] = project(0, 0, height + z);
    ctx.beginPath();
    ctx.ellipse(x, y, r, r*.36, 0, 0, Math.PI);
    ctx.ellipse(x, y-h, r, r*.36, 0, Math.PI, tau);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.stroke();
    ring([x,y-h], r, ink, surface, .36);
  }

  function jaw(sign, gap) {
    const x = sign * (radius + gap);
    block(x, 178, 23, 21, 21, shade);
    block(x, 165, 19, 13, 25);
    const profile = [[-13,165],[14,165],[27,130],[27,67],[16,49],[6,49],[6,124]];
    if (sign < 0) profile.reverse();
    part(profile.map(([u,v]) => [x + sign*u,v]), 13);
    block(x+sign*3, 52, 3, 54, 14, teal);
    if (compact) return;
    for (const z of [151, 124, 72]) {
      const pos = project(x + sign * (z === 151 ? 3 : 16), 13, height+z);
      ring(pos, 4.5, ink, surface);
      ring(pos, 1.6, ink, shade);
    }
    path([project(x+sign*17,13,112+height),project(x+sign*17,13,85+height)],edge,3);
  }

  function palm() {
    block(0, 196, 109, 10, 27, shade);
    part([[-88,256],[88,256],[107,237],[107,206],[-107,206],[-107,237]], 30);
    block(0, 256, 49, 9, 28);
    if (!compact) {
      for (const sign of [-1,1]) {
        for (const x of [73,91]) ring(project(x*sign,30,223+height),3.2,ink,surface);
      }
      for (let i = -4; i <= 4; i++) {
        path([project(i*8,30,220+height),project(i*8+5,30,240+height)],edge,2);
      }
    }
    wrist(37, 265, 12, shade);
    wrist(28, 278, 17, facet);
    wrist(40, 296, 13, shade);
    if (compact) return;
    const top = 296+height+13/.933;
    ring(project(0,0,top),21,ink,facet,.36);
    for (let i=0; i<8; i++) ring(project(31*Math.cos(i*tau/8),31*Math.sin(i*tau/8),top),3,ink,shade,.45);
  }

  function cloud() {
    // Sample a hollow cylinder. Far-side samples are deliberately dimmer.
    const samples = compact ? 24 : 80;
    const layers = compact ? 8 : 23;
    const dot = compact ? 6 : 2;
    for (const front of [false, true]) {
      ctx.globalAlpha = front ? .94 : .25;
      ctx.fillStyle = teal;
      for (let i=0; i<samples; i++) {
        const a = i * tau/samples;
        if ((Math.sin(a+angle)>0) !== front) continue;
        const [x, bottom] = project(radius*Math.cos(a), radius*Math.sin(a), lift);
        for (let j=0; j<=layers; j++) {
          const y = bottom - .933 * j * 115/layers;
          ctx.fillRect(x-dot/2, y-dot/2, dot, dot);
        }
      }
    }
    ctx.globalAlpha = 1;
    for (const r of [radius,radius-13]) ring(project(0,0,lift+115),r,teal,null,.36);
    ring(project(0,0,lift),radius,teal,null,.36);
    path([project(-radius,0,lift+79), project(radius,0,lift+79)],contact,1.6,null,[5,4]);
  }

  function label(text, origin, x, y, color) {
    const right = x > origin[0];
    path([origin, [x + (right ? -18 : 18),y], [x,y]],color,1);
    ctx.font = '14px ui-monospace, Consolas, monospace';
    ctx.textAlign = right ? 'left' : 'right';
    ctx.fillStyle = color;
    ctx.fillText(text,x+(right ? 6 : -6),y+4);
  }

  function ramp(time, start, end) {
    const t = Math.min(1,Math.max(0,(time-start)/(end-start)));
    return t*t*(3-2*t);
  }

  function draw(t) {
    ctx.clearRect(0,0,480,430);
    const phase = t % 9;
    angle = -.42 + .19*Math.sin(t*tau/18);
    const grip = ramp(phase,1.5,2.6)-ramp(phase,6.2,7.3);
    lift = 41*(ramp(phase,2.9,4)-ramp(phase,4.8,5.9));
    height = lift + 36*(1-ramp(phase,0,1.4)+ramp(phase,7.4,9));
    ctx.globalAlpha = .32;
    if (!compact) {
      for (let i=-180;i<=180;i+=30) {
        path([project(i,-140,0),project(i,140,0)],edge,.65);
      }
      for (let i=-140;i<=140;i+=28) {
        path([project(-180,i,0),project(180,i,0)],edge,.65);
      }
    }
    ring(project(0,0,0),radius+12,edge,null,.36);
    ctx.globalAlpha = 1;
    path([project(0,0,0),project(0,0,200)],edge,1,null,[4,5]);
    jaw(1, 23*(1-grip));
    cloud();
    jaw(-1, 23*(1-grip));
    palm();
    for (const sign of [-1,1]) {
      const pt = project(sign*radius,0,lift+79);
      ring(pt,7,contact,grip===1 ? contact : surface);
      ring(pt,2,contact,surface);
    }
    if (!annotated) return;
    label('Gripper pose',project(84,0,height+241),361,70,ink);
    label('Point cloud',project(-33,40,lift+25),98,346,teal);
    // Coordinate triad, in the same projection as the grasp.
    const axis = (x,y,z) => {
      const [u,v]=project(x,y,z);
      return [u+169,v+7];
    };
    for (const [name,x,y,z] of [['x',39,0,0],['y',0,49,0],['z',0,0,35]]) {
      path([axis(0,0,0),axis(x,y,z)],ink,1.25);
      ctx.fillStyle=ink;
      ctx.textAlign='center';
      ctx.fillText(name,...axis(x*1.32,y*1.55,z*1.25));
    }
  }

  let visible = false, frame, last = 0, elapsed = 0;
  function tick(now) {
    if (now-last >= 1000/24) {
      elapsed += Math.min(now-last,100)/1000;
      last=now;
      draw(elapsed);
    }
    frame=requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (!canvas.clientWidth || document.hidden) return;
    compact = canvas.clientWidth < 210;
    annotated = canvas.clientWidth >= 345;
    const color = getComputedStyle(canvas);
    [ink, edge, teal, contact, surface, facet, shade] =
      ['line','detail','points','contact','top','face','shade'].map(k => color.getPropertyValue('--cad-'+k).trim());
    const scale=Math.min(devicePixelRatio, compact ? 3 : 2);
    canvas.width=Math.round(canvas.clientWidth*scale);
    canvas.height=Math.round(canvas.clientHeight*scale);
    ctx.setTransform(canvas.width/480,0,0,canvas.height/430,0,0);
    ctx.lineJoin = 'round';
    draw(reduced.matches ? 3 : elapsed);
    if (visible && !reduced.matches) frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; refresh(); }).observe(canvas);
  new ResizeObserver(refresh).observe(canvas);
  new MutationObserver(refresh).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
})();
