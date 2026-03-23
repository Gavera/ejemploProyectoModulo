<template>
  <div class="detalle-page">
    <template v-if="productoSeleccionado">
      <div class="detalle-inner">
        <router-link to="/" class="back-link">
          <span class="back-arrow" aria-hidden="true">←</span>
          Volver al catálogo
        </router-link>

        <div class="detalle-grid">
          <section class="gallery" aria-label="Galería del producto">
            <div class="gallery-main">
              <span
                v-if="productoSeleccionado.porcentajeDescuento"
                class="badge-descuento"
              >
                −{{ productoSeleccionado.porcentajeDescuento }}%
              </span>
              <img
                :src="imagenActiva"
                :alt="`Foto de ${productoSeleccionado.nombre}`"
                class="gallery-hero-img"
              />
            </div>
            <div
              v-if="productoSeleccionado.imagenes?.length > 1"
              class="gallery-thumbs"
              role="tablist"
              aria-label="Miniaturas"
            >
              <button
                v-for="(url, i) in productoSeleccionado.imagenes"
                :key="i"
                type="button"
                class="thumb"
                :class="{ 'thumb--active': i === imagenIndex }"
                :aria-selected="i === imagenIndex"
                @click="imagenIndex = i"
              >
                <img :src="url" alt="" />
              </button>
            </div>
          </section>

          <article class="info">
            <p class="marca">{{ productoSeleccionado.marca }}</p>
            <h1 class="titulo">{{ productoSeleccionado.nombre }}</h1>

            <div class="precios">
              <span class="precio-oferta">{{ precioOfertaFmt }}</span>
              <span
                v-if="
                  productoSeleccionado.precioNormal >
                  productoSeleccionado.precioOferta
                "
                class="precio-tachado"
              >
                {{ precioNormalFmt }}
              </span>
            </div>

            <p class="descripcion">{{ productoSeleccionado.descripcion }}</p>

            <dl class="meta">
              <div class="meta-row">
                <dt>Color</dt>
                <dd class="color-dd">
                  <span
                    class="swatch"
                    :style="{ backgroundColor: productoSeleccionado.color }"
                    :title="productoSeleccionado.color"
                  />
                  <span class="color-hex">{{ productoSeleccionado.color }}</span>
                </dd>
              </div>
              <div class="meta-row">
                <dt>SKU</dt>
                <dd class="mono">{{ productoSeleccionado.sku }}</dd>
              </div>
              <div class="meta-row">
                <dt>Disponibilidad</dt>
                <dd>
                  <span
                    class="stock-pill"
                    :class="{
                      'stock-pill--ok': productoSeleccionado.stock > 0,
                      'stock-pill--out': productoSeleccionado.stock <= 0,
                    }"
                  >
                    {{
                      productoSeleccionado.stock > 0
                        ? `${productoSeleccionado.stock} en stock`
                        : 'Sin stock'
                    }}
                  </span>
                </dd>
              </div>
            </dl>

            <div class="acciones">
              <button type="button" class="btn btn-primary" disabled>
                Añadir al carrito
              </button>
              <button type="button" class="btn btn-ghost" disabled>
                Guardar favorito
              </button>
            </div>
          </article>
        </div>
      </div>
    </template>

    <div v-else class="not-found">
      <p class="not-found-title">No encontramos este producto</p>
      <p class="not-found-text">
        El código <span class="mono">{{ $route.params.sku }}</span> no existe en
        el catálogo.
      </p>
      <router-link to="/" class="btn btn-primary">Ir al inicio</router-link>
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
  name: 'DetalleProducto',
  props: {
    productos: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      imagenIndex: 0,
    }
  },
  computed: {
    productoSeleccionado() {
      return this.productos.find(
        (producto) => producto.sku === this.$route.params.sku
      )
    },
    imagenActiva() {
      const p = this.productoSeleccionado
      if (!p?.imagenes?.length) return ''
      return p.imagenes[this.imagenIndex] ?? p.imagenes[0]
    },
    precioNormalFmt() {
      return this.productoSeleccionado
        ? clp.format(this.productoSeleccionado.precioNormal)
        : ''
    },
    precioOfertaFmt() {
      return this.productoSeleccionado
        ? clp.format(this.productoSeleccionado.precioOferta)
        : ''
    },
  },
  watch: {
    productoSeleccionado: {
      immediate: true,
      handler() {
        this.imagenIndex = 0
      },
    },
    '$route.params.sku'() {
      this.imagenIndex = 0
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Outfit:wght@300;400;500;600&display=swap');

.detalle-page {
  min-height: 100vh;
  background: linear-gradient(165deg, #faf6f0 0%, #f0ebe3 45%, #e8e2d8 100%);
  color: #1a1714;
  font-family: 'Outfit', system-ui, sans-serif;
}

.detalle-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.75rem 1.25rem 4rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: #5c5348;
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.2s ease;
}

.back-link:hover {
  color: #2c2419;
}

.back-arrow {
  font-size: 1.1rem;
  line-height: 1;
}

.detalle-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

@media (min-width: 900px) {
  .detalle-grid {
    grid-template-columns: 1.05fr 1fr;
    gap: 3.5rem;
    align-items: start;
  }
}

.gallery {
  position: relative;
}

.gallery-main {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  box-shadow:
    0 4px 6px -1px rgb(28 23 18 / 0.06),
    0 20px 40px -12px rgb(28 23 18 / 0.12);
  aspect-ratio: 4 / 3;
}

.badge-descuento {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 1;
  background: linear-gradient(135deg, #c45c3e 0%, #9a3d2a 100%);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  box-shadow: 0 4px 14px rgb(154 61 42 / 0.35);
}

.gallery-hero-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1.5rem;
  box-sizing: border-box;
}

.gallery-thumbs {
  display: flex;
  gap: 0.65rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.thumb {
  padding: 0;
  border: 2px solid transparent;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  background: #fff;
  width: 72px;
  height: 72px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb:hover {
  border-color: rgb(28 23 18 / 0.15);
}

.thumb--active {
  border-color: #6b5344;
  box-shadow: 0 0 0 1px #6b5344;
}

.info {
  padding-top: 0.25rem;
}

.marca {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #8a7f72;
  margin: 0 0 0.6rem;
}

.titulo {
  font-family: 'Fraunces', Georgia, serif;
  font-size: clamp(1.65rem, 4vw, 2.35rem);
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 1.25rem;
  color: #14110e;
}

.precios {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem 1rem;
  margin-bottom: 1.5rem;
}

.precio-oferta {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.85rem;
  font-weight: 700;
  color: #2d241c;
}

.precio-tachado {
  font-size: 1rem;
  color: #8a7f72;
  text-decoration: line-through;
}

.descripcion {
  font-size: 1.02rem;
  line-height: 1.65;
  color: #4a433a;
  margin: 0 0 2rem;
  max-width: 36rem;
}

.meta {
  margin: 0 0 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid rgb(28 23 18 / 0.08);
  border-bottom: 1px solid rgb(28 23 18 / 0.08);
}

.meta-row {
  display: grid;
  grid-template-columns: 8.5rem 1fr;
  gap: 1rem;
  align-items: center;
  padding: 0.65rem 0;
}

.meta-row:not(:last-child) {
  border-bottom: 1px solid rgb(28 23 18 / 0.05);
}

.meta dt {
  font-size: 0.8rem;
  font-weight: 500;
  color: #8a7f72;
  margin: 0;
}

.meta dd {
  margin: 0;
  font-size: 0.95rem;
}

.color-dd {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.swatch {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid rgb(255 255 255 / 0.9);
  box-shadow:
    0 0 0 1px rgb(28 23 18 / 0.12),
    inset 0 0 0 1px rgb(0 0 0 / 0.06);
  flex-shrink: 0;
}

.color-hex {
  font-family: ui-monospace, monospace;
  font-size: 0.85rem;
  color: #5c5348;
}

.mono {
  font-family: ui-monospace, monospace;
  font-size: 0.88rem;
  color: #3d3830;
}

.stock-pill {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
}

.stock-pill--ok {
  background: rgb(46 125 50 / 0.12);
  color: #1b5e20;
}

.stock-pill--out {
  background: rgb(183 28 28 / 0.1);
  color: #b71c1c;
}

.acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.85rem 1.5rem;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.btn-primary {
  background: linear-gradient(160deg, #3d3229 0%, #1f1a16 100%);
  color: #faf6f0;
  box-shadow: 0 8px 24px rgb(31 26 22 / 0.25);
}

.btn-primary:not(:disabled):hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 28px rgb(31 26 22 / 0.3);
}

.btn-ghost {
  background: transparent;
  color: #3d3229;
  border: 2px solid rgb(61 50 41 / 0.25);
}

.not-found {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  font-family: 'Outfit', system-ui, sans-serif;
}

.not-found-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.75rem;
  margin: 0 0 0.5rem;
  color: #1a1714;
}

.not-found-text {
  color: #5c5348;
  margin: 0 0 1.5rem;
  max-width: 22rem;
}

.not-found .btn-primary {
  text-decoration: none;
  display: inline-block;
  opacity: 1;
  cursor: pointer;
}
</style>
