<template>
  <div class="listado-page">
    <div class="listado-inner">
      <header class="hero">
        <p class="hero-eyebrow">Catálogo</p>
        <h1 class="hero-title">Televisores y pantallas</h1>
        <p class="hero-sub">
          Explora el listado y filtra por marca para encontrar tu próximo equipo.
        </p>
        <p class="hero-meta">
          <span class="hero-count">{{ productosFiltrados.length }}</span>
          {{
            productosFiltrados.length === 1
              ? 'producto mostrado'
              : 'productos mostrados'
          }}
          <span v-if="productos.length" class="hero-total">
            · {{ productos.length }} en total
          </span>
        </p>
      </header>

      <div class="listado-layout">
        <aside class="sidebar">
          <Filtros :marcas="marcas" v-model="filtros.marcas" />
        </aside>

        <main class="main">
          <Productos :productos="productosFiltrados" />
        </main>
      </div>
    </div>
  </div>
</template>

<script>
import Filtros from '../components/Filtros.vue'
import Productos from '../components/Productos.vue'

export default {
  name: 'ListadoProducto',
  components: {
    Filtros,
    Productos,
  },
  props: {
    productos: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      filtros: {
        marcas: [],
      },
    }
  },
  
  computed: {
    marcas() {
      return this.productos
        .map((producto) => producto.marca)
        .filter((marca, index, self) => self.indexOf(marca) === index)
    },
    productosFiltrados() {
      if (this.filtros.marcas.length > 0) {
        return this.productos.filter((producto) =>
          this.filtros.marcas.includes(producto.marca)
        )
      }
      return this.productos
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Outfit:wght@300;400;500;600&display=swap');

.listado-page {
  min-height: 100vh;
  background: linear-gradient(165deg, #faf6f0 0%, #f0ebe3 45%, #e8e2d8 100%);
  color: #1a1714;
  font-family: 'Outfit', system-ui, sans-serif;
}

.listado-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.75rem 1.25rem 4rem;
}

.hero {
  margin-bottom: 2.25rem;
  max-width: 40rem;
}

.hero-eyebrow {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #8a7f72;
  margin: 0 0 0.5rem;
}

.hero-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: clamp(1.85rem, 4.5vw, 2.65rem);
  font-weight: 600;
  line-height: 1.15;
  margin: 0 0 0.65rem;
  color: #14110e;
}

.hero-sub {
  font-size: 1.02rem;
  line-height: 1.55;
  color: #4a433a;
  margin: 0 0 1rem;
}

.hero-meta {
  font-size: 0.9rem;
  color: #5c5348;
  margin: 0;
}

.hero-count {
  font-family: 'Fraunces', Georgia, serif;
  font-weight: 700;
  font-size: 1.1rem;
  color: #2d241c;
}

.hero-total {
  color: #8a7f72;
}

.listado-layout {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 900px) {
  .listado-layout {
    display: grid;
    grid-template-columns: 15.5rem minmax(0, 1fr);
    gap: 2.25rem;
    align-items: start;
  }

  .sidebar {
    position: sticky;
    top: 1.25rem;
  }
}
</style>
