export default {
	guardarButtononClick () {
		//resetWidget('FechaInput');
		resetWidget('ProyectoSelect');
		resetWidget('ActividadInput');
		resetWidget('ConsultorSelect');
		resetWidget('ticketInput');
		resetWidget('HorasSlider');
		//resetWidget('MesAnioInput');
		resetWidget('ReportadoClienteSwitch');
		resetWidget('ReportadoSisClienteSwitch');
		
		showAlert('¡Formulario limpio y listo para otro registro!', 'info');
		
	}
}