const inputEditor = CodeMirror(document.getElementById('input-wrap'), {
  theme: 'material-darker',
  mode: 'application/json',
  lineNumbers: true,
  matchBrackets: true,
  autoCloseBrackets: true,
  lineWrapping: false,
});

const outputEditor = CodeMirror(document.getElementById('output-wrap'), {
  theme: 'material-darker',
  mode: 'application/json',
  lineNumbers: true,
  readOnly: 'nocursor',
  lineWrapping: false,
});

function convert(direction) {
  const raw = inputEditor.getValue().trim();
  const errorEl = document.getElementById('error');
  errorEl.textContent = '';
  try {
    if (direction === 'json2yaml') {
      const obj = JSON.parse(raw);
      outputEditor.setValue(jsyaml.dump(obj, { indent: 2 }));
      inputEditor.setOption('mode', 'application/json');
      outputEditor.setOption('mode', 'yaml');
    } else {
      const obj = jsyaml.load(raw);
      outputEditor.setValue(JSON.stringify(obj, null, 2));
      inputEditor.setOption('mode', 'yaml');
      outputEditor.setOption('mode', 'application/json');
    }
  } catch (e) {
    errorEl.textContent = '⚠️ ' + e.message;
    outputEditor.setValue('');
  }
}