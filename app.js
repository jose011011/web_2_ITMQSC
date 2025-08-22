function portal(cpl)
{	let TK=`
	<header>
		<nav>
			<a  style="background-image:url('res/logo.png');"  onclick="inicio()"></a>
			<h2></h2>
			<a  onclick="planes()">Planes</a>
			<a  onclick="entrenadores()">Entrenadores</a>
			<a  onclick="login()">Ingresar</a>
		</nav>
	</header>
	<main id='C2'></main>
	<footer>
		<!--  https://ayonix.globalnex.net  -->
		<section  id='V3'  class='axwinmin'>
			<article>
				<aside>
					<h2></h2>
					<a  class='axico76'  onclick="axwinclose('V3')"></a>
				</aside>
				<div  id='V3C'></div>
			</article>
		</section>
	</footer>`;
	axload('C1',TK);
	switch(cpl)
	{	case'planes': 		planes(); 		break;
		case'entrenadores': entrenadores(); break;
		case'nutricion': 	nutricion(); 	break;
		default: 			inicio(); 		break;
	}
}

function inicio()
{	let TK=`
	<center  class='axtitle'>Inicio</center>`;
	axload('C2',TK);
}
function planes()
{	let TK=`
	<center  class='axtitle'>Planes</center>`;
	axload('C2',TK);
}
function entrenadores()
{	let TK=`
	<center  class='axtitle'>Entrenadores</center>`;
	axload('C2',TK);
}

function login()
{	axwinopen('V3');
	let TK=`
	<form  id='F1' class='axfrmmed'>
		<figure  style="background-image:url('res/logo.png');"></figure>
		<label>Carnet</label>
		<input  name='ci'  type='text'  required>
		<label>Contrasena</label>
		<input  name='pwd'  type='password'  required>
		<button>Ingresar</button>
	</form>`;
	axload('V3C',TK);
	axelem('F1').addEventListener('submit',e=>
	{	e.preventDefault();
		//axmsg(axfrmget('F1','ci'));
		if(axfrmget('F1','ci')=='111' && axfrmget('F1','pwd')=='123')
		{	axmsgmin('Inicio sesion');
			axtokenset(1,'Juan','',[]);
			cuenta();
		}
		else
		{	axmsgerr('Contrasena incorrecta');	}
	})
}

function cuenta()
{	let TK=`
	<header>
		<nav>
			<a  style="background-image:url('res/logo.png');"  onclick="inicio()"></a>
			<h2></h2>
			<a  onclick="planes()">Planes</a>
			<a  onclick="entrenadores()">Entrenadores</a>
			<a  onclick="login()">Ingresar</a>
		</nav>
	</header>
	<main>
		<section  class='axsec'>
			<nav  class='axmenmax'>
				<a  onclick="axtokendel('index.html')">Cerrar sesion</a>
			</nav>
			<article  id='C2'>
				<center  class='axtitle'>Bienvenido</center>
			</article>
		</section>
	</main>
	<footer>
		<!--  https://ayonix.globalnex.net  -->
		<section  id='V3'  class='axwinmin'>
			<article>
				<aside>
					<h2></h2>
					<a  class='axico76'  onclick="axwinclose('V3')"></a>
				</aside>
				<div  id='V3C'></div>
			</article>
		</section>
	</footer>`;
	axload('C1',TK);
}

function nutricion()
{	let TK=`
	<center  class='axtitle'>Nutricion</center>`;
	axload('C2',TK);
}