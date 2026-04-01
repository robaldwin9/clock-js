var canvas = null;
var ctx = null;	
var current= null;
var seconds = null;
var hours = null;
var minutes = null;
var angle = null;
var center = null;	
var radius = null;
				
function resize() {
	const dpr = window.devicePixelRatio || 1;
	const size = Math.min(window.innerWidth, window.innerHeight);
	canvas.style.width = size + 'px';
	canvas.style.height = size + 'px';
	canvas.width = size * dpr;
	canvas.height = size * dpr;
	ctx.scale(dpr, dpr);
	center = {x: size / 2, y: size / 2};
	radius = center.y * .95;
}

function init()	{
	canvas = document.getElementById('clock');
	ctx = canvas.getContext('2d');
	resize();
	window.addEventListener('resize', resize);
	requestAnimationFrame(main);
}
			
function update()
{
	current = new Date();
	hours = current.getHours();
	minutes = current.getMinutes();
	seconds = current.getSeconds();
	angle = ((Math.PI * 2) * (seconds/60)) - ((Math.PI * 2))
}
			
function draw()
{
	ctx.lineWidth = radius * .012;
	ctx.strokeStyle = "#4f46e5";
	ctx.shadowBlur = 16;
	ctx.shadowColor = "#4f46e5";

	//draw face
	ctx.clearRect(0,0,canvas.width,canvas.height);
	ctx.beginPath();
	ctx.arc(center.x,center.y,radius,0,2 *Math.PI);
	ctx.stroke();
	ctx.shadowBlur = 0;
					
	// hours hand
	ctx.lineWidth = .03 * radius;
	ctx.strokeStyle = "#e2e8f0";
	ctx.beginPath();
	ctx.moveTo(center.x,center.y);
	let a = (Math.PI * 2) * (hours / 12) - (Math.PI / 2);
	ctx.lineTo((center.x - Math.cos(a)* -radius * .5 ), center.y - Math.sin(a) *-radius * .5);
	ctx.stroke();
				
	//minutes hand
	ctx.beginPath();
	ctx.moveTo(center.x,center.y);
	a = (Math.PI * 2) * (minutes/60) - (Math.PI/2);
	ctx.lineTo((center.x - Math.cos(a)* -radius *.85 ), center.y - Math.sin(a) *-radius * .85);
	ctx.stroke();
				
	//seconds hand
	ctx.lineWidth = radius * .04;
	ctx.strokeStyle = "#00d2ff";
	ctx.shadowBlur = 10;
	ctx.shadowColor = "#00d2ff";
	ctx.beginPath();
	ctx.lineCap= "round";
	ctx.moveTo(center.x,center.y);
	a = (Math.PI * 2) * (seconds / 60) - (Math.PI / 2);
	ctx.lineTo((center.x - Math.cos(a)* -radius *.9  ), center.y - Math.sin(a) *-radius * .9);
	ctx.stroke();
				
	ctx.shadowBlur = 0;

	//numbers
	ctx.fillStyle = "#a5b4fc";
	ctx.textBaseline="middle";
	ctx.textAlign="center";
	ctx.font = (.08 * radius) + "px 'Segoe UI', sans-serif";
	for(var i = 1; i < 13; i++)
	{
		a = (Math.PI * 2) * (i/12) - (Math.PI/2);
		ctx.fillText(i.toString(),center.x - Math.cos(a) * -radius *.9 ,center.y - Math.sin(a) * -radius * .9);
					
	}
}

function main()
{
	update();
	draw();
	requestAnimationFrame(main);
}
