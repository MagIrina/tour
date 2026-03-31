import Vue from 'vue'

Vue.filter('truncate400', function(value) {
  if (!value) return '';
  if (typeof value !== 'string') return value.toString();
  if (value.length > 400) {
    return (
      value.substring(0, 400) +
      '<br><strong>Читать далее...</strong>'
    );
  }
  return value;
});