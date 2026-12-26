/* Leaflet.heat license:
Copyright (c) 2026, Volodymyr Agafonkin
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are
permitted provided that the following conditions are met:

   1. Redistributions of source code must retain the above copyright notice, this list of
      conditions and the following disclaimer.

   2. Redistributions in binary form must reproduce the above copyright notice, this list
      of conditions and the following disclaimer in the documentation and/or other materials
      provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE
COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/* @preserve
 * Leaflet.heat 1.0.1, a tiny and fast Leaflet heatmap plugin. https://github.com/Leaflet/Leaflet.heat
 * (c) 2014-2026 Volodymyr Agafonkin
 */
(function(e){var t=Object.create,n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,a=Object.getPrototypeOf,o=Object.prototype.hasOwnProperty,s=(e,t,a,s)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var c=i(t),l=0,u=c.length,d;l<u;l++)d=c[l],!o.call(e,d)&&d!==a&&n(e,d,{get:(e=>t[e]).bind(null,d),enumerable:!(s=r(t,d))||s.enumerable});return e};e=((e,r,i)=>(i=e==null?{}:t(a(e)),s(n(i,`default`,{value:e,enumerable:!0}),e)))(e,1);let c={.4:`blue`,.6:`cyan`,.7:`lime`,.8:`yellow`,1:`red`};function l(e,t){return e.getContext(`2d`,t)}function u(e,t,n){if(typeof OffscreenCanvas<`u`)return l(new OffscreenCanvas(e,t),n);let r=document.createElement(`canvas`);return r.width=e,r.height=t,l(r,n)}var d=class{constructor(e){this._canvas=typeof e==`string`?document.getElementById(e):e,this._ctx=l(this._canvas,{willReadFrequently:!0}),this._max=1,this._data=[]}data(e){return this._data=e,this}max(e){return this._max=e,this}add(e){return this._data.push(e),this}clear(){return this._data=[],this}radius(e=25,t=15){let n=e+t,r=u(n*2,n*2);return r.shadowOffsetX=r.shadowOffsetY=n*2,r.shadowBlur=t,r.shadowColor=`black`,r.beginPath(),r.arc(-n,-n,e,0,Math.PI*2),r.fill(),this._circle=r.canvas,this._r=n,this}gradient(e=c){let t=u(1,256,{willReadFrequently:!0}),n=t.createLinearGradient(0,0,0,256);for(let[t,r]of Object.entries(e))n.addColorStop(+t,r);t.fillStyle=n,t.fillRect(0,0,1,256);let r=new Uint32Array(t.getImageData(0,0,1,256).data.buffer);return this._grad=r.map((e,t)=>t&&e&16777215|t<<24),this}draw(e=.05){this._circle||this.radius(),this._grad||this.gradient();let t=this._ctx,n=this._circle,r=this._grad,i=this._r,{width:a,height:o}=this._canvas;if(!a||!o)return this;t.clearRect(0,0,a,o);for(let[r,a,o]of this._data)t.globalAlpha=Math.min(Math.max(o/this._max,e),1),t.drawImage(n,Math.round(r-i),Math.round(a-i));let s=t.getImageData(0,0,a,o),c=new Uint32Array(s.data.buffer);for(let e=0;e<c.length;e++)c[e]=r[c[e]>>>24];return t.putImageData(s,0,0),this}},f=class extends e.Layer{_canvas;_heat;_zoom;_origin;_frame=null;_points=new Float64Array;_projected=0;_cells=new Float64Array;constructor(t,n){super(),this._latlngs=t,e.Util.setOptions(this,n)}setLatLngs(e){return this._latlngs=e,this._projected=0,this._requestRedraw()}addLatLng(e){return this._latlngs.push(e),this._requestRedraw()}setOptions(t){return e.Util.setOptions(this,t),this._heat&&this._updateOptions(),this._requestRedraw()}getBounds(){return new e.LatLngBounds(this._latlngs)}redraw(){return this._projected=0,this._requestRedraw()}_requestRedraw(){return this._heat&&!this._frame&&this._map&&(this._frame=requestAnimationFrame(()=>this._redraw())),this}getEvents(){return{moveend:this._reset,zoom:this._onZoom,zoomanim:this._animateZoom}}onAdd(){this._canvas||this._initCanvas(),this.getPane().appendChild(this._canvas),this._projected=0,this._reset()}onRemove(){this._canvas.remove(),this._cancelFrame()}_initCanvas(){let e=this._canvas=document.createElement(`canvas`);e.classList.add(`leaflet-heatmap-layer`,`leaflet-layer`,`leaflet-zoom-animated`);let t=this._map.getSize();e.width=t.x,e.height=t.y,this._heat=new d(e),this._updateOptions()}_updateOptions(){this._heat.radius(this.options.radius,this.options.blur),this._heat.max(this.options.max),this.options.gradient&&this._heat.gradient(this.options.gradient)}_reset(){let t=this._map,n=t.containerPointToLayerPoint([0,0]);this._zoom=t.getZoom(),this._origin=t.getPixelOrigin().add(n),e.DomUtil.setPosition(this._canvas,n);let r=t.getSize();this._canvas.width!==r.x&&(this._canvas.width=r.x),this._canvas.height!==r.y&&(this._canvas.height=r.y),this._redraw()}_cancelFrame(){this._frame&&=(cancelAnimationFrame(this._frame),null)}_redraw(){this._cancelFrame(),this._project();let e=this._map,t=this._heat._r,{width:n,height:r}=this._canvas,i=n+t,a=r+t,o=this._zoom,s=this.options.maxZoom??e.getMaxZoom(),c=1/2**Math.max(0,Math.min(s-o,12)),l=t/2,u=e.getZoomScale(o,0),{x:d,y:f}=this._origin,p=d%l,m=f%l,h=Math.ceil(n/l)+7,g=3*h*(Math.ceil(r/l)+7);this._cells.length<g?this._cells=new Float64Array(g):this._cells.fill(0,0,g);let _=this._cells,v=this._points;for(let e=0,n=this._projected*3;e<n;e+=3){let n=v[e]*u-d,r=v[e+1]*u-f;if(n<-t||r<-t||n>i||r>a)continue;let o=3*(((r+m)/l+3|0)*h+((n+p)/l+3|0)),s=v[e+2];_[o]+=n*s,_[o+1]+=r*s,_[o+2]+=s}let y=[];for(let e=0;e<g;e+=3){let t=_[e+2];t&&y.push([_[e]/t,_[e+1]/t,t*c])}this._heat.data(y).draw(this.options.minOpacity)}_project(){let e=this._map,t=this._latlngs,n=t.length;if(n<this._projected&&(this._projected=0),n===this._projected)return;let r=this._points.length/3;if(n>r||this._projected===0&&n<r/2){let e=new Float64Array(3*(this._projected?Math.max(n,Math.ceil(r*1.5)):n));e.set(this._points.subarray(0,this._projected*3)),this._points=e}let i=this._points;for(let r=this._projected;r<n;r++){let n=t[r],a=e.project(n,0);i[3*r]=a.x,i[3*r+1]=a.y,i[3*r+2]=(Array.isArray(n)?n[2]:n.alt)??1}this._projected=n}_onZoom(){this._updateTransform(this._map.getZoom(),this._map.getPixelOrigin())}_animateZoom(e){let t=this._map,n=t.getSize().divideBy(2),r=t.project(e.center,e.zoom).subtract(n).subtract(t.containerPointToLayerPoint([0,0]));this._updateTransform(e.zoom,r.round())}_updateTransform(t,n){let r=this._map.getZoomScale(t,this._zoom);e.DomUtil.setTransform(this._canvas,this._origin.multiplyBy(r).subtract(n),r)}};e.version.startsWith(`1.`)&&(f.prototype.options=Object.create(e.Layer.prototype.options)),f.mergeOptions({radius:25,blur:15,minOpacity:.05,max:1});let p=window.L;p.HeatLayer=f,p.version.startsWith(`1.`)&&(p.heatLayer=(e,t)=>new f(e,t))})(L);

