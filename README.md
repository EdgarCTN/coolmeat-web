# CoolMeat Thermal AI

Estima la temperatura y la fase térmica de la carne de res a partir de una imagen térmica.

**[Descargar para Android](https://github.com/EdgarCTN/coolmeat-web/releases/latest)** &nbsp;|&nbsp; **[Ver la página del proyecto](https://edgarctn.github.io/coolmeat-web/)**

<p align="center">
  <img src="assets/app-estimador.jpg" alt="Estimador" width="220">
  <img src="assets/app-resultado.jpg" alt="Resultado" width="220">
  <img src="assets/app-curva.jpg" alt="Curva de congelación" width="220">
</p>

## Qué hace

- **Estima a partir de una foto.** Elige un termograma de la galería o tómalo con la cámara y obtén la temperatura estimada y la fase térmica.
- **Muestra la curva de congelación** de referencia, para ver en qué punto del proceso está la pieza.
- **Guarda el historial y funciona sin conexión.** Los análisis se sincronizan con el servidor cuando vuelve la conexión.
- **Resultados firmados** por el servidor, para comprobar que no fueron alterados.
- **Informes en PDF** para compartir o archivar cualquier resultado.

## Fases térmicas

| Fase | Rango |
|---|---|
| Ambiente | más de 10 °C |
| Refrigeración | de 2 a 10 °C |
| Congelación inicial | de -2 a 2 °C |
| Congelación profunda | menos de -2 °C |

## Precisión

| Métrica | Valor |
|---|---|
| Error medio absoluto | 1,81 °C |
| Intervalo de referencia | ±2,05 °C |
| R² | 0,644 |
| Datos de entrenamiento | 249 termogramas FLIR |

Cifras de validación cruzada: describen al modelo en conjunto, no una imagen individual. El modelo (SqueezeNet 1.1) se entrenó con un único ensayo de 165 minutos, de modo que sirve como estimación de apoyo y no reemplaza una medición con sensor.

## Instalación

La app se distribuye como archivo APK, solo para Android. Descárgalo desde la [última versión](https://github.com/EdgarCTN/coolmeat-web/releases/latest). Si Play Protect muestra una advertencia, elige «Instalar de todos modos»: aparece porque la app no se distribuye por Google Play.

La primera vez que la abras, o tras un rato sin usarla, el servidor puede tardar hasta un par de minutos en responder. La app lo indica en pantalla y reintenta sola.
