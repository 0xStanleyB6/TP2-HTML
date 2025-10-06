
    function draw()
    {
        var canvas = document.getElementById('mon_canvas');
        var context = canvas.getContext('2d');
        context.beginPath();
        context.rect(10, 10, 220, 140);
        context.fillStyle = 'orange';
        context.fill();
        context.lineWidth = 5;
        context.strokeStyle = 'green';
        context.stroke();
        context.closePath();
        canvas = document.getElementById("mon_canvas1");
        context = canvas.getContext('2d');
        context.translate(75,75);
        for (i=1;i<6;i++)
    {
        context.save();
        context.fillStyle = 'rgb(255,'+Math.abs(306-51*i)+',0)';
        for (j=0;j<i*6;j++)
    {
        context.rotate(Math.PI*2/(i*6));
        context.beginPath();
        context.arc(0,i*12.5,5,0,Math.PI*2,true);
        context.fill();
    }
        context.restore();
    }
    }

