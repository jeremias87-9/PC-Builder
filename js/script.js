const money = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', maximumFractionDigits: 0
});

// Cada opción se vincula con su grupo de ofertas en precios.js.
const components = [
  { id:'cpu', name:'Procesador', subtitle:'El cerebro de la computadora', image:'img/procesador.webp', options:[
    {name:'AMD Ryzen 5 4500',socket:'AM4'},
    {name:'AMD Ryzen 5 5600G',socket:'AM4'},
    {name:'AMD Ryzen 5 5600GT',socket:'AM4'},
    {name:'AMD Ryzen 7 5700G',socket:'AM4'},
    {name:'AMD Ryzen 5 7600',socket:'AM5'},
    {name:'AMD Ryzen 5 7500F',socket:'AM5'},
    {name:'Intel Core i3-12100F',socket:'LGA1700'},
    {name:'Intel Core i5-12400F',socket:'LGA1700'},
    {name:'Intel Core i5-14400F',socket:'LGA1700'}
  ]},
  { id:'motherboard', name:'Placa madre', subtitle:'Conecta todos los componentes', image:'img/placa-madre.webp', options:[
    {name:'A520M (AM4 - DDR4)',socket:'AM4',memory:'DDR4'},
    {name:'B450M (AM4 - DDR4)',socket:'AM4',memory:'DDR4'},
    {name:'B550M (AM4 - DDR4)',socket:'AM4',memory:'DDR4'},
    {name:'B650M (AM5 - DDR5)',socket:'AM5',memory:'DDR5'},
    {name:'B850M (AM5 - DDR5)',socket:'AM5',memory:'DDR5'},
    {name:'H610M (LGA1700 - DDR4)',socket:'LGA1700',memory:'DDR4'},
    {name:'B760M (LGA1700 - DDR4)',socket:'LGA1700',memory:'DDR4'},
    {name:'B760M (LGA1700 - DDR5)',socket:'LGA1700',memory:'DDR5'}
  ]},
  { id:'ram', name:'Memoria RAM', subtitle:'Ayuda a trabajar con varias tareas', image:'img/memoria-ram.webp', options:[
    {name:'8 GB DDR4 3200 MHz',memory:'DDR4'},
    {name:'16 GB DDR4 (2 × 8 GB)',memory:'DDR4'},
    {name:'32 GB DDR4 (2 × 16 GB)',memory:'DDR4'},
    {name:'16 GB DDR5 (2 × 8 GB)',memory:'DDR5'},
    {name:'32 GB DDR5 (2 × 16 GB)',memory:'DDR5'},
    {name:'64 GB DDR5 (2 × 32 GB)',memory:'DDR5'}
  ]},
  { id:'storage', name:'Almacenamiento', subtitle:'Donde se guardan Windows, juegos y archivos', image:'img/ssd.webp', options:[
    {name:'SSD SATA 480 GB'},
    {name:'SSD SATA 1 TB'},
    {name:'SSD NVMe 500 GB'},
    {name:'SSD NVMe 1 TB PCIe 4.0'},
    {name:'SSD NVMe 2 TB PCIe 4.0'},
    {name:'HDD 2 TB 7200 RPM'}
  ]},
  { id:'gpu', name:'Placa de video', subtitle:'Importante para juegos y tareas gráficas', image:'img/placa-de-video.webp', options:[
    {name:'Gráficos integrados / sin placa dedicada',included:true},
    {name:'AMD Radeon RX 6600 8 GB'},
    {name:'AMD Radeon RX 7600 8 GB'},
    {name:'AMD Radeon RX 9060 XT 16 GB'},
    {name:'NVIDIA GeForce RTX 4060 8 GB'},
    {name:'NVIDIA GeForce RTX 5060 8 GB'},
    {name:'NVIDIA GeForce RTX 5070 12 GB'}
  ]},
  { id:'psu', name:'Fuente de alimentación', subtitle:'Entrega energía a la computadora', image:'img/fuente.webp', options:[
    {name:'550 W 80 Plus Bronze'},
    {name:'650 W 80 Plus Bronze'},
    {name:'750 W 80 Plus Gold'},
    {name:'850 W 80 Plus Gold'},
    {name:'1000 W 80 Plus Gold'}
  ]},
  { id:'case', name:'Gabinete', subtitle:'La estructura que contiene las piezas', image:'img/gabinete.webp', options:[
    {name:'Gabinete compacto mATX'},
    {name:'Gabinete ATX con frente mesh'},
    {name:'Gabinete gamer con 3 ventiladores'},
    {name:'Gabinete panorámico doble vidrio'}
  ]},
  { id:'cooler', name:'Refrigeración', subtitle:'Mantiene temperaturas adecuadas', image:'img/cooler.webp', options:[
    {name:'Cooler de fábrica / incluido',included:true},
    {name:'Cooler torre 120 mm'},
    {name:'Water cooler 240 mm'},
    {name:'Water cooler 360 mm'}
  ]}
];

