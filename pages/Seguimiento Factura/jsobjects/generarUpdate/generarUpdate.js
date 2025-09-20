export default {
  generarUpdate() {
    const campos = [];
    const folio = Table1.selectedRow?.folio;

    if (selectProyecto.selectedOptionValue) {
      campos.push(`"idproyecto" = ${selectProyecto.selectedOptionValue}`);
    }
		
		if (selectStatus.selectedOptionValue) {
      campos.push(`"status" = '${selectStatus.selectedOptionValue}'`);
    }
		
		if (typeof unputProyecto.text === "string" && unputProyecto.text.trim() !== "") {
      const textoSeguro = unputProyecto.text.replace(/'/g, "''");
      campos.push(`"descripcion" = '${textoSeguro}'`);
    }
		
		if (selectEstusEnvioCte.selectedOptionValue) {
      campos.push(`"estatus_envio" = '${selectEstusEnvioCte.selectedOptionValue}'`);
    }
		
    if (dateVoBoPM?.formattedDate) {
      campos.push(`"vobo_pm" = TIMESTAMP '${dateVoBoPM.formattedDate} 10:00:00'`);
    }

    if (dateEnvio?.formattedDate) {
      campos.push(`"fecha_envio" = TIMESTAMP '${dateEnvio.formattedDate} 10:00:00'`);
    }

    if (datePlaneadaPago?.formattedDate) {
			// Si hay fecha seleccionada → asigna timestamp
			campos.push(`"fecha_planeada_pago" = TIMESTAMP '${datePlaneadaPago.formattedDate} 10:00:00'`);
		} else {
			// Si no hay fecha seleccionada → asigna NULL
			campos.push(`"fecha_planeada_pago" = NULL`);
		}

    if (typeof inputComentarios.text === "string" && inputComentarios.text.trim() !== "") {
      const textoSeguro = inputComentarios.text.replace(/'/g, "''");
      campos.push(`"comentarios" = '${textoSeguro}'`);
    }

    if (datePagada?.formattedDate) {
      campos.push(`"fecha_pagada" = TIMESTAMP '${datePagada.formattedDate} 10:00:00'`);
    } else {
			// Si no hay fecha seleccionada → asigna NULL
			campos.push(`"fecha_pagada" = NULL`);
		}

    if (campos.length === 0 || !folio) {
      return null;
    }

    return `UPDATE public."facturas_cxc" SET ${campos.join(", ")} WHERE folio = '${folio}';`;
  },
	 cancelarFactura() {
    const campos = [];
    const folio = Table1.selectedRow?.folio;

    campos.push(`"status" = 'cancelada'`);
		
    campos.push(`"estatus_envio" = 'cancelada'`);

		if (typeof inputComentariosCancelacion.text === "string" && inputComentariosCancelacion.text.trim() !== "") {
      const textoSeguro = inputComentariosCancelacion.text.replace(/'/g, "''");
      campos.push(`"comentarios" = '${textoSeguro}'`);
    }

    if (campos.length === 0 || !folio) {
      return null;
    }

    return `UPDATE public."facturas_cxc" SET ${campos.join(", ")} WHERE folio = '${folio}';`;
  }
}

