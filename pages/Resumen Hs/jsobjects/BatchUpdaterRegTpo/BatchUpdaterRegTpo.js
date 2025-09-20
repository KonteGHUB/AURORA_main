export default {
  async marcarComoReportado() {
		
		if(switchRegistrar.isSwitchedOn){
			try {

				for (let row of TableDetalleRegTpo.filteredTableData) {
					await updtRegTpoRepCte.run({ currentId: row.idregistrotiempo });
				}

				await getregistrotiempo_detalle.run(); // Refresca la tabla

				showAlert("✅ Registros actualizados correctamente.", "success");
			} catch (error) {
				showAlert("❌ Error al actualizar los registros: " + error.message, "error");
			}
			
		} else {
			showAlert("Correo enviado, no se actualizó la base de datos como reporte mensual enviado.", "success");
		}
  }
};