/* =====================================================================
   RoadGuard - dangerous intersections heatmap
   Uses heat-data.js (demo data). Does not change app.js.
   ===================================================================== */
(() => {
  if (new URLSearchParams(location.search).get('unit') === '1') return;   // responders' link: route only
  const LF = window.L;
  const WEIGHT = { high: 3, medium: 2, low: 1 };            // danger points per accident
  const SEV = ['high', 'medium', 'low'];
  const COLOR = { high: '#E3242B', medium: '#F07A1A', low: '#F5C842' };
  const PERIODS = [30, 90, 180, 365];                       // days
  const TX = {
    ar: {
      route: 'مسار الاستجابة', heat: 'التقاطعات الخطرة',
      demo: 'بيانات تجريبية للعرض فقط، ليست إحصائيات حقيقية',
      real: 'بيانات حقيقية من كاميرات النظام',
      noReal: 'ما في حوادث مسجلة بالقاعدة لسا، فهاي بيانات تجريبية للعرض فقط',
      period: 'الفترة الزمنية', 30: 'آخر شهر', 90: '3 أشهر', 180: '6 أشهر', 365: 'سنة',
      total: 'عدد الحوادث', high: 'شديد', medium: 'متوسط', low: 'بسيط',
      rank: 'المواقع حسب الخطورة', pts: 'نقطة', acc: 'عدد الحوادث',
      how: 'نقاط الخطورة: شديد 3، متوسط 2، بسيط 1',
      all: 'عرض كل المواقع', less: 'عرض أقل', none: 'لا توجد حوادث في هذه الفترة', lowL: 'خطورة أقل', highL: 'خطورة أعلى'
    },
    en: {
      route: 'Response route', heat: 'Dangerous intersections',
      demo: 'Demo data for display only, not real statistics',
      real: 'Real data from the system cameras',
      noReal: 'No accidents in the database yet, so this is demo data for display only',
      period: 'Period', 30: 'Last month', 90: '3 months', 180: '6 months', 365: '1 year',
      total: 'Accidents', high: 'Severe', medium: 'Moderate', low: 'Minor',
      rank: 'Locations by danger', pts: 'points', acc: 'Accidents',
      how: 'Danger points: severe 3, moderate 2, minor 1',
      all: 'Show all locations', less: 'Show less', none: 'No accidents in this period', lowL: 'Lower danger', highL: 'Higher danger'
    }
  };
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const t = k => TX[lang()][k];
  const name = p => lang() === 'en' ? p.name_en : p.name_ar;

  /* where the accidents come from: demo file at first, the Supabase "incidents" table after staff sign in */
  let SRC = { places: window.HEAT_PLACES, inc: window.HEAT_INCIDENTS, mode: 'demo' };
  const SBURL = window.ROADGUARD_SUPABASE_URL || '', SBKEY = window.ROADGUARD_SUPABASE_KEY || '';
  let sb = null;
  try { if (window.supabase && /^https:\/\/[^/]+\.supabase\.co/.test(SBURL) && SBKEY) sb = window.supabase.createClient(SBURL, SBKEY); } catch (e) {}
  const demo = mode => { SRC = { places: window.HEAT_PLACES, inc: window.HEAT_INCIDENTS, mode }; };
  const load = async () => {
    if (!sb) return;
    try {
      const { data } = await sb.auth.getSession();
      if (!data || !data.session) { demo('demo'); return draw(); }
      const [c, i] = await Promise.all([
        sb.from('cameras').select('id,name_ar,name_en,lat,lng'),
        sb.from('incidents').select('id,camera_id,created_at,severity,operator_verdict').order('created_at', { ascending: false }).limit(5000)
      ]);
      if (c.error || i.error) return;                       // keep what is shown now
      const places = (c.data || []).filter(x => x.lat != null && x.lng != null)
        .map(x => ({ id: x.id, name_ar: x.name_ar || x.id, name_en: x.name_en || x.id, lat: +x.lat, lng: +x.lng }));
      const inc = (i.data || []).filter(x => x.operator_verdict !== 'not_accident' && places.some(p => p.id === x.camera_id))
        .map(x => ({ id: x.id, place_id: x.camera_id, created_at: x.created_at, severity: WEIGHT[x.severity] ? x.severity : 'low' }));
      if (inc.length) SRC = { places, inc, mode: 'real' }; else demo('noReal');
      draw();
    } catch (e) {}
  };

  let map = null, on = false, days = 365, showAll = false, heat = null, dots = null;
  const groups = new Set();                                  // route + station layers made by app.js

  /* catch the map when app.js creates it, and remember its route layers */
  LF.Map.addInitHook(function () {
    if (this.getContainer().id !== 'map') return;
    map = this;
    map.on('layeradd', e => {
      if (e.layer instanceof LF.LayerGroup && !(e.layer instanceof LF.FeatureGroup) && e.layer !== dots) groups.add(e.layer);
    });
  });

  /* count the accidents of each place inside the chosen period */
  const summary = () => {
    const from = Date.now() - days * 864e5;
    const rows = SRC.places.map(p => ({ p, n: 0, high: 0, medium: 0, low: 0, score: 0 }));
    const by = Object.fromEntries(rows.map(r => [r.p.id, r]));
    SRC.inc.forEach(x => {
      const r = by[x.place_id];
      if (!r || !WEIGHT[x.severity] || new Date(x.created_at) < from) return;
      r.n++; r[x.severity]++; r.score += WEIGHT[x.severity];
    });
    return rows.filter(r => r.n).sort((a, b) => b.score - a.score || b.n - a.n);
  };

  const css = document.createElement('style');
  css.textContent = `
    #hmTabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}
    #hmTabs button,#hmSide .hm-per button,#hmMore{min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#ffffff12;color:var(--ink);font-weight:700}
    #hmTabs button[aria-pressed=true],#hmSide .hm-per button[aria-pressed=true]{background:var(--red);color:#fff}
    #v-map.hm .leaflet-marker-pane,#v-map.hm .leaflet-tooltip-pane,#v-map.hm .grid2>.panel:not(#hmSide),#v-map.hm .title .note{display:none}
    #v-map.hm .title h2:not(#hmTitle),#v-map:not(.hm) #hmTitle,#v-map:not(.hm) #hmSide,#v-map:not(.hm) #hmNote,#v-map:not(.hm) #hmKey{display:none}
    #hmNote.real{background:#2FBF7120;color:var(--green)}
    #hmNote{margin:0 0 14px;padding:10px 14px;border-radius:12px;background:#F5C84220;color:var(--yellow);font-size:14px;font-weight:600}
    #hmKey{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--panel);font-size:13px;color:var(--muted)}
    #hmKey i{flex:1;height:8px;border-radius:9px;background:linear-gradient(to right,#4b2a8c,#b3246b,#E3242B,#F07A1A,#FFE27A)}
    html[lang=ar] #hmKey i{background:linear-gradient(to left,#4b2a8c,#b3246b,#E3242B,#F07A1A,#FFE27A)}
    #hmSide .hm-per{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:10px 0 20px}
    #hmSide .hm-per button{padding:0 4px;font-size:14px}
    #hmSide .hm-num{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:22px}
    #hmSide .hm-num b{display:block;font-size:26px;line-height:1.2}
    #hmSide .hm-num span{font-size:13px;color:var(--muted)}
    #hmSide .hm-num em{display:inline-block;width:9px;height:9px;border-radius:9px;margin-inline-end:5px}
    #hmSide .hm-row{display:block;width:100%;text-align:start;border:0;background:none;color:var(--ink);padding:10px 8px;border-radius:12px}
    #hmSide .hm-row:hover{background:#ffffff0d}
    #hmSide .hm-row>span{display:flex;justify-content:space-between;gap:10px;font-size:15px}
    #hmSide .hm-row small{color:var(--muted);white-space:nowrap}
    #hmSide .hm-bar{display:flex;gap:2px;height:8px;margin-top:7px}
    #hmSide .hm-bar i{border-radius:3px}
    #hmMore{width:100%;margin-top:8px}`;
  document.head.append(css);

  const sec = document.querySelector('#v-map');
  const h2 = Object.assign(document.createElement('h2'), { id: 'hmTitle' });   // own title, so app.js can't overwrite it
  sec.querySelector('.title h2').after(h2);
  const grid = sec.querySelector('.grid2');
  const tabs = Object.assign(document.createElement('div'), { id: 'hmTabs' });
  const note = Object.assign(document.createElement('p'), { id: 'hmNote' });
  const side = Object.assign(document.createElement('div'), { id: 'hmSide', className: 'panel pad' });
  const key = Object.assign(document.createElement('div'), { id: 'hmKey' });
  grid.before(tabs, note);
  grid.append(side);
  grid.querySelector('.mapwrap').append(key);

  const pop = r => `<b>${name(r.p)}</b><br>${t('acc')}: ${r.n}<br>` + SEV.map(s => `${t(s)}: ${r[s]}`).join('<br>');

  const draw = () => {
    tabs.innerHTML = ['route', 'heat'].map(k => `<button type="button" data-hm="${k}" aria-pressed="${on === (k === 'heat')}">${t(k)}</button>`).join('');
    sec.classList.toggle('hm', on);
    h2.textContent = t('heat');
    if (!on) return;

    const rows = summary(), max = rows.length ? rows[0].score : 1, sum = k => rows.reduce((a, r) => a + r[k], 0);
    note.textContent = t(SRC.mode);
    note.classList.toggle('real', SRC.mode === 'real');
    key.innerHTML = `<span>${t('lowL')}</span><i></i><span>${t('highL')}</span>`;
    side.innerHTML = `<strong>${t('period')}</strong>
      <div class="hm-per">${PERIODS.map(d => `<button type="button" data-days="${d}" aria-pressed="${d === days}">${t(d)}</button>`).join('')}</div>
      <div class="hm-num"><div><b>${sum('n')}</b><span>${t('total')}</span></div>${SEV.map(s => `<div><b>${sum(s)}</b><span><em style="background:${COLOR[s]}"></em>${t(s)}</span></div>`).join('')}</div>
      <strong>${t('rank')}</strong><p class="note" style="margin:2px 0 8px">${t('how')}</p>` +
      (rows.length ? rows.slice(0, showAll ? 99 : 5).map(r => `<button type="button" class="hm-row" data-place="${r.p.id}">
        <span><b>${name(r.p)}</b><small>${t('acc')} ${r.n} · ${r.score} ${t('pts')}</small></span>
        <div class="hm-bar" style="width:${r.score / max * 100}%">${SEV.filter(s => r[s]).map(s => `<i style="flex:${r[s] * WEIGHT[s]};background:${COLOR[s]}"></i>`).join('')}</div></button>`).join('') : `<p class="note">${t('none')}</p>`) +
      (rows.length > 5 ? `<button type="button" id="hmMore">${t(showAll ? 'less' : 'all')}</button>` : '');

    if (!map) return;
    /* heat colours: the most dangerous place of the period = the hottest colour */
    const pts = rows.map(r => [r.p.lat, r.p.lng, r.score / max]);
    if (!heat) {
      map.createPane('heat').style.zIndex = 430;
      map.getPane('heat').style.pointerEvents = 'none';
      map.createPane('heatPop').style.zIndex = 700;
      const dotPane = map.createPane('heatDots'); dotPane.style.zIndex = 440;
      heat = LF.heatLayer(pts, { pane: 'heat', radius: 26, blur: 22, maxZoom: 6, minOpacity: .25, gradient: { .15: '#4b2a8c', .4: '#b3246b', .6: '#E3242B', .8: '#F07A1A', 1: '#FFE27A' } });
      dots = LF.layerGroup();
    }
    heat.setLatLngs(pts);
    dots.clearLayers();
    rows.forEach(r => {
      const m = LF.circleMarker([r.p.lat, r.p.lng], { pane: 'heatDots', renderer: dots.svg || (dots.svg = LF.svg({ pane: 'heatDots' })), radius: 13, stroke: false, fillColor: '#fff', fillOpacity: 0 });
      m.bindTooltip(() => pop(r), { pane: 'heatPop', className: 'tip', direction: 'top' }).addTo(dots);
      m.placeId = r.p.id;
    });
    if (!map.hasLayer(heat)) { heat.addTo(map); dots.addTo(map); }
  };

  const setMode = v => {
    if (v === on) return;
    on = v;
    if (map) groups.forEach(g => on ? g.remove() : g.addTo(map));
    if (!on && heat) { heat.remove(); dots.remove(); }
    draw();
    if (on) load();                                        // fresh numbers every time the tab opens
    if (!map) return;
    map.invalidateSize();
    map.fitBounds(on ? [[31.8, 35.65], [32.62, 36.3]] : [[31.75, 35.75], [32.45, 36.35]]);
  };

  tabs.addEventListener('click', e => { const b = e.target.closest('[data-hm]'); if (b) setMode(b.dataset.hm === 'heat'); });
  side.addEventListener('click', e => {
    const d = e.target.closest('[data-days]'), p = e.target.closest('[data-place]');
    if (d) { days = +d.dataset.days; draw(); }
    else if (e.target.id === 'hmMore') { showAll = !showAll; draw(); }
    else if (p && map) {
      const x = SRC.places.find(q => q.id === p.dataset.place);
      map.setView([x.lat, x.lng], 11);
      dots.eachLayer(m => m.placeId === x.id && m.openTooltip());
    }
  });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
