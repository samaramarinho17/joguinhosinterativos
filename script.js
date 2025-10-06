window.addEventListener('load', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    const player = {
        x:280, y:350, width:40, height:40, dx:0,
        img: new Image()
    };
    player.img.src = 'rocket.png'; // mesma pasta do script.js

    const bullets = [];
    const enemies = [];
    let score = 0;
    let gameOver = false;

    // Spawna inimigos
    function spawnEnemies(){
        for(let i=0;i<5;i++){
            for(let j=0;j<5;j++){
                enemies.push({x:60+j*100, y:30+i*50, width:40, height:40});
            }
        }
    }

    player.img.onload = () => {
        spawnEnemies();
        requestAnimationFrame(update);
    };

    // Controles
    document.addEventListener('keydown', e => {
        if(e.key==='ArrowLeft') player.dx=-5;
        if(e.key==='ArrowRight') player.dx=5;
        if(e.key===' ') bullets.push({x:player.x+18,y:player.y,width:4,height:10});
    });
    document.addEventListener('keyup', e => {
        if(e.key==='ArrowLeft' || e.key==='ArrowRight') player.dx=0;
    });

    function collision(a,b){
        return !(a.x+a.width<b.x || a.x>b.x+b.width || a.y+a.height<b.y || a.y>b.y+b.height);
    }

    function update(){
        if(gameOver) return;

        player.x += player.dx;
        if(player.x<0) player.x=0;
        if(player.x>canvas.width-player.width) player.x=canvas.width-player.width;

        bullets.forEach((b,i)=>{
            b.y -= 7;
            if(b.y<0) bullets.splice(i,1);
        });

        bullets.forEach((b,bi)=>{
            enemies.forEach((e,ei)=>{
                if(collision(b,e)){
                    bullets.splice(bi,1);
                    enemies.splice(ei,1);
                    score++;
                    document.getElementById('score').textContent = 'Pontuação: '+score;
                }
            });
        });

        enemies.forEach(e=>{
            e.y += 0.3 + Math.floor(score/10)*0.1;
            if(e.y+e.height>=canvas.height){
                gameOver=true;
                setTimeout(()=>alert('Game Over! Pontuação: '+score),100);
            }
        });

        draw();
        requestAnimationFrame(update);
    }

    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(player.img,player.x,player.y,player.width,player.height);

        ctx.fillStyle='#ff0';
        bullets.forEach(b=>ctx.fillRect(b.x,b.y,b.width,b.height));

        ctx.fillStyle='#ff00ff';
        enemies.forEach(e=>ctx.fillRect(e.x,e.y,e.width,e.height));
    }
});