const byId = id => document.getElementById(id);
const selected = Object.fromEntries(components.map(part => [part.id, 0]));
const preferences = new Map();
const stores = [...new Set(ofertas.map(offer => offer.store))].sort();
const list = byId('component-list');
const toast = byId('toast');
let toastTimeout;
let store = '';
let refreshVersion = 0;
const localPrices = document.documentElement.hasAttribute('data-live-prices');

function getSelectedOption(partId) {
  return components.find(part => part.id === partId).options[selected[partId]];
}

function getQuote(part, index = selected[part.id]) {
  const key = part.id + '-' + index;
  const matches = ofertas.filter(o => o.group === key && (!store || o.store === store))
    .sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  const available = matches.filter(o => o.status === 'published' && o.price > 0);
  const best = available.find(o => o.url === preferences.get(key)) || available[0];
  const included = !!part.options[index].included;
  const price = included ? 0 : best?.price;
  const label = included ? 'Sin costo adicional' : best ? money.format(price) :
    matches.some(o => o.status === 'unavailable') ? 'Sin stock registrado' : 'Sin cotización';
  return { best, price, label, included, matches };
}

function dateLabel(iso) {
  return iso.split('-').reverse().join('/');
}

function renderComponents() {
  list.innerHTML = components.map((part, i) => `
    <article class="part-card">
      <img class="part-image" src="${part.image}" alt="" loading="lazy">
      <div class="part-content">
        <div class="part-top"><div><span class="part-number">COMPONENTE ${String(i+1).padStart(2,'0')}</span>
        <h3>${part.name}</h3><p>${part.subtitle}</p></div></div>
        <label class="sr-only" for="select-${part.id}">Elegir ${part.name}</label>
        <select id="select-${part.id}"></select>
        <div class="part-bottom"><span class="price" id="price-${part.id}"></span>
          <a class="product-link" id="link-${part.id}" target="_blank" rel="noopener noreferrer"></a></div>
        <small class="offer-note" id="note-${part.id}"></small>
        <a class="product-link" href="#comparador" data-compare="${part.id}">Comparar tiendas</a>
      </div></article>`).join('');
  for (const part of components) {
    byId('select-' + part.id).addEventListener('change', event => {
      selected[part.id] = Number(event.target.value);
      byId('compare-category').value = part.id;
      resetRefresh();
      update();
    });
  }
  for (const link of list.querySelectorAll('[data-compare]')) {
    link.addEventListener('click', () => {
      byId('compare-category').value = link.dataset.compare;
      resetRefresh();
      updatePriceFinder();
    });
  }
  update();
}

function updatePart(part) {
  const select = byId('select-' + part.id);
  const entries = part.options.map((option, index) => ({option, index, quote:getQuote(part, index)}));
  entries.sort((a,b) => (a.quote.price ?? Infinity) - (b.quote.price ?? Infinity));
  select.replaceChildren();
  for (const {option, index, quote} of entries) {
    if (store && !quote.included && !quote.matches.length && index !== selected[part.id]) continue;
    select.add(new Option(option.name + ' — ' + quote.label, String(index)));
  }
  select.value = String(selected[part.id]);
  const {best, label, included} = getQuote(part);
  byId('price-' + part.id).textContent = label;
  const link = byId('link-' + part.id);
  link.hidden = !best;
  if (best) {
    link.href = best.url;
    link.textContent = 'Ver en ' + best.store + ' ↗';
  } else {
    link.removeAttribute('href');
  }
  byId('note-' + part.id).textContent = best
    ? best.model + ' · Consulta ' + dateLabel(best.checked)
    : included ? '' : 'Esta selección queda fuera del importe hasta tener una publicación disponible.';
}

