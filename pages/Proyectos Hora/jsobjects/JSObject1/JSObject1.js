export default {
  calcularSubtotal() {
    if (select_tipo_cobro.selectedOptionValue === "Por horas") {
      const horas = Number(input_horascotizadas.text);
      const costo = Number(input_costohora.text);

      if (!isNaN(horas) && !isNaN(costo)) {
        input_subtotal.setValue((horas * costo).toFixed(2));
      } else {
        input_subtotal.setValue('');
      }
    } else {
      input_subtotal.setValue('');
    }
  }
}
