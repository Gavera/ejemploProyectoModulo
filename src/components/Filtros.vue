<template>
  <div class="filtros-card">
    <h2 class="filtros-title">Filtros</h2>
    <div class="filtro-bloque">
      <span class="filtro-label">Marca</span>
      <ul class="lista-marcas" role="list">
        <li v-for="marca in marcas" :key="marca" class="marca-item">
          <input
            :id="`marca-checkbox-${marca}`"
            v-model="marcasSeleccionadas"
            type="checkbox"
            class="checkbox-input"
            :value="marca"
          />
          <label class="checkbox-label" :for="`marca-checkbox-${marca}`">
            <span class="checkbox-ui" aria-hidden="true" />
            <span class="marca-nombre">{{ marca }}</span>
          </label>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Filtros',
  props: {
    marcas: {
      type: Array,
      required: true,
    },
    modelValue: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['update:modelValue'],
  computed: {
    marcasSeleccionadas: {
      get() {
        return this.modelValue
      },
      set(val) {
        this.$emit('update:modelValue', val)
      },
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600&family=Outfit:wght@400;500;600&display=swap');

.filtros-card {
  background: #fff;
  border-radius: 16px;
  padding: 1.25rem 1.35rem;
  box-shadow:
    0 4px 6px -1px rgb(28 23 18 / 0.06),
    0 12px 24px -8px rgb(28 23 18 / 0.1);
  font-family: 'Outfit', system-ui, sans-serif;
}

.filtros-title {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.15rem;
  font-weight: 600;
  margin: 0 0 1.1rem;
  color: #14110e;
}

.filtro-bloque {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.filtro-label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8a7f72;
}

.lista-marcas {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.marca-item {
  margin: 0;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.5rem 0.45rem;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.checkbox-label:hover {
  background: rgb(28 23 18 / 0.04);
}

.checkbox-ui {
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 6px;
  border: 2px solid rgb(61 50 41 / 0.28);
  flex-shrink: 0;
  display: grid;
  place-items: center;
  transition:
    border-color 0.15s ease,
    background 0.15s ease;
}

.checkbox-ui::after {
  content: '';
  width: 5px;
  height: 9px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translateY(-1px);
  opacity: 0;
}

.checkbox-input:checked + .checkbox-label .checkbox-ui {
  background: linear-gradient(160deg, #3d3229 0%, #1f1a16 100%);
  border-color: #1f1a16;
}

.checkbox-input:checked + .checkbox-label .checkbox-ui::after {
  opacity: 1;
}

.checkbox-input:focus-visible + .checkbox-label {
  outline: 2px solid #6b5344;
  outline-offset: 2px;
}

.marca-nombre {
  font-size: 0.95rem;
  font-weight: 500;
  color: #2d241c;
}
</style>
