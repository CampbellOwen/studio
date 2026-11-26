<script lang="ts">
	import '#lib/css/fonts.css';

	import splashImg from '#lib/assets/images/splash.avif';
	import atscrobbleImg from '#lib/assets/images/projects/atscrobble.avif';
	import contoursImg from '#lib/assets/images/projects/contour.avif';
	import cellularAutomataImg from '#lib/assets/images/projects/cellularautomata.svg';
	import directx11Img from '#lib/assets/images/projects/directx11.avif';
	import gameboyImg from '#lib/assets/images/projects/gameboy.avif';
	import linedrawerImg from '#lib/assets/images/projects/linedrawer.avif';
	import nowlisteningImg from '#lib/assets/images/projects/nowlistening.avif';
	import nowplayingImg from '#lib/assets/images/projects/NowPlaying2.avif';
	import pixelsortingImg from '#lib/assets/images/projects/pixelsorting.avif';
	import raytracingImg from '#lib/assets/images/projects/RayTracingInOneWeekend.avif';

	import { routes } from '$app/manifest';
	console.log(routes);
</script>

<main>
	<section class="section splash" style="--background-image:url({splashImg})">
		<div class="splash_top">
			<div class="title thick-border">
				<h1 style="margin:0">Owen Campbell</h1>
			</div>

			<div class="stats thick-border">
				<span class="stat-item" id="location"> Vancouver, BC </span>
				<span class="stat-item" id="job"> Senior Software Engineer, Microsoft </span>
				<span class="stat-item" id="edu"> BSc in Computing Science, Simon Fraser University </span>
			</div>
		</div>
		<div class="splash_bottom">
			<div class="nav thick-border">
				<a class="nav_item" href="#projects">projects</a>
				<a
					class="nav_item"
					href="https://grain.social/profile/owencampbell.ca"
					target="_blank"
					rel="noopener"
				>
					photos
				</a>
				<a class="nav_item" href="mailto:contact@owencampbell.ca">contact</a>
			</div>
		</div>
	</section>

	<section class="section" id="projects">
		<h1 class="section-title">Projects</h1>
		<div class="projects">
			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={nowlisteningImg}
					alt="Collage of various album covers"
				/>
				<h2>
					<a href="https://nowlistening.owencampbell.ca" target="_blank" rel="noopener">
						NowListening
					</a>
				</h2>
				<div class="project-description">
					<span>
						Now Listening monitors the AT Protocol Jetstream for <a
							href="https://teal.fm"
							target="_blank"
							rel="noopener"
						>
							teal.fm
						</a> records and creates continuously updating collages of the most listened to albums of
						the last hour.
					</span>
					<a
						href="https://tangled.org/owencampbell.ca/now-listening"
						target="_blank"
						rel="noopener"
					>
						source code
					</a>
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={nowplayingImg}
					alt="NowPlaying project on e-ink screen"
				/>
				<h2>
					<a href="https://github.com/CampbellOwen/NowPlaying" target="_blank" rel="noopener">
						NowPlaying
					</a>
				</h2>
				<div class="project-description">
					A raspberry pi powered e-ink display showing your current playing song on Spotify.
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={atscrobbleImg}
					alt="Screenshot of the atscrobble webpage"
				/>
				<h2>
					<a href="https://atscrobble.owencampbell.ca" target="_blank" rel="noopener">AtScrobble</a>
				</h2>
				<div class="project-description">
					<span>
						A service that translates Plex webhook events into AT Protocol <a
							href="https://teal.fm"
							target="_blank"
							rel="noopener"
						>
							teal.fm
						</a> records.
					</span>
					<a href="https://tangled.org/owencampbell.ca/AtScrobble" target="_blank" rel="noopener">
						source code
					</a>
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={contoursImg}
					alt="Stylized map of Salt Spring Island with height contours"
				/>
				<h2>
					<a href="https://github.com/CampbellOwen/Contours" target="_blank" rel="noopener">
						Contours
					</a>
				</h2>
				<div class="project-description">
					Marching squares on real-world height map data. Written in Python.
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={cellularAutomataImg}
					alt="Artistic design generated with cellular automata"
				/>
				<h2>
					<a href="https://openprocessing.org/sketch/1974840" target="_blank" rel="noopener">
						Cellular Automata
					</a>
				</h2>
				<div class="project-description">3 state 1 dimensional cellular automata</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={raytracingImg}
					alt="Raytracing renderer output"
				/>
				<h2>
					<a
						href="https://github.com/CampbellOwen/RayTracingInOneWeekend"
						target="_blank"
						rel="noopener"
					>
						Rust Raytracing Renderer
					</a>
				</h2>
				<div class="project-description">
					An implementation and extension of part 1 and 2 of Peter Shirley's <a
						href="https://raytracing.github.io"
						target="_blank"
						rel="noopener"
					>
						Ray Tracing in One Weekend Series
					</a>. Written in Rust and over time shifting to a more PBRT style pathtracer.
				</div>
			</div>

			<div class="project-card thick-border">
				<img class="project-image" width="100%" src={directx11Img} alt="Rendered scene" />
				<h2>
					<a href="https://github.com/CampbellOwen/LearningDirectx" target="_blank" rel="noopener">
						DirectX11 Renderer
					</a>
				</h2>
				<div class="project-description">
					A simple renderer used to become familiar with DirectX 11. Simple viewport controls, phong
					lighting, and skybox support.
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={linedrawerImg}
					alt="Artistic design of a ferret from thousands of lines"
				/>
				<h2>
					<a href="https://github.com/CampbellOwen/LineDrawer" target="_blank" rel="noopener">
						LineDrawer
					</a>
				</h2>
				<div class="project-description">
					Estimates a provided image by randomly drawing lines, resulting in a sketchy hand-drawn
					look. Written in Python.
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={gameboyImg}
					alt="Gameboy boot screen rendered by the emulator"
				/>
				<h2>
					<a
						href="https://github.com/CampbellOwen/GameBoyEmulatorCoroutines"
						target="_blank"
						rel="noopener"
					>
						Coroutines based GameBoy Emulator
					</a>
				</h2>
				<div class="project-description">
					A barebones GameBoy emulator written with preview C++20 coroutines as an experiment. The
					coroutines simulate individual clock ticks of the GameBoy's CPU. Accurate, but slow. Only
					implemented enough instructions to run the bootloader.
				</div>
			</div>

			<div class="project-card thick-border">
				<img
					class="project-image"
					width="100%"
					src={pixelsortingImg}
					alt="Artistic design of a snapshot of a barn with the pixels sorted horizontally by colour"
				/>
				<h2>
					<a href="https://github.com/CampbellOwen/PixelSorting" target="_blank" rel="noopener">
						Pixel Sorting
					</a>
				</h2>
				<div class="project-description">
					Experimenting with pixel sorting by colour, written in C++.
				</div>
			</div>
		</div>
	</section>
