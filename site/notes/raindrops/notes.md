# I Gave Raindrops 9 New Shapes. It Changed the Sky. — Scientific & Technical Notes

Shape of Ideas · Version 1.0

## 01 · The experiment {#experiment}

Imagine looking down through a cloud. Change each round drop into a tetrahedron, keeping the amount of water and the number of drops fixed. How much daylight makes it through?

![Cloud model. Spheres reflect 0.53 and transmit 0.47 of incident light. Tetrahedra reflect 0.79 and transmit 0.21.](figures/clouds.png)

**Figure 1.** The tetrahedral cloud transmits less than half as much light as the spherical cloud under the conditions in section 04.

The experiment gives liquid water a fictional ability to hold a fixed shape. The sphere is a reference. Real falling drops can deform, and surface tension would smooth the sharp corners we impose.

The scenes use three different scales. Rain commonly starts around 0.5 mm in **diameter** [1]. The rainbow model follows rays through drops large compared with a wavelength. Small, warm cloud droplets can have **radii** of 5–10 µm [2]. The cloud calculation uses optical depth, without assigning one physical radius to every cloud. The fog calculation uses a distribution of sizes with a specified **effective radius**.

## 02 · Geometry {#geometry}

For a trial shape of volume V and a reference sphere of radius r, multiply every length by the same scale factor s.

> s = ∛(4πr³/(3V))

Volume scales as s³ and area as s². For example, a cube with the same volume as the sphere has edge length (4π/3)^(1/3) r. Its area divided by 4πr² is about 1.24. All area ratios below use that same spherical denominator [A].

| Regular solid | Faces | Area ratio |
| --- | --- | --- |
| Tetrahedron | 4 triangles | 1.49 |
| Cube | 6 squares | 1.24 |
| Octahedron | 8 triangles | 1.18 |
| Dodecahedron | 12 pentagons | 1.10 |
| Icosahedron | 20 triangles | 1.06 |

The other four shapes test different ways of approaching or departing from roundness.

- **Truncated icosahedron.** Cutting back the twelve vertices of an icosahedron leaves twelve pentagons and twenty hexagons. This is the soccer ball in the film.
- **Ring torus.** Revolve a circular cross-section around an axis outside it. The distance from the axis to the circle’s center is twice the circle’s radius.
- **Reuleaux tetrahedron.** Intersect four solid balls centered at the vertices of a regular tetrahedron. Each radius equals the edge length. The gap between parallel supporting planes changes as the body turns.
- **Meissner tetrahedron.** Round the three edges meeting at one vertex of the Reuleaux body using the constant-width construction. The ideal body has the same width in every direction. The numerical model approximates the construction by sampling the three opposite edge arcs [A].

### The ten drops

![Ten labeled drops in order. Sphere, tetrahedron, cube, octahedron, dodecahedron, icosahedron, truncated icosahedron, ring torus, Reuleaux tetrahedron and Meissner tetrahedron.](figures/lineup.jpg)

**Figure 2.** The ten equal-volume models present different silhouettes to incoming light, even when two of them look nearly identical from this angle.

## 03 · Light and sky {#light}

Stand with the Sun behind you. The center of a primary rainbow lies in the direction opposite the Sun, the **antisolar point**. In a sphere, rays refract on entry, reflect once inside and refract again on exit. Nearby incident rays leave in nearly the same direction near the turning point of the deflection angle. The refractive index varies with wavelength, spreading that concentration of light into colors [3].

The sky calculation traces reflection and refraction for randomly oriented drops, with a single encounter between sunlight and a drop. One encounter can include several internal reflections. In the spherical reference the primary maximum lies about 42° from the antisolar point. The icosahedron leaves faint, nearly colorless arcs at other angles [B].

![Matched lakeside views facing away from the Sun. A shows a bright colored bow for spheres. B shows much fainter arcs for icosahedra.](figures/rainbow.jpg)

**Figure 3.** With the horizon held fixed, the sharp primary bow in A gives way to faint arcs in B.

