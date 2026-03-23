<template>
  <div class="productos-wrap">
    <p v-if="!productos.length" class="empty">
      No hay productos con los filtros seleccionados. Desmarca marcas en el
      panel lateral para ver más resultados.
    </p>

    <div v-else class="productos-grid">
      <article
        v-for="producto in productos"
        :key="producto.sku"
        class="card"
      >
        <router-link
          :to="`/producto/${producto.sku}`"
          class="card-link"
          tabindex="-1"
        />

        <div class="card-media">
          <span
            v-if="producto.porcentajeDescuento"
            class="badge"
          >
            −{{ producto.porcentajeDescuento }}%
          </span>
          <img
            class="imagen-producto"
            :src="producto.imagenes[0]"
            :alt="producto.nombre"
          />
        </div>

        <div class="card-body">
          <p class="marca">{{ producto.marca }}</p>
          <h2 class="nombre">{{ producto.nombre }}</h2>

          <div class="precios">
            <span class="precio-oferta">{{ formatPrecio(producto.precioOferta) }}</span>
            <span
              v-if="producto.precioNormal > producto.precioOferta"
              class="precio-normal"
            >
              {{ formatPrecio(producto.precioNormal) }}
            </span>
          </div>

          <div class="footer-row">
            <span
              class="swatch"
              :style="{ backgroundColor: producto.color }"
              :title="producto.color"
            />
            <router-link
              :to="`/producto/${producto.sku}`"
              class="ver-detalle"
            >
              Ver detalle
            </router-link>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script>
const clp = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
})

export default {
  name: 'Productos',
  props: {
    productos: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    formatPrecio(n) {
      return clp.format(n)
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700&family=Outfit:wght@400;500;600&display=swap');

.productos-wrap {
  font-family: 'Outfit', system-ui, sans-serif;
  position: relative;
}

.empty {
  margin: 0;
  padding: 2.5rem 1.5rem;
  text-align: center;
  font-size: 1rem;
  line-height: 1.6;
  color: #5c5348;
  background: #fff;
  border-radius: 16px;
  box-shadow:
    0 4px 6px -1px rgb(28 23 18 / 0.06),
    0 12px 24px -8px rgb(28 23 18 / 0.1);
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr));
  gap: 1.35rem;
}

.card {
  position: relative;
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow:
    0 4px 6px -1px rgb(28 23 18 / 0.06),
    0 16px 32px -12px rgb(28 23 18 / 0.12);
  transition:
    transform 0.2s ease,
    box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 8px 12px -2px rgb(28 23 18 / 0.08),
    0 22px 40px -14px rgb(28 23 18 / 0.18);
}

.card-link {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.card-media {
  position: relative;
  aspect-ratio: 1;
  background: linear-gradient(180deg, #faf8f5 0%, #f0ebe3 100%);
}

.badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 2;
  background: linear-gradient(135deg, #c45c3e 0%, #9a3d2a 100%);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  box-shadow: 0 3px 12px rgb(154 61 42 / 0.35);
}

.imagen-producto {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1rem;
  box-sizing: border-box;
}

.card-body {
  position: relative;
  z-index: 2;
  padding: 1rem 1.1rem 1.15rem;
  pointer-events: none;
}

.marca {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #8a7f72;
  margin: 0 0 0.35rem;
}

.nombre {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.35;
  margin: 0 0 0.75rem;
  color: #14110e;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
}

.precios {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem 0.65rem;
  margin-bottom: 0.85rem;
}

.precio-oferta {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #2d241c;
}

.precio-normal {
  font-size: 0.85rem;
  color: #8a7f72;
  text-decoration: line-through;
}

.footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.swatch {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid rgb(255 255 255 / 0.95);
  box-shadow:
    0 0 0 1px rgb(28 23 18 / 0.1),
    inset 0 0 0 1px rgb(0 0 0 / 0.05);
  flex-shrink: 0;
}

.ver-detalle {
  position: relative;
  z-index: 3;
  pointer-events: auto;
  font-size: 0.82rem;
  font-weight: 600;
  color: #3d3229;
  text-decoration: none;
  padding: 0.4rem 0.65rem;
  border-radius: 8px;
  border: 2px solid rgb(61 50 41 / 0.2);
  transition:
    background 0.15s ease,
    border-color 0.15s ease;
}

.ver-detalle:hover {
  background: rgb(28 23 18 / 0.04);
  border-color: rgb(61 50 41 / 0.35);
}
</style>
