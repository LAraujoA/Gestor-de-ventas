<script setup>
// Aquí importaremos los componentes más adelante
</script>

<template>
  <div class="flex min-h-screen bg-upflow-bg text-white">
    <aside class="w-64 bg-upflow-card border-r border-gray-800 p-6">
      <h1 class="font-lilita text-4xl text-white mb-10">Upflow</h1>
      
      <nav class="space-y-4">
        <button class="flex items-center space-x-3 w-full p-3 rounded-xl bg-upflow-bg hover:bg-white hover:text-black transition-all">
          <span class="font-marge">Productos</span>
        </button>
      </nav>
    </aside>

    <main class="flex-1 p-10">
      <header class="flex justify-between items-center mb-10">
        <h2 class="font-lilita text-5xl uppercase">Productos</h2>
        <button class="bg-upflow-blue px-6 py-2 rounded-lg font-bold hover:brightness-110">
          + Agregar Producto
        </button>
      </header>
      
      <div class="bg-upflow-card border border-gray-800 rounded-2xl p-20 text-center text-gray-500">
        El contenido de la tabla aparecerá aquí...
      </div>
    </main>
  </div>
</template>