Now face the Sun. The rings on this side are **sun-centered halos** in the model. The soccer ball has many angular peaks. Their visibility depends on separation, color, contrast and exposure. Counting computed peaks cannot tell us how many rings an observer will see.

The sky plates use geometric optics. They omit wave interference, polarization and the colored glory near the antisolar point. A real cloud can show a glory even when the image here has none.

## 04 · Clouds and shadows {#clouds}

A plane-parallel layer lets light scatter repeatedly. We start with geometric optical depth 8 for spheres and a solar zenith angle of 30°. At equal particle volume and number, each shape’s optical depth scales with its mean projected area. Photons in this model leave through the top or bottom without absorption [A].

| Drop | Reflected fraction | Transmitted fraction |
| --- | --- | --- |
| Sphere | 0.531 | 0.469 |
| Tetrahedron | 0.787 | 0.213 |
| Cube | 0.778 | 0.222 |

Each row accounts for the whole incident flux. Figure 1 rounds these fractions to two decimal places. The transmitted fraction for tetrahedra relative to spheres is 0.213 / 0.469 ≈ 0.45.

**How can a dark cloud have such a bright spot?** Three perpendicular reflecting faces can return light toward its source. For the cube cloud, divide the directional reflection at the antisolar point by the reflection **20° away in that same cube cloud**. The ratio is 39.5 [A]. The model estimates each direction separately, with the second direction offset toward the zenith. A narrow concentration of returned light can be bright while the total reflected fraction stays below one. Blocking the incident light removes this return in full shadow.

![Matched views from above. The spherical cloud in A has diffuse shading. The cube cloud in B has a white patch near the antisolar point.](figures/glow.jpg)

**Figure 4.** At a common exposure, the cube cloud concentrates the returning light near the antisolar point, while the spherical reference omits wave glory.

The two panels compare shapes. The 39.5 ratio compares directions within one shape. Reading a ratio from the displayed pixels would mix these comparisons with the effects of tone mapping.

## 05 · Fog {#fog}

A low beam illuminates the road and also sends light back toward the driver. This returning veil of light reduces contrast. We use a green band represented by 532 nm, liquid water content 0.10 g/m³ and a gamma size distribution with effective variance 0.10 [C].

Spherical drops use Mie scattering. For other shapes we broaden the geometric ray distribution and add diffraction from a disk of equal projected area. A finite-width return lobe replaces exact backward rays for cubes. The multiple-scattering estimate is sensitive to how the narrow forward peak is treated.

![Low-beam night views. The lower legs are bright on the left in spherical fog. A faint outline remains on the right in cube fog.](figures/fog.jpg)

**Figure 5.** In spherical fog, the pedestrian’s lower legs stand out against the road. In cube fog, the brighter veil leaves a faint silhouette.

### Veiling luminance

At effective radius 5 µm, for a 20 m line of sight, divide each simulated luminance by the spherical value before rounding.

| Drop | Veil (cd/m²) | Relative to sphere |
| --- | --- | --- |
| Sphere | 0.709 | 1.0× |
| Octahedron | 1.105 | 1.6× |
| Soccer ball | 1.748 | 2.5× |
| Cube | 4.815 | 6.8× |

### Positive-contrast target distance

For a target brighter than its surroundings, find the farthest distance where modeled Weber contrast reaches 5%. Target reflectance is 0.10. Illumination includes a forward-scattering correction. Interpolate the threshold between sampled distances, then divide cube distance by sphere distance [C].

| Effective radius | Cube / sphere |
| --- | --- |
| 5 µm | 0.46 |
| 2.5 µm | 0.60 |

Divide the unrounded threshold distances first, then round the ratio to two decimal places. This positive-contrast test cannot predict pedestrian recognition. A silhouette can have negative contrast. The 20 m sightline belongs to the separate veiling luminance calculation.

### How sensitive is the glare ratio?

The main low-beam calculation used 80,000 Monte Carlo paths per sightline. At 5 µm it treated scattering within about 9.3° of the forward direction as effectively undeviated. At 20 m the four-batch relative error estimates for veiling luminance were 2.9% for spheres and 0.9% for cubes. These describe sampling variation in the individual luminances [C].

