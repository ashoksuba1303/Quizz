const questions = [
  {text:'Which tag is a heading?',choices:['h1','p','div'],answer:0},
  {text:'Which language styles a page?',choices:['CSS','SQL','C++'],answer:0},
  {text:'How many days in a week?',choices:['5','7','9'],answer:1}
];
let index=0, score=0, answered=false;
const question=document.getElementById('question');
const answers=document.getElementById('answers');
const feedback=document.getElementById('feedback');
const next=document.getElementById('next');
const result=document.getElementById('score');
function render(){
  answered=false;
  question.textContent=questions[index].text;
  answers.innerHTML='';
  feedback.textContent='';
  result.textContent='';
  next.disabled=true;
  next.textContent=index===questions.length-1?'View Result':'Next';
  questions[index].choices.forEach((choice,i)=>{
    const button=document.createElement('button');
    button.textContent=choice;
    button.onclick=()=>{
      if(answered)return;
      answered=true;
      const correct=i===questions[index].answer;
      if(correct)score++;
      feedback.textContent=correct?'Correct Answer!':'Incorrect Answer!';
      feedback.style.color=correct?'green':'red';
      button.style.background=correct?'lightgreen':'lightcoral';
      answers.querySelectorAll('button').forEach(b=>b.disabled=true);
      next.disabled=false;
    };
    answers.appendChild(button);
  });
}
next.onclick=()=>{
  if(index===questions.length){index=0;score=0;render();return;}
  if(!answered)return;
  index++;
  if(index<questions.length){render();return;}
  question.textContent='Quiz Completed!';
  answers.innerHTML='';
  feedback.textContent='';
  result.textContent='Final Score: '+score+'/'+questions.length;
  next.textContent='Restart Quiz';
};
render();
