<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

self.MonacoEnvironment = {
  getWorker(_workerId: string, label: string) {
    if (label === 'javascript' || label === 'typescript') {
      return new TsWorker();
    }
    return new EditorWorker();
  },
};

monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
  target: monaco.languages.typescript.ScriptTarget.ESNext,
  allowNonTsExtensions: true,
});

const initialCode = `function sum(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum([1, 2, 3, 4, 5]));
`;

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: monaco.editor.IStandaloneCodeEditor | null = null;

onMounted(() => {
  if (!editorContainer.value) return;

  editor = monaco.editor.create(editorContainer.value, {
    value: initialCode,
    language: 'javascript',
    theme: 'vs-dark',
    automaticLayout: true,
    fontSize: 14,
    tabSize: 2,
    minimap: { enabled: false },
    padding: { top: 16, bottom: 16 },
    scrollBeyondLastLine: false,
  });
});

onBeforeUnmount(() => {
  editor?.dispose();
  editor = null;
});
</script>

<template>
  <section class="editor-page">
    <header class="editor-header">
      <h1>JavaScript 编辑器</h1>
      <p>支持语法高亮、代码补全和错误提示</p>
    </header>
    <div
      ref="editorContainer"
      class="editor-container"
      aria-label="JavaScript 代码编辑区域"
    ></div>
  </section>
</template>

<style scoped>
.editor-page {
  min-width: 0;
}

.editor-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}

.editor-header h1 {
  margin: 0;
  color: #2c3e50;
  font-size: 20px;
}

.editor-header p {
  margin: 0;
  color: #667085;
  font-size: 14px;
}

.editor-container {
  height: 600px;
  overflow: hidden;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
}

@media (max-width: 640px) {
  .editor-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .editor-container {
    height: 65vh;
    min-height: 400px;
  }
}
</style>
