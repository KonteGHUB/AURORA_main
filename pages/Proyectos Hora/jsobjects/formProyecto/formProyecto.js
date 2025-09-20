export default {
  toggleCamposPorHoras() {
    
		const sTipoCobro = select_tipo_cobro.selectedOptionValue;
		
		
		if(sTipoCobro == "por_horas") {
			input_horascotizadas.setDisabled(false);
    	input_costohora.setDisabled(false);	
			input_subtotal.setDisabled(true);	
		} else {
			input_horascotizadas.setDisabled(true);
    	input_costohora.setDisabled(true);	
			input_subtotal.setDisabled(false);
		}
			
    
  }
}
