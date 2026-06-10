
const questions = [

{
text:"男女にはそれぞれ向いている役割があると思う",
axis:"TR",
reverse:true
},

{
text:"家事や育児は男女で平等に分担するべきだ",
axis:"TR",
reverse:false
},

{
text:"性別に関係なく好きな職業を選べる社会が理想だ",
axis:"TR",
reverse:false
},

{
text:"昔からの男女の役割分担は大切だ",
axis:"TR",
reverse:true
},

{
text:"学校でジェンダー平等を学ぶべきだ",
axis:"TR",
reverse:false
},

{
text:"ジェンダー格差は個人の努力で解決できる",
axis:"IS",
reverse:true
},

{
text:"法律や制度の改善が必要だ",
axis:"IS",
reverse:false
},

{
text:"男女平等は個人の意識次第だ",
axis:"IS",
reverse:true
},

{
text:"育児休業制度を充実させるべきだ",
axis:"IS",
reverse:false
},

{
text:"社会全体で取り組む必要がある",
axis:"IS",
reverse:false
},

{
text:"日本はすでに男女平等だと思う",
axis:"LA",
reverse:true
},

{
text:"女性管理職が少ないのは課題だ",
axis:"LA",
reverse:false
},

{
text:"性別による偏見は今も残っている",
axis:"LA",
reverse:false
},

{
text:"男女差別を感じることは少ない",
axis:"LA",
reverse:true
},

{
text:"日本には改善すべき課題がある",
axis:"LA",
reverse:false
},

{
text:"ジェンダー問題について学びたい",
axis:"CE",
reverse:false
},

{
text:"不平等な場面では意見を伝えたい",
axis:"CE",
reverse:false
},

{
text:"自分一人では社会は変わらない",
axis:"CE",
reverse:true
},

{
text:"平等のために行動したい",
axis:"CE",
reverse:false
},

{
text:"周囲と話し合いたい",
axis:"CE",
reverse:false
}

];

let current = 0;

let score = {
TR:0,
IS:0,
LA:0,
CE:0
};

const questionEl =
document.getElementById("question");

const answersEl =
document.getElementById("answers");

const progressEl =
document.getElementById("progress");

function loadQuestion(){

progressEl.innerHTML =
`質問 ${current+1} / ${questions.length}`;

questionEl.innerHTML =
questions[current].text;

answersEl.innerHTML = "";

const options = [

["とてもそう思う",2],
["ややそう思う",1],
["あまりそう思わない",-1],
["全くそう思わない",-2]

];

options.forEach(option=>{

const btn =
document.createElement("button");

btn.innerText = option[0];

btn.onclick = ()=>selectAnswer(option[1]);

answersEl.appendChild(btn);

});

}

function selectAnswer(value){

let q = questions[current];

if(q.reverse){
value *= -1;
}

score[q.axis] += value;

current++;

if(current < questions.length){
loadQuestion();
}
else{
showResult();
}

}

function showResult(){

document.getElementById("quiz-container")
.classList.add("hidden");

const result =
document.getElementById("result");

result.classList.remove("hidden");

let type = "";

type += score.TR >= 0 ? "R" : "T";
type += score.IS >= 0 ? "S" : "I";
type += score.LA >= 0 ? "A" : "L";
type += score.CE >= 0 ? "E" : "C";

let description = "";

const types = {

RSAE:"共生リーダー",
RSAC:"探究者",
RSAC:"改革家",

TSLC:"伝統尊重",

RIAE:"社会変革家",

TIAC:"慎重分析家"

};

description =
types[type] || "バランスタイプ";

result.innerHTML = `
<h2>あなたのタイプは ${type}</h2>
<h3>${description}</h3>

<p>
この診断はジェンダーに関する価値観や考え方の傾向を
知るためのものです。
</p>

<p>
結果に正解・不正解はありません。
自分や他者の考え方について考えるきっかけにしてみましょう。
</p>

<h3>日本のジェンダーギャップについて</h3>

<p>
日本では政治・経済分野を中心に
男女格差が課題とされています。
まずは身近な学校や家庭から
平等について考えることが大切です。
</p>
`;

}

loadQuestion();

