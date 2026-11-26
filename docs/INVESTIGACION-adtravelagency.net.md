# Investigación forense — adtravelagency.net

**Fecha del análisis:** 2026-11-26 (UTC)
**Motivo:** el cliente perdió el control del dominio; ya no apunta a Dominican Cloud.

---

## 1. Veredicto en una línea

El dominio **NO está caducado ni fue eliminado**: sigue registrado y **pagado hasta el 19 de septiembre de 2027**.
El **31 de octubre de 2026** alguien accedió a la cuenta del registrador, **cambió los datos del titular**, **cambió los nameservers a Cloudflare** y lo apuntó a un servidor **CyberPanel** ajeno.
El sitio original del cliente **sigue intacto en Hestia** (sin pérdida de datos).

---

## 2. Ficha técnica actual

| Campo | Valor |
|---|---|
| Dominio | `adtravelagency.net` |
| Handle de registro | `2726514238_DOMAIN_NET-VRSN` |
| Registrador | **GoDaddy.com, LLC** (IANA ID 146) — EE. UU. |
| Titular (público) | **Domains By Proxy, LLC** (privacidad — identidad oculta) |
| Creación | 2022-09-19 (registro) / 2022-09-20 (registry) |
| **Vencimiento** | **2027-09-19 — renovado, no caduca** |
| Última modificación (registry) | 2026-11-01T04:52:05Z |
| Última modificación (registrador) | 2026-10-31T20:20:20Z |
| **Titular modificado** | **2026-10-31T18:20:24Z** |
| **Nameservers cambiados** | **2026-10-31T21:52:05Z** |
| Nameservers actuales | `angela.ns.cloudflare.com` · `jaxson.ns.cloudflare.com` (Cloudflare) |
| IP pública | 104.21.0.92 · 172.67.150.203 (proxy Cloudflare) |
| Servidor detrás | **CyberPanel + OpenLiteSpeed 2.5.0** (`x-powered-by: CyberPanel-OLS/2.5.0`) |
| Estado | Todos los candados GoDaddy activos (transfer/update/renew/delete prohibited) |
| DNSSEC | No firmado |

---

## 3. Cronología reconstruida (con evidencia)

| Fecha | Evento | Evidencia |
|---|---|---|
| 2022-09-19 | Registro original del dominio | WHOIS / RDAP |
| 2025-09-21 → 2026-05-19 | Certificados Let's Encrypt puntuales cada ~60 días = **época Hestia/Dominican Cloud** | 51 certificados en crt.sh |
| **2026-07-17** | Certificado emitido por **Google Trust Services** => el dominio ya pasaba por **Cloudflare** | crt.sh |
| **2026-08-26** | Nuevo cert LE para `adtravelagency.net` **y `pay.adtravelagency.net`** => montaje en servidor **CyberPanel** ajeno | crt.sh |
| ~2026-09-19 | Vencimiento anual original; el dominio entra en gracia/redención | cálculo de ciclo anual |
| **2026-10-31 18:20Z** | **Cambia la entidad del titular** en GoDaddy | RDAP GoDaddy |
| **2026-10-31 21:52Z** | **Nameservers cambiados a Cloudflare** (`angela`/`jaxson`) | RDAP GoDaddy |
| 2026-11-01 04:52Z | Última actualización del registro | WHOIS Verisign |
| **2026-11-24** | **Certificado TLS expiró y NO se renovó** => HTTPS roto para los visitantes | openssl s_client |
| 2026-11-26 | Página servida = **instalación por defecto de CyberPanel** (752 bytes) | curl |

> **Lectura:** los dos cambios clave ocurrieron en la **misma sesión de administración del 31/10**. Eso es un **push / cambio de titular dentro del mismo registrador**, no una transferencia entre registradores (GoDaddy mantiene el dominio).

---

## 4. Estado actual del sitio (evidencia en vivo)

| Comprobación | Resultado |
|---|---|
| `https://adtravelagency.net/` con TLS verificado | ❌ **falla** — `ssl_verify=10` (certificado expirado desde 2026-11-24) |
| Contenido servido | "CyberPanel Installed — you have successfully installed CyberPanel, please remove this page" |
| `pay.adtravelagency.net` | ❌ sin registro A, no responde |
| **Sitio original en Hestia** (`--resolve adtravelagency.net:443:170.9.240.115`) | ✅ **HTTP 200 — «Home - AD Travel Agency»** |
| Zona DNS en Hestia | ✅ intacta (A → 170.9.240.115, MX, SPF) |
| Captura más reciente en Wayback | 2025-07-17 (nada en 2026) |

