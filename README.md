<!-- ══════════════════ CABECERA ══════════════════ -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,55:075985,100:2AA4D9&height=180&section=header&text=Pedro%20Carbo%20Decide&fontColor=F8FAFC&fontSize=44&fontAlignY=36&desc=Radio%20Ecuador%20En%20Vivo%20%C2%B7%20T%C3%BAnel%20TCP%2FHTTPS%20%2B%20Interfaz%20Web&descSize=16&descAlignY=58&animation=fadeIn" alt="Pedro Carbo Decide — Radio Ecuador En Vivo" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24%20TCP%20Tunnel-339933?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=0F172A" alt="Node.js TCP Tunnel" />
  <img src="https://img.shields.io/badge/HTML5-Audio%20Stream-E34F26?style=for-the-badge&logo=html5&logoColor=white&labelColor=0F172A" alt="HTML5 Audio" />
  <img src="https://img.shields.io/badge/Tailwind-CSS%20CDN-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0F172A" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Shoutcast-ICY%20200%20OK-2AA4D9?style=for-the-badge&logo=broadcast-tower&logoColor=white&labelColor=0F172A" alt="Shoutcast Stream" />
  <img src="https://img.shields.io/badge/Render-Cloud%20Deploy-46E3B7?style=for-the-badge&logo=render&logoColor=black&labelColor=0F172A" alt="Render Hosting" />
</p>

<p align="center">
  <a href="#-c%C3%B3mo-est%C3%A1-organizada"><img src="https://img.shields.io/badge/%F0%9F%8F%97%EF%B8%8F%20Arquitectura-2AA4D9?style=for-the-badge&labelColor=0F172A" alt="Arquitectura" /></a>
  <a href="#-servicios-y-enlaces"><img src="https://img.shields.io/badge/%F0%9F%8C%90%20Servicios-075985?style=for-the-badge&labelColor=0F172A" alt="Servicios" /></a>
  <a href="#-operaci%C3%B3n-y-comandos"><img src="https://img.shields.io/badge/%E2%9C%85%20Operaci%C3%B3n%20%26%20Git-38BDF8?style=for-the-badge&labelColor=0F172A" alt="Operación y Git" /></a>
</p>

---

<!-- ══════════════════ INTRO ══════════════════ -->
<h3 align="center">Plataforma de transmisión radial en vivo con puente TCP/HTTPS sin bloqueos de navegador.</h3>

<p align="center">
  Conecta la cabina de transmisión en <b>Mixxx</b> con cualquier navegador moderno (Chrome, Safari, móviles)<br />
  convirtiendo el flujo antiguo <code>ICY 200 OK</code> en un canal de audio seguro <code>HTTPS / audio/mpeg</code>.
</p>

<p align="center">
  <sub>Túnel TCP crudo sin dependencias externas · Reproductor integrado sin recarga · Despliegue continuo en Render</sub>
</p>

<br />

<!-- ══════════════════ TRES CAMINOS ══════════════════ -->
<table align="center">
  <tr>
    <td align="center" width="33%">
      <img src="https://img.shields.io/badge/-Cabina%20En%20Vivo-2AA4D9?style=for-the-badge&logo=mixxx&logoColor=white" alt="" /><br /><br />
      <b>Emisión desde Mixxx</b><br />
      <code>Host: 109.169.23.84</code><br />
      <code>Puerto: 8836</code><br />
      <code>Formato: MP3 128 kbps</code><br /><br />
      <sub>Envía la señal de audio en vivo hacia el servidor Shoutcast</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://img.shields.io/badge/-T%C3%BAnel%20Proxy-0F172A?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="" /><br /><br />
      <b>Puente TCP / HTTPS</b><br />
      <code>node proxy.js</code><br />
      <code>radio-rhlk.onrender.com</code><br /><br />
      <sub>Limpia cabeceras ICY 200 OK e inyecta HTTPS + CORS limpio</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://img.shields.io/badge/-Web%20Oyentes-075985?style=for-the-badge&logo=googlechrome&logoColor=white" alt="" /><br /><br />
      <b>Interfaz Pública</b><br />
      <code>radio-pedro-carbo-decide</code><br />
      <code>.onrender.com</code><br /><br />
      <sub>Reproductor responsivo con control de volumen e indicador en vivo</sub>
    </td>
  </tr>
</table>

<br />

---

<!-- ══════════════════ 01 ARQUITECTURA ══════════════════ -->

## <img src="https://img.shields.io/badge/-01-2AA4D9?style=flat-square&labelColor=0F172A" alt="" />&nbsp; Cómo está organizada

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Túnel TCP crudo (<code>proxy.js</code>)</h3>
      <p>Evita el error <code>HPE_INVALID_CONSTANT</code> del parser HTTP de Node.js conectándose por socket TCP directo (<code>net.connect</code>) al puerto <code>8836</code>. Recorta la cabecera <code>ICY 200 OK</code> al primer <code>\r\n\r\n</code> y retransmite el flujo MP3 puro bajo SSL/TLS de Render.</p>
      <p>
        <img src="https://img.shields.io/badge/Node%20net-Socket%20TCP-0F172A?style=flat-square" alt="" />
        <img src="https://img.shields.io/badge/Zero--Deps-Sin%20npm%20install-0F172A?style=flat-square" alt="" />
        <img src="https://img.shields.io/badge/HTTPS-SSL%20Nativo-0F172A?style=flat-square" alt="" />
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Frontend estático (<code>html/index.html</code>)</h3>
      <p>Interfaz ligera de archivo único estilizada con <b>Tailwind CSS</b>. Utiliza <code>&lt;audio preload="none"&gt;</code> sin atributo <code>crossorigin</code> para evitar bloqueos CORS y ejecuta <code>audio.load()</code> en cada clic para garantizar señal en tiempo real sin desfase acumulado.</p>
      <p>
        <img src="https://img.shields.io/badge/Tailwind-UI%20Oscura-0F172A?style=flat-square" alt="" />
        <img src="https://img.shields.io/badge/HTML5-Audio%20API-0F172A?style=flat-square" alt="" />
        <img src="https://img.shields.io/badge/Render-Static%20CDN-0F172A?style=flat-square" alt="" />
      </p>
    </td>
  </tr>
</table>

```text
radio/
├── html/
│   └── index.html      # Interfaz pública (Tailwind CSS + reproductor HTML5 integrado)
├── proxy.js            # Servidor Node.js (módulo net) — Túnel TCP 8836 -> HTTPS
└── README.md           # Documentación técnica, mapa de servicios y guías