</main>

<style>
	:root {
		--light-colour: #b7b7b7;
		--dark-colour: #474747;
	}

	:global(body) {
		margin: 0;
		font-family: 'Berkeley Mono', 'Roboto Mono', monospace;
		font-size: large;
	}

	main > :nth-child(odd) {
		background-color: var(--dark-colour);
		color: var(--light-colour);
	}

	main > :nth-child(even) {
		background-color: var(--light-colour);
		color: var(--dark-colour);
	}

	a:visited {
		color: unset;
	}

	a:link {
		color: unset;
	}

	a:hover {
		color: #181818;
	}

	.thick-border {
		border-style: solid;
		border-width: 3px;
		border-color: var(--dark-colour);
	}

	.splash {
		background-image: var(--background-image);
		image-rendering: pixelated;
		background-position: center;
		background-size: cover;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;
		color: var(--dark-colour);
	}

	.splash_top {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		align-items: center;
		color: var(--dark-colour);
		flex-shrink: 1.5;
	}

	.splash_bottom {
		display: flex;
		flex-direction: column;
		justify-content: space-around;
		color: var(--dark-colour);
	}

	.nav {
		background-color: var(--light-colour);
		display: flex;
		flex-direction: row;
		justify-content: space-around;
	}

	.nav_item {
		font-size: x-large;
		padding: 20px;
		padding-left: 30px;
		padding-right: 30px;
	}

	.section {
		min-height: 100vh;
	}

	.title {
		background-color: var(--light-colour);
		width: fit-content;
		height: fit-content;
		margin: 32px;
		padding: 32px;
		font-size: x-large;
		max-width: 80%;
	}

	.stats {
		background-color: var(--light-colour);
		font-size: large;
		padding: 5%;
		display: flex;
		flex-direction: column;
		justify-content: space-around;
		gap: 12px;
		max-width: 80%;
	}

	@media only screen and (max-width: 508px) {
		.title h1 {
			font-size: 1.8rem;
		}

		.nav_item {
			font-size: 1rem;
		}

		.stats {
			font-size: 1.1rem;
		}
	}

	#job::before {
		background-image: url('/images/microsoft.svg');
		background-repeat: no-repeat;
		background-size: 16px 16px;
		display: inline-block;
		width: 21.33px;
		height: 16px;
		padding-right: 8px;
		content: '';
	}

	#location::before {
		background-image: url('/images/canada.svg');
		background-repeat: no-repeat;
		background-size: 21.33px 16px;
		display: inline-block;
		width: 21.33px;
		height: 16px;
		padding-right: 8px;
		content: '';
	}

	#edu::before {
		background-image: url('/images/sfu.svg');
		background-repeat: no-repeat;
		background-size: 21.33px 16px;
		display: inline-block;
		width: 21.33px;
		height: 16px;
		padding-right: 8px;
		content: '';
	}

	@media only screen and (max-width: 768px) {
		.nav {
			flex-direction: column;
			align-items: center;
		}
	}

	.projects {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
	}

	@media only screen and (max-width: 1440px) {
		.projects {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media only screen and (max-width: 768px) {
		.projects {
			grid-template-columns: 1fr;
		}
	}

	.project-card {
		display: flex;
		flex-direction: column;
		padding: 5%;
		justify-self: center;
		background-color: var(--light-colour);
		color: var(--dark-colour);
		width: 70%;
		margin: 32px;
	}

	.project-image {
		display: flex;
		justify-items: center;
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		object-position: 50% 50%;
	}

	.project-description {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.section-title {
		margin: 0;
		padding: 32px;
	}
</style>