**Conclusión:** el titular actual **abandonó el montaje**: servidor por defecto, certificado vencido y subdominio de pagos caído. El contenido del cliente **está a salvo** en el VPS.

---

## 5. Cómo recuperarlo — plan por escenarios

### Paso 0 — Verificación obligatoria (5 minutos)
Entrar con la clienta (**Arianny Pantaleon · ariannyseguros@gmail.com**) a **GoDaddy → My Products → Domain Portfolio** y buscar `adtravelagency.net`.

- **Si aparece** → el dominio sigue en una cuenta accesible. **Escenario A**.
- **Si no aparece** → salió de la cuenta. **Escenario B**.

> ⚠️ La bóveda `AD Travel Agency — Accesos y credenciales` **NO contiene credenciales de GoDaddy** para este dominio (solo el portal App Travel Pro). Ese es precisamente el hueco que permitió el incidente.

### Escenario A — Sigue en una cuenta accesible ✅ (recuperación en ~10 minutos)
1. Corregir los nameservers a `ns1.dominicancloud.com` / `ns2.dominicancloud.com`.
2. Desactivar el proxy de Cloudflare si se va a servir desde Hestia.
3. Reemitir SSL en Hestia (`v-add-letsencrypt-domain adtravel adtravelagency.net`).
4. Verificar propagación con `dig @1.1.1.1 adtravelagency.net NS`.
5. **Endurecer:** activar 2FA en la cuenta GoDaddy y documentar el acceso en la bóveda.

### Escenario B — Salió de la cuenta / lo tiene un tercero ⚠️

| Vía | Qué es | Coste / plazo | Cuándo usarla |
|---|---|---|---|
| **1. Contactar al titular** | Formulario oficial de GoDaddy al dueño: `https://www.godaddy.com/whois/results.aspx?domain=adtravelagency.net&action=contactDomainOwner` | Gratis · días | **Primera opción.** El montaje está abandonado y con TLS roto: alta probabilidad de venta. |
| **2. Domain Broker Service de GoDaddy** | Negociación profesional anónima | ~USD 150 + comisión · 2–8 semanas | Si (1) no responde |
| **3. Backorder + vigilancia** | El dominio vence el **2027-09-19**; si no renuevan, cae a redención y luego se libera | Bajo (DropCatch / SnapNames / GoDaddy Backorder) | Red de seguridad a largo plazo |
| **4. UDRP (WIPO/NAF)** | Reclamación de marca | USD 1.500+ · 2–4 meses | **Solo si** hay marca registrada de "AD Travel Agency" |
| **5. Queja ante ICANN / abuse de GoDaddy** | Si hubo **acceso no autorizado** a la cuenta | Gratis · 1–4 semanas | Si la clienta **no** autorizó el cambio del 31/10 — **actuar ya**, la ventana de evidencia se cierra |

**Dato a favor:** como el dominio **no expiró**, no aplica el ciclo de redención; y como el titular actual **no lo está usando** (página por defecto + TLS vencido), es un caso típico de reventa negociable.

---

## 6. Contingencia inmediata (para no perder la operación del cliente)

| Acción | Estado |
|---|---|
| Contenido y sitio del cliente en Hestia | ✅ intacto — nada que restaurar |
| `adtravelagency.us` | 🟢 **disponible** (RDAP 404) |
| `adtravelagency.co` | 🟢 **disponible** (RDAP 404) |
| `adtravelagency.do` | 🟢 **disponible** (RDAP 404) |
| `adtravelagency.com` | 🔴 registrado (GoDaddy/domaincontrol) |
| `adtravelagency.org` | 🔴 registrado |

**Recomendación:** registrar `.us` y `.co` de inmediato como respaldo operativo y, cuando se recupere el `.net`, montar 301 hacia el dominio principal. Así el negocio nunca queda sin dirección web.

---

## 7. Lección de proceso

El incidente no fue técnico: fue de **custodia de credenciales**. Recomendación permanente para el ecosistema:

1. Todo dominio de cliente debe quedar **documentado en la bóveda** (registrador, usuario, titular real, fecha de vencimiento).
2. Activar **2FA** en cada cuenta de registrador.
3. Añadir un chequeo periódico de **WHOIS/NS drift**: alertar si los nameservers dejan de ser `ns1/ns2.dominicancloud.com`.