A separate production check reported 400,000 paths per seed for eight seeds at 20 m. At 5 µm in the green band, retaining the forward peak gave a cube-to-sphere ratio of about 6.4. The check lists about 7.1 for its comparison using the cutoff. The main table retains the original run’s 6.8. The three values illustrate sensitivity to numerical treatment and sampling. They do not define a confidence interval or establish convergence [C].

## 06 · Heat and evaporation {#heat}

Consider an isolated drop in still air. With surface and far-field conditions fixed, diffusion carries vapor away. A patch of surface near another patch shares some of the same surrounding air. Adding surface area need not increase the vapor flow in proportion.

In the steady diffusion model, the shape factor is proportional to electrostatic capacitance. The same mathematical problem describes conductive heat flow at fixed temperature difference. A boundary-element estimate gives the following changes relative to an equal-volume sphere [A].

| Shape | Area increase | Transport increase | Quantity illustrated |
| --- | --- | --- | --- |
| Tetrahedron | 49.0% | 16.9% | Evaporation rate |
| Soccer ball | 3.5% | 0.4% | Conductive heat flow |

For the soccer ball, the computed transport factor is approximately 1.00361. Subtracting one and multiplying by 100 gives 0.361%, which rounds to 0.4% at one decimal place. This is a model estimate. Airflow, changing shape, coupled cooling and interactions between drops can change the rates.

![Increases relative to a sphere. Tetrahedron area 49.0%, heat flow 16.9%. Truncated icosahedron area 3.5%, heat flow 0.4%.](figures/heat.jpg)

**Figure 6.** On a common scale, the increase in conductive heat flow is smaller than the increase in area for both shapes.

For the tetrahedron the chart applies the same steady transport factor used for evaporation in the table. This assumes a fixed temperature difference for the heat problem and a fixed vapor concentration difference for diffusion.

## 07 · Production {#production}

The sky plates map angular scattering onto the camera view. Figures 2 and 6 use frames from the original lineup. Figure 3 pairs the sphere and icosahedron shots from the English master at 00:01 and 04:23. Figure 4 pairs frame 100 of the two cloud sequences. Figure 5 uses the night comparison at 03:27. All stills come from existing renders or the edited film [D].

### Lighting and fog

The lineup and cloud scenes use Greg Zaal’s Lakeside HDRI [4]. The daytime fog walk uses Overcast Soil (Pure Sky), originally photographed by Sergej Majboroda with sky edits by Jarod Guest [5]. The night scenes have no connected environment texture. The cloud ground uses USDA National Agriculture Imagery Program tile `m_4508352_nw_17_060_20240927` [D].

Blender 5.2 and Cycles approximate the angular distribution with a weighted sum of Henyey–Greenstein (HG) lobes. Positive asymmetry parameters favor forward scattering. Negative values favor backscattering. The green-band fog materials use five active lobes for spheres and three for cubes. The daytime walk uses a green reference for spheres and combines separately rendered red, green and blue channels for cubes.

The night comparison uses a low-beam intensity profile and the green-band fit. The two saved pedestrian scenes specify 256 samples, 64 volume bounces and no indirect clamping. The paired views share the display curve x / (x + 3.5) after clipping negative inputs to zero, followed by conversion to sRGB. A broad lobe fit can preserve integrated light while smoothing narrow angular features.

### How the cube glow was composited

The base cloud pass had its sharp return lobe disabled. A camera ray at each pixel gives the angular distance ψ from the antisolar direction. The compositor interpolates the simulated cube profiles for unobstructed sunlight and for the aircraft shadow according to the frame’s shadow weight. The resulting gain G approaches one between 7° and 10°. The spherical control uses G = 1.

The cloud mask m divides the blurred luminance of direct plus indirect volume passes by the blurred noisy image luminance, with a small denominator floor. The blur scale is two pixels and m is limited to the interval from zero to one. The scene-linear operation is

> Output = Combined × [1 + m × (G − 1)]

With m = 0 the ground is unchanged. With m = 1 the cloud receives the full profile gain. This restores the return once, before applying the common display transform. The gain profile has its own normalization. The 39.5 directional ratio from section 04 was never used as a uniform image multiplier [D].