function updateSummary() {
  const rows = [];
  let total = 0;
  let missing = 0;
  for (const part of components) {
    const quote = getQuote(part);
    if (quote.price === undefined) missing++;
    else total += quote.price;
    const row = document.createElement('div');
    row.className = 'breakdown-row';
    const name = document.createElement('span');
    name.textContent = part.name + (quote.best ? ' · ' + quote.best.store : '');
    const value = document.createElement('span');
    value.textContent = quote.label;
    row.append(name, value);
    rows.push(row);
  }
  byId('breakdown-list').replaceChildren(...rows);
  byId('total-label').textContent = missing
    ? 'Subtotal · ' + missing + (missing === 1 ? ' pieza sin cotizar' : ' piezas sin cotizar')
    : 'Total según las ofertas elegidas';
  byId('total-price').textContent = money.format(total);
}

function showOffer(offer, part, best) {
  const card = document.createElement('article');
  card.className = 'offer-card';
  const heading = document.createElement('h4');
  heading.textContent = offer.store;
  const model = document.createElement('p');
  model.textContent = offer.model;
  const price = document.createElement('strong');
  const available = offer.status === 'published' && offer.price > 0;
  price.textContent = available ? money.format(offer.price) : 'Sin stock registrado';
  const source = document.createElement('a');
  source.className = 'offer-note';
  source.href = offer.source;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.textContent = 'Seguimiento Gamer · consulta ' + dateLabel(offer.checked);
  card.append(heading, model, price, source);
  if (available) {
    const link = document.createElement('a');
    link.href = offer.url;
    link.className = 'product-link';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir ficha en ' + offer.store + ' ↗';
    const use = document.createElement('button');
    use.type = 'button';
    use.className = 'btn-secondary';
    use.disabled = offer === best;
    use.textContent = use.disabled ? 'Incluida en el presupuesto' : 'Usar este precio';
    use.addEventListener('click', () => {
      preferences.set(offer.group, offer.url);
      update();
    });
    card.append(link, use);
  }
  return card;
}

function updatePriceFinder() {
  const part = components.find(p => p.id === byId('compare-category').value);
  const option = getSelectedOption(part.id);
  const {matches, best, included} = getQuote(part);
  byId('compare-target').textContent = option.name;
  const current = components.map(p => {
    const line = document.createElement('span');
    line.textContent = p.name + ' · ' + (getQuote(p).best?.model || getSelectedOption(p.id).name);
    return line;
  });
  byId('compare-current').replaceChildren(...current);
  const results = byId('retailer-links');
  results.replaceChildren(...matches.map(o => showOffer(o, part, best)));
  if (!matches.length) results.textContent = included ? 'Esta opción no requiere una compra por separado.'
    : 'Sin publicaciones registradas para esta selección' + (store ? ' en ' + store : '') + '.';
  byId('refresh-prices').hidden = !localPrices || !matches.length;
}

function resetRefresh() {
  refreshVersion++;
  byId('refresh-prices').disabled = false;
  byId('refresh-status').textContent = '';
}

byId('refresh-prices').addEventListener('click', async () => {
  const version = ++refreshVersion;
  const category = byId('compare-category').value;
  const key = category + '-' + selected[category];
  byId('refresh-prices').disabled = true;
  byId('refresh-status').textContent = 'Consultando las publicaciones…';
  try {
    const params = new URLSearchParams({ group:key, store });
    const response = await fetch('api/precios?' + params, {cache:'no-store'});
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (version !== refreshVersion) return;
    for (const change of data.updated) {
      for (const offer of ofertas.filter(o => o.source === change.source)) {
        Object.assign(offer, change);
      }
    }
    update();
    byId('refresh-status').textContent = data.failed
      ? 'Consultas actualizadas: ' + data.updated.length + '. Sin respuesta: ' + data.failed + '. Se conserva su última consulta.'
      : 'Consulta completada. Revisá el precio final en la tienda.';
  } catch {
    if (version === refreshVersion) byId('refresh-status').textContent = 'No se pudo actualizar. Se muestra la última consulta guardada.';
  } finally {
    if (version === refreshVersion) byId('refresh-prices').disabled = false;
  }
});

