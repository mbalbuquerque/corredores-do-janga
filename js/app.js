'use strict';const d=window.ECJ,$=s=>document.querySelector(s);function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}function link(text,url){const a=el('a',text,'cta');a.href=url;return a}function cards(id,items){const root=$(id);root.replaceChildren();items.forEach(x=>{const a=el('article','','card');if(x.image){const im=el('img');im.src=x.image;im.alt='Imagem ilustrativa';im.loading='lazy';a.append(im)}const c=el('div','','content');c.append(el('small',x.tag),el('h3',x.title),el('p',x.text));if(x.url)c.append(link('Saiba mais',x.url));if(x.instagram&&/^[\w.]+$/.test(x.instagram))c.append(link('@'+x.instagram,'https://instagram.com/'+x.instagram));a.append(c);root.append(a)})}cards('#training',d.training);cards('#special',d.special);cards('#challenges',d.challenges);cards('#athletes',d.athletes);cards('#quotes',d.quotes);cards('#gallery', d.gallery);let index=0;function show(i){index=(i+d.slides.length)%d.slides.length;const s=d.slides[index],slide=el('div','','slide'),content=el('div');slide.style.backgroundImage=`url('${s.image}')`;content.append(el('small','CORREDORES DO JANGA'),el('h1',s.title),el('p',s.text),link('Conheça a equipe',s.link));slide.append(content);$('#slides').replaceChildren(slide);$('#dots').replaceChildren();d.slides.forEach((_,j)=>{const b=el('button');b.setAttribute('aria-label','Slide '+(j+1));b.setAttribute('aria-current',String(j===index));b.onclick=()=>show(j);$('#dots').append(b)})}show(0);$('.prev').onclick=()=>show(index-1);$('.next').onclick=()=>show(index+1);/* CARROSSEL AUTOMÁTICO */

setInterval(() => {

    if (!document.hidden &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches) {

        show(index + 1);

    }

}, 5000);$('#menu').onclick=()=>{$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String($('#nav').classList.contains('open')))};$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};if(localStorage.getItem('theme')==='dark')document.body.classList.add('dark');$('#theme').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')};$('#filters').onclick=e=>{if(!e.target.dataset.cat)return;document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===e.target)));cards('#athletes',d.athletes.filter(a=>e.target.dataset.cat==='Todos'||a.tag===e.target.dataset.cat))};$('#calc').onsubmit=e=>{e.preventDefault();const km=+$('#km').value,min=+$('#minutes').value;if(!(km>0&&min>0))return;const sec=Math.round(min*60/km);$('#result').textContent=`Pace: ${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')} min/km • ${(km*60/min).toFixed(2)} km/h`};$('#contactText').textContent='Fale com a organização pelos canais oficiais.';if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(console.warn);

/* =========================================
   LIGHTBOX — GALERIA ECJ
========================================= */

function initGalleryModal() {

    const gallery = document.querySelector('#gallery');
    const modal = document.querySelector('#galleryModal');

    if (!gallery || !modal) return;

    const modalImage = document.querySelector('#galleryModalImage');
    const modalTitle = document.querySelector('#galleryModalTitle');
    const counter = document.querySelector('#galleryCounter');

    let photos = [];
    let currentIndex = 0;
    let touchStartX = 0;
    let previousFocus = null;

    function getPhotos() {

        return Array.from(
            gallery.querySelectorAll('.card')
        ).filter(card => card.querySelector('img'));

    }

    function showPhoto(index) {

        if (!photos.length) return;

        currentIndex =
            (index + photos.length) % photos.length;

        const card = photos[currentIndex];
        const image = card.querySelector('img');
        const title = card.querySelector('h3');

        modalImage.src = image.currentSrc || image.src;

        modalTitle.textContent =
            title?.textContent || 'Corredores do Janga';

        modalImage.alt = modalTitle.textContent;

        counter.textContent =
            `${currentIndex + 1} / ${photos.length}`;

    }

    function openGallery(card) {

        photos = getPhotos();

        const index = photos.indexOf(card);

        if (index === -1) return;

        previousFocus = card;

        showPhoto(index);

        modal.showModal();

        document.body.classList.add('gallery-open');

    }

    function closeGallery() {

        modal.close();

    }

    function nextPhoto() {

        showPhoto(currentIndex + 1);

    }

    function previousPhoto() {

        showPhoto(currentIndex - 1);

    }

    /* ABRIR FOTOGRAFIA */

    gallery.addEventListener('click', event => {

        const card = event.target.closest('.card');

        if (card) openGallery(card);

    });

    /* ACESSIBILIDADE */

    getPhotos().forEach(card => {

        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');

    });

    gallery.addEventListener('keydown', event => {

        const card = event.target.closest('.card');

        if (
            card &&
            (event.key === 'Enter' || event.key === ' ')
        ) {

            event.preventDefault();

            openGallery(card);

        }

    });

    /* BOTÕES */

    document.querySelector('#galleryClose')
        .addEventListener('click', closeGallery);

    document.querySelector('#galleryNext')
        .addEventListener('click', nextPhoto);

    document.querySelector('#galleryPrev')
        .addEventListener('click', previousPhoto);

    /* TECLADO */

    modal.addEventListener('keydown', event => {

        if (event.key === 'ArrowRight') {

            event.preventDefault();

            nextPhoto();

        }

        if (event.key === 'ArrowLeft') {

            event.preventDefault();

            previousPhoto();

        }

    });

    /* FECHAR AO CLICAR FORA */

    modal.addEventListener('click', event => {

        if (event.target === modal) {

            closeGallery();

        }

    });

    modal.addEventListener('close', () => {

        document.body.classList.remove('gallery-open');

        modalImage.removeAttribute('src');

        previousFocus?.focus();

    });

    /* GESTOS NO SMARTPHONE */

    modalImage.addEventListener('touchstart', event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    modalImage.addEventListener('touchend', event => {

        const touchEndX =
            event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (difference > 50) nextPhoto();

        if (difference < -50) previousPhoto();

    }, { passive: true });

}

/* INICIALIZAÇÃO */

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initGalleryModal
    );

} else {

    initGalleryModal();

}

