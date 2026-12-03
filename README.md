# Muhammad Shofuwan Anwar · 穆修文

**Personal Portfolio | Electronics Engineer | Taipei, Taiwan**

I work across analog IC design, FPGA/RTL, embedded firmware, and hardware validation. This portfolio brings together my research and engineering work, from OLED microdisplay tape-out to digital IP and connected embedded systems.

[Email](mailto:muh.shofuwan.a@outlook.com) · [LinkedIn](https://www.linkedin.com/in/mshofuwan-anwar/)

## Engineering focus

| Area | What I work on |
| --- | --- |
| **Analog & IC design** | OLED pixel circuits, low-power amplifiers, references, DACs, custom layout, and physical verification |
| **FPGA & digital systems** | Verilog/VHDL IP, Xilinx Zynq, AXI4-Lite integration, timing analysis, and verification |
| **Embedded & hardware** | C/C++, HAL/BSP, FreeRTOS, ESP-IDF, sensor interfaces, and multilayer PCBs |
| **Validation** | Python/C test automation, regression testing, oscilloscopes, logic analyzers, and hardware-software debugging |

## Selected projects

| Project | Highlights |
| --- | --- |
| **OLED microdisplay tape-out** | 6T1C pixel circuit in the 0.18 µm T18 process, with FPGA test IP and timing control |
| **Ultra-low-power OPA/OTA** | 16 nm ADFP amplifier verification across TT, FF, and SS corners |
| **FPGA-based MPPT controller** | Verilog P&O/FSCC controller integrated with ARM Cortex-A9 over AXI4-Lite |
| **AES-128 ECB IP** | VHDL implementation on Xilinx Zynq with ARM and AXI4-Lite integration |
| **128-bit Arbiter PUF** | FPGA IP with challenge-response collection and UART access |
| **Low-power IoT monitoring** | Environmental sensing, wireless firmware, OTA updates, and persistent logging |

The website includes **11 projects** in total. Additional work covers bandgap and current references, RDAC/CDAC layout, and a smart greenhouse controller. Project cards open individual details with contributions and engineering figures.

## About the website

The site follows a compact, centered layout with five sections: **Home, Education, Skill, Experience, and Project**.

- **Three themes:** dark, blue, and brown, with a saved theme preference.
- **Responsive portrait:** a circular photo with multiple resolutions for different screens.
- **Engineering illustrations:** a 5T OTA with sine waves, connected logic gates with a computed LED state, and a chip over scrolling Embedded C.
- **Accessible controls:** keyboard focus, native project dialogs, and reduced-motion support.
- **Static delivery:** HTML, CSS, and native JavaScript modules, without runtime npm dependencies.

The circuit animations illustrate concepts. Project performance figures are documented separately in each project's details.

## Source layout

```text
personal-page/
├── src/
│   ├── partials/       # Sidebar, home, education, skill, experience, projects
│   ├── styles/         # Themes, layout, controls, illustrations, responsive CSS
│   ├── scripts/        # Theme, navigation, dialogs, and circuit animations
│   ├── assets/         # Profile photo and responsive variants
│   ├── index.html      # Page shell
│   ├── style.css       # Stylesheet entry point
│   └── app.js          # JavaScript entry point
├── scripts/            # Photo asset preparation
├── tests/              # Page, color contrast, and circuit logic checks
├── img/                # Original photo and design references
├── render.mjs          # Shared HTML assembly
├── server.mjs          # Local development server
├── build.mjs           # Static export
├── content-sources.json
├── LICENSE
└── NOTICE.txt
```

Edit content in `src/partials/`. Development and production builds use the same HTML assembly function. The `dist/` directory is generated output.

## Local development

With Node.js 22 or newer, run these commands from `personal-page/`:

```bash
npm run dev      # Preview at http://localhost:3000
npm test         # Run automated checks
npm run build    # Export the static website to dist/
```

There are no npm packages to install. To regenerate responsive photo variants after replacing `img/profile-photo.jpg`, run `npm run prepare:photo`; this optional step requires ImageMagick 7.

## Publish on GitHub Pages

1. Create a public repository named `YOUR_USERNAME.github.io`.
2. Upload the **contents** of `dist/` directly to the repository root, including `.nojekyll`.
3. In **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**.
4. Save and wait for the Pages deployment to finish.

The upload-ready folder includes `index.html`, CSS, JavaScript, photos, this README, `LICENSE`, and `NOTICE.txt`. Node.js is not required on the hosting server.

If you are reading this in a repository containing only the published files, the development commands and source layout describe the original source project.

## Credits & license

Layout inspiration: [Tania Rascia](https://www.taniarascia.com/). Code-drawn visual inspiration: [A Single Div](https://a.singlediv.com/).

Website code is available under the [MIT License](LICENSE). Photographs and original written portfolio content are excluded from that license; see [NOTICE.txt](NOTICE.txt).
