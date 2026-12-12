'use strict';
(function(root){
const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const reply=(text,links=[])=>({text,links});
const format=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function answer(question,d){
 const n=normalize(question).replace(/(\d),(\d)/g,'$1.$2');
 const wa={label:'Falar com administrador',url:'https://wa.me/'+d.whatsapp};
const contact = () => reply(

    'Quer falar com nossa equipe? 🧡💙\n\n' +

    'Entre em contato com nosso administrador ' +
    'pelo WhatsApp ou acompanhe nossas redes sociais.',

    [
        {
            label: '💬 WhatsApp oficial',
            url: 'https://wa.me/' + d.whatsapp
        },
        {
            label: '📸 Instagram oficial',
            url: d.instagram
        },
        {
            label: '🏃 Clube no Strava',
            url: d.strava
        },
        {
            label: '🎵 Spotify oficial',
            url: d.spotify
},
    ]

);
 const listing=(items,heading,anchor)=>reply(heading+'\n'+(items||[]).map(x=>[x.title,x.tag,x.text].filter(Boolean).join(' — ')).join('\n'),[{label:'Ver na home',url:anchor}]);
 if(/dor|lesao|desmaio|falta de ar|dor no peito/.test(n))return reply('Não consigo avaliar sintomas. Interrompa o exercício se sentir dor ou mal-estar e procure avaliação profissional. Dor no peito, desmaio ou falta de ar intensa exigem atendimento urgente.');
 const km=n.match(/(\d+(?:\.\d+)?)\s*km\b/); const time=n.match(/(\d+(?:\.\d+)?)\s*(?:minutos?|min)\b/); const pace=n.match(/(\d+):([0-5]\d)\s*(?:min\s*\/\s*km|\/km|de pace)?/);
 if(km&&time&&+km[1]>0&&+time[1]>0){const s=Math.round(+time[1]*60/+km[1]);return reply(`Seu pace é ${format(s)} min/km.`);}
 if(km&&pace&&/pace|previs|tempo de prova/.test(n)&&+km[1]>0){const s=Math.round(+km[1]*(+pace[1]*60+ +pace[2]));if(s>0)return reply(`Tempo estimado: ${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}min ${s%60}s, mantendo o ritmo informado.`);}
 if(/pace|ritmo|calcular/.test(n))return reply('Informe distância e tempo, por exemplo: corri 5 km em 30 minutos. Para estimar uma prova, escreva: 10 km com pace 6:00.',[{label:'Calculadora da home',url:'#pace'}]);
 if(/parceir|patrocin|tavares|arena|ali moda|livia|prime/.test(n)){const all=d.partners||[];const found=all.filter(x=>normalize(x.title).split(' ').some(w=>w.length>3&&n.includes(w)));const items=found.length?found:all;return reply(items.map(x=>x.title+' — '+x.text).join('\n'),items.filter(x=>/^[\w.]+$/.test(x.instagram)).map(x=>({label:x.title,url:'https://www.instagram.com/'+x.instagram+'/'})));}
 /* REDES SOCIAIS OFICIAIS — ECJ */

if (/instagram|insta\b|strava|redes?\s+sociais?|rede social|midias sociais|canais oficiais/.test(n)) {

    return reply(

        'Fique conectado com nosso bonde! 🧡💙\n\n' +

        'Acompanhe nossos treinos, eventos, ' +
        'fotografias e conquistas pelos canais ' +
        'oficiais dos Corredores do Janga.\n\n' +

        'Nosso pace é a união!',

        [
            {
                label: '📸 Instagram oficial',
                url: d.instagram
            },
            {
                label: '🏃 Clube no Strava',
                url: d.strava
            },
            {
                label: '💬 WhatsApp oficial',
                url: 'https://wa.me/' + d.whatsapp
            }
        ]

    );

}
 if(/whats|zap|sapp|contat|administrador|\badm\b|telefone/.test(n))return contact();
 if(/particip|entrar|iniciante|fazer parte|correr com/.test(n))return reply('Quer correr com a gente? Fale com a organização para confirmar os horários, locais e orientações para participar.',[wa]);
 if(/fortalec|muscula/.test(n))return reply('Fortalecimento pode complementar a corrida. Comece com exercícios compatíveis com seu nível, como agachamento, elevação de panturrilha e exercícios de estabilidade. Procure orientação profissional para individualizar cargas.');
 if(/hidrat|agua|aliment|nutri/.test(n))return reply('Hidrate-se antes, durante e depois dos treinos conforme duração, calor e necessidades individuais. Para alimentação e estratégias específicas, consulte um nutricionista.');
 if(/dica|recuper|descanso/.test(n))return reply('Evolua gradualmente, alterne esforços e recuperação e respeite os sinais do corpo.');
 if(/especial|tematico/.test(n))return listing(d.special,'Treinos especiais cadastrados (confirme com a organização):','#especiais');
 if(/desafio|evento|prova/.test(n))return listing(d.challenges,'Desafios cadastrados; confirme disponibilidade e datas:','#desafios');
 if(/horar|orario|trein|agenda|local|onde|quando|longao/.test(n))return listing(d.training,'Agenda cadastrada — horários demonstrativos, confirme com a organização:','#agenda');
 if(/atleta|maraton|lideranca/.test(n))return listing(d.athletes,'Atletas em destaque:','#atletas');
 if(/^(oi|ola|bom dia|boa tarde|boa noite)[!. ]*$/.test(n))return reply('Olá, atleta! Como posso ajudar?');
 return reply('Não encontrei essa informação na minha base local. Você pode consultar a organização.',[wa]);
}
root.KeniaEngine={answer}; if(typeof module!=='undefined')module.exports=root.KeniaEngine;
})(typeof window!=='undefined'?window:globalThis);