/* =========================================
   PARCEIROS OFICIAIS — ECJ
========================================= */

function renderPartners() {

    const container =
        document.querySelector('#partnersGrid');

    if (!container) return;

    if (typeof d === 'undefined' || !d.partners) return;

    container.replaceChildren();

    d.partners.forEach(partner => {

        const card = document.createElement('article');

        card.className = 'partner-card';

        const logo = document.createElement('div');

        logo.className = 'partner-logo';

        const image = document.createElement('img');

        image.src = partner.image;
        image.alt = partner.title;
        image.loading = 'lazy';

        image.addEventListener('error', () => {

            const placeholder =
                document.createElement('span');

            placeholder.className = 'partner-placeholder';
            placeholder.textContent = partner.title;

            logo.replaceChildren(placeholder);

        }, { once: true });

        logo.appendChild(image);

        const content = document.createElement('div');

        content.className = 'partner-content';

        const title = document.createElement('h3');

        title.textContent = partner.title;

        const description = document.createElement('p');

        description.textContent = partner.text;

        content.append(title, description);

        const username = String(partner.instagram || '')
            .trim()
            .replace(/^@/, '');

        if (/^[a-zA-Z0-9._]{1,30}$/.test(username)) {

            const link = document.createElement('a');

            link.className = 'partner-instagram';

            link.href =
                `https://www.instagram.com/${username}/`;

            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            link.textContent = 'Instagram ↗';

            link.setAttribute(
                'aria-label',
                `Instagram de ${partner.title}`
            );

            content.appendChild(link);

        }

        card.append(logo, content);

        container.appendChild(card);

    });

}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        renderPartners
    );

} else {

    renderPartners();

}

/* =========================================
   WHATSAPP OFICIAL — CJ
========================================= */

function getWhatsAppLink() {

    const phone = d.whatsapp;

    const message = encodeURIComponent(
        'Olá! Gostaria de saber mais sobre os Corredores do Janga.'
    );

    return `https://wa.me/${phone}?text=${message}`;

}

function initWhatsApp() {

    document.querySelectorAll('[data-whatsapp]')
        .forEach(link => {

            link.href = getWhatsAppLink();
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

        });

}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initWhatsApp
    );

} else {

    initWhatsApp();

}

/* =========================================
   CARROSSEL DE DEPOIMENTOS — ECJ
========================================= */

function initQuotesCarousel() {

    const container = document.querySelector('#quotes');

    if (!container) return;

    const quoteCards = Array.from(
        container.querySelectorAll('.card')
    );

    if (!quoteCards.length) return;

    let currentQuote = 0;

    function showQuote(index) {

        quoteCards.forEach((card, i) => {

            card.classList.toggle(
                'active',
                i === index
            );

        });

    }

    // Exibir o primeiro depoimento

    showQuote(currentQuote);

    if (quoteCards.length === 1) return;

    // Alternar a cada 5 segundos

    setInterval(() => {

        if (
            document.hidden ||
            container.matches(':hover, :focus-within') ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) return;

        currentQuote =
            (currentQuote + 1) % quoteCards.length;

        showQuote(currentQuote);

    }, 5000);

}

/* INICIALIZAÇÃO */

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initQuotesCarousel
    );

} else {

    initQuotesCarousel();

}

/* =========================================
   CALCULADORA DE HIDRATAÇÃO ECJ
========================================= */

function initHydrationCalculator() {

    const form = document.getElementById(
        'hydrationCalc'
    );

    const weightInput = document.getElementById(
        'hydrationWeight'
    );

    const result = document.getElementById(
        'hydrationResult'
    );

    if (!form || !weightInput || !result) return;

    form.addEventListener('submit', function (event) {

        event.preventDefault();

        const weight = Number(weightInput.value);

        if (
            !Number.isFinite(weight) ||
            weight <= 0 ||
            weight > 300
        ) {
            result.textContent =
                'Informe um peso válido.';
            return;
        }

        const ml = Math.round(weight * 35);
        const liters = ml / 1000;
        const glasses = Math.round(ml / 250);

        result.innerHTML = `
            <span class="hydration-value">
                ${liters.toLocaleString('pt-BR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })} L
            </span>

            <span class="hydration-detail">
                Referência diária estimada
            </span>

            <span class="hydration-detail">
                ${ml.toLocaleString('pt-BR')} ml por dia
            </span>

            <span class="hydration-detail">
                Aproximadamente ${glasses} copos de 250 ml
            </span>
        `;

    });

}

initHydrationCalculator();