function update() {
  components.forEach(updatePart);
  updateSummary();
  updateCompatibility();
  updatePriceFinder();
}

for (const id of ['store-filter','compare-store']) {
  const select = byId(id);
  select.add(new Option('Todas las tiendas', ''));
  stores.forEach(name => select.add(new Option(name,name)));
  select.addEventListener('change', () => {
    store = select.value;
    byId('store-filter').value = byId('compare-store').value = store;
    resetRefresh();
    update();
  });
}
byId('compare-category').addEventListener('change', () => { resetRefresh(); updatePriceFinder(); });
byId('copy-model-button').addEventListener('click', async () => {
  const part = components.find(p => p.id === byId('compare-category').value);
  const name = getQuote(part).best?.model || getSelectedOption(part.id).name;
  try { await navigator.clipboard.writeText(name); showToast('Modelo copiado'); }
  catch { showToast(name); }
});

function getConfigurationText() {
  const lines = ['PC BUILDER — MI CONFIGURACIÓN'];
  for (const part of components) {
    const {best, label} = getQuote(part);
    const detail = best ? best.model + ' · ' + best.store + ' · ' + dateLabel(best.checked)
      : getSelectedOption(part.id).name;
    lines.push(part.name + ': ' + detail + ' — ' + label);
    if (best) lines.push(best.url);
  }
  lines.push(byId('total-label').textContent + ': ' + byId('total-price').textContent);
  return lines.join('\n');
}
function updateCompatibility(){
  const cpu=getSelectedOption('cpu'), motherboard=getSelectedOption('motherboard'), ram=getSelectedOption('ram'), messages=[];
  if(cpu&&motherboard&&cpu.socket!==motherboard.socket)messages.push({type:'error',text:`Procesador y placa madre incompatibles: ${cpu.name} utiliza socket ${cpu.socket}, pero la placa corresponde a ${motherboard.socket}.`});
  else if(cpu&&motherboard)messages.push({type:'success',text:`Procesador y placa madre: socket ${cpu.socket} compatible. Revisá la versión de BIOS indicada por el fabricante.`});
  if(motherboard&&ram&&motherboard.memory!==ram.memory)messages.push({type:'error',text:`Memoria RAM incompatible: la placa madre seleccionada utiliza ${motherboard.memory}, pero elegiste ${ram.memory}.`});
  else if(motherboard&&ram)messages.push({type:'success',text:`Memoria RAM: ${ram.memory} compatible con la placa madre.`});
  const panel=document.getElementById('compatibility-panel'),summary=document.getElementById('compatibility-summary'),items=document.getElementById('compatibility-list'),errors=messages.filter(m=>m.type==='error');
  panel.classList.toggle('has-errors',errors.length>0);panel.classList.toggle('is-compatible',errors.length===0);
  summary.textContent=errors.length?`Se encontraron ${errors.length} incompatibilidad${errors.length===1?'':'es'}. Revisá las advertencias antes de comprar.`:'Por ahora, los componentes principales seleccionados son compatibles.';
  items.innerHTML=messages.map(m=>`<li class="compatibility-${m.type}"><span aria-hidden="true">${m.type==='error'?'!':'✓'}</span><p>${m.text}</p></li>`).join('');
}
function showToast(message){toast.textContent=message;toast.classList.add('show');window.clearTimeout(toastTimeout);toastTimeout=window.setTimeout(()=>toast.classList.remove('show'),2400);}
document.getElementById('copy-button').addEventListener('click',async()=>{const text=getConfigurationText();try{await navigator.clipboard.writeText(text);showToast('¡Configuración copiada!');}catch(error){const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();const copied=document.execCommand('copy');area.remove();showToast(copied?'¡Configuración copiada!':'No se pudo copiar; seleccioná el resumen.');}});
byId('reset-button').addEventListener('click', () => {
  preferences.clear();
  store = '';
  byId('store-filter').value = byId('compare-store').value = '';
  byId('compare-category').value = 'cpu';
  components.forEach(part => {selected[part.id] = 0;});
  resetRefresh();
  update();
  showToast('Selección restablecida');
});
renderComponents();