Manim supplied the geometric diagrams at 4K and 60 frames per second. For the parallel-plate scene, an orthographic Cycles pass rendered the glass bodies at 256 samples per pixel. DaVinci Resolve assembled the sequence. The English master is 3840 × 2160 at 60 frames per second in Rec. 709 [D]. The tables come from the numerical models. Display brightness also depends on compositing and tone mapping.

## 08 · Limits, data and references {#references}

These are production notes for a thought experiment. They have not undergone peer review. The tables support checks of normalization, flux balance, rounding and ratios. Repeating the simulations requires additional inputs beyond this edition.

### Ray counts and checks

- **Three-band model [A].** The source sets a default of 400,000 launched rays per shape and wavelength at 450, 532 and 656 nm. Its default slab call uses 150,000 photon histories per case. The original command line is unavailable. The stored sphere histogram contains 399,575 accepted green-band exits. A launch can miss the shape, and some rays fail to exit within the tracing limit.
- **Spectral sky tables [B].** The ten-shape archive records 4,000,000 launched rays per shape per wavelength, 16 wavelengths from 400 to 700 nm in 20 nm steps and 0.1° angular bins. This describes that archive. The earlier sphere and icosahedron reference plates have a separate calculation history.
- **Cloud profile [D].** The saved glow profile records a ray count of 3,000,000. The file does not establish a separate count for every angular bin. These rays and the render samples in section 07 measure different stages.
- **Slab check [A].** A separate two-million-history comparison used a 30° solar zenith angle and reference depth 8. For tetrahedra the tabulated phase distribution gave reflectance 0.7871 and the HG approximation gave 0.7867. The reported sampling error was about 0.0003 for each. Agreement in total reflectance cannot validate a narrow directional peak.
- **Mesh refinement [A].** A separate boundary-element check for the soccer ball reported transport factors 1.0004, 1.0032 and 1.0041 with 464, 1,856 and 7,424 elements. The smaller change at the last refinement suggests progress toward a limit. The final digits remain mesh sensitive. Section 06 keeps the production estimate.

### Rights and included material

Figures 2–5 and the image panels in Figure 6 are film or render stills. The chart and the stills in Figure 6 are distinct works. No reuse license is granted here. Obtain permission for uses that require it.

The Poly Haven environments are listed as CC0 by their source. The USDA aerial imagery retains its own source terms. Original environments, aerial files, video, audio, software and scene projects are excluded from the package.

### Sources for the calculations

- **[A] Geometry, cloud and diffusion calculations.** Project model tables for equal-volume shapes, the reference-depth-8 slab and the boundary-element transport estimate. Figure 1 uses the same flux fractions as section 04.
- **[B] Sky comparison.** Project angular scattering profiles and matched views facing toward and away from the Sun. The quoted angle is measured from the antisolar point.
- **[C] Night fog model.** Project low-beam Monte Carlo output, green band, effective radii 5 and 2.5 µm. The two tables in section 05 report different observables from these runs.
- **[D] Production records.** Scene settings, aerial tile metadata, render logs and the English master export. The source files and raw simulation runs are outside the scope of this document.

### Background reading and environment

1. NOAA, [Types of Weather Phenomena](https://www.noaa.gov/jetstream/synoptic/types-of-weather-phenomena).
2. NASA GISS, [ISCCP Cloud Climatology](https://isccp.giss.nasa.gov/role.html).
3. National Weather Service, [How Do Rainbows Form?](https://www.weather.gov/fgz/Rainbow).
4. Poly Haven, [Lakeside HDRI](https://polyhaven.com/a/lakeside).
5. Poly Haven, [Overcast Soil (Pure Sky)](https://polyhaven.com/a/overcast_soil_puresky).

## Citation

Shape of Ideas. I Gave Raindrops 9 New Shapes. It Changed the Sky. — Scientific & Technical Notes (Version 1.0).

## Version history

### Version 1.0

First edition. Eight sections, five tables and six figures document the equal-volume comparisons.
