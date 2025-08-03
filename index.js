document.addEventListener('DOMContentLoaded',()=>{
 let ball=document.querySelector('.ball');//targeting ball
 let table=document.querySelector('.game-area');//targeting game-area
 let paddle=document.querySelector('.paddle');
 let score=0;
 let scoreDisplay=document.querySelector('.score');
 let ballX=20;
 let ballY=30;
 ball.style.left=`${ballX}px`;
 ball.style.top=`${ballY}px`;//wrt to game-area
let dx=2;
let dy=2;
setInterval(() => {
  ballX+=dx;
   //update its location
 ball.style.left=`${ballX}px`;
 ballY+=dy;
 ball.style.top=`${ballY}px`;
 //handling collision
/**
 * ball.offsetTop>paddle.offsetTop->it checks ball shoud be below the paddle top
 * ball.offsetTop+ball.offsetHeight<
  paddle.offsetTop+paddle.offsetHeight-> it checks ball bottom should be above the paddle bottom
  ballX<paddleright->it ensure the ball not cross thw paddle right boundry.
 */
let ballBottom=ball.offsetTop+ball.offsetHeight;
let paddleBottom=paddle.offsetTop+paddle.offsetHeight
let paddleright=paddle.offsetLeft+paddle.offsetWidth;
if(ballX<paddleright&&
  ballY>paddle.offsetTop&&ballBottom<paddleBottom)
{
     dx*=-1;
     score+=1;
     scoreDisplay.textContent=`score:${score}`;
}

  if(ballX>table.offsetWidth-ball.offsetWidth||ballX<=0) dx*=-1
  if(ballY>table.offsetHeight-ball.offsetHeight||ballY<=0) dy*=-1;
},10);
//paddle movement
let paddleY=0;
let dPy=20;
document.addEventListener('keydown',(event)=>{
  event.preventDefault();
  if(event.key=='ArrowUp'&&paddleY>0){
    //up key is pressed
      console.log('up');
      paddleY-=dPy;
  }
 else  if(event.key=='ArrowDown'&&paddleY<table.offsetHeight-paddle.offsetHeight-5){
    console.log("down");
     paddleY+=dPy;
  }
  paddle.style.top=`${paddleY}px`
})



})  