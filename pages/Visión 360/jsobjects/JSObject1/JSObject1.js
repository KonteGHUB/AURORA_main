export default {
  btnenvonClick () {
		//try {
		
		//	inputCorreoTo.setValue("");

			// actualiza el estatus de enviado reporte mensual de estos registros
			BatchUpdaterRegTpo.marcarComoReportado();
		  
			closeModal("modalReporteMensual");
			//showAlert("✅ Registros actualizados correctamente.", "success");
			
	/*	}	catch(error) {
				showAlert("❌ Error al actualizar los registros: " + error.message, "error");
			}*/
  }
}
