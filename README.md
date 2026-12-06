# Barcelona SC — Legal CLM (Gestión del Ciclo de Vida Contractual)

Aplicación web local en **React + TypeScript + Vite** diseñada para el Departamento Legal de **Barcelona Sporting Club (Ecuador)**, inspirada en los flujos y repositorio inteligente de **Ironclad CLM** y con la identidad visual oficial (paleta amarillo `#FFD500`, negro `#000000`, rojo `#EB3326` y tipografía **Montserrat**) de [barcelonasc.com.ec](https://www.barcelonasc.com.ec/).

## Los 7 Módulos Contractuales

1. **Jugadores** (`BSC-JUG`): Contratos deportivos, cesiones, transferencias, derechos de imagen y primas (FEF / LigaPro / FIFA).
2. **Auspicios** (`BSC-AUS`): Patrocinios oficiales, indumentaria, vallas LED y activaciones en el Estadio Monumental.
3. **Administradores** (`BSC-ADM`): Contratos de gerencia general, dirección deportiva, cuerpo técnico y alta administración.
4. **Créditos** (`BSC-CRE`): Líneas de crédito bancarias, pagarés, mutuos y fideicomisos financieros.
5. **Licencias** (`BSC-LIC`): Licenciamiento de marca y escudo BSC (SENADI), merchandising oficial y software.
6. **Acuerdos de Pagos** (`BSC-ACP`): Convenios de pago, tablas de amortización, finiquitos y reprogramación de obligaciones.
7. **Proveedores** (`BSC-PRO`): Suministros, mantenimiento de césped/estadio, seguridad, logística y servicios médicos.

## Funcionalidades Principales

- **Smart Import y Clasificador Automático**: Sube archivos `.pdf`, `.docx` o `.txt` (o pega el texto del contrato). El motor local analiza el contenido, determina automáticamente a cuál de los 7 módulos pertenece con porcentaje de confianza y términos detectados, y extrae contraparte, RUC/Cédula, monto en USD, fechas de vigencia, cláusulas clave y nivel de riesgo.
- **Almacenamiento Organizado Local**: Cada contrato queda guardado en su módulo correspondiente con persistencia automática en `localStorage`.
- **Flujos de Aprobación (Workflows)**: Tablero tipo pipeline (*Borrador → Revisión Legal BSC → Visto Bueno Financiero → Firma Presidencia → Vigente → Finalizado*) y bitácora de auditoría por contrato.
- **Monitor de Vencimientos y Riesgos**: Alertas automáticas para renovaciones próximas y contratos de riesgo alto.

## Cómo ejecutar en local

```bash
npm install
npm run dev
```

Luego abre en tu navegador la URL local que muestre Vite (normalmente `http://localhost:5173`).
