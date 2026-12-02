# Guía de Actualización Mensual · Dashboard de KPIs COLVEN

El dashboard (`kpi/index.html`) ahora es **100 % dinámico**: todas las tarjetas ejecutivas, variaciones vs. mes anterior, gráficos, tablas y exportaciones CSV/JSON se calculan automáticamente a partir de un único archivo:

- **`kpi/data.json`** (fuente única de verdad)

Ya no necesitas editar HTML ni JavaScript cada mes.

---

## Cómo actualizar el dashboard cada mes (2 minutos)

### Opción A — Usando Gemini (la más rápida)
1. Abre Gemini y adjunta:
   - El archivo actual `kpi/data.json`
   - Los informes mensuales nuevos de Finanzas (PDF o Excel: `DF-LCP`, `DF-EXT`, `DF-PVP`)
2. Pega este prompt:

> Adjunto el archivo `kpi/data.json` actual de nuestro Dashboard de KPIs de COLVEN y los nuevos informes de cierre de **[MES AÑO]**.
>
> Por favor devuélveme el archivo `kpi/data.json` completo y actualizado en formato JSON válido haciendo únicamente lo siguiente:
> 1. Agrega el nuevo objeto mensual al final de `meses` (siguiendo exactamente la misma estructura de `barinas`, `apure`, `general` y `platts`).
> 2. Actualiza `meta` (`cierre_validado`, `mes_actual_nombre`, `mes_anterior_nombre`, `periodo_label`, `corte_cobranza`, `rango_facturas`, `fuentes`, `nota_capex_mes`, `nota_capex_barinas`, `nota_capex_apure`, `nota_platts`).
> 3. Actualiza `puente_pe` con el puente del mes anterior al nuevo mes para Barinas y Apure.
> 4. Actualiza `posicion_pdvsa`, `cobranza_facturas` (saldos, días y nuevas facturas) y agrega los nuevos abonos en `perdida_cambiaria`.
>
> Devuelve solo el JSON válido listo para reemplazar `kpi/data.json`.

3. Reemplaza `kpi/data.json` con la respuesta y haz `git commit` + `git push` (el dashboard en vivo recarga `data.json` sin caché automáticamente).

### Opción B — Edición manual directa
Abre `kpi/data.json` y:
1. Duplica el último elemento dentro de `"meses"` y actualiza los valores del nuevo mes.
2. Actualiza `"meta"`, `"puente_pe"`, `"posicion_pdvsa"`, `"cobranza_facturas"` y `"perdida_cambiaria"`.

---

## Generar una copia autónoma para compartir o analizar en Gemini

Si quieres un solo archivo `.html` autónomo (con los datos y el logo incrustados, listo para subir a Gemini o abrir sin internet), ejecuta:

```powershell
node kpi/export-standalone.mjs
```

Esto genera automáticamente `kpi/COLVEN_KPI_Dashboard_<Mes_Año>.html`.

También puedes descargar los datos directamente desde el tablero en vivo usando el botón **Exportar JSON** en la barra superior.
